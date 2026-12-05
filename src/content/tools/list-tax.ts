import type { Tool } from './types';

const UPDATED = '2026-11-17';

const gstCta = {
  title: 'Need GST built into *your billing?*',
  text: 'We build GST billing software that picks the right rate, splits CGST, SGST and IGST, and files cleanly into Tally and the GST portal.',
  label: 'See GST billing software',
  href: '/solutions/gst-billing-software',
};

const hrCta = {
  title: 'Running payroll on *spreadsheets?*',
  text: 'We build HRMS and payroll software that works out PF, ESI, gratuity and payslips for every employee, every month.',
  label: 'See HRMS & payroll software',
  href: '/solutions/hrms-payroll-software',
};

export const taxTools: Tool[] = [
  {
    slug: 'gst-calculator',
    group: 'gst-tax-payroll',
    name: 'GST Calculator',
    title: 'GST *calculator*',
    seoTitle: 'GST Calculator — Add or Remove GST (GST 2.0)',
    description:
      'Free GST calculator for India: add or remove GST at 0, 3, 5, 18 or 40%, split CGST, SGST and IGST, and compare with the old 12% and 28% slabs.',
    keyword: 'GST calculator',
    keywords: ['GST calculator', 'reverse GST calculator', 'GST inclusive calculator', '18% GST calculator', 'CGST SGST calculator', 'GST 2.0 rates'],
    intro:
      'Add GST to a price or take it out of an inclusive one, see the CGST and SGST or IGST split, and compare the new GST 2.0 slabs with the old ones.',
    question: 'How do you calculate GST?',
    answer:
      'To add GST, multiply the price by the rate: ₹1,000 at 18% is ₹180 GST, ₹1,180 in total. To remove GST from an inclusive price, divide by (1 + rate): ₹1,180 ÷ 1.18 = ₹1,000. Within a state the tax splits equally into CGST and SGST; between states it is all IGST.',
    steps: [
      'Enter the amount and choose whether it already includes GST.',
      'Pick the GST rate — 5% and 18% are the main slabs since 22 September 2025.',
      'Choose within the state (CGST + SGST) or between states (IGST).',
      'Read the split, copy the result, or compare it with the old rate.',
    ],
    formula: {
      title: 'The formulas',
      lines: [
        'Adding GST: GST = amount × rate ÷ 100; total = amount + GST',
        'Removing GST: base = inclusive amount × 100 ÷ (100 + rate); GST = inclusive amount − base',
        'Within a state: CGST = SGST = GST ÷ 2. Between states: IGST = GST',
      ],
      example: ['₹2,360 including 18% GST', 'Base = 2,360 × 100 ÷ 118 = ₹2,000', 'GST = ₹360 → CGST ₹180 + SGST ₹180'],
    },
    faqs: [
      {
        q: 'What are the GST rates after GST 2.0?',
        a: 'From 22 September 2025 the main slabs are 5% and 18%, with 40% for a short list of luxury and sin goods. Gold and silver stay at 3%, rough diamonds at 0.25%, and essentials at 0%. Most items from the old 12% slab moved to 5%, and most from 28% moved to 18%.',
      },
      {
        q: 'What is the difference between CGST, SGST and IGST?',
        a: 'For a sale within one state, GST is split equally between the Centre (CGST) and the state (SGST or UTGST). For a sale from one state to another, the whole amount is IGST, collected by the Centre.',
      },
      {
        q: 'How do I calculate GST backwards from a price that includes GST?',
        a: 'Divide the price by 1 plus the rate. For 18%, divide by 1.18: ₹590 ÷ 1.18 = ₹500, so the GST is ₹90. Use the "Price includes GST" option above and the calculator does it for you.',
      },
      {
        q: 'Is this calculator updated for the new GST rates?',
        a: 'Yes. It uses the slabs in force since 22 September 2025 and lets you compare any amount with the old 12% and 28% slabs. Check the official rate for your HSN or SAC code before you invoice.',
      },
    ],
    related: ['gst-invoice-generator', 'gstin-validator', 'quotation-maker', 'discount-calculator'],
    cta: gstCta,
    sources: [
      { name: 'GST Council', url: 'https://gstcouncil.gov.in/' },
      { name: 'CBIC GST portal', url: 'https://cbic-gst.gov.in/' },
    ],
    market: 'IN',
    updated: UPDATED,
    component: 'gst-calc',
    reserve: 'min-h-[30rem]',
  },
  {
    slug: 'gstin-validator',
    group: 'gst-tax-payroll',
    name: 'GSTIN Validator',
    title: 'GSTIN *validator*',
    seoTitle: 'GSTIN Validator — Check GST Number Format',
    description:
      'Free GSTIN validator: check any GST number for typing mistakes with the official check digit, see its state, PAN and entity type, or check a whole list at once.',
    keyword: 'GSTIN validator',
    keywords: ['GSTIN validator', 'GST number check', 'GSTIN check digit', 'GSTIN format', 'verify GST number', 'GSTIN to PAN'],
    intro:
      'Catch a wrong GST number before it goes on an invoice. Paste one GSTIN or a whole list: each is checked with the official check-digit rule and decoded into state, PAN and entity type.',
    question: 'How do you check if a GSTIN is valid?',
    answer:
      'A GSTIN has 15 characters: a 2-digit state code, the holder’s 10-character PAN, an entity number, the letter Z and a check character. The last character is computed from the first 14, so a single typing mistake almost always fails the check. A valid format does not prove the registration is active — confirm that on the GST portal.',
    steps: [
      'Paste a GSTIN, or several — one per line.',
      'Each one is checked for length, format, state code and check digit.',
      'Read the state, PAN, holder type and entity number for each valid GSTIN.',
      'Open the official GST portal search to confirm the business name and status.',
    ],
    formula: {
      title: 'How a GSTIN is built',
      lines: [
        'Characters 1–2: state code (09 = Uttar Pradesh, 27 = Maharashtra)',
        'Characters 3–12: the PAN of the business',
        'Character 13: entity number for that PAN in that state (1–9, then A–Z)',
        'Character 14: Z by default; character 15: check character (Luhn mod 36)',
      ],
    },
    faqs: [
      {
        q: 'Does a valid GSTIN mean the business is registered?',
        a: 'No. This tool checks that the number is correctly formed. A cancelled or suspended registration can still have a valid-looking number. Use the GST portal’s “Search Taxpayer” page to see the legal name and current status.',
      },
      {
        q: 'Can I find the PAN from a GSTIN?',
        a: 'Yes. Characters 3 to 12 of a GSTIN are the holder’s PAN. The fourth character of the PAN tells you the holder type: P for an individual, C for a company, F for a firm, H for a HUF, T for a trust, and so on.',
      },
      {
        q: 'Why does my GSTIN fail the check digit?',
        a: 'Usually because one character was typed wrong — O instead of 0, I instead of 1, or two characters swapped. Compare it with the GST certificate letter by letter.',
      },
      {
        q: 'Is the GSTIN I paste sent anywhere?',
        a: 'No. The check runs in your browser and nothing is uploaded.',
      },
    ],
    related: ['gst-invoice-generator', 'gst-calculator', 'msme-classification', 'credit-note-generator'],
    cta: gstCta,
    sources: [
      { name: 'GST portal: Search Taxpayer', url: 'https://services.gst.gov.in/services/searchtp' },
      { name: 'CBIC GST portal', url: 'https://cbic-gst.gov.in/' },
    ],
    market: 'IN',
    updated: UPDATED,
    component: 'gstin',
    reserve: 'min-h-[26rem]',
  },
  {
    slug: 'msme-classification',
    group: 'gst-tax-payroll',
    name: 'MSME Classification Checker',
    title: 'MSME *classification* checker',
    seoTitle: 'MSME Classification Checker — 2025 Limits',
    description:
      'Check if your business is micro, small or medium under the MSME limits in force from 1 April 2025: ₹2.5 crore, ₹25 crore and ₹125 crore investment.',
    keyword: 'MSME classification',
    keywords: ['MSME classification', 'MSME limits 2025', 'micro small medium enterprise criteria', 'Udyam classification', 'MSME turnover limit'],
    intro:
      'Enter your investment in plant, machinery or equipment and your turnover. See whether you are a micro, small or medium enterprise under the limits notified for 1 April 2025.',
    question: 'What are the MSME limits from 1 April 2025?',
    answer:
      'A micro enterprise has up to ₹2.5 crore investment in plant, machinery or equipment and up to ₹10 crore turnover. Small: up to ₹25 crore investment and ₹100 crore turnover. Medium: up to ₹125 crore investment and ₹500 crore turnover. Both limits apply together, and export turnover is left out.',
    steps: [
      'Enter your investment in plant, machinery or equipment.',
      'Enter your total turnover and the part that comes from exports.',
      'See your category and how much room you have before the next one.',
    ],
    formula: {
      title: 'Limits in force from 1 April 2025',
      lines: [
        'Micro: investment ≤ ₹2.5 crore and turnover ≤ ₹10 crore',
        'Small: investment ≤ ₹25 crore and turnover ≤ ₹100 crore',
        'Medium: investment ≤ ₹125 crore and turnover ≤ ₹500 crore',
      ],
    },
    faqs: [
      {
        q: 'Is export turnover counted for MSME classification?',
        a: 'No. Turnover from exports is left out when you work out the turnover limit, which is why the checker asks for it separately.',
      },
      {
        q: 'What if my investment is micro but my turnover is small?',
        a: 'Both limits must be met. If either one crosses the micro limit, the enterprise is classified in the next category up.',
      },
      {
        q: 'What were the old MSME limits?',
        a: 'From 2020 to March 2025 the limits were ₹1 crore and ₹5 crore for micro, ₹10 crore and ₹50 crore for small, and ₹50 crore and ₹250 crore for medium. The 2025 notification raised investment limits 2.5 times and turnover limits 2 times.',
      },
      {
        q: 'Why does MSME status matter for invoices?',
        a: 'Buyers must pay micro and small suppliers within the agreed time — at most 45 days — or pay interest, and a buyer who pays late can lose the tax deduction for that expense in that year.',
      },
    ],
    related: ['gstin-validator', 'gst-invoice-generator', 'gst-calculator', 'epf-esi-calculator'],
    cta: gstCta,
    sources: [{ name: 'Ministry of MSME', url: 'https://msme.gov.in/' }],
    market: 'IN',
    updated: UPDATED,
    component: 'msme',
    reserve: 'min-h-[24rem]',
  },
  {
    slug: 'gratuity-calculator',
    group: 'gst-tax-payroll',
    name: 'Gratuity Calculator',
    title: 'Gratuity *calculator*',
    seoTitle: 'Gratuity Calculator — Formula, Limit & Rules',
    description:
      'Free gratuity calculator for India: 15 days’ wages per year of service on a 26-day month, the ₹20 lakh limit, fixed-term rules and the 2025 labour codes.',
    keyword: 'gratuity calculator',
    keywords: ['gratuity calculator', 'gratuity formula', 'gratuity calculation', 'gratuity limit 20 lakh', 'gratuity for fixed term employees', 'new labour code gratuity'],
    intro:
      'Enter your last monthly basic pay and dearness allowance and your years of service. See the gratuity you are owed, how it is worked out, and how much of it is tax-free.',
    question: 'How is gratuity calculated?',
    answer:
      'Under the Payment of Gratuity Act, gratuity = 15 × last monthly wages (basic + DA) × years of service ÷ 26. A final part-year of more than six months counts as a full year. Gratuity is due after five years of continuous service; since 21 November 2025, fixed-term employees qualify after one year.',
    steps: [
      'Enter your last monthly basic pay plus dearness allowance.',
      'Enter your years and months of continuous service.',
      'Choose whether your employer is covered by the Gratuity Act and whether you are on a fixed-term contract.',
      'Read the amount, the formula with your numbers, and the tax-free part.',
    ],
    formula: {
      title: 'The formula',
      lines: [
        'Covered employer: gratuity = 15 × monthly wages × years ÷ 26',
        'Years: completed years, plus one if the last part-year is more than 6 months',
        'Not covered by the Act: 15 × average monthly wages × completed years ÷ 30',
        'Tax-free up to ₹20 lakh for private-sector employees',
      ],
      example: ['Monthly basic + DA ₹50,000, service 10 years 7 months', 'Years counted = 11', '15 × 50,000 × 11 ÷ 26 = ₹3,17,308'],
    },
    faqs: [
      {
        q: 'Who is eligible for gratuity?',
        a: 'An employee who has completed five years of continuous service with an employer of 10 or more people. The five-year rule does not apply on death or disablement. Under the Code on Social Security, in force since 21 November 2025, fixed-term employees qualify after one year.',
      },
      {
        q: 'Is gratuity taxable?',
        a: 'For private-sector employees, gratuity is tax-free up to ₹20 lakh over a working life. Anything above that is taxed as salary. Government employees’ gratuity is fully exempt.',
      },
      {
        q: 'How do the new labour codes change gratuity?',
        a: 'Besides the one-year rule for fixed-term staff, the codes define "wages" so that allowances above half of total pay are added back. If your basic and DA are less than half your pay, your gratuity can be higher. Sources differ on the exact base, so the calculator offers this as an option — confirm with your HR team.',
      },
      {
        q: 'Why divide by 26 and not 30?',
        a: 'The Act treats a month as 26 working days, so 15 days’ wages = monthly wages × 15 ÷ 26. Employers not covered by the Act use 30 days for the tax-exemption calculation.',
      },
      {
        q: 'Does the 6-month rounding always apply?',
        a: 'Under the Act, yes: 10 years and 7 months counts as 11 years. For employers not covered by the Act, only completed years count.',
      },
    ],
    related: ['epf-esi-calculator', 'hourly-to-salary-calculator', 'msme-classification', 'gst-calculator'],
    cta: hrCta,
    sources: [
      { name: 'Ministry of Labour & Employment', url: 'https://labour.gov.in/' },
      { name: 'India Code (Payment of Gratuity Act, 1972)', url: 'https://www.indiacode.nic.in/' },
    ],
    market: 'IN',
    updated: UPDATED,
    component: 'gratuity',
    reserve: 'min-h-[30rem]',
  },
  {
    slug: 'epf-esi-calculator',
    group: 'gst-tax-payroll',
    name: 'EPF & ESI Calculator',
    title: 'EPF & ESI *calculator*',
    seoTitle: 'EPF & ESI Calculator — Employee & Employer Share',
    description:
      'Free EPF and ESI calculator: employee and employer PF shares, the EPS split on the ₹15,000 ceiling, EDLI, and ESI at 0.75% and 3.25% up to ₹21,000 a month.',
    keyword: 'EPF calculator',
    keywords: ['EPF calculator', 'PF calculator', 'ESI calculator', 'employer PF contribution', 'EPS contribution', 'PF and ESI calculation'],
    intro:
      'Enter basic pay, DA and gross salary. See every PF and ESI deduction for the employee and every contribution the employer pays, with the EPS split on the ₹15,000 ceiling.',
    question: 'How are EPF and ESI calculated?',
    answer:
      'The employee pays 12% of basic + DA to EPF. The employer also pays 12%: 8.33% of wages up to ₹15,000 goes to the pension scheme (EPS, at most ₹1,250 a month) and the rest to EPF. ESI applies when gross pay is ₹21,000 a month or less: 0.75% from the employee and 3.25% from the employer.',
    steps: [
      'Enter monthly basic pay and dearness allowance — these make up PF wages.',
      'Enter gross monthly pay for ESI.',
      'Choose whether PF is paid on actual wages or capped at ₹15,000.',
      'Read the employee deductions, employer cost and take-home effect.',
    ],
    formula: {
      title: 'The rules used',
      lines: [
        'Employee EPF: 12% of PF wages (basic + DA)',
        'Employer: EPS 8.33% of PF wages up to ₹15,000 (max ₹1,250); EPF = 12% of PF wages − EPS',
        'Employer EDLI: 0.5% of wages up to ₹15,000; EPF admin charges: 0.5% of PF wages',
        'ESI (gross ≤ ₹21,000/month): employee 0.75%, employer 3.25%',
      ],
      example: ['Basic + DA ₹25,000 on actual wages', 'Employee EPF ₹3,000; employer EPS ₹1,250 + EPF ₹1,750', 'Gross ₹32,000 → no ESI'],
    },
    faqs: [
      {
        q: 'What is the EPF interest rate for 2025-26?',
        a: '8.25% a year, declared by the EPFO and ratified by the government in 2026 — the same as the previous two years.',
      },
      {
        q: 'Why is the employer’s EPS share capped at ₹1,250?',
        a: 'The pension share is 8.33% of wages up to ₹15,000 a month, and 8.33% of ₹15,000 is ₹1,250. The rest of the employer’s 12% goes to the employee’s EPF account.',
      },
      {
        q: 'Who has to pay ESI?',
        a: 'Employees earning up to ₹21,000 a month in gross wages (₹25,000 for people with disabilities), at establishments covered by ESI. The employee pays 0.75% and the employer 3.25%.',
      },
      {
        q: 'Can PF be paid on wages above ₹15,000?',
        a: 'Yes. Employer and employee can contribute on actual wages, or restrict PF wages to ₹15,000. The calculator shows both options.',
      },
    ],
    related: ['gratuity-calculator', 'hourly-to-salary-calculator', 'msme-classification', 'gst-calculator'],
    cta: hrCta,
    sources: [
      { name: 'EPFO', url: 'https://www.epfindia.gov.in/' },
      { name: 'ESIC', url: 'https://www.esic.gov.in/' },
    ],
    market: 'IN',
    updated: UPDATED,
    component: 'epf-esi',
    reserve: 'min-h-[30rem]',
  },
];
