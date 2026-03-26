'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { CheckCircle2, Circle } from 'lucide-react'

type IngredientItem = {
  amount?: string
  unit?: string
  ingredient: string
  notes?: string
}

type IngredientSection = {
  section?: string
  items?: IngredientItem[]
}

type Props = {
  ingredients: IngredientSection[]
  servings?: number
  className?: string
}

export default function IngredientList({ ingredients, servings = 4, className }: Props) {
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const [scale, setScale] = useState(servings)

  const ratio = scale / servings

  const toggle = (key: string) => {
    setChecked((prev) => {
      const next = new Set(prev)
      next.has(key) ? next.delete(key) : next.add(key)
      return next
    })
  }

  const scaleAmount = (amount?: string): string => {
    if (!amount) return ''
    // Try to parse and scale numeric amounts
    const num = parseFloat(amount)
    if (isNaN(num)) return amount
    const scaled = num * ratio
    // Format: show up to 2 decimal places, remove trailing zeros
    return parseFloat(scaled.toFixed(2)).toString()
  }

  return (
    <div className={className}>
      {/* Serving adjuster */}
      <div className="flex items-center gap-3 mb-5 p-3 bg-[var(--color-sage-50)] rounded-xl">
        <span className="text-sm text-stone-600">Servings:</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setScale((s) => Math.max(1, s - 1))}
            className="w-7 h-7 rounded-full border border-stone-300 flex items-center justify-center text-stone-600 hover:bg-white transition-colors text-sm font-medium"
            aria-label="Decrease servings"
          >
            −
          </button>
          <span className="w-8 text-center font-semibold text-stone-900 text-sm">{scale}</span>
          <button
            onClick={() => setScale((s) => s + 1)}
            className="w-7 h-7 rounded-full border border-stone-300 flex items-center justify-center text-stone-600 hover:bg-white transition-colors text-sm font-medium"
            aria-label="Increase servings"
          >
            +
          </button>
        </div>
        {scale !== servings && (
          <button
            onClick={() => setScale(servings)}
            className="ml-auto text-xs text-[var(--color-sage-600)] hover:underline"
          >
            Reset
          </button>
        )}
      </div>

      {/* Ingredient sections */}
      {ingredients.map((section, sIdx) => (
        <div key={sIdx} className="mb-5">
          {section.section && (
            <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">
              {section.section}
            </h4>
          )}
          <ul className="space-y-2">
            {section.items?.map((item, iIdx) => {
              const key = `${sIdx}-${iIdx}`
              const isChecked = checked.has(key)
              return (
                <li key={iIdx}>
                  <button
                    onClick={() => toggle(key)}
                    className={cn(
                      'ingredient-item w-full flex items-start gap-3 text-left py-1.5 rounded-lg transition-colors group',
                      isChecked ? 'opacity-50' : 'opacity-100'
                    )}
                    aria-pressed={isChecked}
                  >
                    <span className="mt-0.5 shrink-0">
                      {isChecked ? (
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-sage-500)]" />
                      ) : (
                        <Circle className="w-4 h-4 text-stone-300 group-hover:text-[var(--color-sage-400)]" />
                      )}
                    </span>
                    <span
                      className={cn(
                        'text-sm leading-relaxed',
                        isChecked ? 'line-through text-stone-400' : 'text-stone-700'
                      )}
                    >
                      {scaleAmount(item.amount) && (
                        <strong className="text-stone-900">
                          {scaleAmount(item.amount)}{item.unit ? ` ${item.unit}` : ''}{' '}
                        </strong>
                      )}
                      {item.ingredient}
                      {item.notes && (
                        <span className="text-stone-400 italic">, {item.notes}</span>
                      )}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}
