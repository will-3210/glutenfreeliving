#!/usr/bin/env node
import fs from 'fs'

const data = JSON.parse(fs.readFileSync('./gfl_data.json', 'utf8'))
const articles = data.articles

// Find the basic gluten-free diet article
const basic = articles.find(a => a.title?.toLowerCase().includes('basic gluten-free diet'))
console.log('=== BASIC GF DIET ===')
console.log('Title:', basic?.title)
console.log('URL:', basic?.url)
console.log('is_recipe:', basic?.is_recipe)
console.log('body_paras count:', basic?.body_paras?.length)
basic?.body_paras?.forEach((p, i) => console.log(`  [${i}]: ${p.slice(0, 150)}`))
console.log('All keys:', basic ? Object.keys(basic) : 'NOT FOUND')

// Sample of article URLs to understand scraper coverage
console.log('\n=== SAMPLE ARTICLE URLS ===')
articles
  .filter(a => a.url?.includes('gluten-free-foods'))
  .slice(0, 10)
  .forEach(a => console.log(`  ${a.url?.slice(40, 100)} | paras: ${a.body_paras?.length}`))

// How many articles have rich content (more than 5 paras)
const rich = articles.filter(a => a.body_paras?.length > 5)
const total = articles.length
console.log(`\n${rich.length}/${total} articles have >5 paragraphs`)

// Find the richest articles by para count
const top5 = articles.sort((a,b) => (b.body_paras?.length||0) - (a.body_paras?.length||0)).slice(0,5)
console.log('\n=== TOP 5 BY PARAGRAPH COUNT ===')
top5.forEach(a => console.log(`  "${a.title?.slice(0,60)}" — ${a.body_paras?.length} paras`))
