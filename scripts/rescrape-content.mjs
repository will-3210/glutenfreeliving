#!/usr/bin/env node
/**
 * Full re-scrape of all content from Wayback Machine
 * Usage: node scripts/rescrape-content.mjs
 * Requires: npm run dev running in another terminal
 */

import fs from 'fs'

const BASE = 'http://localhost:3000/api/payload-api'
const EMAIL = 'admin@glutenfreeliving.com'
const PASSWORD = 'ChangeMe123!'
const DELAY = 1500
const sleep = ms => new Promise(r => setTimeout(r, ms))

function isArchivable(url) {
  if (!url) return false
  if (/\/\d{4}\/\d{2}\/\d{2}\//.test(url)) return false
  return /\/(gluten-free-foods|gluten-free-recipes|gluten-free-lifestyle|gluten-free|recipes|news|lifestyle)\//i.test(url)
}

function cleanUrl(raw) {
  return raw
    .replace(/^http:\/\/www\.glutenfreeliving\.com:80\//, 'https://www.glutenfreeliving.com/')
    .replace(/^http:\/\/www\./, 'https://www.')
    .replace(/\/$/, '')
}

function decodeEntities(str) {
  return str
    // Named entities
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/&lsquo;/g, '\u2018')
    .replace(/&rsquo;/g, '\u2019')
    .replace(/&ldquo;/g, '\u201C')
    .replace(/&rdquo;/g, '\u201D')
    .replace(/&hellip;/g, '…')
    .replace(/&trade;/g, '™')
    .replace(/&reg;/g, '®')
    .replace(/&copy;/g, '©')
    // Numeric decimal entities like &#8217; → '
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(parseInt(n)))
    // Numeric hex entities like &#x2019; → '
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/\s+/g, ' ')
    .trim()
}

function htmlToLexical(html) {
  html = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')

  let content = html
  for (const pat of [
    /<div[^>]*class="[^"]*entry-content[^"]*"[^>]*>([\s\S]{200,}?)<\/div>/i,
    /<div[^>]*class="[^"]*post-content[^"]*"[^>]*>([\s\S]{200,}?)<\/div>/i,
    /<div[^>]*class="[^"]*article-content[^"]*"[^>]*>([\s\S]{200,}?)<\/div>/i,
    /<article[^>]*>([\s\S]{200,}?)<\/article>/i,
  ]) {
    const m = html.match(pat)
    if (m) { content = m[1]; break }
  }

  const SKIP = /want first access|free e-newsletter|sign up for our|advertisement|editor.s picks|most popular recipes|subscribe to our|about our experts/i

  const nodes = []
  const re = /<(h[1-6]|p|li|blockquote)[^>]*>([\s\S]*?)<\/\1>/gi
  let m
  while ((m = re.exec(content)) !== null) {
    const tag = m[1].toLowerCase()
    const text = decodeEntities(m[2].replace(/<[^>]+>/g, ' '))
    if (!text || text.length < 8 || SKIP.test(text)) continue

    if (tag === 'p') nodes.push({ type: 'paragraph', version: 1, children: [{ text }] })
    else if (/^h[1-6]$/.test(tag)) nodes.push({ type: 'heading', tag: parseInt(tag[1]) <= 2 ? 'h2' : tag[1] === '3' ? 'h3' : 'h4', version: 1, children: [{ text }] })
    else if (tag === 'li') nodes.push({ type: 'listitem', version: 1, value: 1, children: [{ text }] })
    else if (tag === 'blockquote') nodes.push({ type: 'quote', version: 1, children: [{ text }] })
  }

  const grouped = []
  let i = 0
  while (i < nodes.length) {
    if (nodes[i].type === 'listitem') {
      const items = []
      while (i < nodes.length && nodes[i].type === 'listitem') {
        items.push({ ...nodes[i], value: items.length + 1 })
        i++
      }
      grouped.push({ type: 'list', listType: 'bullet', version: 1, start: 1, children: items })
    } else { grouped.push(nodes[i]); i++ }
  }

  if (grouped.length < 2) return null
  return { root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr', children: grouped } }
}

async function api(method, path, body, h) {
  const r = await fetch(`${BASE}${path}`, { method, headers: h, ...(body ? { body: JSON.stringify(body) } : {}) })
  try { return { status: r.status, data: await r.json() } } catch { return { status: r.status, data: {} } }
}

async function fetchWayback(rawUrl) {
  const url = cleanUrl(rawUrl)
  try {
    const cdx = `https://web.archive.org/cdx/search/cdx?url=${encodeURIComponent(url)}&output=json&limit=1&fl=timestamp&filter=statuscode:200&from=20210101&to=20240101&fastLatest=true`
    const cdxRes = await fetch(cdx, { signal: AbortSignal.timeout(10000) })
    const cdxData = await cdxRes.json()
    if (!Array.isArray(cdxData) || cdxData.length < 2) return null

    const snapUrl = `https://web.archive.org/web/${cdxData[1][0]}/${url}`
    await sleep(DELAY)
    const res = await fetch(snapUrl, {
      signal: AbortSignal.timeout(20000),
      headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36' }
    })
    if (!res.ok) return null
    return await res.text()
  } catch { return null }
}

// ── Main ──────────────────────────────────────────────────────────────────────
console.log('🔄  Full re-scrape from Wayback Machine\n')

const login = await api('POST', '/users/login', { email: EMAIL, password: PASSWORD }, { 'Content-Type': 'application/json' })
if (!login.data?.token) { console.error('❌ Login failed'); process.exit(1) }
const h = { 'Authorization': `Bearer ${login.data.token}`, 'Content-Type': 'application/json' }
console.log('✓ Logged in\n')

console.log('Loading gfl_data.json...')
const gfl = JSON.parse(fs.readFileSync('./gfl_data.json', 'utf8'))
const urlMap = {}
for (const a of gfl.articles) {
  if (!isArchivable(a.url) || !a.title) continue
  const slug = a.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 80)
  urlMap[slug] = a.url
}
console.log(`✓ ${Object.keys(urlMap).length} archivable URLs mapped\n`)

console.log('Fetching all Payload records...')
const records = []
for (const col of ['recipes', 'articles']) {
  let page = 1
  while (true) {
    const r = await api('GET', `/${col}?limit=100&page=${page}&depth=0`, null, h)
    for (const doc of (r.data.docs || [])) {
      const sourceUrl = urlMap[doc.slug]
      if (sourceUrl) records.push({ ...doc, _col: col, _url: sourceUrl })
    }
    if (!r.data.hasNextPage) break
    page++
  }
}
console.log(`✓ ${records.length} records with archivable URLs to process\n`)
console.log(`Estimated time: ~${Math.round(records.length * DELAY / 60000)} minutes\n`)

let updated = 0, failed = 0, skipped = 0

for (let i = 0; i < records.length; i++) {
  const rec = records[i]
  process.stdout.write(`\r  ${i + 1}/${records.length} — ✓${updated} ✗${failed} ~${skipped}   `)

  const html = await fetchWayback(rec._url)
  if (!html) { failed++; continue }

  const lexical = htmlToLexical(html)
  if (!lexical) { skipped++; continue }

  const existingCount = rec.content?.root?.children?.length || 0
  const newCount = lexical.root.children.length
  const hasHeadings = lexical.root.children.some(n => n.type === 'heading')
  const hasList = lexical.root.children.some(n => n.type === 'list')

  if (newCount <= existingCount && !hasHeadings && !hasList) { skipped++; continue }

  const upd = await api('PATCH', `/${rec._col}/${rec.id}`, { content: lexical }, h)
  if (upd.status === 200) updated++
  else failed++

  if ((i + 1) % 100 === 0) {
    console.log(`\n  checkpoint ${i + 1}/${records.length}: updated=${updated} failed=${failed} skipped=${skipped}`)
  }
}

console.log(`\n\n🎉  COMPLETE — updated: ${updated}, failed: ${failed}, skipped: ${skipped}`)
