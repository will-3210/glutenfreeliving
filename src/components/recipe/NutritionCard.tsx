type NutritionData = {
  calories?: number
  protein?: number
  carbs?: number
  fat?: number
  fiber?: number
  sugar?: number
}

type Props = {
  nutrition: NutritionData
  servings?: number
}

const FIELDS = [
  { key: 'calories', label: 'Calories', unit: '' },
  { key: 'protein', label: 'Protein', unit: 'g' },
  { key: 'carbs', label: 'Carbohydrates', unit: 'g' },
  { key: 'fat', label: 'Total Fat', unit: 'g' },
  { key: 'fiber', label: 'Fiber', unit: 'g' },
  { key: 'sugar', label: 'Sugar', unit: 'g' },
] as const

export default function NutritionCard({ nutrition, servings }: Props) {
  const hasData = Object.values(nutrition).some((v) => v !== null && v !== undefined)
  if (!hasData) return null

  return (
    <div className="border border-stone-200 rounded-2xl overflow-hidden">
      <div className="bg-stone-900 text-white px-5 py-4">
        <h3 className="font-bold text-lg" style={{ fontFamily: 'var(--font-display)' }}>
          Nutrition Facts
        </h3>
        {servings && (
          <p className="text-stone-400 text-xs mt-0.5">Per serving ({servings} servings total)</p>
        )}
      </div>

      <div className="divide-y divide-stone-100">
        {FIELDS.map(({ key, label, unit }) => {
          const val = nutrition[key as keyof NutritionData]
          if (val === null || val === undefined) return null
          const isCalories = key === 'calories'
          return (
            <div
              key={key}
              className={`flex items-center justify-between px-5 py-3 ${isCalories ? 'bg-stone-50' : ''}`}
            >
              <span className={`text-sm ${isCalories ? 'font-semibold text-stone-900' : 'text-stone-600'}`}>
                {label}
              </span>
              <span className={`text-sm font-bold ${isCalories ? 'text-lg text-stone-900' : 'text-stone-900'}`}>
                {val}
                {unit}
              </span>
            </div>
          )
        })}
      </div>

      <div className="px-5 py-3 bg-stone-50 border-t border-stone-200">
        <p className="text-xs text-stone-400">
          * Nutrition values are estimates. Actual values may vary based on specific ingredients and
          portion sizes.
        </p>
      </div>
    </div>
  )
}
