/**
 * Seed script using Supabase REST API directly — avoids Payload's broken
 * loadEnv on Node 25. Run with: npm run seed
 */
import * as dotenv from 'dotenv'
import * as path from 'path'
import { fileURLToPath } from 'url'
import { createClient } from '@supabase/supabase-js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.resolve(__dirname, '../.env.local') })

const PAYLOAD_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
const EMAIL = 'admin@glutenfreeliving.com'
const PASSWORD = 'ChangeMe123!'

async function api(endpoint: string, method = 'GET', body?: unknown) {
  const res = await fetch(`${PAYLOAD_URL}/api${endpoint}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  return res.json()
}

async function seed() {
  console.log('🌱 Starting seed via Payload REST API...')
  console.log(`   Connecting to: ${PAYLOAD_URL}`)

  // ── Login to get a token ─────────────────────────────────────────────────
  let token: string | undefined

  // First try to create admin user
  console.log('\n👤 Setting up admin user...')
  const loginAttempt = await api('/users/login', 'POST', { email: EMAIL, password: PASSWORD })
  if (loginAttempt.token) {
    token = loginAttempt.token
    console.log('  ✓ Admin user exists, logged in')
  } else {
    // Try creating the user first via the first-time setup
    const createRes = await api('/users', 'POST', {
      name: 'Admin',
      email: EMAIL,
      password: PASSWORD,
      role: 'admin',
    })
    if (createRes.doc) {
      console.log('  + Created admin user')
      const login = await api('/users/login', 'POST', { email: EMAIL, password: PASSWORD })
      token = login.token
    } else {
      console.error('  ✗ Could not create admin user:', createRes)
      console.log('\n⚠️  Make sure npm run dev is running on port 3000, then try again.')
      process.exit(1)
    }
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Authorization: `JWT ${token}`,
  }

  const authedApi = async (endpoint: string, method = 'GET', body?: unknown) => {
    const res = await fetch(`${PAYLOAD_URL}/api${endpoint}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    })
    return res.json()
  }

  // ── Categories ───────────────────────────────────────────────────────────
  const categories = [
    { name: 'Breakfast',          slug: 'breakfast',        type: 'recipes',  sortOrder: 1, featured: true },
    { name: 'Lunch & Dinner',     slug: 'lunch-dinner',     type: 'recipes',  sortOrder: 2, featured: true },
    { name: 'Snacks & Sides',     slug: 'snacks-sides',     type: 'recipes',  sortOrder: 3, featured: true },
    { name: 'Desserts',           slug: 'desserts',         type: 'recipes',  sortOrder: 4, featured: true },
    { name: 'Breads & Baking',    slug: 'breads-baking',    type: 'recipes',  sortOrder: 5, featured: true },
    { name: 'Soups & Salads',     slug: 'soups-salads',     type: 'recipes',  sortOrder: 6 },
    { name: 'Drinks & Smoothies', slug: 'drinks-smoothies', type: 'recipes',  sortOrder: 7 },
    { name: 'Nutrition',          slug: 'nutrition',        type: 'articles', sortOrder: 1, featured: true },
    { name: 'Lifestyle',          slug: 'lifestyle',        type: 'articles', sortOrder: 2, featured: true },
    { name: 'Shopping & Reviews', slug: 'shopping',         type: 'articles', sortOrder: 3, featured: true },
    { name: 'Dining Out',         slug: 'dining-out',       type: 'articles', sortOrder: 4 },
    { name: 'Kids & Family',      slug: 'kids-family',      type: 'articles', sortOrder: 5 },
  ]

  console.log('\n📂 Seeding categories...')
  for (const cat of categories) {
    const existing = await authedApi(`/categories?where[slug][equals]=${cat.slug}&limit=1`)
    if (existing.docs?.length > 0) {
      console.log(`  ✓ ${cat.name}`)
      continue
    }
    const res = await authedApi('/categories', 'POST', cat)
    if (res.doc) console.log(`  + ${cat.name}`)
    else console.error(`  ✗ ${cat.name}:`, res.errors || res.message)
  }

  // ── Tags ─────────────────────────────────────────────────────────────────
  const tags = [
    'Quick & Easy', 'Under 30 Minutes', 'Meal Prep', 'Budget-Friendly',
    'Kid-Friendly', 'Dairy Free', 'Vegan', 'Vegetarian', 'Nut Free',
    'Low FODMAP', 'High Protein', 'Low Carb', 'One Pan', 'Make Ahead', 'Freezer Friendly',
  ]

  console.log('\n🏷️  Seeding tags...')
  for (const tagName of tags) {
    const slug = tagName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    const existing = await authedApi(`/tags?where[slug][equals]=${slug}&limit=1`)
    if (existing.docs?.length > 0) {
      console.log(`  ✓ ${tagName}`)
      continue
    }
    const res = await authedApi('/tags', 'POST', { name: tagName, slug })
    if (res.doc) console.log(`  + ${tagName}`)
    else console.error(`  ✗ ${tagName}:`, res.errors || res.message)
  }

  // ── Demo Author ───────────────────────────────────────────────────────────
  console.log('\n✍️  Seeding demo author...')
  const existingAuthor = await authedApi('/authors?where[slug][equals]=emma-clarke&limit=1')
  if (existingAuthor.docs?.length > 0) {
    console.log('  ✓ Emma Clarke')
  } else {
    const res = await authedApi('/authors', 'POST', {
      name: 'Emma Clarke',
      slug: 'emma-clarke',
      title: 'Registered Dietitian',
      credentials: 'RD, LD',
      social: { instagram: 'emmaclarke_rd', twitter: 'emmaclarke_rd' },
    })
    if (res.doc) console.log('  + Emma Clarke')
    else console.error('  ✗ Author failed:', res.errors || res.message)
  }

  console.log('\n✅ Seed complete!')
  console.log('⚠️  Remember to change the admin password at /admin')
  process.exit(0)
}

seed().catch((err) => {
  console.error('\n❌ Seed failed:', err.message || err)
  console.log('Make sure npm run dev is running on port 3000 first.')
  process.exit(1)
})
