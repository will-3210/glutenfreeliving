import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = {
  currentPage: number
  totalPages: number
  basePath: string
  className?: string
}

export default function Pagination({ currentPage, totalPages, basePath, className }: Props) {
  if (totalPages <= 1) return null

  const buildHref = (page: number) =>
    page === 1 ? basePath : `${basePath}?page=${page}`

  const pages = getPaginationRange(currentPage, totalPages)

  return (
    <nav
      aria-label="Pagination"
      className={cn('flex items-center justify-center gap-1', className)}
    >
      <Link
        href={buildHref(currentPage - 1)}
        aria-label="Previous page"
        aria-disabled={currentPage === 1}
        className={cn(
          'flex items-center justify-center w-9 h-9 rounded-lg border text-sm transition-colors',
          currentPage === 1
            ? 'border-stone-200 text-stone-300 pointer-events-none'
            : 'border-stone-200 text-stone-600 hover:border-[var(--color-sage-400)] hover:text-[var(--color-sage-700)]'
        )}
      >
        <ChevronLeft className="w-4 h-4" />
      </Link>

      {pages.map((page, i) =>
        page === '...' ? (
          <span key={`dots-${i}`} className="w-9 h-9 flex items-center justify-center text-stone-400 text-sm">
            …
          </span>
        ) : (
          <Link
            key={page}
            href={buildHref(page as number)}
            aria-label={`Page ${page}`}
            aria-current={page === currentPage ? 'page' : undefined}
            className={cn(
              'flex items-center justify-center w-9 h-9 rounded-lg border text-sm transition-colors',
              page === currentPage
                ? 'bg-[var(--color-sage-600)] border-[var(--color-sage-600)] text-white font-medium'
                : 'border-stone-200 text-stone-600 hover:border-[var(--color-sage-400)] hover:text-[var(--color-sage-700)]'
            )}
          >
            {page}
          </Link>
        )
      )}

      <Link
        href={buildHref(currentPage + 1)}
        aria-label="Next page"
        aria-disabled={currentPage === totalPages}
        className={cn(
          'flex items-center justify-center w-9 h-9 rounded-lg border text-sm transition-colors',
          currentPage === totalPages
            ? 'border-stone-200 text-stone-300 pointer-events-none'
            : 'border-stone-200 text-stone-600 hover:border-[var(--color-sage-400)] hover:text-[var(--color-sage-700)]'
        )}
      >
        <ChevronRight className="w-4 h-4" />
      </Link>
    </nav>
  )
}

function getPaginationRange(current: number, total: number): (number | '...')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  if (current <= 3) return [1, 2, 3, 4, '...', total - 1, total]
  if (current >= total - 2) return [1, 2, '...', total - 3, total - 2, total - 1, total]
  return [1, '...', current - 1, current, current + 1, '...', total]
}
