import { cn } from '@/lib/utils'

type Props = {
  rating: number
  maxRating?: number
  size?: 'sm' | 'md' | 'lg'
  showCount?: number
  className?: string
}

export default function StarRating({
  rating,
  maxRating = 5,
  size = 'md',
  showCount,
  className,
}: Props) {
  const filled = Math.floor(rating)
  const half = rating % 1 >= 0.5
  const empty = maxRating - filled - (half ? 1 : 0)

  const starSize = { sm: 'w-3 h-3', md: 'w-4 h-4', lg: 'w-5 h-5' }[size]
  const textSize = { sm: 'text-xs', md: 'text-sm', lg: 'text-base' }[size]

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <div className="flex items-center">
        {Array.from({ length: filled }).map((_, i) => (
          <StarIcon key={`f${i}`} type="full" className={starSize} />
        ))}
        {half && <StarIcon type="half" className={starSize} />}
        {Array.from({ length: empty }).map((_, i) => (
          <StarIcon key={`e${i}`} type="empty" className={starSize} />
        ))}
      </div>
      {showCount !== undefined && (
        <span className={cn('text-stone-500', textSize)}>({showCount})</span>
      )}
    </div>
  )
}

function StarIcon({ type, className }: { type: 'full' | 'half' | 'empty'; className?: string }) {
  if (type === 'full') {
    return (
      <svg className={cn('text-amber-400', className)} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    )
  }
  if (type === 'half') {
    return (
      <svg className={cn('text-amber-400', className)} viewBox="0 0 20 20">
        <defs>
          <linearGradient id="half">
            <stop offset="50%" stopColor="currentColor" />
            <stop offset="50%" stopColor="#d1d5db" />
          </linearGradient>
        </defs>
        <path
          fill="url(#half)"
          d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
        />
      </svg>
    )
  }
  return (
    <svg className={cn('text-stone-300', className)} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}
