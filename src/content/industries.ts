/**
 * Industry hubs (/industries/[slug], D-051). Each one lists every solution for the industry and carries
 * its own problems, rules and FAQs, so no two pages share their text (docs/04-SEO.md: no doorway pages).
 * Compliance notes describe what a build takes care of — keep them factual and general; no prices (D-043).
 */
import type { Faq } from './faqs';
import type { IndustrySlug, Tone } from './solutions/types';

export interface Industry {
  slug: IndustrySlug;
  name: string;
  /** The businesses inside the industry, for chips and the H1 */
  who: string[];
  /** Page H1 (*accent* words supported) */
  h1: string;
  keyword: string;
  /** ≤ 60 characters, without the brand suffix */
  seoTitle: string;
  /** Meta description, 140–160 characters */
  description: string;
  /** 40–60 words: what we build for this industry (answer box) */
  answer: string;
  problems: { title: string; text: string }[];
  /** Rules and integrations a build for this industry handles */
  rules: { title: string; text: string }[];
  /** Ready-made software vs a custom build, row by row */
  comparison: { topic: string; readyMade: string; custom: string }[];
  faqs: Faq[];
  tone: Tone;
  updated: string;
}

const UPDATED = '2026-10-29';

export const industries: Industry[] = [
  {
    slug: 'education',
    name: 'Education',
    who: ['Schools', 'Colleges & universities', 'Coaching institutes', 'Ed-tech start-ups'],
    h1: 'Software and apps for *schools, colleges and coaching.*',
    keyword: 'software for schools and colleges',
    seoTitle: 'School, College & Coaching Software — Custom-Built',
    description:
      'School ERPs, coaching software, parent apps, e-learning and AI admission bots — built around your fees, batches and exams. Try the live demos.',
    answer:
      'We build school ERPs, coaching institute software, parent apps, e-learning platforms and AI admission counsellors for Indian schools, colleges and coaching institutes — set up around your fee structure, batches, exams and the way your staff already work, not a one-size template.',
    problems: [
      { title: 'Fees chased by phone', text: 'Dues, concessions and instalments live in a register, and reminders depend on someone remembering to call.' },
      { title: 'Registers everywhere', text: 'Attendance, marks and report cards are copied from paper to Excel to the printed card — three chances for a mistake.' },
      { title: 'Notices that vanish', text: 'Important notices are lost in busy WhatsApp groups, and parents say nobody told them.' },
      { title: 'Missed admissions', text: 'In admission season enquiries arrive faster than counsellors can call back, and the best students go elsewhere.' },
    ],
    rules: [
      { title: 'UDISE+ and APAAR', text: 'Student and school records kept in the shape government returns ask for, with room for each student’s APAAR ID.' },
      { title: 'Children’s data (DPDP Act)', text: 'Verifiable parental consent, role-based access and audit logs, as the Digital Personal Data Protection Act expects for children’s data.' },
      { title: 'Board-specific report cards', text: 'CBSE, ICSE or state-board formats — grading, co-scholastic areas and term structure set to your board.' },
      { title: 'Online fee collection', text: 'UPI and card payments through an RBI-authorised gateway, with receipts that follow your fee heads.' },
    ],
    comparison: [
      { topic: 'Fee structure', readyMade: 'Fixed fee heads and a standard discount screen', custom: 'Your heads, concessions, sibling discounts, instalments and late-fee rules' },
      { topic: 'Report cards', readyMade: 'A handful of template layouts', custom: 'Your board’s format and your school’s design, printed or on the parent app' },
      { topic: 'Language', readyMade: 'Mostly English', custom: 'English, Hindi or bilingual — notices, receipts and the app' },
      { topic: 'Licence', readyMade: 'Yearly fee per student, forever', custom: 'You own the software; you pay only for hosting and support you choose' },
    ],
    faqs: [
      { q: 'Can school software handle CBSE and state-board report cards?', a: 'Yes. Grading scales, terms, co-scholastic areas and the printed layout are set to your board and your school, and can differ by class.' },
      { q: 'Can parents pay fees online?', a: 'Yes — by UPI, card or net banking through a payment gateway, with an automatic receipt and the dues updated instantly.' },
      { q: 'Do you build an app for parents?', a: 'Yes. Attendance, homework, notices by class, fee payment and bus tracking can all go in one parent app for Android and iPhone.' },
      { q: 'How is student data kept safe?', a: 'Access is limited by role, every change is logged, and parental consent is recorded — in line with the DPDP Act’s rules for children’s data.' },
    ],
    tone: 'blue',
    updated: UPDATED,
  },
  {
    slug: 'healthcare',
    name: 'Healthcare',
    who: ['Hospitals & nursing homes', 'Clinics', 'Diagnostic labs', 'Pharmacies'],
    h1: 'Software and apps for *hospitals, clinics and labs.*',
    keyword: 'healthcare software development India',
    seoTitle: 'Hospital, Clinic & Lab Software — Custom-Built in India',
    description:
      'Hospital management, clinic queue apps, lab and pharmacy software, telemedicine and AI assistants for Indian healthcare. Built around your departments.',
    answer:
      'We build hospital management systems, clinic queue apps, lab software, pharmacy inventory, telemedicine apps and AI assistants for Indian healthcare — around your departments, doctors and billing rules, with patient data handled carefully from the first day.',
    problems: [
      { title: 'Overflowing waiting rooms', text: 'Patients arrive hours early because nobody can tell them how the queue is moving.' },
      { title: 'Bills pieced together', text: 'Pharmacy, lab, room and procedure charges are collected from five departments at discharge.' },
      { title: '“Is my report ready?”', text: 'Labs field the same phone call all day while finished reports wait to be collected.' },
      { title: 'Expired stock', text: 'Medicines pass their expiry on the shelf while the same brand is reordered.' },
    ],
    rules: [
      { title: 'ABDM and ABHA', text: 'Records that can link to a patient’s ABHA number through Ayushman Bharat Digital Mission integrations, subject to certification.' },
      { title: 'Telemedicine Practice Guidelines', text: 'Online consultations with consent, identification and e-prescriptions in the form the 2020 guidelines describe.' },
      { title: 'Pharmacy registers', text: 'Batch and expiry on every sale, and the Schedule H1 register kept automatically.' },
      { title: 'Health data (DPDP Act)', text: 'Consent, role-based access, encryption and audit logs for sensitive patient data — on our cloud, yours or your own server.' },
    ],
    comparison: [
      { topic: 'Workflows', readyMade: 'One standard flow for every hospital', custom: 'Your departments, order sets, approvals and discharge process' },
      { topic: 'Insurance & TPA', readyMade: 'Generic claim forms', custom: 'Your TPA list, package rates and pre-authorisation steps' },
      { topic: 'Lab machines', readyMade: 'Supported models only', custom: 'Interfaces to the analysers you already own' },
      { topic: 'Hosting', readyMade: 'Vendor’s cloud', custom: 'Cloud or on-premise — your choice' },
    ],
    faqs: [
      { q: 'Can your hospital software connect to ABDM?', a: 'Yes. A custom build can integrate with the Ayushman Bharat Digital Mission so records link to ABHA numbers; the integration goes through ABDM’s certification process.' },
      { q: 'Can lab analysers send results directly?', a: 'Usually, yes. Most analysers can send results over standard interfaces (such as HL7 or ASTM), so values reach the report without retyping.' },
      { q: 'Can it run on our own server?', a: 'Yes. Many hospitals prefer on-premise hosting; we can install it there, in your cloud account or in ours.' },
      { q: 'Do your telemedicine apps follow the guidelines?', a: 'Yes. Consent, patient identification, consultation records and e-prescriptions are designed around India’s Telemedicine Practice Guidelines.' },
    ],
    tone: 'teal',
    updated: UPDATED,
  },
  {
    slug: 'real-estate',
    name: 'Real estate & construction',
    who: ['Builders & developers', 'Brokers & channel partners', 'Contractors', 'Property portals'],
    h1: 'Software for *builders, brokers and contractors.*',
    keyword: 'real estate software development',
    seoTitle: 'Real Estate CRM, Portal & Construction Software',
    description:
      'Real estate CRMs, listing portals, construction ERPs and AI calling agents for builders, brokers and contractors in India. Try the live demos.',
    answer:
      'We build real estate CRMs, listing portals, construction ERPs and AI calling agents for developers, brokers and contractors — tracking leads, units, bookings, payment plans, site material and broker payouts the way your projects actually run.',
    problems: [
      { title: 'Leads go cold', text: 'Enquiries from ads, portals and WhatsApp wait days for a call back.' },
      { title: 'Double-booked units', text: 'Two salespeople hold the same flat because the unit chart is a spreadsheet.' },
      { title: 'Payout disputes', text: 'Channel-partner commissions are worked out in Excel and argued over every month.' },
      { title: 'Leaking site material', text: 'Cement and steel issued from the store don’t match what reached the site.' },
    ],
    rules: [
      { title: 'RERA details', text: 'The project’s RERA registration number on listings, brochures and ads, as the RERA Act requires.' },
      { title: 'Construction-linked plans', text: 'Payment plans by stage, with demand letters generated when a stage is certified.' },
      { title: 'TDS on property', text: 'Buyer TDS under Section 194-IA tracked against each booking where it applies.' },
      { title: 'GST by project type', text: 'GST rates for under-construction and affordable units applied by rule on every demand.' },
    ],
    comparison: [
      { topic: 'Unit inventory', readyMade: 'A generic deal pipeline', custom: 'A live tower-floor-unit chart with holds, bookings and cancellations' },
      { topic: 'Payment plans', readyMade: 'Manual reminders', custom: 'Your stage-wise plans, demand letters and interest rules' },
      { topic: 'Lead sources', readyMade: 'Website forms', custom: 'Meta ads, property portals, WhatsApp, IVR and walk-ins in one pipeline' },
      { topic: 'Site work', readyMade: 'Not covered', custom: 'Site stores, labour, work orders and RA bills in the same system' },
    ],
    faqs: [
      { q: 'Can the CRM pull leads from property portals?', a: 'Yes. Leads from property portals, Meta ads, Google ads, IVR numbers and WhatsApp can be added automatically, each tagged with its source.' },
      { q: 'Can buyers see RERA details on the listing?', a: 'Yes. Each project page and listing shows its RERA registration number and can link to the registration on the state RERA website.' },
      { q: 'Can it produce demand letters by construction stage?', a: 'Yes. When a stage is marked complete, demand letters are generated for every booking on a construction-linked plan and sent by email or WhatsApp.' },
      { q: 'Does the site app work with a weak network?', a: 'Yes. Site entries can be made offline on a phone and sync when the connection returns.' },
    ],
    tone: 'violet',
    updated: UPDATED,
  },
  {
    slug: 'retail',
    name: 'Retail & D2C',
    who: ['D2C brands', 'Shops & supermarkets', 'Retail chains', 'Wholesalers'],
    h1: 'Software and apps for *shops, chains and D2C brands.*',
    keyword: 'retail software development',
    seoTitle: 'Retail POS, E-commerce & Inventory Software — India',
    description:
      'Retail POS, online stores, shopping apps, inventory, loyalty and AI shopping assistants for Indian retailers and D2C brands — one stock everywhere.',
    answer:
      'We build retail POS, online stores, shopping apps, inventory and loyalty systems and AI shopping assistants for Indian retailers and D2C brands — connected to GST billing, UPI, Tally and your couriers, so the counter, the website and the warehouse share one stock.',
    problems: [
      { title: 'Queues at the counter', text: 'Slow billing at peak hours sends customers out of the door.' },
      { title: 'Two versions of stock', text: 'The website sells items the shop sold yesterday.' },
      { title: 'Marketplace commission', text: 'A big share of every order goes to the marketplace, and the customer isn’t yours.' },
      { title: 'One-time customers', text: 'There is no simple way to bring a happy customer back.' },
    ],
    rules: [
      { title: 'GST and e-invoicing', text: 'Correct GST invoices at the counter and online, with e-invoices for B2B sales once your turnover requires them.' },
      { title: 'E-commerce rules', text: 'Seller details, grievance contact, return and refund policy shown as the Consumer Protection (E-Commerce) Rules require.' },
      { title: 'Legal Metrology', text: 'MRP, net quantity and country of origin on every product listing.' },
      { title: 'Payments', text: 'UPI, cards and wallets through RBI-authorised payment gateways, with refunds tracked.' },
    ],
    comparison: [
      { topic: 'Stock', readyMade: 'Separate stock for the shop and the website', custom: 'One stock for counter, store and app' },
      { topic: 'Offers', readyMade: 'Standard coupons', custom: 'Your combos, slabs, member prices and festive schemes' },
      { topic: 'Integrations', readyMade: 'What the vendor supports', custom: 'Tally, your couriers, WhatsApp and your marketplace accounts' },
      { topic: 'Fees', readyMade: 'Monthly fee per outlet or a share of sales', custom: 'You own it — no per-order or per-outlet fees' },
    ],
    faqs: [
      { q: 'Can the POS work without internet?', a: 'Yes. Billing carries on offline and syncs sales and stock when the connection is back.' },
      { q: 'Can online and in-store stock be the same?', a: 'Yes. The POS, the website and the app all post to one stock ledger, so an item sold at the counter disappears online.' },
      { q: 'Do you integrate with Tally?', a: 'Yes. Sales, purchases and stock can sync with Tally so your accountant keeps working as today.' },
      { q: 'What must an Indian e-commerce site show by law?', a: 'Among other things: the seller’s name and address, a grievance officer’s contact, return and refund policies, and MRP and net quantity for packaged goods.' },
    ],
    tone: 'rose',
    updated: UPDATED,
  },
  {
    slug: 'restaurants',
    name: 'Restaurants & food',
    who: ['Restaurants & cafés', 'Cloud kitchens', 'QSR chains', 'Caterers'],
    h1: 'Software and apps for *restaurants and cloud kitchens.*',
    keyword: 'restaurant software development',
    seoTitle: 'Restaurant Software — QR Ordering, KDS & Delivery Apps',
    description:
      'QR ordering, kitchen display systems, delivery apps, loyalty and review analysis for restaurants, cafés and cloud kitchens. Try the live QR ordering demo.',
    answer:
      'We build QR ordering, kitchen display systems, delivery apps, loyalty programmes and review analysis for restaurants, cafés and cloud kitchens — around your menu, stations, outlets and aggregator orders, with GST bills and UPI at the table.',
    problems: [
      { title: 'Lost orders at peak', text: 'Handwritten tickets and verbal changes go missing between the table and the kitchen.' },
      { title: 'Aggregator dependence', text: 'A large commission on every delivery order — and the customer belongs to the app.' },
      { title: '“Sorry, that’s finished”', text: 'Guests order dishes that sold out an hour ago.' },
      { title: 'Unread reviews', text: 'Hundreds of reviews, and no clear picture of what guests love or hate.' },
    ],
    rules: [
      { title: 'FSSAI number on bills', text: 'Your FSSAI licence number printed on every invoice and menu, as food businesses must show.' },
      { title: 'Restaurant GST', text: 'The GST rate that applies to your outlet, applied to every bill with the right tax split.' },
      { title: 'Service charge', text: 'Shown as optional, never added by default, in line with the CCPA guidelines on service charge.' },
      { title: 'Aggregator orders', text: 'Delivery orders from aggregators relayed into the same kitchen display and reports.' },
    ],
    comparison: [
      { topic: 'Menu changes', readyMade: 'Edited in a vendor portal', custom: 'Your photos, add-ons, timings and outlet-wise prices, updated instantly' },
      { topic: 'Kitchen', readyMade: 'One ticket printer', custom: 'Station routing, timers and bump screens for each section' },
      { topic: 'Delivery', readyMade: 'Aggregators only', custom: 'Your own delivery app alongside aggregator orders' },
      { topic: 'Customer data', readyMade: 'Owned by the platform', custom: 'Yours — for loyalty, offers and WhatsApp updates' },
    ],
    faqs: [
      { q: 'Can QR ordering work alongside Swiggy and Zomato orders?', a: 'Yes. Table, takeaway and aggregator orders can all appear on the same kitchen display and in the same sales reports.' },
      { q: 'Does the bill show our FSSAI number?', a: 'Yes. The FSSAI licence number is printed on every bill and shown on the digital menu.' },
      { q: 'Can we run our own delivery?', a: 'Yes. We build customer, rider and restaurant apps for your own delivery, with live tracking and rider payouts.' },
      { q: 'Can menus and prices differ by outlet?', a: 'Yes. Each outlet can have its own menu, prices, timings and stations, managed from one place.' },
    ],
    tone: 'orange',
    updated: UPDATED,
  },
  {
    slug: 'manufacturing',
    name: 'Manufacturing',
    who: ['MSME manufacturers', 'Job-work units', 'Textile & garments', 'Engineering & auto parts'],
    h1: 'Software for *factories and job-work units.*',
    keyword: 'manufacturing software development',
    seoTitle: 'Manufacturing ERP, QC & Maintenance Software — India',
    description:
      'Manufacturing ERPs, maintenance (CMMS), AI defect detection, forecasting and HR-payroll for Indian manufacturers. Built around your products and processes.',
    answer:
      'We build manufacturing ERPs, maintenance software (CMMS), AI defect detection, demand forecasting and HR-payroll for Indian manufacturers — with bills of materials, job-work challans, batch traceability and shop-floor screens shaped around your products and processes.',
    problems: [
      { title: 'Lines stop for material', text: 'A shortage is discovered when the line is already waiting.' },
      { title: 'Stock at job workers', text: 'Nobody knows exactly how much material sits with each job worker.' },
      { title: 'Avoidable breakdowns', text: 'Machines fail because the service was due last month.' },
      { title: 'Defects that escape', text: 'Tired inspectors miss small defects late in a shift, and customers find them.' },
    ],
    rules: [
      { title: 'Job work and ITC-04', text: 'Challans for goods sent to job workers and the quarterly ITC-04 data, straight from the movements you record.' },
      { title: 'E-way bills', text: 'E-way bills generated from dispatches and job-work movements.' },
      { title: 'Traceability', text: 'Batch and lot numbers from raw material to finished goods, for audits and complaints.' },
      { title: 'Labour registers', text: 'Attendance, overtime, PF and ESI records kept from the same shop-floor data.' },
    ],
    comparison: [
      { topic: 'Bills of materials', readyMade: 'Single-level BOMs', custom: 'Multi-level BOMs, alternates and scrap rules for your products' },
      { topic: 'Job work', readyMade: 'Often missing', custom: 'Challans, stock at each job worker and ITC-04 built in' },
      { topic: 'Shop floor', readyMade: 'Desktop screens', custom: 'Tablets, barcode scanners and machine data where you need them' },
      { topic: 'Roll-out', readyMade: 'Everything at once', custom: 'One module at a time, starting where it hurts most' },
    ],
    faqs: [
      { q: 'Can the ERP handle job work and ITC-04?', a: 'Yes. Material sent to and received from job workers is tracked with challans, and the ITC-04 data comes from those movements.' },
      { q: 'Can it connect to machines on the shop floor?', a: 'Often, yes — through PLC or machine data where available, or simple tablet entries where it isn’t.' },
      { q: 'Can we start with one module?', a: 'Yes. Most factories start with stores and production planning, then add quality, maintenance and payroll.' },
      { q: 'Does it work with Tally?', a: 'Yes. Purchases, sales and stock values can sync with Tally so accounts stay where they are.' },
    ],
    tone: 'amber',
    updated: UPDATED,
  },
  {
    slug: 'distribution',
    name: 'Distribution & wholesale',
    who: ['Distributors & stockists', 'Wholesalers', 'FMCG & pharma brands', 'C&F agents'],
    h1: 'Software for *distributors, wholesalers and brands.*',
    keyword: 'distribution management software',
    seoTitle: 'Distributor, Inventory & Field Sales Software — India',
    description:
      'Inventory ERPs, distributor management, field sales apps, Tally integration and AI bill reading for distributors and brands. Try the live ERP demo.',
    answer:
      'We build inventory and purchase ERPs, distributor management systems, field sales apps, Tally integrations and AI bill readers for distributors and brands — so stock, retailer orders, schemes, salesmen and outstanding dues are visible in one place, every day.',
    problems: [
      { title: 'Best-sellers run out', text: 'Fast movers go out of stock mid-week while slow items lock up cash.' },
      { title: 'Invisible beats', text: 'Nobody knows which retailers the salesmen actually visited.' },
      { title: 'Scheme mistakes', text: 'Free goods and discounts are worked out by hand and argued over at month end.' },
      { title: 'Outstanding by memory', text: 'Who owes what, and since when, lives in the owner’s head.' },
    ],
    rules: [
      { title: 'GST and e-way bills', text: 'Invoices and e-way bills for every dispatch, with the right tax for each retailer’s state.' },
      { title: 'Tally in step', text: 'Sales, purchases, credit notes and receipts synced with Tally every day.' },
      { title: 'Batch and expiry', text: 'For FMCG and pharma: batch-wise stock, near-expiry alerts and returns.' },
      { title: 'Scheme accounting', text: 'Schemes and claims recorded so brand credit notes can be reconciled.' },
    ],
    comparison: [
      { topic: 'Reordering', readyMade: 'Minimum stock levels you set by hand', custom: 'Days of cover from real sales speed and supplier lead time' },
      { topic: 'Field sales', readyMade: 'A separate app with its own data', custom: 'Beats, check-ins and orders posting to the same stock' },
      { topic: 'Schemes', readyMade: 'Simple discounts', custom: 'Your slab, free-goods and retailer-tier rules' },
      { topic: 'Accounting', readyMade: 'Export and import files', custom: 'Two-way Tally sync with a log' },
    ],
    faqs: [
      { q: 'Can salesmen book orders from the shop?', a: 'Yes. The field app works offline, records a GPS check-in and books orders against live stock and the retailer’s scheme.' },
      { q: 'Can it read supplier bills automatically?', a: 'Yes. AI reads PDF or photo bills, checks them against purchase orders and posts them to Tally after review.' },
      { q: 'Does it handle several godowns?', a: 'Yes. Stock is tracked per godown and in total, with transfers between them.' },
      { q: 'Can brands see secondary sales?', a: 'Yes. A brand can see sales from each distributor to retailers, with stock and scheme claims, if the distributors use the system.' },
    ],
    tone: 'emerald',
    updated: UPDATED,
  },
  {
    slug: 'logistics',
    name: 'Logistics & transport',
    who: ['Transporters', 'Couriers & 3PLs', 'Warehouses', 'Companies with their own fleet'],
    h1: 'Software for *fleets, warehouses and deliveries.*',
    keyword: 'logistics software development',
    seoTitle: 'Logistics, Fleet & Warehouse Software — Custom-Built',
    description:
      'Fleet management, warehouse management, delivery and dispatch apps and number-plate recognition for logistics businesses in India. Built to order.',
    answer:
      'We build fleet management, warehouse management, delivery driver apps, taxi and dispatch apps and number-plate recognition for logistics businesses — with GPS, e-way bills, FASTag expenses and proof of delivery tied to every trip and every carton.',
    problems: [
      { title: 'Late surprises', text: 'Breakdowns, detours and missing fuel are discovered days after the trip.' },
      { title: 'Searching for cartons', text: 'Pickers walk the warehouse because nothing has a fixed location.' },
      { title: '“Not delivered” disputes', text: 'Without proof of delivery, every complaint is one word against another.' },
      { title: 'Dispatch by phone', text: 'A dispatcher with three phones decides who goes where.' },
    ],
    rules: [
      { title: 'E-way bills', text: 'E-way bills raised from the trip, with vehicle updates when goods change trucks.' },
      { title: 'Vehicle documents', text: 'RC, insurance, permit, fitness and PUC expiry dates tracked, with reminders before they lapse.' },
      { title: 'FASTag and fuel', text: 'Toll and fuel spends matched to trips, so cost per trip is real.' },
      { title: 'Driver and customer data', text: 'Location and phone data used only for the job and protected under the DPDP Act.' },
    ],
    comparison: [
      { topic: 'Tracking', readyMade: 'GPS dots on a map', custom: 'Trips, stops, delays and costs tied to each order' },
      { topic: 'Warehouse', readyMade: 'Stock by item only', custom: 'Bin locations, pick lists and dispatch checks' },
      { topic: 'Proof of delivery', readyMade: 'A signature, sometimes', custom: 'Photo, signature or OTP, with time and place' },
      { topic: 'Integrations', readyMade: 'Fixed GPS hardware', custom: 'Your GPS devices, e-way bill provider and customers’ systems' },
    ],
    faqs: [
      { q: 'Can it work with our existing GPS devices?', a: 'Usually, yes. Most GPS trackers can send their data to the system; phones can be used where vehicles have no tracker.' },
      { q: 'Can e-way bills be created from the trip?', a: 'Yes. E-way bills are generated through an authorised provider when a trip is created, and the vehicle is updated if the load is transferred.' },
      { q: 'Does the driver app work offline?', a: 'Yes. Drivers can record deliveries without signal; data syncs when they are back online.' },
      { q: 'Can customers track their shipment?', a: 'Yes. A tracking link by WhatsApp or SMS shows the shipment status without any login.' },
    ],
    tone: 'orange',
    updated: UPDATED,
  },
  {
    slug: 'hospitality',
    name: 'Hotels & travel',
    who: ['Hotels & resorts', 'Homestays', 'Event venues', 'Travel operators'],
    h1: 'Software for *hotels, homestays and events.*',
    keyword: 'hotel software development',
    seoTitle: 'Hotel, Booking & Event Software — Custom-Built',
    description:
      'Hotel management systems, direct-booking websites, event ticketing, QR room service and review analysis for hotels, homestays and venues in India.',
    answer:
      'We build hotel property management systems, direct-booking websites, event ticketing, QR room-service ordering and review analysis for hotels, homestays and venues — so rooms, guests, housekeeping and bills stay in step, and more guests book direct.',
    problems: [
      { title: 'Commission on loyal guests', text: 'Returning guests book through portals that take a share of every night.' },
      { title: 'Departments out of step', text: 'Front desk, housekeeping and restaurant each keep their own list.' },
      { title: 'Slow check-in', text: 'IDs are photocopied and registers filled by hand while guests wait.' },
      { title: 'Reviews nobody reads', text: 'Guests tell you what to fix in reviews — but there are too many to read.' },
    ],
    rules: [
      { title: 'Form C for foreign guests', text: 'Foreign guests’ details captured at check-in for the Form C report hotels file with the FRRO.' },
      { title: 'GST by tariff', text: 'The GST rate that applies to each room tariff, chosen automatically on every folio.' },
      { title: 'Guest ID data', text: 'ID images stored securely with access limited to staff who need them (DPDP Act).' },
      { title: 'Channel managers', text: 'Rates and availability synced with online travel agents through your channel manager.' },
    ],
    comparison: [
      { topic: 'Direct booking', readyMade: 'A booking widget on a generic page', custom: 'Your own fast website with rooms, offers and instant confirmation' },
      { topic: 'Folio', readyMade: 'Room charges only', custom: 'Room, restaurant, laundry and extras on one bill' },
      { topic: 'Housekeeping', readyMade: 'Manual status updates', custom: 'Room status on staff phones, updated at checkout' },
      { topic: 'Events', readyMade: 'Separate ticketing tools', custom: 'Ticketing, entry scanning and guest lists in the same system' },
    ],
    faqs: [
      { q: 'Can a direct-booking website stay in sync with booking portals?', a: 'Yes. Through your channel manager, availability and rates on your website and the portals update together.' },
      { q: 'Can check-in be done on a tablet?', a: 'Yes. Guests’ IDs are photographed, details filled in, and foreign guests’ Form C data captured in one step.' },
      { q: 'Can guests order room service from a QR code?', a: 'Yes. A QR code in the room opens the menu, and orders go to the kitchen display and onto the room’s folio.' },
      { q: 'Can it handle several properties?', a: 'Yes. Each property has its own rooms, rates and staff, with group reports for the owner.' },
    ],
    tone: 'amber',
    updated: UPDATED,
  },
  {
    slug: 'fitness-beauty',
    name: 'Fitness & beauty',
    who: ['Gyms & studios', 'Salons & spas', 'Fitness coaches', 'Beauty chains'],
    h1: 'Software and apps for *salons, spas and gyms.*',
    keyword: 'salon and gym software',
    seoTitle: 'Salon, Spa & Gym Software and Apps — Custom-Built',
    description:
      'Salon and spa software, gym management, booking websites, member apps and loyalty programmes — staff calendars, memberships and WhatsApp reminders.',
    answer:
      'We build salon and spa software, gym management, booking websites, member apps and loyalty programmes — with staff calendars, packages, memberships, biometric check-in, commissions and WhatsApp reminders set up around how your outlets work.',
    problems: [
      { title: 'Double-booked staff', text: 'Two clients get the same stylist or trainer at the same time.' },
      { title: 'Silent drop-offs', text: 'Members stop coming, and you notice only when they don’t renew.' },
      { title: 'Bookings lost in DMs', text: 'Clients message on Instagram to book and half the messages are missed.' },
      { title: 'Commission arguments', text: 'Staff commissions and incentives are worked out by hand each month.' },
    ],
    rules: [
      { title: 'GST on services', text: 'The GST rate for each service and product line applied on every bill.' },
      { title: 'Biometric check-in', text: 'Fingerprint or face check-in devices linked to memberships, with consent recorded.' },
      { title: 'Client photos and data', text: 'Before-and-after photos and body measurements stored with consent and limited access.' },
      { title: 'WhatsApp reminders', text: 'Appointment and renewal reminders on approved WhatsApp Business templates.' },
    ],
    comparison: [
      { topic: 'Bookings', readyMade: 'A generic calendar', custom: 'Staff skills, service durations and room or chair limits' },
      { topic: 'Memberships', readyMade: 'Fixed plan types', custom: 'Your packages, freezes, transfers and family plans' },
      { topic: 'Commissions', readyMade: 'A flat percentage', custom: 'Your slabs by service, product and target' },
      { topic: 'Brand', readyMade: 'The vendor’s app', custom: 'Your own app and website under your name' },
    ],
    faqs: [
      { q: 'Can clients book online from Instagram?', a: 'Yes. A booking link in your Instagram profile opens live slots for each service and staff member, with optional advance payment.' },
      { q: 'Can memberships be frozen or transferred?', a: 'Yes. Freezes, transfers, upgrades and family plans follow the rules you set.' },
      { q: 'Does it work with biometric devices?', a: 'Yes. Most fingerprint and face devices can be connected so check-ins are recorded against memberships.' },
      { q: 'Can several outlets share one system?', a: 'Yes. Each outlet has its own staff and slots, and clients can book or use memberships across outlets if you allow it.' },
    ],
    tone: 'pink',
    updated: UPDATED,
  },
  {
    slug: 'professional-services',
    name: 'Professional services',
    who: ['Agencies', 'CA & law firms', 'Consultancies & IT firms', 'Recruiters'],
    h1: 'Software for *agencies, firms and consultancies.*',
    keyword: 'software for service businesses',
    seoTitle: 'Software for Agencies, CA & Law Firms — Custom-Built',
    description:
      'CRMs, timesheets, invoicing with reminders, helpdesks, AI meeting notes, document Q&A and contract drafting for agencies, CA and law firms.',
    answer:
      'We build CRMs, project and timesheet tools, invoicing with payment reminders, helpdesks, AI meeting notes, document Q&A and contract drafting for agencies, CA and law firms and consultancies — so time, clients, documents and cash flow are tracked in one place.',
    problems: [
      { title: 'Projects that quietly lose money', text: 'Hours run over budget and nobody notices until the invoice.' },
      { title: 'Chasing payments', text: 'The first week of every month goes on payment reminders.' },
      { title: 'Knowledge in PDFs', text: 'Answers are buried in long documents that only one person knows.' },
      { title: 'Forgotten actions', text: 'Meetings end with decisions that nobody writes down.' },
    ],
    rules: [
      { title: 'GST and TDS', text: 'Service invoices with the right GST, and TDS deducted by clients tracked against each receipt.' },
      { title: 'Confidential documents', text: 'Client files kept with role-based access, audit logs and data stored in India if you need it.' },
      { title: 'Law-firm websites', text: 'Informational, not promotional, in line with the Bar Council of India’s rules on advertising.' },
      { title: 'AI on your documents', text: 'AI that answers only from your files, through business APIs that do not train on your data.' },
    ],
    comparison: [
      { topic: 'Time tracking', readyMade: 'Timesheets in one tool, billing in another', custom: 'Timesheets, budgets and invoices in one place' },
      { topic: 'Clients', readyMade: 'A sales CRM', custom: 'Engagements, documents, deadlines and dues per client' },
      { topic: 'AI tools', readyMade: 'Public chatbots', custom: 'Assistants that answer from your own documents, with sources' },
      { topic: 'Fees', readyMade: 'Per user, per month', custom: 'You own the software' },
    ],
    faqs: [
      { q: 'Can AI answer questions from our own documents?', a: 'Yes. A document Q&A assistant answers from your files and shows the page it used; it does not answer from the open internet unless you allow it.' },
      { q: 'Can invoices send their own reminders?', a: 'Yes. Reminders go by WhatsApp and email before and after the due date, with a payment link, and stop when the invoice is paid.' },
      { q: 'Can meeting notes be taken in Hindi?', a: 'Yes. Meetings in English, Hindi or a mix can be transcribed and summarised into decisions and actions.' },
      { q: 'Is our clients’ data safe?', a: 'Access is limited by role, every action is logged, and data can be hosted in India on infrastructure you choose.' },
    ],
    tone: 'indigo',
    updated: UPDATED,
  },
  {
    slug: 'automotive',
    name: 'Automotive',
    who: ['Car & bike workshops', 'Dealers & service centres', 'Rental fleets', 'Spare-parts sellers'],
    h1: 'Software for *workshops, dealers and rental fleets.*',
    keyword: 'automobile workshop software',
    seoTitle: 'Garage, Workshop & Vehicle Rental Software — India',
    description:
      'Garage and workshop software, vehicle rental systems, number-plate recognition and parts inventory for the automotive trade in India. Built to order.',
    answer:
      'We build garage and workshop software, vehicle rental systems, number-plate recognition, field-service apps and parts inventory for the automotive trade — job cards, estimates approved on WhatsApp, parts and labour bills and service reminders, all set to your workshop.',
    problems: [
      { title: '“Is my car ready?”', text: 'Customers call all day because they can’t see the job status.' },
      { title: 'Estimates by phone', text: 'Extra work waits for a customer who doesn’t pick up the call.' },
      { title: 'Parts that disappear', text: 'Parts issued to jobs don’t match what was billed.' },
      { title: 'One-time customers', text: 'Service reminders depend on someone checking a register.' },
    ],
    rules: [
      { title: 'Parts and labour GST', text: 'Different GST rates for parts and labour applied line by line on the bill.' },
      { title: 'Insurance claims', text: 'Estimates, photos and surveyor approvals kept with each insurance job.' },
      { title: 'Vehicle records', text: 'Registration and chassis details protected and used only for service.' },
      { title: 'Reminders that matter', text: 'Service due, insurance and PUC renewal reminders on WhatsApp.' },
    ],
    comparison: [
      { topic: 'Job cards', readyMade: 'A fixed form', custom: 'Your checklists, photos and bays' },
      { topic: 'Approvals', readyMade: 'Phone calls', custom: 'Estimates approved on WhatsApp with one tap' },
      { topic: 'Parts', readyMade: 'Stock by part number only', custom: 'Issue to job, returns and supplier orders linked' },
      { topic: 'Rentals', readyMade: 'Separate software', custom: 'Workshop and rental fleet in the same system' },
    ],
    faqs: [
      { q: 'Can customers approve estimates on WhatsApp?', a: 'Yes. The estimate goes as a link; the customer approves or rejects each item, and the job card updates.' },
      { q: 'Can it bill parts and labour at different GST rates?', a: 'Yes. Each line uses its own HSN or SAC and rate, and the bill shows the split.' },
      { q: 'Can we send service reminders automatically?', a: 'Yes. Reminders go by WhatsApp or SMS based on the last service date or odometer reading.' },
      { q: 'Does it handle insurance jobs?', a: 'Yes. Claim numbers, surveyor approvals, photos and the insurer’s share are kept with the job.' },
    ],
    tone: 'red',
    updated: UPDATED,
  },
  {
    slug: 'finance',
    name: 'Finance & fintech',
    who: ['NBFCs & lenders', 'Insurance brokers', 'Fintech start-ups', 'Accounting firms'],
    h1: 'Software and AI for *lenders, brokers and fintechs.*',
    keyword: 'fintech software development India',
    seoTitle: 'Fintech, Lending & KYC Software — Custom-Built in India',
    description:
      'KYC extraction, lending and collection workflows, fraud and churn models, voice reminders and dashboards for lenders, brokers and fintechs in India.',
    answer:
      'We build KYC extraction, loan and collection workflows, fraud and churn models, voice reminders, expense apps and dashboards for lenders, brokers and fintech start-ups — designed around RBI and DPDP requirements, audit trails and the checks your credit team already does.',
    problems: [
      { title: 'Typing KYC by hand', text: 'Onboarding teams retype details from IDs and forms all day.' },
      { title: 'Late fraud signals', text: 'Unusual transactions are found at the audit, not when they happen.' },
      { title: 'Collections by spreadsheet', text: 'Reminder calls depend on lists built by hand every morning.' },
      { title: 'Customers who leave quietly', text: 'You learn a customer has gone only when they don’t renew.' },
    ],
    rules: [
      { title: 'RBI KYC Directions', text: 'KYC steps, including video KYC (V-CIP) where used, designed around the RBI’s KYC Master Direction.' },
      { title: 'Aadhaar handling', text: 'Aadhaar numbers masked and stored only as UIDAI rules allow.' },
      { title: 'Digital lending', text: 'Key fact statements and disbursal flows shaped by the RBI’s digital lending guidelines.' },
      { title: 'Fair collections', text: 'Reminder calls only within permitted hours, with scripts and recordings for audit.' },
    ],
    comparison: [
      { topic: 'KYC', readyMade: 'A fixed onboarding form', custom: 'Your products’ documents, checks and approval limits' },
      { topic: 'Risk models', readyMade: 'Generic scores', custom: 'Models trained on your own history, with reasons shown' },
      { topic: 'Audit trail', readyMade: 'Basic logs', custom: 'Every decision, document and call recorded for the auditor' },
      { topic: 'Hosting', readyMade: 'Vendor’s infrastructure', custom: 'Infrastructure in India that you control' },
    ],
    faqs: [
      { q: 'Can AI read Aadhaar and PAN safely?', a: 'Yes. Details are extracted, the Aadhaar number is masked, and images are stored with restricted access — the stored record keeps only what the rules allow.' },
      { q: 'Can fraud checks run in real time?', a: 'Yes. Each transaction or claim can be scored as it happens, and suspicious ones are held for a person to review.' },
      { q: 'Can AI voice agents make collection reminder calls?', a: 'Yes, within permitted calling hours and with approved scripts. Calls are recorded, and customers who want a person are transferred.' },
      { q: 'Where is our data hosted?', a: 'In India, on cloud infrastructure you control or ours, with encryption and access logs.' },
    ],
    tone: 'sky',
    updated: UPDATED,
  },
  {
    slug: 'facilities',
    name: 'Facilities & societies',
    who: ['Housing societies & RWAs', 'Offices & campuses', 'PGs & hostels', 'Facility management firms'],
    h1: 'Software for *societies, buildings and campuses.*',
    keyword: 'facility management software',
    seoTitle: 'Society, Building & Facility Management Software',
    description:
      'Society management, building management (BMS), maintenance (CMMS), visitor and ANPR gates, PG software and community apps. Try the live BMS demo.',
    answer:
      'We build society management, building management (BMS), maintenance (CMMS), visitor and number-plate gates, PG and hostel software and community apps — so dues, complaints, energy, equipment and every visitor are tracked without registers or door-knocking.',
    problems: [
      { title: 'Dues by door-knocking', text: 'Maintenance is collected in person and tracked in a notebook.' },
      { title: 'Unanswered complaints', text: 'Residents’ complaints are lost between the office and the vendor.' },
      { title: 'Paper gate registers', text: 'Nobody can search who came in, when or to see whom.' },
      { title: 'Energy and breakdowns', text: 'Bills climb and lifts or pumps fail because service dates slip.' },
    ],
    rules: [
      { title: 'Society accounts', text: 'Receipts, expenses and member ledgers kept audit-ready, in line with your society’s bye-laws.' },
      { title: 'GST on maintenance', text: 'GST applied to maintenance only when your society and the member’s monthly charge cross the exemption limits.' },
      { title: 'Visitor data', text: 'Visitor photos and phone numbers kept only as long as needed, under the DPDP Act.' },
      { title: 'Safety schedules', text: 'Lift, fire-safety and pump AMC dates tracked with reminders before they lapse.' },
    ],
    comparison: [
      { topic: 'Billing', readyMade: 'One flat maintenance rate', custom: 'Your rates by area, parking, sinking fund and penalties' },
      { topic: 'Gate', readyMade: 'A visitor app', custom: 'Visitor app, number-plate cameras and boom barrier together' },
      { topic: 'Building systems', readyMade: 'Not included', custom: 'Energy, pumps and lifts monitored with the BMS' },
      { topic: 'Data', readyMade: 'On the vendor’s servers', custom: 'Owned by your society or company' },
    ],
    faqs: [
      { q: 'Can residents pay maintenance by UPI?', a: 'Yes. Bills go out by WhatsApp with a UPI link, receipts are automatic and dues update instantly.' },
      { q: 'Can the gate open automatically for residents’ cars?', a: 'Yes. Number-plate recognition cameras can open the boom barrier for registered vehicles and log every entry.' },
      { q: 'Can it track lift and fire-safety maintenance?', a: 'Yes. Equipment, AMC dates and service checklists are tracked, with reminders before anything lapses.' },
      { q: 'Does it work for PGs and hostels?', a: 'Yes. Bed charts, tenant KYC, rent reminders and electricity splits are built for PGs and hostels.' },
    ],
    tone: 'green',
    updated: UPDATED,
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}
