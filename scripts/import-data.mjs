#!/usr/bin/env node
/**
 * GlutenFreeLiving Data Import Script
 * Usage: node scripts/import-data.mjs /path/to/gfl_data.json
 * Make sure `npm run dev` is running first.
 */

import fs from 'fs'

const BASE = 'http://localhost:3000/api/payload-api'
const EMAIL = 'admin@glutenfreeliving.com'
const PASSWORD = 'ChangeMe123!'
const DATA_FILE = process.argv[2] || './gfl_data.json'

// ── helpers ──────────────────────────────────────────────────────────────────
const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 80)

const isCleanAuthor = (a) => {
  if (!a || a.length > 60) return false
  if (['Skip to content', 'Home'].includes(a)) return false
  return !['http', 'www.', '.com', 'click'].some(x => a.toLowerCase().includes(x))
}

const isCleanCategory = (c) => {
  if (!c || c.trim().length < 3 || c.length > 50) return false
  return !['http', '.com', 'click', 'subscribe', 'newsletter'].some(x => c.toLowerCase().includes(x))
}

const isCleanIngredient = (i) => {
  if (!i || i.length > 120) return false
  if (i.includes(':') && i.toLowerCase().includes('http')) return false
  return i.split(' ').length <= 20
}

const bodyToLexical = (paras) => {
  const children = (paras || [])
    .filter(p => p && p.trim())
    .map(p => ({ type: 'paragraph', children: [{ text: p.trim() }], version: 1 }))
  if (!children.length) children.push({ type: 'paragraph', children: [{ text: '' }], version: 1 })
  return { root: { type: 'root', children, direction: 'ltr', format: '', indent: 0, version: 1 } }
}

const parseDate = (d) => {
  if (!d) return null
  try {
    const m1 = d.trim().match(/^(\w+)\s+(\d+),\s+(\d{4})$/)
    if (m1) return new Date(`${m1[1]} ${m1[2]}, ${m1[3]}`).toISOString()
    const m2 = d.trim().match(/^(\w+)\s+(\d{4})$/)
    if (m2) return new Date(`${m2[1]} 1, ${m2[2]}`).toISOString()
  } catch {}
  return null
}

// Convert flat ingredient strings into Payload's array structure
const buildIngredients = (rawIngs) => {
  if (!rawIngs || !rawIngs.length) return []
  return [{
    section: '',
    items: rawIngs.map(raw => {
      // Try to parse "1 cup flour" -> {amount: "1", unit: "cup", ingredient: "flour"}
      const m = raw.match(/^([\d¼½¾⅓⅔⅛⅜⅝⅞\s\/\-\.]+)\s+(tsp|tbsp|teaspoon|tablespoon|cup|oz|lb|g|kg|ml|l|pound|ounce|pinch|dash|clove|slice|can|pkg|package|bunch|sprig|drop|handful|piece|stick|sheet|head|ear|stalk|rib|strip)s?\s+(.+)$/i)
      if (m) return { amount: m[1].trim(), unit: m[2].trim(), ingredient: m[3].trim(), notes: '' }
      // Try "2 eggs" -> {amount: "2", ingredient: "eggs"}  
      const m2 = raw.match(/^([\d¼½¾⅓⅔⅛⅜⅝⅞\s\/\.]+)\s+(.+)$/)
      if (m2 && m2[1].trim().length < 8) return { amount: m2[1].trim(), unit: '', ingredient: m2[2].trim(), notes: '' }
      return { amount: '', unit: '', ingredient: raw.trim(), notes: '' }
    })
  }]
}

// Convert step strings into Payload's instructions array
const buildInstructions = (steps) => {
  if (!steps || !steps.length) return []
  return steps
    .filter(s => s && s.trim().length > 5)
    .map(s => ({ step: s.trim(), tip: '' }))
}

const sleep = (ms) => new Promise(r => setTimeout(r, ms))

async function apiPost(path, body, headers) {
  const r = await fetch(`${BASE}${path}`, {
    method: 'POST', headers, body: JSON.stringify(body)
  })
  const text = await r.text()
  try { return { status: r.status, data: JSON.parse(text) } }
  catch { return { status: r.status, data: {}, raw: text.slice(0, 200) } }
}

async function apiGet(path, headers) {
  const r = await fetch(`${BASE}${path}`, { headers })
  const text = await r.text()
  try { return JSON.parse(text) } catch { return {} }
}

// ── main ─────────────────────────────────────────────────────────────────────
console.log('🚀 GlutenFreeLiving Import Starting...\n')

// Health check
try {
  const check = await fetch(`${BASE}/users/me`)
  if (!check.ok && check.status !== 401) throw new Error(`status ${check.status}`)
  console.log('✓ Server responding\n')
} catch (e) {
  console.error(`❌ Cannot reach ${BASE} — is npm run dev running?\n${e.message}`)
  process.exit(1)
}

// Login
console.log('Logging in...')
const loginRes = await apiPost('/users/login', { email: EMAIL, password: PASSWORD }, { 'Content-Type': 'application/json' })
if (!loginRes.data?.token) {
  console.error('❌ Login failed:', JSON.stringify(loginRes))
  process.exit(1)
}
const h = { 'Authorization': `Bearer ${loginRes.data.token}`, 'Content-Type': 'application/json' }
console.log('✓ Logged in\n')

// Load data
console.log(`Loading ${DATA_FILE}...`)
if (!fs.existsSync(DATA_FILE)) { console.error(`❌ File not found: ${DATA_FILE}`); process.exit(1) }
const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'))
const articles = data.articles
console.log(`✓ Loaded ${articles.length} total items\n`)

// Filter quality content
for (const a of articles) {
  a._cats = (a.categories || []).filter(isCleanCategory).map(c => c.trim())
  a._ings = (a.ingredients || []).filter(isCleanIngredient)
  a._steps = (a.steps || []).filter(s => s && s.trim().length > 5)
}

const goodRecipes = articles.filter(a =>
  a.is_recipe && a.title?.length > 4 && (a.body_paras || []).length >= 1
)
const goodArticles = articles.filter(a =>
  !a.is_recipe && a.title?.length > 4 &&
  (a.body_paras || []).length >= 3 && isCleanAuthor(a.author)
)
console.log(`✓ Filtered: ${goodRecipes.length} recipes, ${goodArticles.length} articles\n`)

// Collect unique categories & authors
const allCats = new Set()
const allAuthorNames = new Set()
for (const a of [...goodRecipes, ...goodArticles]) {
  a._cats.forEach(c => allCats.add(c))
  if (isCleanAuthor(a.author)) allAuthorNames.add(a.author)
}
const realCats = [...allCats].filter(c => c.length > 2 && !/^\d/.test(c) && c.split(' ').length < 5).sort().slice(0, 100)
const realAuthors = [...allAuthorNames].sort().slice(0, 80)
console.log(`✓ ${realCats.length} categories, ${realAuthors.length} authors to create\n`)

// ── Create categories ─────────────────────────────────────────────────────────
console.log(`Creating ${realCats.length} categories...`)
const catIdMap = {}
for (let i = 0; i < realCats.length; i++) {
  const cat = realCats[i]
  const s = slug(cat)
  const res = await apiPost('/categories', { name: cat, slug: s }, h)
  if (res.status === 201 || res.status === 200) {
    catIdMap[cat] = res.data.doc?.id || res.data.id
  } else {
    const ex = await apiGet(`/categories?where[slug][equals]=${encodeURIComponent(s)}&limit=1`, h)
    if (ex.docs?.[0]) catIdMap[cat] = ex.docs[0].id
  }
  if ((i + 1) % 20 === 0) console.log(`  ${i + 1}/${realCats.length}`)
  await sleep(30)
}
console.log(`✓ ${Object.keys(catIdMap).length} categories ready\n`)

// ── Create authors ─────────────────────────────────────────────────────────────
console.log(`Creating ${realAuthors.length} authors...`)
const authorIdMap = {}
for (let i = 0; i < realAuthors.length; i++) {
  const name = realAuthors[i]
  const s = slug(name)
  const res = await apiPost('/authors', { name, slug: s }, h)
  if (res.status === 201 || res.status === 200) {
    authorIdMap[name] = res.data.doc?.id || res.data.id
  } else {
    const ex = await apiGet(`/authors?where[slug][equals]=${encodeURIComponent(s)}&limit=1`, h)
    if (ex.docs?.[0]) authorIdMap[name] = ex.docs[0].id
  }
  if ((i + 1) % 20 === 0) console.log(`  ${i + 1}/${realAuthors.length}`)
  await sleep(30)
}
console.log(`✓ ${Object.keys(authorIdMap).length} authors ready\n`)

// Get fallback category and author IDs
const fallbackCatRes = await apiGet('/categories?limit=1', h)
const fallbackCatId = fallbackCatRes.docs?.[0]?.id
const fallbackAuthorRes = await apiGet('/authors?limit=1', h)
const fallbackAuthorId = fallbackAuthorRes.docs?.[0]?.id

if (!fallbackCatId || !fallbackAuthorId) {
  console.error('❌ No categories or authors found — cannot proceed')
  process.exit(1)
}
console.log(`✓ Fallback category: ${fallbackCatId}, author: ${fallbackAuthorId}\n`)

// ── Import recipes ─────────────────────────────────────────────────────────────
console.log(`Importing ${goodRecipes.length} recipes...`)
let recipeOk = 0, recipeFail = 0
const usedSlugs = new Set()

for (let i = 0; i < goodRecipes.length; i++) {
  const rec = goodRecipes[i]
  let s = slug(rec.title); let n = 1
  while (usedSlugs.has(s)) { s = `${slug(rec.title)}-${n++}` }
  usedSlugs.add(s)

  const catId = rec._cats.map(c => catIdMap[c]).find(Boolean) || fallbackCatId
  const authorId = (isCleanAuthor(rec.author) && authorIdMap[rec.author]) || fallbackAuthorId
  const description = (rec.excerpt || rec.meta_desc || '').slice(0, 500) || rec.title

  const payload = {
    title: rec.title,
    slug: s,
    description,                          // ← correct field name
    content: bodyToLexical(rec.body_paras),
    category: catId,                      // ← required
    author: authorId,                     // ← required
    _status: 'published',
    ingredients: buildIngredients(rec._ings),
    instructions: buildInstructions(rec._steps),
  }
  const pub = parseDate(rec.date)
  if (pub) payload.publishedAt = pub

  const res = await apiPost('/recipes', payload, h)
  if (res.status === 201 || res.status === 200) {
    recipeOk++
  } else {
    recipeFail++
    if (recipeFail <= 3) console.log(`  ✗ ${rec.title}: ${JSON.stringify(res.data).slice(0, 150)}`)
  }

  if ((i + 1) % 100 === 0) console.log(`  ${i + 1}/${goodRecipes.length} — ✓${recipeOk} ✗${recipeFail}`)
  await sleep(50)
}
console.log(`✓ Recipes: ${recipeOk} imported, ${recipeFail} failed\n`)

// ── Import articles ────────────────────────────────────────────────────────────
// Check Articles collection field name too
const articleTest = await apiPost('/articles', {
  title: '__test__', slug: '__test__', excerpt: 'test',
  content: bodyToLexical(['test']), _status: 'draft'
}, h)
const articleExcerptField = articleTest.data?.errors?.[0]?.data?.errors?.find(
  e => e.message?.includes('required')
)?.label?.toLowerCase().includes('description') ? 'description' : 'excerpt'
// Clean up test doc if it was created
if (articleTest.status === 201) {
  const id = articleTest.data?.doc?.id
  if (id) await fetch(`${BASE}/articles/${id}`, { method: 'DELETE', headers: h })
}

console.log(`Importing ${goodArticles.length} articles (using field: ${articleExcerptField})...`)
let artOk = 0, artFail = 0
const usedSlugsArt = new Set()

for (let i = 0; i < goodArticles.length; i++) {
  const art = goodArticles[i]
  let s = slug(art.title); let n = 1
  while (usedSlugsArt.has(s)) { s = `${slug(art.title)}-${n++}` }
  usedSlugsArt.add(s)

  const catId = art._cats.map(c => catIdMap[c]).find(Boolean) || fallbackCatId
  const authorId = (isCleanAuthor(art.author) && authorIdMap[art.author]) || fallbackAuthorId
  const excerptText = (art.excerpt || art.meta_desc || art.title).slice(0, 500)

  const payload = {
    title: art.title,
    slug: s,
    [articleExcerptField]: excerptText,
    content: bodyToLexical(art.body_paras),
    category: catId,
    author: authorId,
    _status: 'published',
  }
  const pub = parseDate(art.date)
  if (pub) payload.publishedAt = pub

  const res = await apiPost('/articles', payload, h)
  if (res.status === 201 || res.status === 200) {
    artOk++
  } else {
    artFail++
    if (artFail <= 3) console.log(`  ✗ ${art.title}: ${JSON.stringify(res.data).slice(0, 150)}`)
  }

  if ((i + 1) % 100 === 0) console.log(`  ${i + 1}/${goodArticles.length} — ✓${artOk} ✗${artFail}`)
  await sleep(50)
}
console.log(`✓ Articles: ${artOk} imported, ${artFail} failed\n`)

console.log('🎉 IMPORT COMPLETE')
console.log(`   Categories: ${Object.keys(catIdMap).length}`)
console.log(`   Authors:    ${Object.keys(authorIdMap).length}`)
console.log(`   Recipes:    ${recipeOk}`)
console.log(`   Articles:   ${artOk}`)
