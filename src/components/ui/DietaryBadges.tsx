import { cn } from '@/lib/utils'

const BADGE_STYLES: Record<string, string> = {
  'Gluten Free': 'bg-green-100 text-green-800 border-green-200',
  'Dairy Free': 'bg-blue-100 text-blue-800 border-blue-200',
  Vegan: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Vegetarian: 'bg-lime-100 text-lime-800 border-lime-200',
  'Nut Free': 'bg-orange-100 text-orange-800 border-orange-200',
  'Egg Free': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'Soy Free': 'bg-purple-100 text-purple-800 border-purple-200',
  'Low FODMAP': 'bg-teal-100 text-teal-800 border-teal-200',
}

type Props = {
  dietaryInfo: Record<string, boolean>
  size?: 'sm' | 'md'
  className?: string
}

export default function DietaryBadges({ dietaryInfo, size = 'sm', className }: Props) {
  const MAP: Record<string, string> = {
    glutenFree: 'Gluten Free',
    dairyFree: 'Dairy Free',
    vegan: 'Vegan',
    vegetarian: 'Vegetarian',
    nutFree: 'Nut Free',
    eggFree: 'Egg Free',
    soySee: 'Soy Free',
    lowFodmap: 'Low FODMAP',
  }

  const badges = Object.entries(dietaryInfo)
    .filter(([, val]) => val === true)
    .map(([key]) => MAP[key])
    .filter(Boolean)

  if (!badges.length) return null

  return (
    <div className={cn('flex flex-wrap gap-1.5', className)}>
      {badges.map((badge) => (
        <span
          key={badge}
          className={cn(
            'inline-flex items-center border rounded-full font-medium',
            size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1',
            BADGE_STYLES[badge] || 'bg-stone-100 text-stone-700 border-stone-200'
          )}
        >
          {badge}
        </span>
      ))}
    </div>
  )
}
