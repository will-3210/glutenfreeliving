'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Search, Menu, X, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  {
    label: 'Recipes',
    href: '/recipes',
    children: [
      { label: 'All Recipes', href: '/recipes', description: 'Browse our full collection' },
      { label: 'Breakfast', href: '/recipes/category/breakfast', description: 'Start your day right' },
      { label: 'Lunch', href: '/recipes/category/lunch', description: 'Midday meals' },
      { label: 'Dinner', href: '/recipes/category/dinner', description: 'Satisfying mains' },
      { label: 'Desserts & Sweets', href: '/recipes/category/desserts', description: 'Sweet treats' },
      { label: 'Breads & Baking', href: '/recipes/category/breads-baking', description: 'GF baking mastery' },
      { label: 'Snacks & Appetizers', href: '/recipes/category/snacks', description: 'Quick bites' },
      { label: 'Soups & Salads', href: '/recipes/category/soups-salads', description: 'Fresh & warming' },
    ],
  },
  {
    label: 'Articles',
    href: '/articles',
    children: [
      { label: 'All Articles', href: '/articles', description: 'Expert guides & tips' },
      { label: 'Celiac Disease', href: '/articles?category=celiac-disease', description: 'Diagnosis & management' },
      { label: 'Nutrition & Diet', href: '/articles?category=nutrition-diet', description: 'Science-backed guidance' },
      { label: 'Product Reviews', href: '/articles?category=product-reviews', description: 'What to buy' },
      { label: 'Eating Out', href: '/articles?category=eating-out', description: 'Restaurant tips' },
      { label: 'Shopping Guide', href: '/articles?category=shopping-guide', description: 'Find safe products' },
      { label: 'News', href: '/articles?category=news', description: 'Latest in gluten-free' },
    ],
  },
  { label: 'About', href: '/about' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setSearchOpen(false)
    setOpenDropdown(null)
  }, [pathname])

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus()
  }, [searchOpen])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`
    }
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-stone-100'
          : 'bg-white border-b border-stone-100'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="GlutenFreeLiving home">
            <div className="w-8 h-8 rounded-full bg-[var(--color-sage-600)] flex items-center justify-center">
              <span className="text-white text-sm font-bold" aria-hidden="true">GF</span>
            </div>
            <span className="text-xl font-semibold tracking-tight hidden sm:block" style={{ fontFamily: 'var(--font-display)' }}>
              GlutenFreeLiving
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => link.children && setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={cn(
                    'flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    pathname.startsWith(link.href) && link.href !== '/'
                      ? 'text-[var(--color-sage-700)] bg-[var(--color-sage-50)]'
                      : 'text-stone-700 hover:text-[var(--color-sage-700)] hover:bg-[var(--color-sage-50)]'
                  )}
                >
                  {link.label}
                  {link.children && <ChevronDown className="w-3.5 h-3.5 opacity-60" />}
                </Link>

                {link.children && openDropdown === link.label && (
                  <div className="absolute top-full left-0 pt-1 w-72">
                    <div className="bg-white rounded-xl shadow-xl border border-stone-100 overflow-hidden">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="flex flex-col px-4 py-3 hover:bg-[var(--color-sage-50)] transition-colors"
                        >
                          <span className="text-sm font-medium text-stone-900">{child.label}</span>
                          {child.description && (
                            <span className="text-xs text-stone-500 mt-0.5">{child.description}</span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen((v) => !v)}
              className="p-2 rounded-md text-stone-600 hover:text-[var(--color-sage-700)] hover:bg-[var(--color-sage-50)] transition-colors"
              aria-label={searchOpen ? 'Close search' : 'Open search'}
            >
              {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>
            <Link
              href="/admin"
              className="hidden lg:block px-3 py-1.5 text-xs font-medium rounded-full border border-[var(--color-sage-300)] text-[var(--color-sage-700)] hover:bg-[var(--color-sage-50)] transition-colors"
            >
              Admin
            </Link>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-md text-stone-600 hover:bg-[var(--color-sage-50)] transition-colors"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="pb-4">
            <form onSubmit={handleSearch} role="search">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  ref={searchRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search recipes, articles, ingredients…"
                  className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-sage-400)] focus:border-transparent"
                />
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-stone-100 bg-white">
          <nav className="px-4 py-4 space-y-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  className="block px-3 py-2 rounded-md text-sm font-medium text-stone-700 hover:bg-[var(--color-sage-50)]"
                >
                  {link.label}
                </Link>
                {link.children && (
                  <div className="ml-4 mt-1 space-y-1">
                    {link.children.slice(1).map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-3 py-2 rounded-md text-sm text-stone-500 hover:text-stone-900 hover:bg-[var(--color-sage-50)]"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-2 border-t border-stone-100">
              <Link href="/admin" className="block px-3 py-2 rounded-md text-sm text-stone-500 hover:bg-[var(--color-sage-50)]">
                Admin
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
