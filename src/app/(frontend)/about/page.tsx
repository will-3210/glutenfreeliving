import Link from 'next/link'
import NewsletterSignup from '@/components/ui/NewsletterSignup'
import { Leaf, Shield, Star, Heart, ChefHat, BookOpen } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About GlutenFreeLiving',
  description:
    'Learn about our mission to help people thrive on a gluten-free diet with tested recipes, expert nutrition advice, and a supportive community.',
}

const TEAM_VALUES = [
  {
    icon: Leaf,
    title: 'Always Gluten Free',
    text: 'Every single recipe on this site is 100% gluten free — no exceptions. We test everything in our dedicated gluten-free kitchen.',
  },
  {
    icon: Shield,
    title: 'Celiac-Safe Standards',
    text: 'We clearly flag cross-contamination risks, unsafe ingredients, and hidden gluten sources so you can cook with confidence.',
  },
  {
    icon: Star,
    title: 'Expert-Backed Content',
    text: 'Our articles are written and reviewed by registered dietitians and nutritionists who specialise in coeliac disease and gluten sensitivity.',
  },
  {
    icon: Heart,
    title: 'Community First',
    text: 'We were started by people living with coeliac disease, for people living with it. This community is the heart of everything we do.',
  },
  {
    icon: ChefHat,
    title: 'Actually Delicious',
    text: 'We refuse to settle for "good for gluten free." Every recipe is tested until it\'s just plain good — full stop.',
  },
  {
    icon: BookOpen,
    title: 'Honest Education',
    text: 'We cite our sources, acknowledge uncertainty, and never promote supplements or products we don\'t genuinely believe in.',
  },
]

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[var(--color-warm-cream)] py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-sage-600)] mb-4 block">
            Our Story
          </span>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-900 leading-tight mb-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            We make gluten-free living{' '}
            <span className="text-[var(--color-sage-600)]">actually enjoyable</span>
          </h1>
          <p className="text-xl text-stone-600 leading-relaxed max-w-2xl mx-auto">
            GlutenFreeLiving was born from a simple frustration: gluten-free food didn&apos;t have to be
            sad, expensive, or complicated — but most of the internet seemed to think it did.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg max-w-none text-stone-700 leading-relaxed space-y-6">
          <p>
            GlutenFreeLiving was founded in 2019 after our founder — diagnosed with coeliac disease
            after years of misdiagnosis — spent months trying to find reliable, actually-delicious
            gluten-free recipes online and kept running into the same problems: vague ingredient
            lists, recipes that weren&apos;t actually safe for coeliacs, and nutrition advice that
            seemed to have been written by someone who&apos;d never actually had to navigate a
            restaurant menu.
          </p>
          <p>
            We built GlutenFreeLiving to be the site we wished had existed. Every recipe is tested
            in our kitchen. Every article is reviewed by a registered dietitian. Every product
            recommendation is something our team has actually used and evaluated.
          </p>
          <p>
            Today, GlutenFreeLiving reaches over 50,000 readers every month — people newly
            diagnosed with coeliac disease, people with non-coeliac gluten sensitivity, parents
            cooking for gluten-free children, and people who simply feel better eating less gluten.
            We&apos;re proud to serve all of them.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[var(--color-earth-100)] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-3xl font-bold text-stone-900 mb-3"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              What We Stand For
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEAM_VALUES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-white rounded-2xl p-6">
                <div className="w-10 h-10 rounded-xl bg-[var(--color-sage-100)] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-[var(--color-sage-600)]" />
                </div>
                <h3 className="font-semibold text-stone-900 mb-2">{title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the team CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2
          className="text-3xl font-bold text-stone-900 mb-4"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Meet Our Authors
        </h2>
        <p className="text-stone-600 mb-8 max-w-xl mx-auto">
          Our content is created by a team of dietitians, chefs, and food writers who live
          the gluten-free lifestyle themselves.
        </p>
        <Link
          href="/authors"
          className="inline-block px-6 py-3 bg-[var(--color-sage-600)] text-white font-semibold rounded-xl hover:bg-[var(--color-sage-700)] transition-colors"
        >
          Meet the Team
        </Link>
      </section>

      {/* Disclaimer */}
      <section className="bg-stone-50 border-t border-stone-200 py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="font-semibold text-stone-700 mb-3">Medical Disclaimer</h3>
          <p className="text-sm text-stone-500 leading-relaxed">
            The content on GlutenFreeLiving is for informational and educational purposes only. It
            is not intended to be a substitute for professional medical advice, diagnosis, or
            treatment. Always seek the guidance of your physician or other qualified health
            provider with any questions you may have regarding coeliac disease, gluten sensitivity,
            or any other medical condition. Never disregard professional medical advice or delay
            seeking it because of something you have read on this website.
          </p>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <NewsletterSignup variant="banner" source="about" />
      </section>
    </div>
  )
}
