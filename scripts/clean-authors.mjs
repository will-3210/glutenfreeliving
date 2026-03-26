#!/usr/bin/env node
/**
 * Clean up junk authors — removes clearly non-human entries
 * Usage: node scripts/clean-authors.mjs
 */

const BASE = 'http://localhost:3000/api/payload-api'
const EMAIL = 'admin@glutenfreeliving.com'
const PASSWORD = 'ChangeMe123!'

const sleep = (ms) => new Promise(r => setTimeout(r, ms))

async function api(method, path, body, headers) {
  const r = await fetch(`${BASE}${path}`, {
    method, headers,
    ...(body ? { body: JSON.stringify(body) } : {})
  })
  const text = await r.text()
  try { return { status: r.status, data: JSON.parse(text) } }
  catch { return { status: r.status, data: {} } }
}

// These patterns indicate it's NOT a real person's name
function isJunkAuthor(name) {
  if (!name) return true
  const n = name.toLowerCase()
  // Too short or too long
  if (name.length < 3 || name.length > 50) return true
  // Looks like an article title / sentence
  if (n.includes('gluten') && n.split(' ').length > 3) return true
  if (n.includes('http') || n.includes('www.') || n.includes('.com')) return true
  if (n.startsWith('a ') && n.split(' ').length > 3) return true
  if (/^(the |an |how |why |what |when |where |which |who )/.test(n)) return true
  if (n.includes('?') || n.includes('!') || n.includes(':')) return true
  if (/^\d/.test(n)) return true
  // Known junk
  const junk = [
    'skip to content', 'home', 'update on', 'calcium chews',
    'carb starved', 'should i', 'expo west', 'expo east',
  ]
  if (junk.some(j => n.includes(j))) return true
  return false
}

console.log('🧹 Cleaning Authors...\n')

// Login
const loginRes = await api('POST', '/users/login', { email: EMAIL, password: PASSWORD }, { 'Content-Type': 'application/json' })
if (!loginRes.data?.token) { console.error('❌ Login failed'); process.exit(1) }
const h = { 'Authorization': `Bearer ${loginRes.data.token}`, 'Content-Type': 'application/json' }
console.log('✓ Logged in\n')

// Fetch all authors
let allAuthors = []
let page = 1
while (true) {
  const r = await api('GET', `/authors?limit=100&page=${page}`, null, h)
  allAuthors = [...allAuthors, ...(r.data.docs || [])]
  if (!r.data.hasNextPage) break
  page++
}
console.log(`Found ${allAuthors.length} authors\n`)

// Separate good vs junk
const goodAuthors = allAuthors.filter(a => !isJunkAuthor(a.name))
const junkAuthors = allAuthors.filter(a => isJunkAuthor(a.name))

console.log(`Good authors: ${goodAuthors.length}`)
console.log(`Junk authors to delete: ${junkAuthors.length}`)
console.log('Junk sample:', junkAuthors.slice(0, 10).map(a => a.name))
console.log()

// Find fallback author (use Amy Ratner or first good author)
const fallbackAuthor = goodAuthors.find(a => a.name === 'Amy Ratner') || goodAuthors[0]
console.log(`Fallback author: ${fallbackAuthor?.name} (${fallbackAuthor?.id})\n`)

if (!fallbackAuthor) {
  console.error('No fallback author found!')
  process.exit(1)
}

// Re-assign content from junk authors to fallback, then delete junk authors
console.log('Re-assigning content from junk authors...')
let reassigned = 0

for (const junk of junkAuthors) {
  // Find recipes by this author
  const recRes = await api('GET', `/recipes?where[author][equals]=${junk.id}&limit=100&depth=0`, null, h)
  for (const rec of recRes.data.docs || []) {
    await api('PATCH', `/recipes/${rec.id}`, { author: fallbackAuthor.id }, h)
    reassigned++
    await sleep(15)
  }
  
  // Find articles by this author
  const artRes = await api('GET', `/articles?where[author][equals]=${junk.id}&limit=100&depth=0`, null, h)
  for (const art of artRes.data.docs || []) {
    await api('PATCH', `/articles/${art.id}`, { author: fallbackAuthor.id }, h)
    reassigned++
    await sleep(15)
  }
  
  await sleep(20)
}
console.log(`✓ Re-assigned ${reassigned} items\n`)

// Delete junk authors
console.log(`Deleting ${junkAuthors.length} junk authors...`)
let deleted = 0
for (const junk of junkAuthors) {
  const r = await api('DELETE', `/authors/${junk.id}`, null, h)
  if (r.status === 200) deleted++
  await sleep(20)
}
console.log(`✓ Deleted ${deleted} junk authors\n`)

console.log('🎉 AUTHORS CLEANED')
console.log(`   Real authors remaining: ${goodAuthors.length}`)
console.log(`   Junk authors deleted: ${deleted}`)
