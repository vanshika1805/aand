import type { Metadata } from 'next';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { LegalPage } from '@/components/pages/LegalPage';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description: 'How Arcade Alliance Network collects, uses and protects your personal information.',
  path: '/privacy',
});

/**
 * Carried over from the old site (12 Mar 2025) and updated for the services the new
 * site actually uses. ⚠ Have it reviewed by your legal adviser before launch.
 */
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy" updated="31 October 2026">
      <p>
        {site.name} (“we”, “our”, “us”) values your privacy. This policy explains what information we collect when you
        use our website and services, how we use it and the choices you have. By using the website you agree to this
        policy.
      </p>

      <h2>1. Information we collect</h2>
      <ul>
        <li>
          <strong>Information you give us</strong> — your name, email, phone/WhatsApp number, company, location, links
          and messages when you submit a form (contact, project brief, creator or career application) or write to us.
        </li>
        <li>
          <strong>Usage data</strong> — pages visited, device and browser type and approximate location, collected by
          analytics tools if analytics is enabled.
        </li>
        <li>
          <strong>Technical data</strong> — your IP address may be processed briefly to protect our forms from spam and
          abuse (rate limiting).
        </li>
      </ul>

      <h2>2. How we use your information</h2>
      <ul>
        <li>To respond to your enquiry and provide the services you request.</li>
        <li>To review creator and career applications.</li>
        <li>To improve the website and understand which content is useful.</li>
        <li>To send updates or marketing messages — only with your consent.</li>
        <li>To comply with legal obligations.</li>
      </ul>

      <h2>3. Services that process data for us</h2>
      <p>We do not sell or rent your personal information. We use trusted providers to run the website:</p>
      <ul>
        <li>
          <strong>Vercel</strong> — website hosting.
        </li>
        <li>
          <strong>Google Workspace (Apps Script and Google Sheets)</strong> — storing form submissions so our team can
          respond.
        </li>
        <li>
          <strong>Resend</strong> — emailing each form submission to our team’s inbox.
        </li>
        <li>
          <strong>Discord</strong> — a copy of each form submission in our team’s private channel, so we reply sooner.
        </li>
        <li>
          <strong>Upstash</strong> — temporary rate-limiting records to block spam (when enabled).
        </li>
        <li>
          <strong>Google Analytics</strong> — usage statistics, with advertising features off (see Cookies below).
        </li>
        <li>
          <strong>YouTube</strong> — public channel statistics and embedded videos. Embedded videos load only after you
          click play and use YouTube’s privacy-enhanced mode.
        </li>
        <li>
          <strong>WhatsApp</strong> — if you choose to message us on WhatsApp, that conversation is subject to
          WhatsApp’s own privacy policy.
        </li>
      </ul>
      <p>We may also share information if required by law or to protect our rights, safety or property.</p>

      <h2>4. Data protection and retention</h2>
      <p>
        We take reasonable technical and organisational measures to protect your information. No method of transmission
        over the internet is completely secure, so we cannot guarantee absolute security. We keep enquiry and
        application data only as long as needed for the purpose it was collected or as required by law.
      </p>

      <h2 id="cookies">5. Cookies</h2>
      <p>
        The website itself does not need cookies to work. We use Google Analytics, which sets cookies (named{' '}
        <code>_ga</code> and <code>_ga_…</code>) to count visits and see which pages are useful. Advertising features
        are switched off, and we do not use the data to show you ads.
      </p>
      <p>
        If you are in the European Economic Area, the United Kingdom or Switzerland, analytics cookies are set only
        after you choose “Accept”. You can change your choice at any time with “Cookie settings” at the bottom of every
        page, or block cookies in your browser settings.
      </p>

      <h2>6. Your rights</h2>
      <p>Depending on where you live, you may have the right to:</p>
      <ul>
        <li>access, correct or delete your personal data;</li>
        <li>withdraw consent and opt out of marketing messages;</li>
        <li>object to or restrict certain processing.</li>
      </ul>
      <p>To exercise these rights, contact us using the details below.</p>

      <h2>7. Third-party links</h2>
      <p>
        Our website links to other websites (for example social networks and creators’ channels). We are not
        responsible for their content or privacy practices.
      </p>

      <h2>8. Changes to this policy</h2>
      <p>We may update this policy from time to time. Changes will appear on this page with a new “Last updated” date.</p>

      <h2>9. Contact us</h2>
      <p>
        Email: <a href={`mailto:${site.businessEmail}`}>{site.businessEmail}</a>
        <br />
        Phone / WhatsApp: <a href={site.phoneHref}>{site.phone}</a>
        <br />
        {site.name}, {site.address.locality}, {site.address.region}, {site.address.country}
      </p>
    </LegalPage>
  );
}
