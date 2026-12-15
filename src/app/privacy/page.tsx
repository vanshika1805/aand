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
 * Privacy notice for the Digital Personal Data Protection Act, 2023 (India) and, for visitors there, the
 * GDPR / UK GDPR / FADP. Carried over from the old site (12 Mar 2025) and rewritten for DPDP (D-090).
 * ⚠ Have it reviewed by your legal adviser, and create the {site.privacyEmail} mailbox, before launch.
 */
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy" updated="11 December 2026">
      <p>
        {site.name} (“we”, “our”, “us”) values your privacy. This notice explains what personal data we collect when
        you use our website and services, why we collect it, who we share it with and the rights you have. For people
        in India, {site.name} is the <strong>Data Fiduciary</strong> for the personal data described here under the{' '}
        <strong>Digital Personal Data Protection Act, 2023</strong> (the “DPDP Act”).
      </p>

      <h2>1. Information we collect</h2>
      <ul>
        <li>
          <strong>Information you give us</strong> — your name, email, phone/WhatsApp number, company, location, links
          (portfolio, résumé, LinkedIn, GitHub, social channels) and messages when you submit a form (contact, project
          brief, creator or career application), order from our video store or write to us.
        </li>
        <li>
          <strong>Usage data</strong> — pages visited, device and browser type and approximate location, collected by
          analytics tools only after you consent (see Cookies below).
        </li>
        <li>
          <strong>Technical data</strong> — your IP address may be processed briefly to protect our forms and store
          from spam and abuse (rate limiting).
        </li>
      </ul>

      <h2>2. Why we use your information, and our lawful basis</h2>
      <p>We use your personal data only for these specified purposes, and only with your consent unless the law allows otherwise:</p>
      <ul>
        <li>to respond to your enquiry and provide the services or videos you request;</li>
        <li>to review creator and career applications;</li>
        <li>to process and deliver store orders and payments;</li>
        <li>to improve the website and understand which content is useful (analytics — only if you agree);</li>
        <li>to send updates or marketing messages — only if you separately opt in;</li>
        <li>to protect our services from spam and abuse, and to comply with legal obligations.</li>
      </ul>

      <h2>3. Consent and your choices</h2>
      <p>
        When you submit a form or place an order, you tick a box to agree to this notice; that is your consent to the
        use described above. You can <strong>withdraw your consent</strong> at any time by emailing{' '}
        <a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a>. Withdrawing consent is as easy as giving it,
        and does not affect processing we already carried out while your consent was valid. If withdrawing consent means
        we can no longer provide a service you asked for, we will tell you.
      </p>

      <h2>4. Children</h2>
      <p>
        Our website and services are intended for people who are <strong>18 years of age or older</strong>. We ask you
        to confirm your age when you apply as a creator or freelancer or place a store order, and we do not knowingly
        collect the personal data of anyone under 18 or carry out tracking, behavioural monitoring or targeted
        advertising directed at children. If you believe a child has given us personal data, contact us and we will
        delete it.
      </p>

      <h2>5. Services that process data for us</h2>
      <p>We do not sell or rent your personal information. We use trusted providers (Data Processors) to run the website and services:</p>
      <ul>
        <li>
          <strong>Vercel</strong> — website hosting.
        </li>
        <li>
          <strong>Google Workspace (Apps Script and Google Sheets)</strong> — storing form submissions so our team can
          respond.
        </li>
        <li>
          <strong>Resend</strong> — emailing each form submission and order confirmation to our team and to you.
        </li>
        <li>
          <strong>Discord</strong> — a copy of each form submission in our team’s private channel, so we reply sooner.
        </li>
        <li>
          <strong>Razorpay</strong> — processing store payments. Your card/UPI details are handled by Razorpay and are
          never seen or stored by us.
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
      <p>
        Some of these providers process data on servers outside India (for example in the United States). We only use
        providers that commit to protecting your data, and we transfer data abroad only as permitted by the DPDP Act.
        We may also share information if required by law or to protect our rights, safety or property.
      </p>

      <h2>6. How long we keep your data</h2>
      <p>
        We keep enquiry, application and order data only as long as needed for the purpose it was collected. In
        practice we keep form and application data for up to <strong>24 months</strong> after our last contact with
        you, after which it is deleted, unless a longer period is required by law (for example tax records for store
        orders). Rate-limiting records are kept only for a few minutes.
      </p>

      <h2>7. Your rights</h2>
      <p>If you are in India, the DPDP Act gives you the right to:</p>
      <ul>
        <li>access a summary of the personal data we hold about you and how we process it;</li>
        <li>correct, complete, update or erase your personal data;</li>
        <li>raise a grievance with us (see below) and have it addressed;</li>
        <li>nominate another person to exercise these rights on your behalf if you die or become incapacitated;</li>
        <li>withdraw your consent at any time.</li>
      </ul>
      <p>
        If you are in the EEA, the UK or Switzerland, you additionally have the rights available under the GDPR / UK
        GDPR / FADP, including to object to or restrict certain processing and to data portability.
      </p>

      <h2>8. Grievance redressal — how to exercise your rights</h2>
      <p>
        To exercise any of these rights, or if you have a concern about how we handle your data, contact our grievance
        officer:
      </p>
      <p>
        Email: <a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a>
        <br />
        {site.name}, {site.address.locality}, {site.address.region}, {site.address.country}
      </p>
      <p>
        We aim to acknowledge and respond to every request within <strong>30 days</strong>. If you are in India and are
        not satisfied with our response, you may complain to the <strong>Data Protection Board of India</strong>.
      </p>

      <h2 id="cookies">9. Cookies</h2>
      <p>
        The website itself does not need cookies to work. We use Google Analytics, which sets cookies (named{' '}
        <code>_ga</code> and <code>_ga_…</code>) to count visits and see which pages are useful. Advertising features
        are switched off, and we do not use the data to show you ads.
      </p>
      <p>
        If you are in India, the European Economic Area, the United Kingdom or Switzerland, analytics cookies are set
        only after you choose “Accept”. You can change your choice at any time with “Cookie settings” at the bottom of
        every page, or block cookies in your browser settings.
      </p>

      <h2>10. How we protect your data</h2>
      <p>
        We take reasonable technical and organisational measures to protect your information. No method of transmission
        over the internet is completely secure, so we cannot guarantee absolute security. If a data breach is likely to
        affect you, we will notify you and the relevant authority as required by law.
      </p>

      <h2>11. Third-party links</h2>
      <p>
        Our website links to other websites (for example social networks and creators’ channels). We are not
        responsible for their content or privacy practices.
      </p>

      <h2>12. Changes to this policy</h2>
      <p>We may update this policy from time to time. Changes will appear on this page with a new “Last updated” date.</p>

      <h2>13. Contact us</h2>
      <p>
        Privacy &amp; grievances: <a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a>
        <br />
        General enquiries: <a href={`mailto:${site.email}`}>{site.email}</a>
        <br />
        Phone / WhatsApp: <a href={site.phoneHref}>{site.phone}</a>
        <br />
        {site.name}, {site.address.locality}, {site.address.region}, {site.address.country}
      </p>
      <p>
        <em>A copy of this notice is available in Hindi on request — email {site.privacyEmail}.</em>
      </p>
    </LegalPage>
  );
}
