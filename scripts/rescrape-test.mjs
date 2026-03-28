#!/usr/bin/env node
/**
 * TEST: Re-scrape 5 articles from Wayback Machine
 * Usage: node scripts/rescrape-test.mjs
 */

import fs from 'fs'

const BASE = 'http://localhost:3000/api/payload-api'
const EMAIL = 'admin@glutenfreeliving.com'
const PASSWORD = 'ChangeMe123!'
const sleep = ms => new Promise(r => setTimeout(r, ms))

// Only these URL path patterns are reliably in the Wayback Machine
function isArchivable(url) {
  if (!url) return false
  // Must be a proper section URL, not an old dated blog post
  if (/\/\d{4}\/\d{2}\/\d{2}\//.test(url)) return false
  return /\/(gluten-free-foods|gluten-free-recipes|gluten-free-lifestyle|gluten-free|recipes|news|lifestyle)\//i.test(url)
}

function cleanUrl(raw) {
  return raw
    .replace(/^http:\/\/www\.glutenfreeliving\.com:80\//, 'https://www.glutenfreeliving.com/')
    .replace(/^http:\/\/www\./, 'https://www.')
    .replace(/\/$/, '')
}

function htmlToLexical(html) {
  html = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')

  // Try multiple content selectors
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
    const text = m[2]
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ').trim()

    if (!text || text.length < 8 || SKIP.test(text)) continue

    if (tag === 'p') nodes.push({ type: 'paragraph', version: 1, children: [{ text }] })
    else if (/^h[1-6]$/.test(tag)) nodes.push({ type: 'heading', tag: parseInt(tag[1]) <= 2 ? 'h2' : tag[1] === '3' ? 'h3' : 'h4', version: 1, children: [{ text }] })
    else if (tag === 'li') nodes.push({ type: 'listitem', version: 1, value: 1, children: [{ text }] })
    else if (tag === 'blockquote') nodes.push({ type: 'quote', version: 1, children: [{ text }] })
  }

  // Group listitems into lists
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
    if (!Array.isArray(cdxData) || cdxData.length < 2) { console.log('    No snapshot in Wayback'); return null }

    const ts = cdxData[1][0]
    const snapUrl = `https://web.archive.org/web/${ts}/${url}`
    console.log(`    Snapshot: ${snapUrl.slice(36, 100)}`)
    await sleep(1500)

    const res = await fetch(snapUrl, {
      signal: AbortSignal.timeout(20000),
      headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36' }
    })
    if (!res.ok) { console.log(`    HTTP ${res.status}`); return null }
    return await res.text()
  } catch (e) { console.log(`    Error: ${e.message}`); return null }
}

// ── Login ─────────────────────────────────────────────────────────────────────
const login = await api('POST', '/users/login', { email: EMAIL, password: PASSWORD }, { 'Content-Type': 'application/json' })
if (!login.data?.token) { console.error('❌ Login failed'); process.exit(1) }
const h = { 'Authorization': `Bearer ${login.data.token}`, 'Content-Type': 'application/json' }
console.log('✓ Logged in\n')

// ── Pick 5 archivable test articles ──────────────────────────────────────────
const gfl = JSON.parse(fs.readFileSync('./gfl_data.json', 'utf8'))

const testCandidates = gfl.articles
  .filter(a => isArchivable(a.url) && (a.body_paras?.length || 0) >= 6)
  .sort((a, b) => (b.body_paras?.length || 0) - (a.body_paras?.length || 0))
  .slice(0, 5)

console.log(`🧪 Testing on ${testCandidates.length} archivable articles:\n`)
console.log('URLs to test:')
testCandidates.forEach(a => console.log(`  ${a.url}`))
console.log()

let ok = 0, fail = 0
for (const art of testCandidates) {
  console.log(`\n📄 "${art.title}"`)
  console.log(`   Paras in source: ${art.body_paras?.length}`)

  const html = await fetchWayback(art.url)
  if (!html) { fail++; continue }

  const lexical = htmlToLexical(html)
  if (!lexical) { console.log('   ❌ Could not extract content'); fail++; continue }

  const count = lexical.root.children.length
  console.log(`   ✓ Extracted ${count} nodes (${lexical.root.children.map(n => n.type + (n.tag ? `(${n.tag})` : '')).join(', ').slice(0, 100)})`)

  // Find the record in Payload
  const slug = art.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 80)
  const col = art.is_recipe ? 'recipes' : 'articles'
  const found = await api('GET', `/${col}?where[slug][equals]=${encodeURIComponent(slug)}&limit=1&depth=0`, null, h)
  const doc = found.data.docs?.[0]
  if (!doc) { console.log(`   ⚠️  Not in Payload (slug: ${slug})`); fail++; continue }

  const upd = await api('PATCH', `/${col}/${doc.id}`, { content: lexical }, h)
  if (upd.status === 200) {
    console.log(`   ✅ Updated! Visit: http://localhost:3000/${col}/${doc.slug}`)
    ok++
  } else {
    console.log(`   ❌ Update failed: ${upd.status}`)
    fail++
  }
}

console.log(`\n── Result: ${ok} updated, ${fail} failed ──`)
if (ok > 0) {
  console.log('\nCheck those pages in your browser, then run the full re-scrape:')
  console.log('  node scripts/rescrape-content.mjs')
}
