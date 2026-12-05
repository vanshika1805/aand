import type { Tool } from './types';

/**
 * D-087: country tools for the high-spending markets the site sells into — the UK, UAE, Canada and Australia.
 * Each page targets the biggest local search for its job (VAT, GST/HST, gratuity, take-home pay, tax invoice) and
 * hands visitors on to that country's services page.
 */

const UPDATED = '2026-11-19';
const DOC_PRIVACY = 'Runs in your browser. Your business details and drafts are saved on this device only — nothing is uploaded.';
const doc = { component: 'doc-maker' as const, clientOnly: true, reserve: 'min-h-[48rem]', privacy: DOC_PRIVACY, updated: UPDATED };

const ukCta = {
  title: 'Building software for *a UK business?*',
  text: 'We build invoicing, payroll, booking and customer apps for UK companies, with VAT handled properly — at a fraction of London agency rates.',
  label: 'Software for UK businesses',
  href: '/locations/uk',
};
const uaeCta = {
  title: 'Building software for *the UAE?*',
  text: 'We build billing, HR and customer apps for businesses in Dubai, Abu Dhabi and across the UAE — VAT tax invoices, AED pricing and gratuity in payroll built in.',
  label: 'Software for UAE businesses',
  href: '/locations/uae',
};
const caCta = {
  title: 'Building software for *a Canadian business?*',
  text: 'We build invoicing, payroll and booking software for Canadian businesses, with GST/HST, PST and QST worked out correctly — at offshore rates.',
  label: 'Software for Canadian businesses',
  href: '/locations/canada',
};
const auCta = {
  title: 'Building software for *an Australian business?*',
  text: 'We build invoicing, booking and customer apps for Australian businesses, with GST and ABN details handled — at a fraction of local agency rates.',
  label: 'Software for Australian businesses',
  href: '/locations/australia',
};

export const intlTools: Tool[] = [
  // ─── Calculators ───────────────────────────────────────────────────────────────────────────────
  {
    slug: 'vat-calculator',
    group: 'gst-tax-payroll',
    name: 'VAT Calculator',
    title: 'VAT *calculator*',
    seoTitle: 'VAT Calculator — Add or Remove VAT (UK 20% & More)',
    description: 'Free VAT calculator: add or remove VAT at 20%, 5% or any rate. UK, UAE, Saudi Arabia, Ireland, Germany, France and 11 more countries, with their rates.',
    keyword: 'vat calculator',
    keywords: ['vat calculator', 'vat calculator uk', 'reverse vat calculator', 'remove vat calculator', 'add vat calculator', '20% vat calculator', 'vat calculator ireland', 'vat calculator germany'],
    intro: 'Add VAT to a net price or take it out of a VAT-inclusive total, at the standard or reduced rate for 17 countries. Net, VAT and gross update as you type.',
    question: 'How do I calculate VAT?',
    answer:
      'To add VAT, multiply the net price by 1 plus the rate: at the UK’s 20%, £100 × 1.2 = £120, of which £20 is VAT. To remove VAT from a total, divide by the same figure: £120 ÷ 1.2 = £100. A common mistake is taking 20% off the gross — that gives £96, not £100.',
    steps: ['Choose the country — its standard rate is filled in.', 'Enter the price, or switch to removing VAT from a total.', 'Pick the standard or a reduced rate, or type your own.', 'Read the net, VAT and gross amounts.'],
    formula: {
      title: 'VAT formulas',
      lines: ['Gross = net × (1 + rate ÷ 100)', 'Net = gross ÷ (1 + rate ÷ 100)', 'VAT = gross − net'],
      example: ['At 20%: £250 net × 1.2 = £300 gross (£50 VAT)', 'At 20%: £300 gross ÷ 1.2 = £250 net', 'At 5% (UAE): AED 1,050 ÷ 1.05 = AED 1,000 net'],
    },
    faqs: [
      {
        q: 'What is the VAT rate in the UK?',
        a: 'The standard rate is 20%. A reduced 5% rate applies to things like home energy and children’s car seats, and 0% to most food, books and children’s clothes. Some supplies, such as insurance and financial services, are exempt.',
      },
      { q: 'When must a UK business register for VAT?', a: 'When VAT-taxable turnover goes over £90,000 in any rolling 12 months, or you expect it to in the next 30 days alone. You can register voluntarily below that.' },
      { q: 'How do I remove 20% VAT from a price?', a: 'Divide the VAT-inclusive price by 1.2. The VAT is the difference — or simply the gross price ÷ 6, so £60 includes £10 of VAT.' },
      {
        q: 'What are VAT rates in Europe?',
        a: 'Among the countries here, standard rates run from 8.1% in Switzerland to 23% in Ireland: Germany 19%, France 20%, Spain and the Netherlands 21%, Italy 22%. Pick a country to see its reduced rates — Germany cut restaurant food to 7% in January 2026, and Ireland cut it to 9% in July 2026.',
      },
    ],
    related: ['uae-vat-calculator', 'uk-invoice-generator', 'uk-salary-calculator', 'australia-gst-calculator'],
    cta: ukCta,
    sources: [
      { name: 'GOV.UK — VAT rates', url: 'https://www.gov.uk/vat-rates' },
      { name: 'GOV.UK — VAT registration thresholds', url: 'https://www.gov.uk/vat-registration/when-to-register' },
    ],
    market: 'UK',
    updated: UPDATED,
    component: 'vat',
    props: { country: 'GB' },
    reserve: 'min-h-[40rem]',
  },
  {
    slug: 'uae-vat-calculator',
    group: 'gst-tax-payroll',
    name: 'UAE VAT Calculator',
    title: 'UAE VAT *calculator*',
    seoTitle: 'UAE VAT Calculator — Add or Remove 5% VAT in AED',
    description: 'Free UAE VAT calculator for Dubai, Abu Dhabi and every emirate: add 5% VAT to a price or take it out of a total in AED. Saudi, Bahrain and Oman rates too.',
    keyword: 'uae vat calculator',
    keywords: ['uae vat calculator', 'vat calculator dubai', '5% vat calculator', 'vat calculator uae online', 'reverse vat calculator uae', 'saudi vat calculator'],
    intro: 'Add 5% VAT to a price or find the VAT inside an AED total — for Dubai, Abu Dhabi and every emirate. Saudi Arabia, Bahrain and Oman are one tap away.',
    question: 'How do I calculate 5% VAT in the UAE?',
    answer:
      'Multiply the price before VAT by 1.05 to get the total: AED 1,000 becomes AED 1,050, including AED 50 of VAT. To find the VAT inside a total, divide by 1.05 and subtract — or divide the total by 21. VAT is 5% across all seven emirates; some supplies, such as exports, are zero-rated.',
    steps: ['The United Arab Emirates is already selected at 5%.', 'Enter the price, or switch to removing VAT from a total.', 'Read the amount before VAT, the VAT and the total in AED.', 'Pick Saudi Arabia, Bahrain or Oman to compare Gulf rates.'],
    formula: {
      title: 'UAE VAT formulas',
      lines: ['Total = price × 1.05', 'Price before VAT = total ÷ 1.05', 'VAT inside a total = total ÷ 21'],
      example: ['AED 2,400 × 1.05 = AED 2,520 (AED 120 VAT)', 'AED 2,520 ÷ 21 = AED 120 VAT'],
    },
    faqs: [
      {
        q: 'Who must register for VAT in the UAE?',
        a: 'Businesses whose taxable supplies and imports went over AED 375,000 in the past 12 months, or will in the next 30 days, must register with the Federal Tax Authority. Voluntary registration is allowed from AED 187,500.',
      },
      { q: 'Is VAT the same in Dubai and Abu Dhabi?', a: 'Yes. VAT is a federal tax at 5% in all seven emirates. Designated free zones treat some movements of goods differently, but services there are taxed as normal.' },
      {
        q: 'What is zero-rated in the UAE?',
        a: 'Exports outside the GCC, international transport, the first supply of new residential buildings, certain education and healthcare, investment-grade precious metals, and crude oil and natural gas.',
      },
      { q: 'What is the VAT rate in Saudi Arabia?', a: '15%, since July 2020. Bahrain charges 10% and Oman 5%. Kuwait and Qatar have not introduced VAT.' },
    ],
    related: ['uae-tax-invoice-generator', 'uae-gratuity-calculator', 'vat-calculator', 'profit-margin-calculator'],
    cta: uaeCta,
    sources: [{ name: 'UAE Federal Tax Authority', url: 'https://tax.gov.ae/en/' }],
    market: 'AE',
    updated: UPDATED,
    component: 'vat',
    props: { country: 'AE' },
    reserve: 'min-h-[40rem]',
  },
  {
    slug: 'australia-gst-calculator',
    group: 'gst-tax-payroll',
    name: 'Australian GST Calculator',
    title: 'Australian GST *calculator*',
    seoTitle: 'GST Calculator Australia — Add or Remove 10% GST',
    description: 'Free Australian GST calculator: add 10% GST to a price or take it out of a GST-inclusive total (divide by 11). Works for New Zealand’s 15% GST too.',
    keyword: 'gst calculator australia',
    keywords: ['gst calculator', 'gst calculator australia', 'gst calculator nz', 'reverse gst calculator', 'add gst calculator', 'remove gst calculator'],
    intro: 'Add 10% GST to a price, or find the GST in a GST-inclusive total — the divide-by-11 rule, done for you. New Zealand (15%) and Singapore (9%) are one tap away.',
    question: 'How do I calculate GST in Australia?',
    answer:
      'To add GST, multiply the GST-exclusive price by 1.1: $200 becomes $220. To find the GST in a GST-inclusive price, divide it by 11 — $220 ÷ 11 = $20 — and the price before GST is the total ÷ 1.1. GST is 10% on most goods and services; basic food, most health and education are GST-free.',
    steps: ['Australia is already selected at 10%.', 'Enter the price, or switch to removing GST from a total.', 'Read the price before GST, the GST and the total.', 'Choose New Zealand or Singapore for their GST rates.'],
    formula: {
      title: 'GST formulas (10%)',
      lines: ['GST-inclusive price = price × 1.1', 'GST in an inclusive price = price ÷ 11', 'Price before GST = inclusive price ÷ 1.1'],
      example: ['$1,500 × 1.1 = $1,650', '$1,650 ÷ 11 = $150 GST'],
    },
    faqs: [
      { q: 'When do I need to register for GST in Australia?', a: 'When your GST turnover reaches $75,000 a year ($150,000 for non-profits). Taxi and ride-sourcing drivers must register whatever their turnover.' },
      { q: 'When must I give a tax invoice?', a: 'For taxable sales over $82.50 including GST, when the buyer asks for one — within 28 days. Our Australian tax invoice generator adds your ABN and shows the GST.' },
      { q: 'What is the GST rate in New Zealand?', a: '15%. To find the GST in a New Zealand GST-inclusive price, multiply by 3 and divide by 23. Pick New Zealand in the country list to work it out.' },
    ],
    related: ['australia-tax-invoice-generator', 'vat-calculator', 'profit-margin-calculator', 'discount-calculator'],
    cta: auCta,
    sources: [{ name: 'Australian Taxation Office — GST', url: 'https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst' }],
    market: 'AU',
    updated: UPDATED,
    component: 'vat',
    props: { country: 'AU' },
    reserve: 'min-h-[40rem]',
  },
  {
    slug: 'canada-sales-tax-calculator',
    group: 'gst-tax-payroll',
    name: 'Canada Sales Tax Calculator',
    title: 'Canadian sales tax *calculator*',
    seoTitle: 'Canada Sales Tax Calculator — GST, HST, PST & QST 2026',
    description: 'Free Canadian sales tax calculator for 2026: GST, HST, PST and QST for every province and territory. Add tax to a price or take it out of a total.',
    keyword: 'sales tax calculator canada',
    keywords: ['sales tax calculator canada', 'hst calculator', 'gst calculator canada', 'ontario hst calculator', 'quebec tax calculator', 'reverse sales tax calculator canada', 'bc pst calculator'],
    intro: 'Pick a province and the right mix of GST, HST, PST or QST is applied — add tax to a price or pull it out of a receipt total, with every province’s 2026 rate in one table.',
    question: 'How much is sales tax in Canada?',
    answer:
      'It depends on the province. Ontario charges 13% HST; New Brunswick, Newfoundland and Labrador and PEI 15% HST; Nova Scotia 14% HST. Quebec adds 9.975% QST to the 5% GST (14.975%), BC 7% PST, Manitoba 7% RST and Saskatchewan 6% PST. Alberta and the three territories charge only the 5% GST.',
    steps: ['Choose the province or territory where the sale happens.', 'Enter the price before tax, or switch to taking tax out of a total.', 'See the GST, PST, QST or HST and the total.', 'Tap any row in the table to switch province.'],
    formula: {
      title: 'How Canadian sales tax is worked out',
      lines: ['HST provinces: tax = price × HST rate', 'GST + PST or QST provinces: both are charged on the price before tax', 'Price before tax = total ÷ (1 + combined rate)'],
      example: ['Ontario: $100 + 13% HST = $113', 'Quebec: $100 + $5 GST + $9.98 QST = $114.98'],
    },
    faqs: [
      { q: 'Is QST charged on top of GST?', a: 'No. Since 2013 QST is charged on the price before GST, so the combined rate in Quebec is 14.975%, not 15.47%.' },
      { q: 'When does a business have to register for GST/HST?', a: 'Once taxable revenue goes over $30,000 in a single calendar quarter or over four consecutive quarters. Below that you are a small supplier and registration is optional.' },
      {
        q: 'Which province’s tax do I charge when I sell online?',
        a: 'Generally the province where the customer receives the goods or service. A GST/HST-registered seller in Alberta shipping to Ontario charges 13% HST. Provinces with PST or QST have their own registration rules for out-of-province sellers.',
      },
      {
        q: 'What is exempt from sales tax in Canada?',
        a: 'Basic groceries, prescription drugs and many medical devices are zero-rated, and residential rent, most health care, childcare and financial services are exempt. Provinces set their own PST exemptions — BC exempts children’s clothing, for example.',
      },
    ],
    related: ['canada-invoice-generator', 'sales-tax-calculator', 'vat-calculator', 'discount-calculator'],
    cta: caCta,
    sources: [{ name: 'Canada Revenue Agency — GST/HST rates', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html' }],
    market: 'CA',
    updated: UPDATED,
    component: 'ca-sales-tax',
    reserve: 'min-h-[40rem]',
  },
  {
    slug: 'uae-gratuity-calculator',
    group: 'gst-tax-payroll',
    name: 'UAE Gratuity Calculator',
    title: 'UAE gratuity *calculator*',
    seoTitle: 'UAE Gratuity Calculator 2026 — End of Service Benefits',
    description: 'Free UAE end-of-service gratuity calculator under the 2021 Labour Law: 21 days’ basic pay a year for 5 years, 30 days after. For Dubai and every emirate.',
    keyword: 'gratuity calculator uae',
    keywords: ['gratuity calculator uae', 'end of service calculator uae', 'gratuity calculator dubai', 'uae labour law gratuity', 'eosb calculator', 'final settlement calculator uae'],
    intro: 'Enter your last basic salary and your dates. The calculator applies the UAE Labour Law: 21 days’ pay for each of the first five years, 30 days for each year after, capped at two years’ pay.',
    question: 'How is gratuity calculated in the UAE?',
    answer:
      'Under Federal Decree-Law No. 33 of 2021, an employee with at least one year of continuous service gets 21 days’ basic salary for each of the first five years and 30 days’ basic salary for each year after, pro rata for part years. The total cannot exceed two years’ basic salary, and unpaid leave days are not counted.',
    steps: ['Enter your last basic monthly salary, without allowances.', 'Set your joining date and last working day.', 'Add any unpaid leave days.', 'Choose how your employer works out the daily wage and read your gratuity.'],
    formula: {
      title: 'UAE gratuity formula',
      lines: ['Daily wage = basic monthly salary ÷ 30', 'First 5 years: 21 days × daily wage × years', 'After 5 years: 30 days × daily wage × years', 'Maximum: 24 × basic monthly salary'],
      example: ['Basic AED 10,000 for 7 years: daily wage AED 333.33', '5 × 21 × 333.33 = AED 35,000; 2 × 30 × 333.33 = AED 20,000', 'Gratuity = AED 55,000'],
    },
    faqs: [
      { q: 'Do I lose gratuity if I resign?', a: 'No. Under the 2021 Labour Law, an employee who resigns after at least one year of service gets the full gratuity — the old cuts for resigning before three or five years no longer apply.' },
      { q: 'Is gratuity worked out on basic or total salary?', a: 'On your last basic salary only. Housing, transport and other allowances are left out unless your contract says otherwise.' },
      { q: 'When must the gratuity be paid?', a: 'With the rest of your final settlement, within 14 days of the contract ending.' },
      {
        q: 'Does this apply in DIFC, ADGM and free zones?',
        a: 'Most free zones follow the federal law. DIFC replaced gratuity with the DEWS savings plan in 2020 and ADGM has its own employment regulations, so check those rules instead.',
      },
    ],
    related: ['uae-vat-calculator', 'uae-tax-invoice-generator', 'offer-letter-generator', 'hourly-to-salary-calculator'],
    cta: uaeCta,
    sources: [{ name: 'Ministry of Human Resources and Emiratisation (MOHRE)', url: 'https://www.mohre.gov.ae/en/' }],
    market: 'AE',
    updated: UPDATED,
    component: 'uae-gratuity',
    reserve: 'min-h-[36rem]',
  },
  {
    slug: 'uk-salary-calculator',
    group: 'gst-tax-payroll',
    name: 'UK Salary Calculator',
    title: 'UK take-home pay *calculator*',
    seoTitle: 'UK Salary Calculator 2026/27 — Take-Home Pay After Tax',
    description: 'Free UK salary calculator for 2026/27: take-home pay after income tax, National Insurance, pension and student loan — per year, month and week.',
    keyword: 'salary calculator uk',
    keywords: ['salary calculator uk', 'take home pay calculator', 'uk tax calculator', 'net salary calculator uk', 'income tax calculator uk', 'after tax salary uk', 'student loan repayment calculator'],
    intro: 'See what lands in your bank account: income tax, National Insurance, workplace pension and student loan taken off your salary for the 2026/27 tax year — per year, month and week.',
    question: 'How much tax do I pay on £40,000 in the UK?',
    answer:
      'On a £40,000 salary in England, Wales or Northern Ireland in 2026/27, you pay £5,486 income tax (20% on the £27,430 above the £12,570 personal allowance) and £2,194.40 National Insurance (8%), taking home £32,319.60 a year — about £2,693 a month — before pension or student loan.',
    steps: ['Enter your annual salary and any bonus.', 'Add your workplace pension percentage and how it is paid.', 'Choose your student loan plan, if you have one.', 'Read your take-home pay per year, month and week.'],
    formula: {
      title: 'How UK take-home pay is worked out (2026/27)',
      lines: [
        'Income tax: 0% to £12,570, 20% to £50,270, 40% to £125,140, 45% above',
        'The personal allowance falls by £1 for every £2 of income over £100,000',
        'National Insurance: 8% on £12,570–£50,270, 2% above',
        'Student loan: 9% above your plan’s threshold; postgraduate loan 6% above £21,000',
      ],
      example: ['£40,000: income tax £5,486 + NI £2,194.40', 'Take-home £32,319.60 a year, £2,693.30 a month'],
    },
    faqs: [
      {
        q: 'What are the UK income tax bands for 2026/27?',
        a: 'In England, Wales and Northern Ireland: no tax on the first £12,570, 20% basic rate up to £50,270, 40% higher rate up to £125,140 and 45% above that. These thresholds are frozen until April 2031.',
      },
      {
        q: 'Why is tax so high between £100,000 and £125,140?',
        a: 'Your personal allowance shrinks by £1 for every £2 earned over £100,000, so each extra £1 costs 40p in tax plus 20p from the lost allowance — 60%, plus 2% National Insurance. Pension contributions can bring your income back under £100,000.',
      },
      {
        q: 'What are the student loan thresholds for 2026/27?',
        a: 'Plan 1: £26,900. Plan 2: £29,385. Plan 4 (Scotland): £33,795. Plan 5: £25,000. You repay 9% of income above your threshold; postgraduate loans take 6% above £21,000.',
      },
      {
        q: 'Does salary sacrifice save National Insurance?',
        a: 'Yes. A salary-sacrifice pension comes off your pay before tax and National Insurance, so you save NI as well as income tax. Net-pay pensions save tax but not NI. From April 2029, the NI saving is due to be capped at £2,000 of sacrificed pay a year.',
      },
      { q: 'Is this calculator right for Scotland?', a: 'Not for income tax — Scotland has six income tax bands of its own. National Insurance and student loans work the same across the UK.' },
    ],
    related: ['vat-calculator', 'uk-invoice-generator', 'hourly-to-salary-calculator', 'paycheck-calculator'],
    cta: ukCta,
    sources: [
      { name: 'GOV.UK — Income Tax rates and Personal Allowances', url: 'https://www.gov.uk/income-tax-rates' },
      { name: 'GOV.UK — National Insurance rates', url: 'https://www.gov.uk/national-insurance-rates-letters' },
      { name: 'GOV.UK — Repaying your student loan', url: 'https://www.gov.uk/repaying-your-student-loan/what-you-pay' },
    ],
    market: 'UK',
    updated: UPDATED,
    component: 'uk-salary',
    reserve: 'min-h-[40rem]',
  },

  // ─── Local tax invoices (the document maker with a country locale) ─────────────────────────────
  {
    ...doc,
    slug: 'uk-invoice-generator',
    group: 'invoices-documents',
    name: 'UK Invoice Generator',
    title: 'UK invoice *generator*',
    seoTitle: 'Free Invoice Template UK — VAT Invoice Generator (PDF)',
    description: 'Free UK invoice generator: VAT invoices with your VAT number and net, VAT and gross totals in pounds — or a plain invoice if not VAT-registered. Save as PDF.',
    keyword: 'invoice template uk',
    keywords: ['invoice template uk', 'vat invoice template', 'free invoice generator uk', 'sole trader invoice template', 'invoice maker uk', 'limited company invoice template'],
    intro: 'Make an invoice with everything HMRC lists for a VAT invoice: your VAT number, the VAT rate and amount, totals in pounds. Not VAT-registered? Set the rate to 0% for a plain invoice.',
    question: 'What must a UK VAT invoice include?',
    answer:
      'A full VAT invoice needs a unique sequential number, the invoice date and time of supply, your business name, address and VAT number, the customer’s name and address, a description of each item with the quantity, unit price and VAT rate, and the totals excluding VAT, the VAT and the amount due in pounds.',
    steps: [
      'Add your business name, address and VAT number once — they are remembered on this device.',
      'Enter the customer, the invoice date and the payment terms.',
      'Add each item and tick which carry VAT at the rate you set — 20% standard, 5% reduced.',
      'Save as PDF or print, and send it.',
    ],
    formula: {
      title: 'How the VAT is worked out',
      lines: ['Line total = quantity × unit price, excluding VAT', 'VAT = total of VAT-able lines × VAT rate', 'Amount due = net total + VAT'],
      example: ['Website build £2,400 + brand kit £650 + hosting 3 × £85 = £3,305 net', 'VAT at 20% = £661 → amount due £3,966'],
    },
    faqs: [
      {
        q: 'Can I invoice if I am not VAT-registered?',
        a: 'Yes. Leave out the VAT number and set the tax rate to 0% — you must not charge or show VAT. Include your name and address, the customer’s details, a unique invoice number, the date and what you supplied.',
      },
      {
        q: 'What extra details does a limited company need?',
        a: 'Your full company name as registered at Companies House. If you show any director’s name on the invoice, you must show all of them. Most companies also add the company number and registered office address.',
      },
      {
        q: 'Can I charge interest on a late invoice?',
        a: 'Yes, to business customers. Under the Late Payment of Commercial Debts (Interest) Act you can claim 8% a year plus the Bank of England base rate, and a fixed £40, £70 or £100 depending on the size of the debt.',
      },
      { q: 'When can I use a simplified VAT invoice?', a: 'For retail sales of £250 or less including VAT. It can leave out the customer’s details and show just the VAT-inclusive total for each VAT rate.' },
    ],
    related: ['vat-calculator', 'uk-salary-calculator', 'invoice-generator', 'receipt-maker'],
    cta: ukCta,
    sources: [{ name: 'GOV.UK — Invoices: what they must include', url: 'https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include' }],
    market: 'UK',
    props: { kind: 'invoice', market: 'us', locale: 'uk' },
  },
  {
    ...doc,
    slug: 'uae-tax-invoice-generator',
    group: 'invoices-documents',
    name: 'UAE Tax Invoice Generator',
    title: 'UAE tax invoice *generator*',
    seoTitle: 'UAE Tax Invoice Generator — Free VAT Invoice Format',
    description: 'Free UAE tax invoice generator: “Tax Invoice” heading, your TRN, 5% VAT and totals in AED, as the FTA requires. For Dubai and every emirate. Save as PDF.',
    keyword: 'tax invoice format uae',
    keywords: ['tax invoice format uae', 'uae vat invoice template', 'tax invoice generator dubai', 'invoice template uae', 'fta tax invoice format', 'simplified tax invoice uae'],
    intro: 'Make a VAT tax invoice for the UAE: the “Tax Invoice” heading, your TRN and your customer’s, 5% VAT on taxable lines and every total in AED. Print it or save it as a PDF.',
    question: 'What must a UAE tax invoice include?',
    answer:
      'A full UAE tax invoice must show the words “Tax Invoice”, the supplier’s name, address and TRN, the recipient’s name, address and TRN if registered, a sequential invoice number, the date of issue and of supply, a description of each item with quantity, unit price, VAT rate and amount, any discount, and the VAT and total payable in AED.',
    steps: [
      'Add your business name, address and TRN once — they are remembered on this device.',
      'Enter the customer, with their TRN if they are VAT-registered.',
      'Add each item and tick which carry 5% VAT.',
      'Save as PDF or print, and issue it within 14 days of the supply.',
    ],
    formula: {
      title: 'How the VAT is worked out',
      lines: ['Line total = quantity × unit price, before VAT', 'VAT = total of taxable lines × 5%', 'Total payable = total before VAT + VAT, in AED'],
      example: ['Website build AED 2,400 + brand kit AED 650 + hosting 3 × AED 85 = AED 3,305', 'VAT at 5% = AED 165.25 → total payable AED 3,470.25'],
    },
    faqs: [
      {
        q: 'When can I issue a simplified tax invoice?',
        a: 'When the customer is not VAT-registered, or when they are registered and the supply is AED 10,000 or less. A simplified tax invoice can leave out the customer’s details.',
      },
      { q: 'How soon must a tax invoice be issued?', a: 'Within 14 days of the date of supply. Missing or late tax invoices can attract Federal Tax Authority penalties.' },
      { q: 'Can I invoice in US dollars?', a: 'Yes, but the VAT must also be shown in AED, converted at the UAE Central Bank rate on the date of supply.' },
      {
        q: 'Does e-invoicing replace PDF invoices?',
        a: 'For B2B sales, yes. Businesses with revenue of AED 50 million or more must issue e-invoices through an accredited service provider from 1 January 2027, and all other businesses from 1 July 2027. Until your phase starts, a PDF tax invoice like this one is valid.',
      },
    ],
    related: ['uae-vat-calculator', 'uae-gratuity-calculator', 'invoice-generator', 'receipt-maker'],
    cta: uaeCta,
    sources: [{ name: 'UAE Federal Tax Authority', url: 'https://tax.gov.ae/en/' }],
    market: 'AE',
    props: { kind: 'invoice', market: 'us', locale: 'ae' },
  },
  {
    ...doc,
    slug: 'canada-invoice-generator',
    group: 'invoices-documents',
    name: 'Canada Invoice Generator',
    title: 'Canadian invoice *generator*',
    seoTitle: 'Free Invoice Template Canada — GST/HST Invoice Maker',
    description: 'Free Canadian invoice generator: your GST/HST number, the right GST, HST, PST or QST for the customer’s province and totals in CAD. Save as PDF.',
    keyword: 'invoice template canada',
    keywords: ['invoice template canada', 'invoice generator canada', 'hst invoice template', 'gst invoice canada', 'free invoice maker canada', 'quebec invoice qst'],
    intro: 'Pick your customer’s province and the right taxes go on the invoice — HST in Ontario and the Atlantic provinces, GST plus PST or QST in the West and Quebec — with your GST/HST number and totals in CAD.',
    question: 'What must a Canadian GST/HST invoice include?',
    answer:
      'For sales under $100: your business name, the date and the total. From $100: also your GST/HST registration number and the GST/HST charged, or the rate if tax is included. From $500: also the customer’s name, the payment terms and a description of each item. These are the Canada Revenue Agency’s rules.',
    steps: [
      'Add your business details and GST/HST number once — they are remembered on this device.',
      'Enter the customer and pick their province — the taxes are set for you.',
      'Add each item and tick which are taxable.',
      'Save as PDF or print, and send it.',
    ],
    formula: {
      title: 'How the tax is worked out',
      lines: ['HST provinces: tax = taxable lines × HST rate', 'GST + PST or QST: both are charged on the price before tax', 'Total = subtotal + taxes + shipping'],
      example: ['Ontario: $3,305 + 13% HST $429.65 = $3,734.65', 'Quebec: $3,305 + 5% GST $165.25 + 9.975% QST $329.67 = $3,799.92'],
    },
    faqs: [
      {
        q: 'Do I need to charge GST/HST?',
        a: 'Only once you are registered. Registration is required when taxable revenue goes over $30,000 in a calendar quarter or four consecutive quarters; below that you are a small supplier and can choose to register.',
      },
      { q: 'Which province’s tax goes on the invoice?', a: 'Usually the customer’s, based on where they receive the goods or service. That is why this generator sets the taxes from the customer’s province.' },
      { q: 'What extra is needed for Quebec?', a: 'If you are registered for QST, show your QST registration number alongside your GST number. Add it in the notes or next to your business details.' },
      { q: 'Is this invoice generator free?', a: 'Yes — no sign-up and no watermark. It runs in your browser and keeps your details on this device only.' },
    ],
    related: ['canada-sales-tax-calculator', 'invoice-generator', 'estimate-generator', 'receipt-maker'],
    cta: caCta,
    sources: [
      { name: 'Input Tax Credit Information (GST/HST) Regulations, s. 3', url: 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-91-45/section-3.html' },
      { name: 'Canada Revenue Agency — GST/HST rates', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html' },
    ],
    market: 'CA',
    props: { kind: 'invoice', market: 'us', locale: 'ca' },
  },
  {
    ...doc,
    slug: 'australia-tax-invoice-generator',
    group: 'invoices-documents',
    name: 'Australian Tax Invoice Generator',
    title: 'Australian tax invoice *generator*',
    seoTitle: 'Tax Invoice Template Australia — Free GST Invoice Maker',
    description: 'Free Australian tax invoice generator: your ABN, 10% GST on taxable items and the details the ATO requires, in AUD. For sole traders and companies. Save as PDF.',
    keyword: 'tax invoice template australia',
    keywords: ['tax invoice template australia', 'invoice template australia', 'abn invoice template', 'gst invoice australia', 'sole trader invoice australia', 'free invoice generator australia'],
    intro: 'Make a tax invoice the ATO would recognise: “Tax invoice” at the top, your ABN, what you sold, and the GST on each taxable item — in AUD. Print it or save it as a PDF.',
    question: 'What must an Australian tax invoice include?',
    answer:
      'A tax invoice must show that it is a tax invoice, the seller’s identity and ABN, the date, a brief description of what was sold with the quantity and price, the GST amount, and how much of each sale is taxable. For sales of $1,000 or more it must also show the buyer’s identity or ABN.',
    steps: [
      'Add your business name, address and ABN once — they are remembered on this device.',
      'Enter the customer — with their ABN for sales of $1,000 or more.',
      'Add each item and tick which include 10% GST.',
      'Save as PDF or print, and send it.',
    ],
    formula: {
      title: 'How the GST is worked out',
      lines: ['Line total = quantity × unit price, excluding GST', 'GST = total of taxable lines × 10%', 'Total = subtotal + GST'],
      example: ['Website build $2,400 + brand kit $650 + hosting 3 × $85 = $3,305', 'GST at 10% = $330.50 → total $3,635.50'],
    },
    faqs: [
      { q: 'Do I need an ABN on my invoice?', a: 'Yes. Without an ABN, a business customer may have to withhold 47% of the payment and send it to the ATO. Your ABN must be on every invoice.' },
      {
        q: 'What if I am not registered for GST?',
        a: 'Issue an invoice, not a tax invoice, and do not charge GST: set the GST rate to 0% and the title changes to “Invoice”. Many sole traders add “No GST has been charged” in the notes to make it clear.',
      },
      { q: 'When must I give a tax invoice?', a: 'For taxable sales over $82.50 including GST, when the buyer asks — within 28 days of the request.' },
      { q: 'Is this tax invoice generator free?', a: 'Yes — no sign-up and no watermark. It runs in your browser and keeps your details on this device only.' },
    ],
    related: ['australia-gst-calculator', 'invoice-generator', 'estimate-generator', 'receipt-maker'],
    cta: auCta,
    sources: [{ name: 'Australian Taxation Office — Tax invoices', url: 'https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/tax-invoices' }],
    market: 'AU',
    props: { kind: 'invoice', market: 'us', locale: 'au' },
  },
];
