#!/usr/bin/env node
import fs from 'fs'

const data = JSON.parse(fs.readFileSync('./gfl_data.json', 'utf8'))
const articles = data.articles

// Find recipes WITH ingredients and check their structure
const withIngredients = articles.filter(a => a.is_recipe && a.ingredients?.length > 0)
const sample = withIngredients[0]
console.log('=== SAMPLE WITH INGREDIENTS ===')
console.log('Title:', sample?.title)
console.log('Ingredients:', sample?.ingredients?.slice(0, 8))
console.log('Steps:', sample?.steps)
console.log('Body paras:', sample?.body_paras?.slice(0, 3))

// Check ALL keys available on articles
const allKeys = new Set()
articles.slice(0, 200).forEach(a => Object.keys(a).forEach(k => allKeys.add(k)))
console.log('\nAll keys in data:', [...allKeys].sort().join(', '))

// Find any item with steps
const withSteps = articles.find(a => a.steps?.length > 0)
console.log('\nAny with steps?', withSteps ? withSteps.title : 'NONE')

// Check a recipe with lots of ingredients
const richIngredient = withIngredients.sort((a,b) => b.ingredients.length - a.ingredients.length)[0]
console.log('\n=== RICHEST INGREDIENT RECIPE ===')
console.log('Title:', richIngredient?.title)
console.log('Ingredients count:', richIngredient?.ingredients?.length)
console.log('Ingredients:', richIngredient?.ingredients?.slice(0, 10))
console.log('Body paras:', richIngredient?.body_paras?.slice(0, 3).map(p => p.slice(0,80)))
