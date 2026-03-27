#!/usr/bin/env node
/**
 * All-in-one: fix categories + clean authors
 * Run: node scripts/setup-all.mjs
 * Requires: npm run dev running in another terminal
 */

const BASE = 'http://localhost:3000/api/payload-api'
const EMAIL = 'admin@glutenfreeliving.com'
const PASSWORD = 'ChangeMe123!'
const sleep = ms => new Promise(r => setTimeout(r, ms))

async function api(method, path, body, h) {
  const r = await fetch(`${BASE}${path}`, {
    method, headers: h,
    ...(body ? {body: JSON.stringify(body)} : {})
  })
  try { return {status: r.status, data: await r.json()} }
  catch { return {status: r.status, data: {}} }
}

// ── 1. Login ────────────────────────────────────────────────────────────────
console.log('1/5  Logging in...')
const login = await api('POST', '/users/login', {email: EMAIL, password: PASSWORD}, {'Content-Type':'application/json'})
if (!login.data?.token) { console.error('❌ Login failed'); process.exit(1) }
const h = {'Authorization': `Bearer ${login.data.token}`, 'Content-Type': 'application/json'}
console.log('     ✓ Logged in\n')

// ── 2. Delete old junk categories ───────────────────────────────────────────
console.log('2/5  Deleting old categories...')
let page = 1, oldCats = []
while (true) {
  const r = await api('GET', `/categories?limit=100&page=${page}`, null, h)
  oldCats = [...oldCats, ...(r.data.docs || [])]
  if (!r.data.hasNextPage) break
  page++
}
let delCats = 0
for (const c of oldCats) {
  const r = await api('DELETE', `/categories/${c.id}`, null, h)
  if (r.status === 200) delCats++
  await sleep(20)
}
console.log(`     ✓ Deleted ${delCats}/${oldCats.length} old categories\n`)

// ── 3. Create real categories ────────────────────────────────────────────────
console.log('3/5  Creating proper categories...')
const CATS = [
  {name:'Breakfast',          slug:'breakfast'},
  {name:'Lunch',              slug:'lunch'},
  {name:'Dinner',             slug:'dinner'},
  {name:'Desserts & Sweets',  slug:'desserts'},
  {name:'Snacks & Appetizers',slug:'snacks'},
  {name:'Breads & Baking',    slug:'breads-baking'},
  {name:'Soups & Salads',     slug:'soups-salads'},
  {name:'Drinks & Smoothies', slug:'drinks-smoothies'},
  {name:'Pasta & Noodles',    slug:'pasta-noodles'},
  {name:'Meat & Poultry',     slug:'meat-poultry'},
  {name:'Seafood',            slug:'seafood'},
  {name:'Vegetarian',         slug:'vegetarian'},
  {name:'Vegan',              slug:'vegan'},
  {name:'Dairy Free',         slug:'dairy-free'},
  {name:'Celiac Disease',     slug:'celiac-disease'},
  {name:'Nutrition & Diet',   slug:'nutrition-diet'},
  {name:'Product Reviews',    slug:'product-reviews'},
  {name:'Eating Out',         slug:'eating-out'},
  {name:'Shopping Guide',     slug:'shopping-guide'},
  {name:'News',               slug:'news'},
]
const catMap = {}
for (const cat of CATS) {
  const r = await api('POST', '/categories', {name: cat.name, slug: cat.slug}, h)
  const id = r.data.doc?.id || r.data.id
  if (id) { catMap[cat.slug] = id; process.stdout.write('.') }
  await sleep(30)
}
console.log(`\n     ✓ Created ${Object.keys(catMap).length} categories\n`)

// ── 4. Re-assign recipes ─────────────────────────────────────────────────────
function guessSlug(title, desc) {
  const t = `${title} ${desc||''}`.toLowerCase()
  if (/(breakfast|pancake|waffle|muffin|french toast|granola|overnight oats|frittata|omelette)/.test(t)) return 'breakfast'
  if (/(soup|salad|slaw|gazpacho|bisque|chowder|minestrone)/.test(t)) return 'soups-salads'
  if (/(cake|cookie|brownie|pie|tart|pudding|ice cream|fudge|truffle|candy|frosting|cupcake|cheesecake|macaroon|biscotti|praline|mousse|creme brule|panna cotta|donut|doughnut|sweet|dessert)/.test(t)) return 'desserts'
  if (/(bread|roll|biscuit|bun|loaf|scone|bagel|cracker|baking|muffin|flour blend|quick bread)/.test(t) && !/(muffin tin|breakfast)/.test(t)) return 'breads-baking'
  if (/(pasta|noodle|spaghetti|penne|lasagna|mac |macaroni|fettuccine|linguine|rigatoni|gnocchi|orzo)/.test(t)) return 'pasta-noodles'
  if (/(snack|appetizer|dip|chip|popcorn|hummus|bite|bruschetta|crostini|finger food|canapé|nacho)/.test(t)) return 'snacks'
  if (/(smoothie|juice|drink|shake|beverage|lemonade|cocktail|mocktail|sangria|punch|spritz|agua)/.test(t)) return 'drinks-smoothies'
  if (/(salmon|shrimp|fish|tuna|crab|lobster|tilapia|cod|halibut|clam|mussel|scallop|prawn|seafood|anchovy|sardine)/.test(t)) return 'seafood'
  if (/(chicken|beef|pork|turkey|lamb|steak|burger|meatball|sausage|bacon|brisket|ribs|veal|venison|duck)/.test(t)) return 'meat-poultry'
  if (/\bvegan\b/.test(t)) return 'vegan'
  if (/(vegetarian|veggie)/.test(t) && !/(chicken|beef|pork|fish|meat|seafood|shrimp|turkey|lamb)/.test(t)) return 'vegetarian'
  if (/(sandwich|wrap|quesadilla|taco|burrito|fajita|pita|panini|sub |hoagie|lunch)/.test(t)) return 'lunch'
  if (/(celiac|coeliac|cross.contaminat|gluten.free diet|newly diagnosed|diagnosis)/.test(t)) return 'celiac-disease'
  if (/(nutrition|diet|health|supplement|vitamin|mineral|fiber|protein|calcium|iron|deficien)/.test(t)) return 'nutrition-diet'
  if (/(review|product|brand|rated|best buy|picks|recommends)/.test(t)) return 'product-reviews'
  if (/(restaurant|eating out|menu|dine|cafe|chain |franchise)/.test(t)) return 'eating-out'
  if (/(shopping|grocery|store|market|buy|label|ingredient|certified)/.test(t)) return 'shopping-guide'
  if (/(news|study|research|report|fda|usda|regulation|law|bill |study )/.test(t)) return 'news'
  return 'dinner'
}

console.log('4/5  Re-assigning recipe categories...')
let recPg = 1, recOk = 0, recTotal = 0
while (true) {
  const r = await api('GET', `/recipes?limit=100&page=${recPg}&depth=0`, null, h)
  recTotal = r.data.totalDocs
  for (const rec of (r.data.docs || [])) {
    const slug = guessSlug(rec.title, rec.description)
    const catId = catMap[slug]
    if (catId) {
      await api('PATCH', `/recipes/${rec.id}`, {category: catId}, h)
      recOk++
    }
    await sleep(20)
  }
  if (recPg % 5 === 0) process.stdout.write(`\r     ${Math.min(recPg*100,recTotal)}/${recTotal} recipes`)
  if (!r.data.hasNextPage) break
  recPg++
}
console.log(`\r     ✓ Re-assigned ${recOk}/${recTotal} recipes\n`)

// Re-assign articles
console.log('     Re-assigning article categories...')
let artPg = 1, artOk = 0, artTotal = 0
while (true) {
  const r = await api('GET', `/articles?limit=100&page=${artPg}&depth=0`, null, h)
  artTotal = r.data.totalDocs
  for (const art of (r.data.docs || [])) {
    const slug = guessSlug(art.title, art.excerpt)
    const catId = catMap[slug]
    if (catId) {
      await api('PATCH', `/articles/${art.id}`, {category: catId}, h)
      artOk++
    }
    await sleep(20)
  }
  if (!r.data.hasNextPage) break
  artPg++
}
console.log(`     ✓ Re-assigned ${artOk}/${artTotal} articles\n`)

// ── 5. Clean junk authors ────────────────────────────────────────────────────
console.log('5/5  Cleaning authors...')
let authPg = 1, allAuthors = []
while (true) {
  const r = await api('GET', `/authors?limit=100&page=${authPg}`, null, h)
  allAuthors = [...allAuthors, ...(r.data.docs || [])]
  if (!r.data.hasNextPage) break
  authPg++
}

function isJunk(name) {
  if (!name || name.length < 3 || name.length > 55) return true
  const n = name.toLowerCase()
  if (['skip to content','home','update on'].some(j => n.includes(j))) return true
  if (n.includes('http') || n.includes('www.') || n.includes('.com')) return true
  if (/^(the |an |a |how |why |what |when |where |which |who )/.test(n) && n.split(' ').length > 3) return true
  if (n.includes('?') || n.includes('!') || n.includes(':')) return true
  if (/^\d/.test(n)) return true
  if (n.includes('gluten') && n.split(' ').length > 4) return true
  return false
}

const goodAuthors = allAuthors.filter(a => !isJunk(a.name))
const junkAuthors = allAuthors.filter(a => isJunk(a.name))
const fallback = goodAuthors.find(a => a.name === 'Amy Ratner') || goodAuthors[0]
console.log(`     Good: ${goodAuthors.length}, Junk: ${junkAuthors.length}, Fallback: ${fallback?.name}`)

let authReassigned = 0, authDeleted = 0
for (const junk of junkAuthors) {
  // Re-assign their content to fallback author
  const [recs, arts] = await Promise.all([
    api('GET', `/recipes?where[author][equals]=${junk.id}&limit=50&depth=0`, null, h),
    api('GET', `/articles?where[author][equals]=${junk.id}&limit=50&depth=0`, null, h),
  ])
  for (const rec of (recs.data.docs || [])) {
    await api('PATCH', `/recipes/${rec.id}`, {author: fallback.id}, h)
    authReassigned++
    await sleep(15)
  }
  for (const art of (arts.data.docs || [])) {
    await api('PATCH', `/articles/${art.id}`, {author: fallback.id}, h)
    authReassigned++
    await sleep(15)
  }
  const dr = await api('DELETE', `/authors/${junk.id}`, null, h)
  if (dr.status === 200) authDeleted++
  await sleep(20)
}
console.log(`     ✓ Re-assigned ${authReassigned} items, deleted ${authDeleted} junk authors\n`)

console.log('🎉  ALL DONE')
console.log(`    Categories:      ${Object.keys(catMap).length} clean`)
console.log(`    Recipes updated: ${recOk}`)
console.log(`    Articles updated:${artOk}`)
console.log(`    Authors cleaned: ${authDeleted} removed, ${goodAuthors.length} remain`)
