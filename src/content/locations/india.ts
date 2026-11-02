/**
 * /locations/india — every state and union territory on one page, each with the trades it is known for and the
 * software that fits. One useful table instead of 36 thin state pages (D-059).
 */
import type { Faq } from '../faqs';
import type { Note, StateRow } from './types';

export const india = {
  h1: 'Software, apps and AI for *businesses across India.*',
  keyword: 'custom software development India',
  seoTitle: 'Custom Software for Businesses in Every Indian State',
  description:
    'Software, apps and AI for businesses in every Indian state — the trades each is known for, the software that fits, and the GST and data rules we build for.',
  answer:
    'Arcade Alliance Network builds custom software, apps and AI for businesses in every Indian state from its studio in Lucknow — ERPs, GST billing, CRMs, school and hospital systems, apps and chatbots — working remotely in Hindi or English and setting each system up around the local trade, language and rules.',
  rules: [
    {
      title: 'GST, e-way bills and e-invoices',
      text: 'GST invoices for every state registration, e-way bills for goods on the move and, above ₹5 crore turnover, e-invoices with an IRN and QR code.',
    },
    {
      title: 'The DPDP Act',
      text: 'India’s Digital Personal Data Protection Act asks for clear consent, purpose limits and protection of personal data — builds keep consent records, role-based access and audit logs.',
    },
    {
      title: 'UPI and payment links',
      text: 'UPI, cards and net banking through RBI-authorised gateways, with payment links on WhatsApp and automatic receipts.',
    },
    {
      title: 'Indian languages',
      text: 'Screens, receipts and messages in Hindi, Marathi, Gujarati, Bengali, Tamil, Telugu, Kannada, Malayalam, Punjabi or English — chosen per user.',
    },
  ] satisfies Note[],
  faqs: [
    {
      q: 'Do you work with businesses outside Uttar Pradesh?',
      a: 'Yes. Our studio is in Lucknow, and we work with businesses in other states remotely — calls, WhatsApp, screen-shared prototypes and shared project boards.',
    },
    {
      q: 'Which Indian languages can the software use?',
      a: 'Any language with a Unicode script, including Hindi, Marathi, Gujarati, Bengali, Tamil, Telugu, Kannada, Malayalam and Punjabi. Each user can pick their own, and customer messages can go out in theirs.',
    },
    {
      q: 'Is the software GST compliant?',
      a: 'Yes. Invoices, credit notes, e-way bills and e-invoices follow GST rules, with a separate invoice series for each state registration and data ready for your returns.',
    },
    {
      q: 'Do you have offices in other cities?',
      a: 'No. We have one studio, in Lucknow. Every project outside the city runs remotely, which is also how most software teams work today.',
    },
    {
      q: 'How is customer data protected under the DPDP Act?',
      a: 'Consent is recorded, access is limited by role, every change is logged and data can be exported or deleted on request — the safeguards the DPDP Act expects.',
    },
  ] satisfies Faq[],
};

export const REGIONS = ['North', 'West', 'Central', 'South', 'East', 'Northeast'] as const;

export const states: StateRow[] = [
  // North
  {
    name: 'Uttar Pradesh',
    region: 'North',
    trades: 'ODOP crafts, leather, sugar, electronics in Noida, wholesale trade',
    fits: ['manufacturing-erp', 'distributor-management-system', 'gst-billing-software'],
  },
  {
    name: 'Delhi',
    ut: true,
    region: 'North',
    trades: 'Wholesale markets, services, start-ups, garment exports',
    fits: ['distributor-management-system', 'multi-tenant-saas-platform'],
  },
  {
    name: 'Haryana',
    region: 'North',
    trades: 'Cars and two-wheelers, auto parts, IT in Gurugram, Panipat textiles',
    fits: ['manufacturing-erp', 'textile-garment-erp'],
  },
  {
    name: 'Punjab',
    region: 'North',
    trades: 'Food processing, hosiery, bicycles, sports goods in Jalandhar',
    fits: ['textile-garment-erp', 'distributor-management-system'],
  },
  {
    name: 'Himachal Pradesh',
    region: 'North',
    trades: 'Pharma in Baddi, apples, tourism',
    fits: ['manufacturing-erp', 'hotel-booking-website'],
  },
  {
    name: 'Uttarakhand',
    region: 'North',
    trades: 'Pharma and FMCG in Haridwar, auto in Pantnagar, tourism and pilgrimage',
    fits: ['manufacturing-erp', 'hotel-management-software'],
  },
  {
    name: 'Jammu and Kashmir',
    ut: true,
    region: 'North',
    trades: 'Horticulture, pashmina and carpets, tourism',
    fits: ['ecommerce-website-development', 'hotel-booking-website'],
  },
  {
    name: 'Ladakh',
    ut: true,
    region: 'North',
    trades: 'Tourism, homestays and bike rentals',
    fits: ['hotel-booking-website', 'rental-management-software'],
  },
  {
    name: 'Chandigarh',
    ut: true,
    region: 'North',
    trades: 'Services, education, healthcare',
    fits: ['school-management-software', 'clinic-appointment-queue-app'],
  },
  {
    name: 'Rajasthan',
    region: 'North',
    trades: 'Gems and jewellery, stone and marble, textiles, tourism',
    fits: ['jewellery-software', 'hotel-management-software'],
  },
  // West
  {
    name: 'Gujarat',
    region: 'West',
    trades: 'Textiles, diamonds, chemicals, pharma, ceramics in Morbi',
    fits: ['textile-garment-erp', 'manufacturing-erp'],
  },
  {
    name: 'Maharashtra',
    region: 'West',
    trades: 'Finance, automobiles, IT, pharma, ports',
    fits: ['kyc-document-extraction', 'manufacturing-erp'],
  },
  {
    name: 'Goa',
    region: 'West',
    trades: 'Tourism, pharma, mining, shipping',
    fits: ['hotel-booking-website', 'rental-management-software'],
  },
  {
    name: 'Dadra and Nagar Haveli and Daman and Diu',
    ut: true,
    region: 'West',
    trades: 'Manufacturing estates — textiles, plastics, pharma',
    fits: ['manufacturing-erp', 'hrms-payroll-software'],
  },
  // Central
  {
    name: 'Madhya Pradesh',
    region: 'Central',
    trades: 'Soybean and agri-processing, auto and pharma in Pithampur, trade in Indore',
    fits: ['distributor-management-system', 'manufacturing-erp'],
  },
  {
    name: 'Chhattisgarh',
    region: 'Central',
    trades: 'Steel, power, coal, rice mills',
    fits: ['fleet-transport-management', 'maintenance-management-cmms'],
  },
  // South
  {
    name: 'Karnataka',
    region: 'South',
    trades: 'IT and SaaS, aerospace, silk, coffee',
    fits: ['multi-tenant-saas-platform', 'ask-your-data-ai'],
  },
  {
    name: 'Tamil Nadu',
    region: 'South',
    trades: 'Cars, electronics, knitwear in Tiruppur, leather',
    fits: ['manufacturing-erp', 'textile-garment-erp'],
  },
  {
    name: 'Kerala',
    region: 'South',
    trades: 'Tourism, spices, seafood, healthcare',
    fits: ['hotel-booking-website', 'hospital-management-software'],
  },
  {
    name: 'Telangana',
    region: 'South',
    trades: 'Pharma, IT, real estate',
    fits: ['manufacturing-erp', 'real-estate-crm'],
  },
  {
    name: 'Andhra Pradesh',
    region: 'South',
    trades: 'Aquaculture and seafood, pharma, agriculture',
    fits: ['warehouse-management-system', 'manufacturing-erp'],
  },
  {
    name: 'Puducherry',
    ut: true,
    region: 'South',
    trades: 'Tourism, small manufacturing, education',
    fits: ['hotel-booking-website', 'school-college-website'],
  },
  {
    name: 'Lakshadweep',
    ut: true,
    region: 'South',
    trades: 'Fishing, coconut products, tourism',
    fits: ['hotel-booking-website'],
  },
  {
    name: 'Andaman and Nicobar Islands',
    ut: true,
    region: 'South',
    trades: 'Tourism and fisheries',
    fits: ['hotel-booking-website', 'rental-management-software'],
  },
  // East
  {
    name: 'West Bengal',
    region: 'East',
    trades: 'Jute, tea, leather, wholesale trade, ports',
    fits: ['distributor-management-system', 'tally-integration'],
  },
  {
    name: 'Bihar',
    region: 'East',
    trades: 'Makhana and food processing, trade, coaching in Patna',
    fits: ['coaching-institute-software', 'distributor-management-system'],
  },
  {
    name: 'Jharkhand',
    region: 'East',
    trades: 'Steel in Jamshedpur and Bokaro, mining',
    fits: ['maintenance-management-cmms', 'fleet-transport-management'],
  },
  {
    name: 'Odisha',
    region: 'East',
    trades: 'Steel, aluminium, mining, seafood',
    fits: ['maintenance-management-cmms', 'asset-management-software'],
  },
  // Northeast
  {
    name: 'Assam',
    region: 'Northeast',
    trades: 'Tea, oil and gas, muga silk',
    fits: ['inventory-purchase-erp', 'sales-demand-forecasting'],
  },
  {
    name: 'Arunachal Pradesh',
    region: 'Northeast',
    trades: 'Hydropower, horticulture, tourism',
    fits: ['hotel-booking-website'],
  },
  {
    name: 'Manipur',
    region: 'Northeast',
    trades: 'Handloom, handicrafts, horticulture',
    fits: ['ecommerce-website-development'],
  },
  {
    name: 'Meghalaya',
    region: 'Northeast',
    trades: 'Tourism, horticulture, mining',
    fits: ['hotel-booking-website'],
  },
  {
    name: 'Mizoram',
    region: 'Northeast',
    trades: 'Bamboo, horticulture, handloom',
    fits: ['ecommerce-website-development'],
  },
  {
    name: 'Nagaland',
    region: 'Northeast',
    trades: 'Agriculture, handicrafts, festival tourism',
    fits: ['event-ticketing-website', 'ecommerce-website-development'],
  },
  {
    name: 'Sikkim',
    region: 'Northeast',
    trades: 'Organic farming, tourism, pharma',
    fits: ['hotel-booking-website', 'manufacturing-erp'],
  },
  {
    name: 'Tripura',
    region: 'Northeast',
    trades: 'Rubber, bamboo, tea',
    fits: ['inventory-purchase-erp'],
  },
];
