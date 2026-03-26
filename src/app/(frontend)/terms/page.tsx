import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms and conditions for using GlutenFreeLiving.',
}

const LAST_UPDATED = 'January 1, 2025'

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-10">
        <h1
          className="text-4xl font-bold text-stone-900 mb-3"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Terms of Use
        </h1>
        <p className="text-sm text-stone-400">Last updated: {LAST_UPDATED}</p>
      </div>

      <div className="prose prose-stone max-w-none rich-text prose-serif space-y-8">
        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using GlutenFreeLiving (&quot;the Site&quot;), you agree to be bound by
            these Terms of Use. If you do not agree to these terms, please do not use the Site.
          </p>
        </section>

        <section>
          <h2>2. Use of Content</h2>
          <p>
            All content on GlutenFreeLiving — including recipes, articles, images, and graphics —
            is the intellectual property of GlutenFreeLiving or its contributors and is protected by
            copyright law.
          </p>
          <p>You may:</p>
          <ul>
            <li>View and print content for personal, non-commercial use</li>
            <li>Share links to our content on social media</li>
          </ul>
          <p>You may not:</p>
          <ul>
            <li>Reproduce, republish, or redistribute our content without written permission</li>
            <li>
              Use our content for commercial purposes without a licensing agreement
            </li>
            <li>Scrape or systematically download content from the Site</li>
          </ul>
        </section>

        <section>
          <h2>3. Medical & Nutritional Disclaimer</h2>
          <p>
            The content on GlutenFreeLiving is for informational and educational purposes only. It
            is not intended to constitute medical advice, diagnosis, or treatment. Always seek the
            guidance of a qualified healthcare professional before making changes to your diet,
            particularly if you have coeliac disease, a food allergy, or any other medical condition.
          </p>
          <p>
            While we strive to ensure all recipes are safe for people with coeliac disease, ingredient
            formulations and manufacturing processes change. Always check packaging labels for the
            most current information.
          </p>
        </section>

        <section>
          <h2>4. User-Generated Content</h2>
          <p>
            When you submit a comment or review on the Site, you grant GlutenFreeLiving a
            non-exclusive, royalty-free, perpetual licence to use, display, and moderate that
            content. You are responsible for ensuring your comments do not infringe third-party
            rights or violate applicable law.
          </p>
          <p>
            We reserve the right to remove any content that we deem inappropriate, offensive,
            or in violation of these terms, without notice.
          </p>
        </section>

        <section>
          <h2>5. Affiliate Links & Advertising</h2>
          <p>
            Some links on the Site may be affiliate links. If you purchase a product through an
            affiliate link, we may receive a small commission at no additional cost to you. We only
            recommend products we genuinely believe in. All sponsored content and affiliate
            relationships are disclosed in accordance with applicable advertising standards.
          </p>
        </section>

        <section>
          <h2>6. Third-Party Links</h2>
          <p>
            The Site may contain links to third-party websites. These links are provided for
            convenience only. We have no control over those sites and are not responsible for their
            content or privacy practices.
          </p>
        </section>

        <section>
          <h2>7. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, GlutenFreeLiving shall not be liable for any
            indirect, incidental, special, or consequential damages arising from your use of the
            Site or reliance on its content.
          </p>
        </section>

        <section>
          <h2>8. Changes to These Terms</h2>
          <p>
            We reserve the right to update these Terms of Use at any time. Continued use of the
            Site after changes are posted constitutes acceptance of the revised terms.
          </p>
        </section>

        <section>
          <h2>9. Governing Law</h2>
          <p>
            These Terms are governed by and construed in accordance with the laws of England and
            Wales. Any disputes shall be subject to the exclusive jurisdiction of the courts of
            England and Wales.
          </p>
        </section>

        <section>
          <h2>10. Contact</h2>
          <p>
            Questions about these Terms? Contact us at{' '}
            <a href="mailto:legal@glutenfreeliving.com">legal@glutenfreeliving.com</a>.
          </p>
        </section>
      </div>
    </div>
  )
}
