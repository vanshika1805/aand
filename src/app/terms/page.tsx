import type { Metadata } from 'next';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { LegalPage } from '@/components/pages/LegalPage';

export const metadata: Metadata = pageMetadata({
  title: 'Terms of Service',
  description: 'The terms and conditions for using the Arcade Alliance Network website.',
  path: '/terms',
});

/** Carried over from the old site (12 Mar 2025). ⚠ Have it reviewed by your legal adviser before launch. */
export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" path="/terms" updated="13 October 2026">
      <p>
        Please read these Terms of Service (“Terms”) carefully before using the {site.name} website, operated by{' '}
        {site.name} ({site.legalNote}). Your access to and use of the website is conditional on your acceptance of
        these Terms, which apply to all visitors and users.
      </p>

      <h2>1. Website use</h2>
      <p>
        The website is provided for information about our services. We aim to keep it accurate and up to date but make
        no warranties about the completeness, accuracy, reliability or availability of the website or its content.
        Every project’s scope, timeline and fees are confirmed in a written proposal before work starts.
      </p>

      <h2>2. Forms and communication</h2>
      <p>
        When you use a form on the website, you agree to provide accurate information. We use it to respond to your
        enquiry or application and, with your consent, to send relevant updates. Please do not send sensitive personal
        information through the forms.
      </p>

      <h2>3. Intellectual property</h2>
      <p>
        The website and its original content, design, illustrations, features and functionality are the property of{' '}
        {site.name} and are protected by the laws of India and international treaties. Brand names and trademarks of
        clients and creators belong to their respective owners and are shown to describe our work. Our trademarks may
        not be used without prior written consent.
      </p>

      <h2>4. Links to third-party websites</h2>
      <p>
        The website links to websites and platforms we do not control (for example YouTube, Instagram and WhatsApp).
        We are not responsible for their content, policies or practices.
      </p>

      <h2>5. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, {site.name}, its partners, employees and suppliers will not be liable
        for any indirect, incidental, special, consequential or punitive damages — including loss of profits, data or
        goodwill — arising from your use of, or inability to use, the website.
      </p>

      <h2>6. Disclaimer</h2>
      <p>
        The website is provided “as is” and “as available”, without warranties of any kind, whether express or implied,
        including merchantability, fitness for a particular purpose and non-infringement.
      </p>

      <h2>7. Governing law</h2>
      <p>
        These Terms are governed by the laws of India, without regard to conflict-of-law provisions. If any provision is
        found unenforceable, the remaining provisions remain in effect.
      </p>

      <h2>8. Changes</h2>
      <p>
        We may change these Terms at any time. Material changes will be reflected here with a new “Last updated” date.
        Continuing to use the website after changes means you accept the revised Terms.
      </p>

      <h2>9. Contact us</h2>
      <p>
        Email: <a href={`mailto:${site.businessEmail}`}>{site.businessEmail}</a>
        <br />
        Phone / WhatsApp: <a href={site.phoneHref}>{site.phone}</a>
      </p>
    </LegalPage>
  );
}
