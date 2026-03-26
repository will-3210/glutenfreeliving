#!/usr/bin/env node
/**
 * Fix categories — delete scraped junk, create proper ones, re-assign content
 * Usage: node scripts/fix-categories.mjs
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

// Real gluten-free site categories
const REAL_CATEGORIES = [
  { name: 'Breakfast', slug: 'breakfast' },
  { name: 'Lunch', slug: 'lunch' },
  { name: 'Dinner', slug: 'dinner' },
  { name: 'Desserts & Sweets', slug: 'desserts' },
  { name: 'Snacks & Appetizers', slug: 'snacks' },
  { name: 'Breads & Baking', slug: 'breads-baking' },
  { name: 'Soups & Salads', slug: 'soups-salads' },
  { name: 'Drinks & Smoothies', slug: 'drinks-smoothies' },
  { name: 'Pasta & Noodles', slug: 'pasta-noodles' },
  { name: 'Meat & Poultry', slug: 'meat-poultry' },
  { name: 'Seafood', slug: 'seafood' },
  { name: 'Vegetarian', slug: 'vegetarian' },
  { name: 'Vegan', slug: 'vegan' },
  { name: 'Dairy Free', slug: 'dairy-free' },
  { name: 'Celiac Disease', slug: 'celiac-disease' },
  { name: 'Nutrition & Diet', slug: 'nutrition-diet' },
  { name: 'Product Reviews', slug: 'product-reviews' },
  { name: 'Eating Out', slug: 'eating-out' },
  { name: 'Shopping Guide', slug: 'shopping-guide' },
  { name: 'News', slug: 'news' },
]

console.log('🔧 Fixing Categories...\n')

// Login
const loginRes = await api('POST', '/users/login', { email: EMAIL, password: PASSWORD }, { 'Content-Type': 'application/json' })
if (!loginRes.data?.token) { console.error('❌ Login failed'); process.exit(1) }
const h = { 'Authorization': `Bearer ${loginRes.data.token}`, 'Content-Type': 'application/json' }
console.log('✓ Logged in\n')

// Get all existing categories
console.log('Fetching all existing categories...')
let allCats = []
let catPage = 1
while (true) {
  const r = await api('GET', `/categories?limit=100&page=${catPage}`, null, h)
  allCats = [...allCats, ...r.data.docs]
  if (!r.data.hasNextPage) break
  catPage++
}
console.log(`✓ Found ${allCats.length} existing categories\n`)

// Delete all existing categories
console.log(`Deleting ${allCats.length} junk categories...`)
let deleted = 0
for (const cat of allCats) {
  const r = await api('DELETE', `/categories/${cat.id}`, null, h)
  if (r.status === 200) deleted++
  await sleep(20)
}
console.log(`✓ Deleted ${deleted} categories\n`)

// Create real categories
console.log(`Creating ${REAL_CATEGORIES.length} proper categories...`)
const catIdMap = {}
for (const cat of REAL_CATEGORIES) {
  const r = await api('POST', '/categories', { name: cat.name, slug: cat.slug }, h)
  if (r.status === 201 || r.status === 200) {
    catIdMap[cat.slug] = r.data.doc?.id || r.data.id
    console.log(`  ✓ ${cat.name}`)
  }
  await sleep(30)
}
console.log(`\n✓ Created ${Object.keys(catIdMap).length} categories\n`)

// Now re-assign categories to recipes based on keywords in title/description
console.log('Re-assigning recipe categories based on content...')

function guessCategorySlug(title, description) {
  const text = `${title} ${description || ''}`.toLowerCase()
  if (/(breakfast|pancake|waffle|muffin|egg|omelette|french toast|granola|overnight oats)/.test(text)) return 'breakfast'
  if (/(soup|salad|slaw|gazpacho|bisque|chowder|stew)/.test(text)) return 'soups-salads'
  if (/(dessert|cake|cookie|brownie|pie|tart|pudding|ice cream|chocolate|sweet|candy|frosting|cupcake|cheesecake)/.test(text)) return 'desserts'
  if (/(bread|roll|biscuit|bun|loaf|scone|bagel|cracker|baking|flour)/.test(text)) return 'breads-baking'
  if (/(pasta|noodle|spaghetti|penne|lasagna|mac|macaroni|fettuccine)/.test(text)) return 'pasta-noodles'
  if (/(snack|appetizer|dip|chip|popcorn|hummus|bite|finger food)/.test(text)) return 'snacks'
  if (/(smoothie|juice|drink|shake|beverage|lemonade|tea|coffee|cocktail)/.test(text)) return 'drinks-smoothies'
  if (/(chicken|beef|pork|turkey|lamb|meat|steak|burger|meatball|sausage|bacon)/.test(text)) return 'meat-poultry'
  if (/(salmon|shrimp|fish|seafood|tuna|crab|lobster|clam|tilapia|cod)/.test(text)) return 'seafood'
  if (/(vegan|plant.based|tofu|tempeh|seitan)/.test(text)) return 'vegan'
  if (/(vegetarian|veggie|vegetables|plant)/.test(text) && !/(chicken|beef|pork|fish|meat|seafood)/.test(text)) return 'vegetarian'
  if (/(lunch|sandwich|wrap|quesadilla|taco|burrito)/.test(text)) return 'lunch'
  if (/(dinner|supper|entree|main course|main dish)/.test(text)) return 'dinner'
  if (/(celiac|gluten.free diet|diagnosis|cross.contaminat)/.test(text)) return 'celiac-disease'
  if (/(nutrition|diet|health|supplement|vitamin|mineral|protein)/.test(text)) return 'nutrition-diet'
  if (/(review|product|brand|rating|best)/.test(text)) return 'product-reviews'
  if (/(restaurant|eating out|menu|dine|cafe)/.test(text)) return 'eating-out'
  if (/(shopping|grocery|store|market|buy)/.test(text)) return 'shopping-guide'
  if (/(news|study|research|report|update)/.test(text)) return 'news'
  return 'dinner' // default
}

// Re-assign recipes
let recPage = 1, recUpdated = 0, recTotal = 0
while (true) {
  const r = await api('GET', `/recipes?limit=100&page=${recPage}&depth=0`, null, h)
  const recipes = r.data.docs || []
  recTotal = r.data.totalDocs
  
  for (const recipe of recipes) {
    const slug = guessCategorySlug(recipe.title, recipe.description)
    const catId = catIdMap[slug]
    if (catId) {
      await api('PATCH', `/recipes/${recipe.id}`, { category: catId }, h)
      recUpdated++
    }
    await sleep(20)
  }
  
  if (recPage % 5 === 0) console.log(`  Recipes: ${Math.min(recPage * 100, recTotal)}/${recTotal}`)
  if (!r.data.hasNextPage) break
  recPage++
}
console.log(`✓ Re-assigned ${recUpdated} recipes\n`)

// Re-assign articles
let artPage = 1, artUpdated = 0, artTotal = 0
while (true) {
  const r = await api('GET', `/articles?limit=100&page=${artPage}&depth=0`, null, h)
  const articles = r.data.docs || []
  artTotal = r.data.totalDocs

  for (const article of articles) {
    const slug = guessCategorySlug(article.title, article.excerpt)
    const catId = catIdMap[slug]
    if (catId) {
      await api('PATCH', `/articles/${article.id}`, { category: catId }, h)
      artUpdated++
    }
    await sleep(20)
  }

  if (artPage % 3 === 0) console.log(`  Articles: ${Math.min(artPage * 100, artTotal)}/${artTotal}`)
  if (!r.data.hasNextPage) break
  artPage++
}
console.log(`✓ Re-assigned ${artUpdated} articles\n`)

console.log('🎉 CATEGORIES FIXED')
console.log(`   Categories created: ${Object.keys(catIdMap).length}`)
console.log(`   Recipes re-assigned: ${recUpdated}`)
console.log(`   Articles re-assigned: ${artUpdated}`)
console.log('\nCategory IDs:')
Object.entries(catIdMap).forEach(([slug, id]) => console.log(`  ${slug}: ${id}`))
