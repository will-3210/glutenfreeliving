import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, formatDistanceToNow, parseISO } from 'date-fns'
import readingTime from 'reading-time'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date, pattern = 'MMMM d, yyyy') {
  const d = typeof date === 'string' ? parseISO(date) : date
  return format(d, pattern)
}

export function formatDateRelative(date: string | Date) {
  const d = typeof date === 'string' ? parseISO(date) : date
  return formatDistanceToNow(d, { addSuffix: true })
}

export function formatTime(minutes: number): string {
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (mins === 0) return `${hours}h`
  return `${hours}h ${mins}min`
}

export function getReadingTime(content: string | object): string {
  const text = typeof content === 'string' ? content : JSON.stringify(content)
  const stats = readingTime(text)
  return stats.text
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length).trim() + '…'
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function absoluteUrl(path: string): string {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_SERVER_URL ||
    'http://localhost:3000'
  return `${base}${path}`
}

export function getImageUrl(
  image: { url?: string; sizes?: Record<string, { url?: string }> } | null | undefined,
  size?: string
): string {
  if (!image) return '/placeholder.jpg'
  if (size && image.sizes?.[size]?.url) return image.sizes[size].url!
  return image.url || '/placeholder.jpg'
}

export function getDietaryBadges(dietaryInfo: Record<string, boolean>): string[] {
  const map: Record<string, string> = {
    glutenFree: 'Gluten Free',
    dairyFree: 'Dairy Free',
    vegan: 'Vegan',
    vegetarian: 'Vegetarian',
    nutFree: 'Nut Free',
    eggFree: 'Egg Free',
    soySee: 'Soy Free',
    lowFodmap: 'Low FODMAP',
  }
  return Object.entries(dietaryInfo)
    .filter(([, val]) => val === true)
    .map(([key]) => map[key])
    .filter(Boolean)
}

export function numberToStars(rating: number): string {
  return '★'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating))
}
