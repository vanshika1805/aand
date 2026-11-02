/**
 * Country pages (/locations/[slug]): working with an Indian development team from abroad — time zones, the data,
 * tax, invoicing and accessibility rules a build takes care of, and what businesses there ask us to build.
 * Rules are summaries, not legal advice; keep them general and re-check them when `updated` changes (owner check).
 * Promises must match the site-wide ones: calls in your hours, NDA before discovery, you own the code once paid for.
 */
import type { Country } from './types';

const UPDATED = '2026-10-31';

export const countries: Country[] = [
  {
    slug: 'usa',
    name: 'United States',
    the: 'the US',
    region: 'Americas',
    h1: 'Software, apps and AI for *US businesses,* built in India.',
    keyword: 'offshore software development for US companies',
    seoTitle: 'Offshore Software Development for US Companies',
    description:
      'SaaS MVPs, AI agents, internal tools and apps for US companies, built by a team in India — calls in your hours, NDA first, you own the code. Try the demos.',
    answer:
      'Arcade Alliance Network is a software development company in Lucknow, India, building SaaS products, AI agents and chatbots, internal tools and mobile apps for US businesses — working remotely, with calls in your hours, an NDA before discovery and full ownership of the code once it’s paid for.',
    zone: { city: 'New York', name: 'Eastern Time', offset: -5, summer: -4 },
    demand: [
      {
        title: 'SaaS MVPs',
        text: 'A clickable prototype, then a working first version with sign-up, billing, an admin panel and analytics.',
      },
      {
        title: 'AI agents and chatbots',
        text: 'Support and sales bots grounded in your documents, voice agents that answer calls, and automations between your tools.',
      },
      {
        title: 'Internal tools',
        text: 'Dashboards, helpdesks and workflow tools that replace spreadsheets and connect to the systems you already use.',
      },
      {
        title: 'Mobile apps',
        text: 'iPhone and Android apps for customers or field teams, with a web admin behind them.',
      },
    ],
    fits: [
      'multi-tenant-saas-platform',
      'website-ai-chatbot',
      'ai-voice-calling-agent',
      'business-intelligence-dashboard',
      'helpdesk-ticketing-system',
      'lead-enrichment-automation',
    ],
    rules: [
      {
        title: 'Privacy, state by state',
        text: 'There is no single federal privacy law: California’s CCPA/CPRA and a growing list of state laws set notice, opt-out and data-request rules. Builds include consent records, data export and deletion.',
      },
      {
        title: 'Health data and HIPAA',
        text: 'Apps that handle protected health information need HIPAA safeguards and a Business Associate Agreement with every vendor that touches the data, hosting included.',
      },
      {
        title: 'Accessibility',
        text: 'Websites are a frequent target of ADA lawsuits. We design to WCAG 2.2 AA so screen-reader and keyboard users can use every page.',
      },
      {
        title: 'Sales tax',
        text: 'Sales tax is set by states and cities, so checkouts use a tax service such as Stripe Tax or Avalara instead of hard-coded rates.',
      },
      {
        title: 'Paying a vendor in India',
        text: 'Your accounts team will usually ask a foreign vendor for a W-8BEN-E form; milestones and currency are set in the contract.',
      },
    ],
    faqs: [
      {
        q: 'How do time zones work with a team in India?',
        a: 'India is 9.5 to 10.5 hours ahead of New York and 12.5 to 13.5 hours ahead of California. Calls go in your morning — our evening — and written updates keep work moving while you sleep.',
      },
      {
        q: 'Who owns the code and the IP?',
        a: 'You do. Once the project is paid for, the source code, designs and accounts are yours, and the contract can assign the intellectual property to your company. We hand over repositories, credentials and documentation.',
      },
      {
        q: 'Will you sign an NDA?',
        a: 'Yes — we are happy to sign an NDA before discovery, so you can share your idea and data safely.',
      },
      {
        q: 'Can you build HIPAA-ready apps?',
        a: 'We build the technical safeguards HIPAA expects — access controls, audit logs, encryption — on hosting that signs a Business Associate Agreement with you. Compliance also depends on your own policies, so bring your compliance lead in early.',
      },
      {
        q: 'Do you have a US office?',
        a: 'No. Our team is in Lucknow, India, and works with US clients remotely — calls, written updates and shared project boards.',
      },
    ],
    tone: 'blue',
    updated: UPDATED,
  },
  {
    slug: 'canada',
    name: 'Canada',
    the: 'Canada',
    region: 'Americas',
    h1: 'Software, apps and AI for *Canadian businesses,* built in India.',
    keyword: 'offshore software development Canada',
    seoTitle: 'Offshore Software Development for Canadian Businesses',
    description:
      'Apps, SaaS, AI agents and internal tools for Canadian businesses, built in India — designed for PIPEDA and Quebec’s Law 25, bilingual-ready, in your hours.',
    answer:
      'We build web apps, SaaS products, AI chatbots and internal tools for Canadian businesses from our studio in Lucknow, India — with privacy designed around PIPEDA and Quebec’s Law 25, English and French interfaces where you need them, calls in your hours and full ownership of the code.',
    zone: { city: 'Toronto', name: 'Eastern Time', offset: -5, summer: -4 },
    demand: [
      {
        title: 'Bilingual websites and apps',
        text: 'English and French versions kept in step, with French wherever Quebec customers need it.',
      },
      {
        title: 'SaaS and start-up MVPs',
        text: 'A working first version with sign-up, billing and an admin panel, then features in short cycles.',
      },
      {
        title: 'AI assistants',
        text: 'Support and document Q&A bots that answer from your content and hand over to a person.',
      },
      {
        title: 'Booking and field service',
        text: 'Scheduling, work orders and invoicing for trades, clinics and service businesses.',
      },
    ],
    fits: [
      'saas-marketing-website',
      'multi-tenant-saas-platform',
      'document-qa-chatbot',
      'amc-service-crm',
      'home-services-booking-app',
      'clinic-appointment-queue-app',
    ],
    rules: [
      {
        title: 'PIPEDA and provincial laws',
        text: 'Federal PIPEDA covers most private-sector personal data, and Alberta, British Columbia and Quebec have their own laws. You stay accountable for data a vendor handles, so the contract spells out the safeguards.',
      },
      {
        title: 'Quebec’s Law 25',
        text: 'Requires a privacy impact assessment before personal data leaves Quebec, a person in charge of privacy and clear consent. We build the consent and data-request screens.',
      },
      {
        title: 'French language',
        text: 'Quebec’s Charter of the French Language expects French on websites and commercial documents for Quebec customers.',
      },
      {
        title: 'Anti-spam (CASL)',
        text: 'Commercial emails and texts need consent first; forms record when and how it was given.',
      },
      {
        title: 'Sales taxes',
        text: 'GST/HST, plus PST or QST in some provinces, calculated by province at checkout.',
      },
      {
        title: 'Accessibility',
        text: 'Ontario’s AODA expects WCAG 2.0 AA websites from larger organisations; we design to WCAG 2.2 AA, which goes further.',
      },
    ],
    faqs: [
      {
        q: 'What is the time difference between Canada and India?',
        a: 'India is 9.5 to 10.5 hours ahead of Toronto and 12.5 to 13.5 hours ahead of Vancouver. Calls go in your morning, and written updates keep work moving overnight.',
      },
      {
        q: 'Can our data stay in Canada?',
        a: 'Yes. The system can run in a Canadian cloud region — AWS, Azure and Google Cloud all have one — with our access limited to what the work needs.',
      },
      {
        q: 'Can the app be in English and French?',
        a: 'Yes. Every screen, email and document can be bilingual, with users switching language and French shown by default to Quebec customers if you want.',
      },
      {
        q: 'Does our company own the finished app?',
        a: 'Yes, once it’s paid for — source code, designs, accounts and documentation are handed over to you.',
      },
      {
        q: 'Do you have an office in Canada?',
        a: 'No. Our team is in Lucknow, India, and works with Canadian clients remotely.',
      },
    ],
    tone: 'red',
    updated: UPDATED,
  },
  {
    slug: 'uk',
    name: 'United Kingdom',
    the: 'the UK',
    region: 'Europe',
    h1: 'Software, apps and AI for *UK businesses,* built in India.',
    keyword: 'offshore software development UK',
    seoTitle: 'Offshore Software Development for UK Businesses',
    description:
      'Web apps, SaaS, AI agents and integrations for UK businesses, built in India — UK GDPR-ready, Xero and MTD aware, with about five hours of daily overlap.',
    answer:
      'We build web apps, SaaS products, AI agents and integrations for UK businesses from our studio in Lucknow, India — designed for UK GDPR, connected to tools like Xero and Stripe, with about five working hours of overlap every day and full ownership of the code once it’s paid for.',
    zone: { city: 'London', name: 'UK time', offset: 0, summer: 1 },
    demand: [
      {
        title: 'SaaS and start-up products',
        text: 'MVPs and new modules built in short cycles, with demos you can test.',
      },
      {
        title: 'Integrations',
        text: 'Accounting, CRM and e-commerce tools — Xero, QuickBooks, HubSpot, Shopify — connected so data is entered once.',
      },
      {
        title: 'AI agents',
        text: 'Support, sales and voice agents that answer from your content and hand over to your team.',
      },
      {
        title: 'Booking and service apps',
        text: 'Appointment, field-service and membership apps for clinics, trades, gyms and salons.',
      },
    ],
    fits: [
      'multi-tenant-saas-platform',
      'website-ai-chatbot',
      'ai-voice-calling-agent',
      'salon-gym-booking-website',
      'amc-service-crm',
      'ai-email-triage',
    ],
    rules: [
      {
        title: 'UK GDPR transfers',
        text: 'Personal data reaching a team in India needs a transfer safeguard — usually the ICO’s International Data Transfer Agreement or the UK Addendum to the EU clauses — plus a data processing agreement.',
      },
      {
        title: 'Making Tax Digital',
        text: 'VAT-registered businesses keep digital records and file through MTD-compatible software, so builds pass VAT data to Xero, QuickBooks or Sage instead of re-keying it.',
      },
      {
        title: 'VAT on our services',
        text: 'Business services bought from an overseas supplier usually fall under the reverse charge, which your accountant accounts for.',
      },
      {
        title: 'Cookies and marketing (PECR)',
        text: 'Non-essential cookies and marketing emails need consent, so sites ship with a proper consent banner.',
      },
      {
        title: 'Accessibility',
        text: 'The Equality Act expects reasonable adjustments, and public-sector sites must meet WCAG 2.2 AA; we design every site to that standard.',
      },
      {
        title: 'Payments',
        text: 'Cards and wallets through Stripe, Direct Debit through GoCardless, and Open Banking payments where they fit.',
      },
    ],
    faqs: [
      {
        q: 'How much of the working day overlaps with India?',
        a: 'India is 4.5 hours ahead of the UK in summer and 5.5 in winter, so your morning overlaps our afternoon — four and a half to five and a half hours of shared working time every day.',
      },
      {
        q: 'Can a team in India work on our data under UK GDPR?',
        a: 'Yes, with the right safeguards: a data processing agreement and an approved transfer mechanism such as the IDTA or UK Addendum. The system can also run in a UK cloud region with our access limited to what the work needs. Your DPO or adviser should confirm the details.',
      },
      {
        q: 'Can the system send VAT data to Xero?',
        a: 'Yes. Invoices, payments and VAT codes can sync to Xero, QuickBooks or Sage, so your MTD returns come from the same records.',
      },
      {
        q: 'Will our UK company own the code?',
        a: 'Yes. Once the project is paid for, repositories, designs, accounts and documentation are handed over to you.',
      },
      {
        q: 'Do you have a UK office?',
        a: 'No. Our team is in Lucknow, India, and works with UK clients remotely, in your working hours.',
      },
    ],
    tone: 'indigo',
    updated: UPDATED,
  },
  {
    slug: 'europe',
    name: 'Europe',
    the: 'Europe',
    region: 'Europe',
    alsoCovers: ['Germany', 'Netherlands', 'France', 'Ireland', 'Belgium', 'Nordic countries'],
    h1: 'Software, apps and AI for *European businesses,* built in India.',
    keyword: 'offshore software development Europe',
    seoTitle: 'Offshore Software Development for European Businesses',
    description:
      'GDPR-ready apps, SaaS, AI agents and e-invoicing integrations for EU businesses, built in India — multilingual, accessible, in your hours. Try the live demos.',
    answer:
      'We build web apps, SaaS products, AI agents and integrations for businesses across the EU from our studio in Lucknow, India — GDPR-ready with standard contractual clauses, multilingual, accessible under the European Accessibility Act and ready for national e-invoicing rules, with calls in your working hours.',
    zone: {
      city: 'Berlin',
      name: 'Central European Time',
      offset: 1,
      summer: 2,
    },
    demand: [
      {
        title: 'Multilingual products',
        text: 'Products and websites in several languages, with dates, currencies and addresses formatted per country.',
      },
      {
        title: 'E-invoicing and finance',
        text: 'Invoices in the structured formats national rules require, sent over Peppol through your accounting system or provider.',
      },
      {
        title: 'AI assistants',
        text: 'Support and document assistants that answer from your content, say they are an AI and hand over to a person.',
      },
      {
        title: 'E-commerce',
        text: 'Stores and checkouts with local payment methods and accessible design.',
      },
    ],
    fits: [
      'multi-tenant-saas-platform',
      'saas-marketing-website',
      'document-qa-chatbot',
      'ecommerce-website-development',
      'invoicing-payment-reminders',
      'ai-email-triage',
    ],
    rules: [
      {
        title: 'GDPR transfers',
        text: 'India has no EU adequacy decision, so personal data reaching our team is covered by the Commission’s standard contractual clauses and a data processing agreement — or kept in an EU cloud region with limited access.',
      },
      {
        title: 'European Accessibility Act',
        text: 'Since June 2025, e-commerce, banking and many other consumer services must be accessible. We design to WCAG 2.2 AA, above the 2.1 AA level the EN 301 549 standard refers to.',
      },
      {
        title: 'E-invoicing rules',
        text: 'Belgium requires structured B2B e-invoices from 2026, Germany is phasing them in from 2025 and France from September 2026 — builds output formats such as Peppol UBL, XRechnung or Factur-X.',
      },
      {
        title: 'VAT reverse charge',
        text: 'Business services from a non-EU supplier usually fall under the reverse charge, accounted for by your business.',
      },
      {
        title: 'EU AI Act',
        text: 'Chatbots must make clear that people are talking to an AI. Ours say so on screen, and higher-risk uses get human review built in.',
      },
      {
        title: 'Local payments',
        text: 'SEPA transfers and direct debits, cards and wallets, and local methods like iDEAL through your payment provider.',
      },
    ],
    faqs: [
      {
        q: 'What is the time difference between Central Europe and India?',
        a: 'India is 3.5 hours ahead of Central Europe in summer and 4.5 in winter, so your morning and early afternoon overlap our working day — around six hours a day.',
      },
      {
        q: 'Is it GDPR-compliant to work with a team in India?',
        a: 'It can be: with a data processing agreement, the EU standard contractual clauses and a transfer impact assessment. Often the simplest route is hosting in an EU region and limiting what our team can access. Your DPO should sign off the details.',
      },
      {
        q: 'Can you build in several European languages?',
        a: 'Yes. Interfaces, emails and documents can carry a version per language, with dates, numbers and currencies formatted for each country.',
      },
      {
        q: 'Can our invoices meet Germany’s or France’s e-invoicing rules?',
        a: 'Yes. The system can produce structured invoices such as XRechnung, ZUGFeRD/Factur-X or Peppol UBL and send them through your accounting software or access point.',
      },
      {
        q: 'Do you have an office in Europe?',
        a: 'No. Our team is in Lucknow, India, and works with European clients remotely.',
      },
    ],
    tone: 'violet',
    updated: UPDATED,
  },
  {
    slug: 'uae',
    name: 'United Arab Emirates',
    the: 'the UAE',
    region: 'Middle East',
    h1: 'Software, apps and AI for *UAE businesses,* built in India.',
    keyword: 'software development company for UAE',
    seoTitle: 'Software & App Development for UAE Businesses',
    description:
      'Arabic-English apps, ERPs, CRMs, WhatsApp AI agents and VAT-ready billing for UAE businesses, built in India — 1.5 hours ahead of Dubai. Try the live demos.',
    answer:
      'We build Arabic and English websites and apps, ERPs, CRMs, WhatsApp AI agents and VAT-ready billing for UAE businesses from our studio in Lucknow, India — just 1.5 hours ahead of Dubai, so we share almost the whole working day, with full ownership of the code once it’s paid for.',
    zone: { city: 'Dubai', name: 'Gulf Standard Time', offset: 4 },
    demand: [
      {
        title: 'WhatsApp-first sales',
        text: 'AI agents that answer, quote and take orders on WhatsApp in English and Arabic.',
      },
      {
        title: 'Trading and distribution',
        text: 'Stock, orders and credit across warehouses, branches and free-zone entities.',
      },
      {
        title: 'Real estate',
        text: 'CRMs, listing portals and broker tools for off-plan and secondary sales.',
      },
      {
        title: 'Bilingual apps',
        text: 'Customer apps with proper right-to-left Arabic layouts.',
      },
    ],
    fits: [
      'whatsapp-ai-sales-agent',
      'real-estate-crm',
      'real-estate-listing-portal',
      'distributor-management-system',
      'inventory-purchase-erp',
      'd2c-shopping-app',
    ],
    rules: [
      {
        title: 'VAT',
        text: 'UAE VAT is 5%; invoices show your TRN, the VAT breakdown and the details the Federal Tax Authority asks for.',
      },
      {
        title: 'E-invoicing',
        text: 'The UAE is phasing in e-invoicing through accredited service providers; billing is designed so invoices can go through one when your phase starts.',
      },
      {
        title: 'Data protection',
        text: 'The federal PDPL covers most businesses, while DIFC and ADGM have their own data protection laws — consent and data-request screens follow the one you are under.',
      },
      {
        title: 'Arabic and right-to-left',
        text: 'Layouts mirror properly for Arabic, not just translated, with Arabic or Western digits as you prefer.',
      },
      {
        title: 'Working week',
        text: 'The week runs Monday to Friday; schedules, SLAs and reminders follow it.',
      },
      {
        title: 'Payments',
        text: 'Cards, Apple Pay and buy-now-pay-later through providers such as Stripe, Checkout.com or Tabby.',
      },
    ],
    faqs: [
      {
        q: 'What is the time difference between the UAE and India?',
        a: 'India is 1.5 hours ahead of the UAE, so almost the whole working day overlaps — a 10 am call in Dubai is 11:30 am in India.',
      },
      {
        q: 'Can the app be in Arabic and English?',
        a: 'Yes. Every screen can switch between English and Arabic, with right-to-left layouts mirrored properly rather than just translated.',
      },
      {
        q: 'Is the billing VAT-compliant?',
        a: 'Invoices carry your TRN, VAT breakdown and the details the FTA requires, and are designed to move to e-invoicing through an accredited provider when it applies to you.',
      },
      {
        q: 'Can our data be hosted in the UAE?',
        a: 'Yes. Major clouds, including AWS, Azure and Oracle, have UAE regions, and the system can run there with access controls you approve.',
      },
      {
        q: 'Do you have an office in the UAE?',
        a: 'No. Our team is in Lucknow, India, and works with UAE clients remotely, in your working hours.',
      },
    ],
    tone: 'amber',
    updated: UPDATED,
  },
  {
    slug: 'saudi-arabia',
    name: 'Saudi Arabia',
    the: 'Saudi Arabia',
    region: 'Middle East',
    alsoCovers: ['Qatar', 'Kuwait', 'Oman', 'Bahrain'],
    h1: 'Software, apps and AI for *Saudi businesses,* built in India.',
    keyword: 'software development company for Saudi Arabia',
    seoTitle: 'Software & App Development for Saudi Arabia & the Gulf',
    description:
      'Arabic-first apps, ZATCA-ready e-invoicing, ERPs, HR and AI agents for Saudi and Gulf businesses, built in India — 2.5 hours ahead of Riyadh. Try the demos.',
    answer:
      'We build Arabic-first websites and apps, ZATCA-ready billing, ERPs, HR systems and AI agents for businesses in Saudi Arabia and the wider Gulf from our studio in Lucknow, India — 2.5 hours ahead of Riyadh, with calls in your working hours and full ownership of the code once it’s paid for.',
    zone: { city: 'Riyadh', name: 'Arabia Standard Time', offset: 3 },
    demand: [
      {
        title: 'ZATCA e-invoicing',
        text: 'Billing that produces compliant e-invoices with QR codes and connects to ZATCA’s platform in your integration wave.',
      },
      {
        title: 'Arabic-first apps',
        text: 'Customer and staff apps designed right-to-left first, with English as the second language.',
      },
      {
        title: 'HR and workforce',
        text: 'Attendance, payroll and Saudization (Nitaqat) tracking for multi-site teams.',
      },
      {
        title: 'Trading, contracting and fleets',
        text: 'ERPs for distribution, construction projects and vehicle fleets.',
      },
    ],
    fits: [
      'hrms-payroll-software',
      'geo-face-attendance-app',
      'construction-erp',
      'fleet-transport-management',
      'whatsapp-ai-sales-agent',
      'distributor-management-system',
    ],
    rules: [
      {
        title: 'ZATCA e-invoicing (FATOORA)',
        text: 'E-invoices are mandatory. In the integration phase, businesses join in waves and connect their invoicing to ZATCA’s platform, with XML invoices and QR codes.',
      },
      {
        title: 'VAT',
        text: 'Saudi VAT is 15%; invoices carry the VAT number and breakdown.',
      },
      {
        title: 'Personal Data Protection Law',
        text: 'The PDPL has been enforced since September 2024, with rules on consent, people’s rights over their data and transfers outside the Kingdom.',
      },
      {
        title: 'Arabic and Hijri dates',
        text: 'Arabic interfaces, with Hijri and Gregorian dates side by side where staff and customers expect them.',
      },
      {
        title: 'Working week',
        text: 'The week runs Sunday to Thursday; schedules and reminders follow it.',
      },
      {
        title: 'Payments',
        text: 'mada cards, Apple Pay, STC Pay and SADAD through local payment gateways.',
      },
      {
        title: 'Other Gulf states',
        text: 'Qatar, Kuwait, Oman and Bahrain each set their own tax and data rules, so invoices and consent screens are configured per country.',
      },
    ],
    faqs: [
      {
        q: 'Can the billing connect to ZATCA?',
        a: 'Yes. Invoices are generated in ZATCA’s XML format with the QR code, and the system can be onboarded to the FATOORA platform when your wave is due.',
      },
      {
        q: 'What is the time difference between Saudi Arabia and India?',
        a: 'India is 2.5 hours ahead of Riyadh, so most of the working day overlaps — 10 am in Riyadh is 12:30 pm in India.',
      },
      {
        q: 'Can the software track Saudization?',
        a: 'Yes. Headcount by nationality and the Nitaqat band can be tracked per entity, with alerts before a hiring change moves you into a lower band.',
      },
      {
        q: 'Do you work with Qatar, Kuwait, Oman and Bahrain?',
        a: 'Yes, remotely. Each country has its own tax and data rules, so invoices, consent and hosting are set up for the country you operate in.',
      },
      {
        q: 'Do you have an office in Saudi Arabia?',
        a: 'No. Our team is in Lucknow, India, and works with Gulf clients remotely, in your working hours.',
      },
    ],
    tone: 'emerald',
    updated: UPDATED,
  },
  {
    slug: 'australia',
    name: 'Australia',
    the: 'Australia',
    region: 'Asia-Pacific',
    h1: 'Software, apps and AI for *Australian businesses,* built in India.',
    keyword: 'offshore software development Australia',
    seoTitle: 'Offshore Software Development for Australian Businesses',
    description:
      'Apps, SaaS, AI agents and Xero-connected tools for Australian businesses, built in India — Privacy Act aware, with your afternoon our morning. Try the demos.',
    answer:
      'We build web apps, SaaS products, AI agents and Xero-connected tools for Australian businesses from our studio in Lucknow, India — designed around the Privacy Act and the Australian Privacy Principles, with your afternoon overlapping our morning and full ownership of the code once it’s paid for.',
    zone: {
      city: 'Sydney',
      name: 'Australian Eastern Time',
      offset: 10,
      summer: 11,
    },
    demand: [
      {
        title: 'Booking and job apps',
        text: 'Bookings, quotes, job cards and invoices for trades, clinics, gyms and salons.',
      },
      {
        title: 'SaaS and MVPs',
        text: 'A working first version with sign-up, billing and an admin panel, then features in short cycles.',
      },
      {
        title: 'AI agents',
        text: 'Phone and chat agents that answer after hours and book jobs into your calendar.',
      },
      {
        title: 'Integrations',
        text: 'Xero, MYOB, Shopify and payment tools connected so data is entered once.',
      },
    ],
    fits: [
      'home-services-booking-app',
      'amc-service-crm',
      'ai-voice-calling-agent',
      'gym-management-software',
      'multi-tenant-saas-platform',
      'website-ai-chatbot',
    ],
    rules: [
      {
        title: 'Privacy Act and APP 8',
        text: 'You stay accountable for personal information disclosed overseas, so the contract sets out how it is protected. Small businesses under the turnover threshold may be exempt — check yours.',
      },
      {
        title: 'GST on our services',
        text: 'An overseas supplier generally doesn’t charge Australian GST to a GST-registered business buying services; your accountant handles any reverse charge.',
      },
      {
        title: 'Payroll and STP',
        text: 'Payroll reports through Single Touch Payroll, so builds pass payroll data to Xero or MYOB rather than replace them.',
      },
      {
        title: 'Spam Act',
        text: 'Marketing emails and SMS need consent and an unsubscribe link; forms record the consent.',
      },
      {
        title: 'Payments',
        text: 'Cards, PayID and PayTo, BPAY and buy-now-pay-later through your payment provider.',
      },
      {
        title: 'Accessibility',
        text: 'The Disability Discrimination Act applies to websites; we design to WCAG 2.2 AA.',
      },
    ],
    faqs: [
      {
        q: 'What is the time difference between Australia and India?',
        a: 'Sydney is 4.5 hours ahead of India, or 5.5 in daylight saving, and Perth 2.5 hours ahead. Our morning overlaps your afternoon, and written updates are waiting for you each morning.',
      },
      {
        q: 'Can the system connect to Xero or MYOB?',
        a: 'Yes. Invoices, payments, payroll data and contacts can sync to Xero or MYOB, so your bookkeeper keeps working in the tools they know.',
      },
      {
        q: 'Can our data stay in Australia?',
        a: 'Yes. The system can run in an Australian cloud region, Sydney or Melbourne, with our access limited to what the work needs.',
      },
      {
        q: 'Do we keep the code if we change developers later?',
        a: 'Yes. Once the project is paid for, the code, designs, accounts and documentation are yours, so any developer can pick it up.',
      },
      {
        q: 'Do you have an office in Australia?',
        a: 'No. Our team is in Lucknow, India, and works with Australian clients remotely.',
      },
    ],
    tone: 'orange',
    updated: UPDATED,
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    the: 'Singapore',
    region: 'Asia-Pacific',
    h1: 'Software, apps and AI for *Singapore businesses,* built in India.',
    keyword: 'offshore software development Singapore',
    seoTitle: 'Software & App Development for Singapore Businesses',
    description:
      'Apps, SaaS, AI agents and InvoiceNow-ready billing for Singapore businesses, built in India — PDPA-aware and 2.5 hours behind you. Try the live demos.',
    answer:
      'We build web apps, SaaS products, AI agents and InvoiceNow-ready billing for Singapore businesses from our studio in Lucknow, India — designed around the PDPA, just 2.5 hours behind Singapore so we share most of the working day, with full ownership of the code once it’s paid for.',
    zone: { city: 'Singapore', name: 'Singapore Time', offset: 8 },
    demand: [
      {
        title: 'SaaS for the region',
        text: 'Products built for Singapore and rolled out to Malaysia, Indonesia and beyond, with several currencies and languages.',
      },
      {
        title: 'Fintech and onboarding',
        text: 'Document extraction, onboarding flows and fraud checks.',
      },
      {
        title: 'F&B and retail',
        text: 'QR ordering, kitchen displays, POS and loyalty apps.',
      },
      {
        title: 'AI agents',
        text: 'Customer-service bots in the languages your customers use, handing over to a person when needed.',
      },
    ],
    fits: [
      'multi-tenant-saas-platform',
      'kyc-document-extraction',
      'qr-ordering-kitchen-display',
      'loyalty-rewards-app',
      'website-ai-chatbot',
      'fraud-anomaly-detection',
    ],
    rules: [
      {
        title: 'PDPA',
        text: 'Consent, notification and the Do Not Call registry for marketing; personal data sent abroad needs comparable protection, set out in the contract.',
      },
      {
        title: 'Breach notification',
        text: 'Notifiable data breaches must be reported to the PDPC and the people affected; builds keep access logs to make that possible.',
      },
      {
        title: 'GST and InvoiceNow',
        text: 'GST is 9%. InvoiceNow, Singapore’s Peppol-based e-invoicing network, is being phased in for GST-registered businesses, so billing can send through an access point.',
      },
      {
        title: 'Payments',
        text: 'PayNow, cards, NETS and wallets through local gateways.',
      },
      {
        title: 'Grants',
        text: 'The Productivity Solutions Grant only covers pre-approved solutions from listed vendors. We are not one, so plan budgets without it.',
      },
    ],
    faqs: [
      {
        q: 'What is the time difference between Singapore and India?',
        a: 'India is 2.5 hours behind Singapore, so from midday onwards your working day overlaps ours — about five and a half hours every day.',
      },
      {
        q: 'Is it PDPA-compliant to use a team in India?',
        a: 'It can be. The contract sets out protection comparable to the PDPA, and the system can run in a Singapore cloud region with our access limited to what the work needs.',
      },
      {
        q: 'Can you build for Singapore and the rest of Southeast Asia?',
        a: 'Yes. Several currencies, languages and country tax settings can be built in from the start.',
      },
      {
        q: 'Can we use the Productivity Solutions Grant with you?',
        a: 'No — PSG only covers pre-approved solutions from listed vendors, and we are not one.',
      },
      {
        q: 'Do you have an office in Singapore?',
        a: 'No. Our team is in Lucknow, India, and works with Singapore clients remotely.',
      },
    ],
    tone: 'rose',
    updated: UPDATED,
  },
];
