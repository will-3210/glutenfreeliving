import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How GlutenFreeLiving collects, uses, and protects your personal information.',
  robots: { index: true },
}

const LAST_UPDATED = 'January 1, 2025'

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-10">
        <h1
          className="text-4xl font-bold text-stone-900 mb-3"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Privacy Policy
        </h1>
        <p className="text-sm text-stone-400">Last updated: {LAST_UPDATED}</p>
      </div>

      <div className="prose prose-stone max-w-none rich-text prose-serif space-y-8">
        <section>
          <h2>1. Introduction</h2>
          <p>
            GlutenFreeLiving (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy.
            This Privacy Policy explains how we collect, use, disclose, and safeguard your
            information when you visit our website glutenfreeliving.com.
          </p>
        </section>

        <section>
          <h2>2. Information We Collect</h2>
          <p>We may collect information about you in various ways, including:</p>
          <ul>
            <li>
              <strong>Information you provide directly</strong> — such as your name and email
              address when you subscribe to our newsletter, leave a comment, or contact us.
            </li>
            <li>
              <strong>Usage data</strong> — including pages visited, time spent on pages, referring
              URLs, and browser/device information, collected via analytics tools.
            </li>
            <li>
              <strong>Cookies</strong> — small data files placed on your device to improve your
              experience and help us understand how our site is used.
            </li>
          </ul>
        </section>

        <section>
          <h2>3. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Send our newsletter and updates you have opted into</li>
            <li>Respond to comments and enquiries</li>
            <li>Analyse site usage and improve our content</li>
            <li>Comply with legal obligations</li>
          </ul>
          <p>
            We will never sell your personal information to third parties. We do not use your data
            for advertising profiling.
          </p>
        </section>

        <section>
          <h2>4. Newsletter & Email Communications</h2>
          <p>
            If you subscribe to our newsletter, we store your email address and first name (if
            provided) to send you regular updates. You can unsubscribe at any time by clicking the
            unsubscribe link in any email we send, or by contacting us directly.
          </p>
        </section>

        <section>
          <h2>5. Cookies</h2>
          <p>
            We use essential cookies to operate our site and analytics cookies (e.g. Google
            Analytics) to understand how visitors use our site. You can control cookie settings
            through your browser. Disabling cookies may affect some functionality.
          </p>
        </section>

        <section>
          <h2>6. Third-Party Services</h2>
          <p>
            Our site may contain links to third-party websites. We are not responsible for the
            privacy practices of those sites. We use the following third-party services:
          </p>
          <ul>
            <li>Google Analytics — website analytics</li>
            <li>Supabase — database and file storage</li>
          </ul>
        </section>

        <section>
          <h2>7. Data Retention</h2>
          <p>
            We retain your personal data only for as long as necessary to fulfil the purposes
            outlined in this policy. Newsletter subscribers&apos; data is retained until they
            unsubscribe. Comment data is retained until deleted by our moderation team.
          </p>
        </section>

        <section>
          <h2>8. Your Rights</h2>
          <p>Depending on your location, you may have the right to:</p>
          <ul>
            <li>Access the personal data we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Object to or restrict our processing of your data</li>
            <li>Data portability</li>
          </ul>
          <p>
            To exercise any of these rights, please contact us at{' '}
            <a href="mailto:privacy@glutenfreeliving.com">privacy@glutenfreeliving.com</a>.
          </p>
        </section>

        <section>
          <h2>9. Security</h2>
          <p>
            We implement appropriate technical and organisational measures to protect your personal
            information against unauthorised access, alteration, disclosure, or destruction. However,
            no method of transmission over the internet is 100% secure.
          </p>
        </section>

        <section>
          <h2>10. Children&apos;s Privacy</h2>
          <p>
            Our website is not directed at children under 13. We do not knowingly collect personal
            information from children under 13. If you believe we have inadvertently done so, please
            contact us immediately.
          </p>
        </section>

        <section>
          <h2>11. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of significant
            changes by updating the &quot;Last updated&quot; date at the top of this page. Continued use
            of our site after changes constitutes acceptance of the updated policy.
          </p>
        </section>

        <section>
          <h2>12. Contact</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at{' '}
            <a href="mailto:privacy@glutenfreeliving.com">privacy@glutenfreeliving.com</a> or
            through our <a href="/contact">contact form</a>.
          </p>
        </section>
      </div>
    </div>
  )
}
