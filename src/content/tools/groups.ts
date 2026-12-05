import type { ToolGroup } from './types';

/** The five tool groups (docs/seo/free-tools-report.html → "Five tool groups"). Order = menu order. */
export const toolGroups: ToolGroup[] = [
  {
    slug: 'gst-tax-payroll',
    name: 'Tax & Payroll',
    title: 'Free tax, GST, VAT & *payroll tools*',
    seoTitle: 'Free Tax Calculators — GST, VAT, Salary & Payroll',
    description:
      'Free tax and payroll calculators: India income tax, GST and TDS; US paycheck and sales tax; UK salary and VAT; Canada GST/HST; UAE VAT and gratuity.',
    intro:
      'Check a rate, a tax number or a payout in seconds. Every tool shows its formula and the official source, and runs in your browser.',
    audience: 'Business owners, accountants and HR teams',
    cta: {
      title: 'Need this inside your *own software?*',
      text: 'We build GST billing, e-invoicing, Tally sync and payroll systems around the way your business already works.',
      label: 'See GST billing software',
      href: '/solutions/gst-billing-software',
    },
  },
  {
    slug: 'invoices-documents',
    name: 'Invoices & Documents',
    title: 'Free invoice & *document makers*',
    seoTitle: 'Free Invoice, Receipt, Letter & Certificate Makers',
    description:
      'Free GST invoice, quotation, rent receipt, salary slip, offer letter, certificate, ID card and report card makers. Print or save as PDF — nothing is uploaded.',
    intro:
      'Fill in the form, see the document build itself, then print or save it as a PDF. Your business details are remembered on this device for the next document.',
    audience: 'Shops, freelancers, traders and service businesses',
    cta: {
      title: 'Sending many of these *every day?*',
      text: 'We build billing software with customer lists, payment reminders, e-invoicing and reports — your format, your workflow.',
      label: 'See invoicing software',
      href: '/solutions/invoicing-payment-reminders',
    },
  },
  {
    slug: 'business-operations',
    name: 'Shop & Business Tools',
    title: 'Free tools for *shops & businesses*',
    seoTitle: 'Free Barcode, UPI QR, Menu & Business Calculators',
    description:
      'Free UPI QR code generator, barcode maker, menu and price list maker, plus food cost, reorder point, fuel cost, discount and margin calculators for businesses.',
    intro: 'Everyday tools for selling, pricing and paying — made in your browser and ready to print.',
    audience: 'Shops, restaurants, sellers and small businesses',
    cta: {
      title: 'Running the shop on *paper and apps?*',
      text: 'We build POS, inventory and ordering systems that handle barcodes, UPI and GST in one place.',
      label: 'See retail POS software',
      href: '/solutions/retail-pos-software',
    },
  },
  {
    slug: 'website-marketing',
    name: 'Website & Marketing',
    title: 'Free website & *marketing tools*',
    seoTitle: 'Free Favicon, Schema, Robots.txt & Marketing Tools',
    description:
      'Free favicon, schema markup, robots.txt and llms.txt generators, plus a WhatsApp link maker, UTM builder, contrast checker and Google review link maker.',
    intro: 'Quick fixes for your website, your Google listing, AI search and your campaigns. No sign-up, nothing uploaded.',
    audience: 'Business owners and marketers',
    cta: {
      title: 'Want a website that *sells?*',
      text: 'We design and build fast, search-ready websites and run the marketing that brings visitors to them.',
      label: 'See web development',
      href: '/services/web-development',
    },
  },
  {
    slug: 'creators',
    name: 'Creator Studio',
    title: 'Free tools for *YouTubers & creators*',
    seoTitle: 'Free YouTube, Instagram & Creator Tools',
    description:
      'Free YouTube monetization checker, banner and Reels safe-zone checkers, thumbnail downloader, Instagram grid planner, media kit maker and teleprompter.',
    intro: 'Plan, write and package your videos with tools built by a team that edits for 1,740+ creators.',
    audience: 'YouTubers, Instagram creators and their editors',
    cta: {
      title: 'Want videos that *get clicked?*',
      text: 'Our editors and thumbnail designers work with creators across India and abroad — send a video and we will show you what we would change.',
      label: 'See video editing',
      href: '/services/vfx-video-editing',
    },
  },
];
