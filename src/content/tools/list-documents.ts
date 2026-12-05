import type { Tool } from './types';

const UPDATED = '2026-11-17';
const PRIVACY = 'Runs in your browser. Your business details and drafts are saved on this device only — nothing is uploaded.';

const billingCta = {
  title: 'Making these *every day?*',
  text: 'We build billing software with saved customers and items, payment reminders on WhatsApp, e-invoicing and Tally sync — around the way you already bill.',
  label: 'See GST billing software',
  href: '/solutions/gst-billing-software',
};

const usCta = {
  title: 'Need invoicing inside *your own app?*',
  text: 'We build invoicing, quoting and payment features into web apps for businesses in the US, UK and worldwide — at a fraction of local agency cost.',
  label: 'See custom software',
  href: '/services/software-solutions',
};

const engine = { component: 'doc-maker' as const, clientOnly: true, reserve: 'min-h-[48rem]', privacy: PRIVACY, updated: UPDATED };

export const documentTools: Tool[] = [
  {
    ...engine,
    slug: 'gst-invoice-generator',
    group: 'invoices-documents',
    name: 'GST Invoice Generator',
    title: 'GST invoice *generator*',
    seoTitle: 'Free GST Invoice Generator — Print or Save PDF',
    description:
      'Make a GST tax invoice free: automatic CGST, SGST or IGST from the place of supply, GSTIN check, HSN summary and amount in words. Print or save as PDF.',
    keyword: 'GST invoice generator',
    keywords: ['GST invoice generator', 'GST invoice format', 'tax invoice format', 'free invoice maker India', 'GST bill maker', 'invoice generator India'],
    intro:
      'Type your items, pick the buyer’s state — the GST split, totals, amount in words and HSN summary fill themselves in. Print it or save it as a PDF.',
    question: 'What must a GST tax invoice include?',
    answer:
      'A GST tax invoice needs the supplier’s name, address and GSTIN; a unique invoice number of up to 16 characters; the date; the buyer’s details (and GSTIN if registered); HSN or SAC codes; quantity, value, taxable value, the GST rate and CGST, SGST or IGST amounts; the place of supply; and a signature.',
    steps: [
      'Add your business details once — they are remembered on this device.',
      'Enter the buyer and their state; a valid GSTIN fills the state for you.',
      'Add items with HSN or SAC, quantity, rate, discount and GST rate.',
      'Print or save the invoice as a PDF, then press New for the next one.',
    ],
    formula: {
      title: 'How the tax is worked out',
      lines: [
        'Taxable value = quantity × rate − discount',
        'Same state as the seller: CGST + SGST, half each',
        'Different state: IGST on the full taxable value',
        'Total is rounded to the nearest rupee; the round-off is shown',
      ],
    },
    faqs: [
      {
        q: 'How many digits of HSN code must an invoice show?',
        a: 'Businesses with turnover up to ₹5 crore must show 4-digit HSN codes on B2B invoices; above ₹5 crore, 6 digits on all invoices. Services use SAC codes.',
      },
      {
        q: 'How long can a GST invoice number be?',
        a: 'Up to 16 characters, using letters, numbers, hyphens and slashes, unique within a financial year. This generator uses a format like INV/2026-27/0001, which is exactly 16.',
      },
      {
        q: 'Does this generator create e-invoices with an IRN?',
        a: 'No. Businesses above ₹5 crore turnover must report B2B invoices to the Invoice Registration Portal for an IRN and signed QR code. Our custom billing software does that automatically.',
      },
      {
        q: 'Is my data safe?',
        a: 'Everything stays in your browser. Your business details and the current draft are saved on this device so you don’t have to retype them; nothing is sent to us.',
      },
    ],
    related: ['quotation-maker', 'proforma-invoice-generator', 'credit-note-generator', 'gst-calculator'],
    cta: billingCta,
    sources: [{ name: 'CBIC GST portal (CGST Rules, rule 46)', url: 'https://cbic-gst.gov.in/' }],
    market: 'IN',
    props: { kind: 'tax-invoice', market: 'in' },
  },
  {
    ...engine,
    slug: 'quotation-maker',
    group: 'invoices-documents',
    name: 'Quotation Maker',
    title: 'Quotation *maker*',
    seoTitle: 'Free Quotation Maker — GST Quotation Format PDF',
    description:
      'Make a professional quotation free: items, GST, validity date and terms, in a clean format your customer can accept. Print or save as PDF.',
    keyword: 'quotation format',
    keywords: ['quotation format', 'quotation maker', 'quotation format with GST', 'price quotation format', 'quotation generator', 'business quotation'],
    intro:
      'Send a price your customer can say yes to. Add items and GST, set how long the price is valid, add your terms — and print or save the quotation as a PDF.',
    question: 'What should a quotation include?',
    answer:
      'A quotation should show your business details, the customer, a quotation number and date, how long the prices are valid, each item with quantity, rate and tax, the total, and your terms — payment, delivery and what is not included. A quotation is an offer, not a bill, so no GST is due until you invoice.',
    steps: [
      'Add your business details once — they are remembered.',
      'Enter the customer and set a "valid until" date.',
      'Add items, rates and GST, then your payment and delivery terms.',
      'Print or save as PDF and send it to the customer.',
    ],
    faqs: [
      {
        q: 'Should a quotation include GST?',
        a: 'It should show the GST that will apply, so the customer sees the full price. GST is only payable once you issue the tax invoice.',
      },
      {
        q: 'What is the difference between a quotation and a proforma invoice?',
        a: 'A quotation is an offer the customer can accept or negotiate. A proforma invoice usually follows acceptance and asks for an advance or helps the buyer arrange payment or imports. Neither is a tax invoice.',
      },
      {
        q: 'How long should a quotation be valid?',
        a: 'Most businesses use 15 to 30 days. Shorter validity protects you when material prices change often.',
      },
      {
        q: 'Can I turn this quotation into an invoice?',
        a: 'Your business details carry across all our document makers. Open the GST invoice generator and the details are already there; add the items and issue the invoice.',
      },
    ],
    related: ['gst-invoice-generator', 'proforma-invoice-generator', 'purchase-order-generator', 'discount-calculator'],
    cta: billingCta,
    market: 'IN',
    props: { kind: 'quotation', market: 'in' },
  },
  {
    ...engine,
    slug: 'proforma-invoice-generator',
    group: 'invoices-documents',
    name: 'Proforma Invoice Generator',
    title: 'Proforma invoice *generator*',
    seoTitle: 'Free Proforma Invoice Generator — Format & PDF',
    description:
      'Make a proforma invoice free with items, GST and advance terms, clearly marked "not a tax invoice". Print or save as PDF in a format buyers and banks accept.',
    keyword: 'proforma invoice format',
    keywords: ['proforma invoice format', 'proforma invoice generator', 'proforma invoice', 'proforma invoice for advance payment', 'pro forma invoice template'],
    intro:
      'Ask for an advance or help a buyer arrange payment before you deliver. The proforma shows the full price with GST and is clearly marked as not a tax invoice.',
    question: 'What is a proforma invoice?',
    answer:
      'A proforma invoice is a preliminary bill sent before goods or services are supplied. It shows what will be supplied, the price and taxes, and the payment terms, so the buyer can pay an advance, get approval or open a letter of credit. It is not a tax invoice: no GST is due on it.',
    steps: [
      'Add your business details once — they are remembered.',
      'Enter the buyer and the expected delivery date.',
      'Add items with GST and your advance-payment terms.',
      'Print or save as PDF; issue a tax invoice when you supply.',
    ],
    faqs: [
      {
        q: 'Is GST payable on a proforma invoice?',
        a: 'No. GST becomes payable when you supply or issue the tax invoice (or receive an advance for services). The proforma only shows the GST that will apply.',
      },
      {
        q: 'Can a proforma invoice be used for imports?',
        a: 'Yes. Importers and banks often need one to open a letter of credit or arrange payment before goods are shipped.',
      },
      {
        q: 'Do I need a separate number series for proforma invoices?',
        a: 'Yes — keep them apart from tax invoices, for example PI/2026-27/0001, so your tax invoice series stays continuous.',
      },
    ],
    related: ['quotation-maker', 'gst-invoice-generator', 'purchase-order-generator', 'gst-calculator'],
    cta: billingCta,
    market: 'IN',
    props: { kind: 'proforma', market: 'in' },
  },
  {
    ...engine,
    slug: 'delivery-challan-generator',
    group: 'invoices-documents',
    name: 'Delivery Challan Generator',
    title: 'Delivery challan *generator*',
    seoTitle: 'Free Delivery Challan Generator — GST Format PDF',
    description:
      'Make a GST delivery challan free for job work, goods on approval or stock transfer: items, HSN, value, vehicle and reason. Print or save as PDF.',
    keyword: 'delivery challan format',
    keywords: ['delivery challan format', 'delivery challan', 'delivery challan in GST', 'job work challan', 'challan format', 'delivery challan generator'],
    intro:
      'Move goods without a sale — to a job worker, on approval or between branches — with a challan that has every field GST asks for.',
    question: 'When do you need a delivery challan under GST?',
    answer:
      'A delivery challan is used instead of a tax invoice when goods move without a sale: sending goods for job work, goods on approval, stock transfer, or supplies where the quantity is not known at dispatch. It shows the consignor and consignee, GSTINs, HSN codes, quantity, value and the reason, and is made in triplicate.',
    steps: [
      'Add your business details once — they are remembered.',
      'Enter the consignee, the reason for transport and the vehicle number.',
      'Add the goods with HSN, quantity and value.',
      'Print three copies: for the consignee, the transporter and your records.',
    ],
    faqs: [
      {
        q: 'Do I need an e-way bill with a delivery challan?',
        a: 'Usually, if the goods are worth more than ₹50,000, an e-way bill is needed even without a sale — job work and branch transfers included. State rules can differ for movements within a state.',
      },
      {
        q: 'Why three copies?',
        a: 'GST rules ask for the original for the consignee, the duplicate for the transporter, and the triplicate for the consignor.',
      },
      {
        q: 'Is GST charged on a delivery challan?',
        a: 'No tax is charged for a movement that is not a supply, such as job work or goods on approval. The value is still shown.',
      },
    ],
    related: ['gst-invoice-generator', 'purchase-order-generator', 'gstin-validator', 'barcode-generator'],
    cta: billingCta,
    sources: [{ name: 'CBIC GST portal (CGST Rules, rule 55)', url: 'https://cbic-gst.gov.in/' }],
    market: 'IN',
    props: { kind: 'challan', market: 'in' },
  },
  {
    ...engine,
    slug: 'purchase-order-generator',
    group: 'invoices-documents',
    name: 'Purchase Order Generator',
    title: 'Purchase order *generator*',
    seoTitle: 'Free Purchase Order Generator — PO Format PDF',
    description:
      'Make a purchase order free: vendor, items, GST, delivery date and terms in a clean PO format. Print or save as PDF and send it to your supplier.',
    keyword: 'purchase order format',
    keywords: ['purchase order format', 'purchase order generator', 'PO format', 'purchase order template', 'PO with GST'],
    intro:
      'Order from a supplier in writing: what you need, at what price, by when — with GST and your delivery address. Print or save the PO as a PDF.',
    question: 'What is a purchase order?',
    answer:
      'A purchase order (PO) is the buyer’s written order to a supplier. It lists the items, quantities, agreed prices, taxes, delivery date and address, and payment terms. Once the supplier accepts it, it becomes the agreement both sides check the invoice and delivery against.',
    steps: [
      'Add your business details once — you are the buyer on a PO.',
      'Enter the vendor and the delivery date.',
      'Add items with agreed rates and GST, then your terms.',
      'Print or save as PDF and send it to the vendor.',
    ],
    faqs: [
      {
        q: 'Is a purchase order a tax document?',
        a: 'No. GST is charged on the supplier’s tax invoice. The PO records what was agreed, so you can match the invoice and goods received against it.',
      },
      {
        q: 'What is three-way matching?',
        a: 'Checking that the purchase order, the goods receipt and the supplier’s invoice agree before paying. It stops paying for goods that were not ordered or not received.',
      },
      {
        q: 'Should I number purchase orders?',
        a: 'Yes. A unique PO number lets the supplier quote it on the invoice, which makes matching and payment faster.',
      },
    ],
    related: ['quotation-maker', 'delivery-challan-generator', 'gst-invoice-generator', 'profit-margin-calculator'],
    cta: {
      title: 'Buying from many *suppliers?*',
      text: 'We build purchase and inventory systems with approvals, GRN, three-way matching and stock levels.',
      label: 'See inventory & purchase ERP',
      href: '/solutions/inventory-purchase-erp',
    },
    market: 'IN',
    props: { kind: 'purchase-order', market: 'in' },
  },
  {
    ...engine,
    slug: 'credit-note-generator',
    group: 'invoices-documents',
    name: 'Credit & Debit Note Generator',
    title: 'Credit & debit note *generator*',
    seoTitle: 'Free Credit Note & Debit Note Generator (GST)',
    description:
      'Make a GST credit note or debit note free, linked to the original invoice, with the reason and the GST reversal. Print or save as PDF.',
    keyword: 'credit note format',
    keywords: ['credit note format', 'credit note in GST', 'debit note format', 'credit note generator', 'sales return credit note'],
    intro:
      'Correct an invoice after it is issued: a credit note when the value goes down (returns, discounts, overcharges), a debit note when it goes up.',
    question: 'When do you issue a credit note under GST?',
    answer:
      'Issue a credit note when the taxable value or GST on an invoice turns out to be higher than it should be — goods returned, a discount after sale, or services found deficient. Issue a debit note when the value goes up. Both must refer to the original invoice and are reported in your GST returns.',
    steps: [
      'Add your business details once — they are remembered.',
      'Choose credit or debit note and enter the original invoice number and date.',
      'Enter the buyer, the reason and the items or amount being adjusted.',
      'Print or save as PDF and report it in your GST return.',
    ],
    faqs: [
      {
        q: 'Is there a deadline for issuing a GST credit note?',
        a: 'Yes. A credit note for a financial year must be declared by 30 November of the following year or the date you file the annual return, whichever is earlier.',
      },
      {
        q: 'Can one credit note cover several invoices?',
        a: 'Yes, GST allows one credit or debit note for several invoices, but list each invoice it refers to.',
      },
      {
        q: 'What is the difference between a credit note and a debit note?',
        a: 'A credit note reduces what the buyer owes; a debit note increases it. The supplier issues both under GST.',
      },
    ],
    related: ['gst-invoice-generator', 'gst-calculator', 'gstin-validator', 'quotation-maker'],
    cta: billingCta,
    sources: [{ name: 'CBIC GST portal (CGST Act, section 34)', url: 'https://cbic-gst.gov.in/' }],
    market: 'IN',
    props: { kind: 'credit-note', market: 'in' },
  },
  {
    ...engine,
    slug: 'cash-memo-generator',
    group: 'invoices-documents',
    name: 'Cash Memo Generator',
    title: 'Cash memo & bill *maker*',
    seoTitle: 'Free Cash Memo & Bill Maker — Print or PDF',
    description:
      'Make a cash memo or simple shop bill free: items, quantities, total and amount in words. Print on A4 or save as PDF — no sign-up.',
    keyword: 'cash memo format',
    keywords: ['cash memo format', 'cash memo', 'bill format', 'shop bill maker', 'cash bill format', 'simple bill format'],
    intro:
      'A quick, clean bill for a cash sale: your shop name, the items, the total in figures and words, and "received with thanks".',
    question: 'What is a cash memo?',
    answer:
      'A cash memo is a simple bill given to a customer who pays at the time of sale. It shows the seller, the date, the items, quantities, prices and the total paid. Businesses registered under GST must issue a tax invoice for taxable sales; a cash memo suits small, unregistered or composition sellers.',
    steps: [
      'Add your shop details once — they are remembered.',
      'Enter the customer name (optional) and the items.',
      'Check the total and amount in words.',
      'Print or save as PDF and hand it over.',
    ],
    faqs: [
      {
        q: 'Can a GST-registered business give a cash memo?',
        a: 'For taxable sales, a GST-registered business must issue a tax invoice — use our GST invoice generator. Composition sellers issue a "bill of supply" instead, without charging GST.',
      },
      {
        q: 'Do prices on a cash memo include tax?',
        a: 'For an unregistered seller there is no GST to add, so the prices are the final prices.',
      },
      {
        q: 'Can I print it on a small receipt printer?',
        a: 'This version prints on A4 or saves as PDF. Point-of-sale software we build prints on 58 mm and 80 mm thermal printers.',
      },
    ],
    related: ['gst-invoice-generator', 'upi-qr-code-generator', 'discount-calculator', 'receipt-maker'],
    cta: {
      title: 'Billing at the *counter?*',
      text: 'We build POS software with barcode scanning, UPI, thermal receipts and stock that updates as you sell.',
      label: 'See retail POS software',
      href: '/solutions/retail-pos-software',
    },
    market: 'IN',
    props: { kind: 'cash-memo', market: 'in' },
  },
  {
    ...engine,
    slug: 'invoice-generator',
    group: 'invoices-documents',
    name: 'Invoice Generator',
    title: 'Free invoice *generator*',
    seoTitle: 'Free Invoice Generator — Make an Invoice PDF',
    description:
      'Free invoice generator for freelancers and small businesses: logo, line items, sales tax, due date and payment details in USD, GBP, EUR and more. Save as PDF.',
    keyword: 'invoice generator',
    keywords: ['invoice generator', 'free invoice generator', 'invoice template', 'invoice maker', 'freelance invoice', 'online invoice'],
    intro:
      'Create a clean, professional invoice in a minute: your logo, line items, sales tax and payment details, in the currency you bill in. Print it or save it as a PDF.',
    question: 'What should an invoice include?',
    answer:
      'An invoice should show your business name and contact details, the client’s details, a unique invoice number, the issue date and due date, each item or service with quantity and price, the subtotal, any discount and sales tax, the total due, and how to pay — bank transfer, card link or PayPal.',
    steps: [
      'Add your business details and logo once — they are remembered on this device.',
      'Choose the currency, enter the client and set the payment terms.',
      'Add line items; tick which are taxable and set the sales tax rate.',
      'Save as PDF or print, and send it to your client.',
    ],
    formula: {
      title: 'How the total is worked out',
      lines: [
        'Line amount = quantity × rate − discount',
        'Sales tax = taxable line amounts × tax rate',
        'Total = subtotal + tax + shipping; balance due = total − amount paid',
      ],
    },
    faqs: [
      {
        q: 'What payment terms should I use?',
        a: 'Net 30 (payment due 30 days after the invoice date) is the most common for businesses; freelancers often use Net 15 or "due on receipt". State the late-payment terms on the invoice.',
      },
      {
        q: 'Do I need to charge sales tax on my invoice?',
        a: 'In the US it depends on the state and on what you sell — many services are exempt while most goods are taxed. Check your state’s rules and enter the combined state and local rate if it applies.',
      },
      {
        q: 'How should I number invoices?',
        a: 'Use a unique, sequential number, for example INV-0001, INV-0002. Never reuse a number, even for a cancelled invoice.',
      },
      {
        q: 'Is this invoice generator really free?',
        a: 'Yes — no sign-up, no watermark. It runs in your browser and saves your details on this device only.',
      },
    ],
    related: ['estimate-generator', 'receipt-maker', 'hourly-to-salary-calculator', 'profit-margin-calculator'],
    cta: usCta,
    market: 'Global',
    props: { kind: 'invoice', market: 'us' },
  },
  {
    ...engine,
    slug: 'estimate-generator',
    group: 'invoices-documents',
    name: 'Estimate & Quote Generator',
    title: 'Estimate & quote *generator*',
    seoTitle: 'Free Estimate & Quote Generator — Template PDF',
    description:
      'Free estimate and quote generator for contractors, freelancers and small businesses: line items, tax, validity date and terms. Save as PDF and send.',
    keyword: 'estimate template',
    keywords: ['estimate template', 'quote template', 'estimate generator', 'free quote template', 'contractor estimate', 'job estimate'],
    intro:
      'Win the job with a clear estimate: what you will do, what it costs, how long the price holds. Save it as a PDF and send it in minutes.',
    question: 'What is the difference between an estimate and a quote?',
    answer:
      'An estimate is an approximate price that can change as the job becomes clearer; a quote is a fixed price for a defined scope, usually valid for a set period. Both list the work or items, quantities, rates, tax and total, plus terms such as deposit, timeline and what is excluded.',
    steps: [
      'Add your business details and logo once.',
      'Enter the client, choose the currency and set a "valid until" date.',
      'Add the work or items, tax and your terms.',
      'Save as PDF and send; reuse the details for the final invoice.',
    ],
    faqs: [
      {
        q: 'Is an estimate legally binding?',
        a: 'Generally an estimate is not a firm offer, while a signed quote can be. State clearly which one you are giving and what could change the price.',
      },
      {
        q: 'How long should an estimate be valid?',
        a: '30 days is common. For materials whose prices move fast, use 7 to 15 days.',
      },
      {
        q: 'Should I ask for a deposit?',
        a: 'For larger jobs, a 25–50% deposit on acceptance is common. Put the deposit and payment schedule in the terms.',
      },
    ],
    related: ['invoice-generator', 'receipt-maker', 'profit-margin-calculator', 'hourly-to-salary-calculator'],
    cta: usCta,
    market: 'Global',
    props: { kind: 'estimate', market: 'us' },
  },
  {
    ...engine,
    slug: 'receipt-maker',
    group: 'invoices-documents',
    name: 'Receipt Maker',
    title: 'Free receipt *maker*',
    seoTitle: 'Free Receipt Maker — Create a Receipt PDF',
    description:
      'Make a payment receipt free: items, tax, amount paid, payment method and a PAID stamp, in USD or any currency. Print or save as PDF — no sign-up.',
    keyword: 'receipt maker',
    keywords: ['receipt maker', 'receipt template', 'payment receipt', 'receipt generator', 'cash receipt template', 'sales receipt'],
    intro:
      'Give your customer proof of payment: what they bought, what they paid, how and when — with a clear PAID stamp. Print it or save it as a PDF.',
    question: 'What should a receipt include?',
    answer:
      'A receipt should show the seller’s name and contact details, a receipt number, the date of payment, the items or services, the amount paid including any tax, the payment method — cash, card, check or transfer — and the customer’s name if known. It proves a payment was made.',
    steps: [
      'Add your business details and logo once.',
      'Enter the customer, payment method and date.',
      'Add the items and tax; the amount paid fills in automatically.',
      'Print or save as PDF and give it to the customer.',
    ],
    faqs: [
      {
        q: 'What is the difference between an invoice and a receipt?',
        a: 'An invoice asks for payment; a receipt confirms it was received. You send the invoice first and issue the receipt once paid.',
      },
      {
        q: 'Do receipts need a number?',
        a: 'Numbering receipts makes them easy to find and match to payments in your books. Use a separate series, for example RCPT-0001.',
      },
      {
        q: 'Can I record a partial payment?',
        a: 'Yes — change the amount paid. The receipt shows the balance still due.',
      },
    ],
    related: ['invoice-generator', 'estimate-generator', 'cash-memo-generator', 'profit-margin-calculator'],
    cta: usCta,
    market: 'Global',
    props: { kind: 'receipt', market: 'us' },
  },
];
