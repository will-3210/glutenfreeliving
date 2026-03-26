import Link from 'next/link'
import { Instagram, Twitter, Youtube, Facebook } from 'lucide-react'

const FOOTER_LINKS = {
  Recipes: [
    { label: 'Breakfast', href: '/recipes/category/breakfast' },
    { label: 'Lunch & Dinner', href: '/recipes/category/dinner' },
    { label: 'Desserts & Sweets', href: '/recipes/category/desserts' },
    { label: 'Breads & Baking', href: '/recipes/category/breads-baking' },
    { label: 'Snacks & Appetizers', href: '/recipes/category/snacks' },
    { label: 'Soups & Salads', href: '/recipes/category/soups-salads' },
  ],
  Articles: [
    { label: 'All Articles', href: '/articles' },
    { label: 'Celiac Disease', href: '/articles?category=celiac-disease' },
    { label: 'Nutrition & Diet', href: '/articles?category=nutrition-diet' },
    { label: 'Product Reviews', href: '/articles?category=product-reviews' },
    { label: 'Eating Out', href: '/articles?category=eating-out' },
    { label: 'Shopping Guide', href: '/articles?category=shopping-guide' },
  ],
  Explore: [
    { label: 'All Recipes', href: '/recipes' },
    { label: 'Our Authors', href: '/authors' },
    { label: 'Search', href: '/search' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Use', href: '/terms' },
  ],
}

const SOCIAL = [
  { label: 'Instagram', href: 'https://instagram.com/glutenfreeliving', Icon: Instagram },
  { label: 'Twitter / X', href: 'https://twitter.com/glutenfreeliving', Icon: Twitter },
  { label: 'YouTube', href: 'https://youtube.com/glutenfreeliving', Icon: Youtube },
  { label: 'Facebook', href: 'https://facebook.com/glutenfreeliving', Icon: Facebook },
]

export default function Footer() {
  return (
    <footer className="bg-[var(--color-earth-100)] border-t border-[var(--color-earth-200)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-[var(--color-sage-600)] flex items-center justify-center">
                <span className="text-white text-sm font-bold">GF</span>
              </div>
              <span className="text-xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
                GlutenFreeLiving
              </span>
            </Link>
            <p className="text-sm text-stone-600 leading-relaxed mb-6 max-w-xs">
              Your trusted source for delicious gluten-free recipes, expert nutrition guidance, and
              support for living your best gluten-free life.
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white border border-[var(--color-earth-200)] flex items-center justify-center text-stone-500 hover:text-[var(--color-sage-600)] hover:border-[var(--color-sage-300)] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-4">
                {heading}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-stone-600 hover:text-[var(--color-sage-700)] transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[var(--color-earth-200)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-400">
            © {new Date().getFullYear()} GlutenFreeLiving. All rights reserved.
          </p>
          <p className="text-xs text-stone-400 text-center sm:text-right max-w-md">
            The information on this site is for general informational purposes only and is not a
            substitute for professional medical advice, diagnosis, or treatment.
          </p>
        </div>
      </div>
    </footer>
  )
}
