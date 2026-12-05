import type { Tool } from './types';

const UPDATED = '2026-11-17';

const posCta = {
  title: 'Run the counter on *one system*',
  text: 'We build POS and inventory software with barcode scanning, UPI payments, GST bills and stock that updates as you sell.',
  label: 'See retail POS software',
  href: '/solutions/retail-pos-software',
};

const appCta = {
  title: 'Need pricing logic in *your own app?*',
  text: 'We build quoting, pricing and payroll features into custom web apps for small businesses worldwide.',
  label: 'See custom software',
  href: '/services/software-solutions',
};

export const businessTools: Tool[] = [
  {
    slug: 'upi-qr-code-generator',
    group: 'business-operations',
    name: 'UPI QR Code Generator',
    title: 'UPI QR code *generator*',
    seoTitle: 'Free UPI QR Code Generator — With Amount',
    description:
      'Make a UPI QR code free from your UPI ID, with an optional fixed amount and note. Works with every UPI app. Download the QR or print a counter standee.',
    keyword: 'UPI QR code generator',
    keywords: ['UPI QR code generator', 'UPI QR code', 'UPI QR with amount', 'payment QR code', 'UPI ID QR', 'QR code for UPI payment'],
    intro:
      'Turn your UPI ID into a payment QR code any UPI app can scan. Add a fixed amount for a bill, download the QR, or print a standee for your counter.',
    question: 'How do I create a QR code for UPI payments?',
    answer:
      'A UPI QR code stores a payment link in the NPCI format: upi://pay with your UPI ID (pa), your name (pn), and optionally the amount (am), currency (cu=INR) and a note (tn). Any UPI app — GPay, PhonePe, Paytm, BHIM — reads it and opens a payment to you. This tool builds that link and draws the QR in your browser.',
    steps: [
      'Enter your UPI ID (for example yourname@bank) and the name payers should see.',
      'Optionally add a fixed amount and a note, such as an invoice number.',
      'Scan it with your own phone to test before sharing.',
      'Download the QR as PNG or print the counter standee.',
    ],
    faqs: [
      {
        q: 'Is a UPI QR code free to make?',
        a: 'Yes. A static UPI QR is just your UPI ID in a standard format. Banks and payment apps may charge merchants for some services, but making the QR costs nothing.',
      },
      {
        q: 'Should I add an amount to the QR?',
        a: 'Add one when the QR is for a single bill — the payer cannot change it by mistake. Leave it empty for a counter QR so customers enter the amount.',
      },
      {
        q: 'Does the money come to my bank account?',
        a: 'Yes, payments go to the bank account linked to the UPI ID in the QR. Always test with a small payment first.',
      },
      {
        q: 'Is my UPI ID stored anywhere?',
        a: 'No. The QR is drawn in your browser and nothing is uploaded.',
      },
    ],
    related: ['cash-memo-generator', 'gst-invoice-generator', 'barcode-generator', 'whatsapp-link-generator'],
    cta: posCta,
    sources: [{ name: 'NPCI — UPI', url: 'https://www.npci.org.in/what-we-do/upi/product-overview' }],
    market: 'IN',
    updated: UPDATED,
    component: 'upi-qr',
    reserve: 'min-h-[28rem]',
  },
  {
    slug: 'barcode-generator',
    group: 'business-operations',
    name: 'Barcode Generator',
    title: 'Barcode & label *generator*',
    seoTitle: 'Free Barcode Generator — EAN-13, UPC & Code 128',
    description:
      'Free barcode generator: EAN-13, UPC-A, EAN-8, Code 128 and Code 39 with check digits. Download SVG or PNG, or print a full A4 label sheet.',
    keyword: 'barcode generator',
    keywords: ['barcode generator', 'free barcode generator', 'UPC generator', 'EAN-13 barcode', 'Code 128 barcode', 'barcode label sheet'],
    intro:
      'Make scannable barcodes for products, shelves and stock. The check digit is worked out for you; download the barcode or print a whole sheet of labels.',
    question: 'Which barcode type should I use?',
    answer:
      'Use EAN-13 (or UPC-A in the US and Canada) for products sold in shops — the numbers come from GS1, which licenses them to your company. Use Code 128 for internal labels such as stock codes, shelves and shipments, because it holds letters and numbers and needs no registration. Code 39 suits older scanners.',
    steps: [
      'Choose the barcode type.',
      'Enter the number or text; the check digit is added for EAN and UPC.',
      'Adjust size and whether the text shows under the bars.',
      'Download SVG or PNG, or print an A4 sheet of labels.',
    ],
    faqs: [
      {
        q: 'Can I make up my own EAN or UPC number?',
        a: 'For products sold through retailers and marketplaces, no — EAN and UPC numbers must be licensed from GS1 so they are unique worldwide. For internal use, Code 128 with your own codes is fine.',
      },
      {
        q: 'Why did my EAN-13 change its last digit?',
        a: 'The 13th digit is a check digit calculated from the first 12. Enter 12 digits and the tool adds the right one; if you enter 13 with a wrong check digit, it is corrected.',
      },
      {
        q: 'Will these barcodes scan?',
        a: 'Yes, if printed sharply at a reasonable size with a light background and blank space on both sides. Download SVG for the cleanest print and test with a scanner or phone before printing many.',
      },
      {
        q: 'Which format is best for printing labels?',
        a: 'SVG stays sharp at any size; PNG is easiest to drop into documents. The A4 sheet prints 40 labels (4 × 10).',
      },
    ],
    related: ['upi-qr-code-generator', 'discount-calculator', 'profit-margin-calculator', 'delivery-challan-generator'],
    cta: {
      title: 'Tracking stock *by hand?*',
      text: 'We build inventory and warehouse systems with barcode scanning, reorder alerts and live stock across locations.',
      label: 'See inventory software',
      href: '/solutions/inventory-purchase-erp',
    },
    sources: [{ name: 'GS1 barcodes', url: 'https://www.gs1.org/standards/barcodes' }],
    market: 'Global',
    updated: UPDATED,
    component: 'barcode',
    reserve: 'min-h-[30rem]',
  },
  {
    slug: 'discount-calculator',
    group: 'business-operations',
    name: 'Discount Calculator',
    title: 'Discount *calculator*',
    seoTitle: 'Discount Calculator — Sale Price, Savings & Margin',
    description:
      'Free discount calculator: final price and savings from a percent or flat discount, double discounts, price before tax, and your margin left after the discount.',
    keyword: 'discount calculator',
    keywords: ['discount calculator', 'percentage off calculator', 'sale price calculator', 'double discount calculator', 'discount percentage'],
    intro:
      'Work out the sale price and what the customer saves — and, if you are the seller, how much margin is left after the discount.',
    question: 'How do you calculate a discount?',
    answer:
      'Multiply the price by the discount percentage and subtract it: 20% off $150 is $30 off, so the sale price is $120. Two discounts stack on each other, not add: 20% then 10% is 28% off, not 30%. To find the discount percentage, divide the saving by the original price.',
    steps: [
      'Enter the original price.',
      'Enter a percent or flat discount, and a second discount if there is one.',
      'Optionally enter your cost to see the margin left after the discount.',
    ],
    formula: {
      title: 'The formulas',
      lines: [
        'Sale price = price × (1 − discount ÷ 100)',
        'Two discounts: price × (1 − d1) × (1 − d2)',
        'Discount % = (original − sale) ÷ original × 100',
      ],
      example: ['$200 with 25% then 10% off', '200 × 0.75 × 0.90 = $135', 'Total discount 32.5%'],
    },
    faqs: [
      {
        q: 'Is 20% + 10% the same as 30% off?',
        a: 'No. The second discount applies to the already reduced price, so 20% then 10% equals 28% off.',
      },
      {
        q: 'How much can I discount and still make money?',
        a: 'Enter your cost: the calculator shows your margin after the discount. If the sale price falls below cost, it warns you.',
      },
      {
        q: 'Should a discount be shown before or after GST?',
        a: 'In India, a discount shown on the invoice at the time of sale is deducted before GST is calculated.',
      },
    ],
    related: ['profit-margin-calculator', 'gst-calculator', 'quotation-maker', 'barcode-generator'],
    cta: posCta,
    market: 'Global',
    updated: '2026-11-19',
    component: 'discount',
    reserve: 'min-h-[24rem]',
  },
  {
    slug: 'profit-margin-calculator',
    group: 'business-operations',
    name: 'Profit Margin & Markup Calculator',
    title: 'Profit margin & markup *calculator*',
    seoTitle: 'Profit Margin & Markup Calculator — Free',
    description:
      'Free profit margin and markup calculator: find the selling price for a target margin, or the margin and markup from cost and price. Margin vs markup explained.',
    keyword: 'profit margin calculator',
    keywords: ['profit margin calculator', 'markup calculator', 'margin calculator', 'gross margin calculator', 'selling price calculator', 'margin vs markup'],
    intro:
      'Price a product with confidence: find the selling price for the margin you want, or check the margin and markup on a price you already charge.',
    question: 'What is the difference between margin and markup?',
    answer:
      'Markup is profit as a percentage of cost; margin is profit as a percentage of the selling price. A product costing $60 sold at $100 has a $40 profit: a 66.7% markup but a 40% margin. To hit a target margin, divide cost by (1 − margin): $60 ÷ 0.6 = $100.',
    steps: [
      'Choose what you know: cost and price, or cost and the margin you want.',
      'Enter the numbers.',
      'Read the price, profit, margin and markup together.',
    ],
    formula: {
      title: 'The formulas',
      lines: [
        'Profit = price − cost',
        'Margin = profit ÷ price × 100; Markup = profit ÷ cost × 100',
        'Price for a target margin = cost ÷ (1 − margin ÷ 100)',
      ],
      example: ['Cost $45, target margin 35%', 'Price = 45 ÷ 0.65 = $69.23', 'Markup = 53.8%'],
    },
    faqs: [
      {
        q: 'Can margin be more than 100%?',
        a: 'No — margin is a share of the price, so it is always below 100%. Markup can be any size: selling at three times cost is a 200% markup and a 66.7% margin.',
      },
      {
        q: 'What is a good profit margin?',
        a: 'It depends on the trade. Retailers often work on 20–50% gross margin; software and services are often higher. Compare with others in your trade and remember overheads come out of gross margin.',
      },
      {
        q: 'Should tax be included in the price?',
        a: 'No — use prices before sales tax or GST. Tax is collected for the government and is not your revenue.',
      },
    ],
    related: ['discount-calculator', 'hourly-to-salary-calculator', 'estimate-generator', 'invoice-generator'],
    cta: appCta,
    market: 'Global',
    updated: '2026-11-19',
    component: 'margin',
    reserve: 'min-h-[24rem]',
  },
  {
    slug: 'hourly-to-salary-calculator',
    group: 'business-operations',
    name: 'Hourly to Salary Calculator',
    title: 'Hourly to salary *calculator*',
    seoTitle: 'Hourly to Salary Calculator — Pay Converter',
    description:
      'Convert hourly pay to annual salary and back: weekly, monthly and yearly pay from your hours and weeks worked, plus a freelance rate that covers time off.',
    keyword: 'hourly to salary',
    keywords: ['hourly to salary', 'salary to hourly', 'hourly rate calculator', 'annual salary calculator', 'freelance rate calculator', 'pay converter'],
    intro:
      'See what an hourly rate is worth per week, month and year — or the hourly rate behind a salary. Freelancers can work out a rate that covers holidays and unbilled time.',
    question: 'How do you convert an hourly wage to a salary?',
    answer:
      'Multiply the hourly rate by hours per week and weeks worked per year. At 40 hours a week for 52 weeks — 2,080 hours — $25 an hour is $52,000 a year, about $4,333 a month. To go the other way, divide the salary by hours worked in a year.',
    steps: [
      'Enter an hourly rate or a yearly salary.',
      'Set hours per week and weeks worked per year.',
      'Read the pay per day, week, two weeks, month and year.',
      'Freelancer? Set billable hours to see the rate you need.',
    ],
    formula: {
      title: 'The formulas',
      lines: [
        'Yearly pay = hourly rate × hours per week × weeks per year',
        'Hourly rate = yearly pay ÷ (hours per week × weeks per year)',
        'Freelance rate = target yearly income ÷ billable hours per year',
      ],
      example: ['$30/hour, 40 hours, 50 weeks', 'Yearly = 30 × 40 × 50 = $60,000', 'Monthly = $5,000'],
    },
    faqs: [
      {
        q: 'How many working hours are in a year?',
        a: '40 hours a week for 52 weeks is 2,080 hours. With two weeks off unpaid, it is 2,000.',
      },
      {
        q: 'Is this before or after tax?',
        a: 'Before tax. Take-home pay depends on your country, state and deductions.',
      },
      {
        q: 'Why should a freelance rate be higher than an employee’s hourly pay?',
        a: 'Freelancers pay their own taxes, insurance, equipment and time off, and rarely bill every working hour. A rate based on billable hours covers that.',
      },
    ],
    related: ['invoice-generator', 'profit-margin-calculator', 'estimate-generator', 'epf-esi-calculator'],
    cta: appCta,
    market: 'Global',
    updated: '2026-11-19',
    component: 'hourly',
    reserve: 'min-h-[26rem]',
  },
];
