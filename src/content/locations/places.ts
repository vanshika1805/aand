/**
 * India places (/locations/india/[slug]): one state page (Uttar Pradesh, our home state) and the industrial cities
 * whose trades we can describe specifically. Facts are kept general and checkable — trades, rules, languages,
 * seasons. Never add a city by swapping the name into another city's text.
 */
import type { Place } from './types';

const UPDATED = '2026-10-31';

export const places: Place[] = [
  {
    slug: 'uttar-pradesh',
    kind: 'state',
    name: 'Uttar Pradesh',
    state: 'Uttar Pradesh',
    h1: 'Software and apps for *Uttar Pradesh’s businesses.*',
    keyword: 'software company in Uttar Pradesh',
    seoTitle: 'Software Company in Uttar Pradesh — Built in Lucknow',
    description:
      'Software, apps and AI for Uttar Pradesh businesses from a Lucknow team: ERPs for ODOP exporters, GST billing, school and hospital systems. Try the live demos.',
    answer:
      'Arcade Alliance Network is a software company based in Lucknow, Uttar Pradesh. We build ERPs, GST billing, inventory, school and hospital systems, apps and AI tools for businesses across the state — from Kanpur’s leather units and Moradabad’s brass exporters to Noida’s start-ups — each set up around how that business already works.',
    clusters: [
      {
        name: 'ODOP export crafts',
        text: 'Brassware in Moradabad, carpets in Bhadohi, glassware in Firozabad, wood carving in Saharanpur: export orders pass through many karigars and job workers, and buyers want samples, photos and quotes fast.',
        fits: ['manufacturing-erp', 'ai-quotation-generator', 'ai-product-photo-generator'],
      },
      {
        name: 'Leather and footwear',
        text: 'Tanneries in Kanpur and shoe units in Agra track hides, lots, job work and buyer test reports — usually across registers and spreadsheets that never quite agree.',
        fits: ['manufacturing-erp', 'inventory-purchase-erp', 'e-invoice-eway-bill-software'],
      },
      {
        name: 'Wholesale and distribution',
        text: 'Wholesale markets in Lucknow, Kanpur and Varanasi supply shops across the state and beyond. Credit, schemes and salesmen’s beats still live in notebooks and phone calls.',
        fits: ['distributor-management-system', 'field-sales-tracking-app', 'invoicing-payment-reminders'],
      },
      {
        name: 'Schools, coaching and hospitals',
        text: 'Prayagraj and Lucknow are coaching hubs for competitive exams, and every city has busy private schools, hospitals and diagnostic labs with fees, queues and reports to manage.',
        fits: ['school-management-software', 'coaching-institute-software', 'hospital-management-software'],
      },
    ],
    notes: [
      {
        title: 'Hindi first',
        text: 'Staff screens, receipts and WhatsApp messages in Hindi or Hinglish, with English for buyers, auditors and the website.',
      },
      {
        title: 'GST, e-way bills and e-invoices',
        text: 'Goods sent to job workers move on challans and e-way bills; above ₹5 crore turnover, B2B invoices need an IRN. All of it comes from the entry your staff already make.',
      },
      {
        title: 'Patchy power and internet',
        text: 'Billing and attendance can keep working offline and sync when the connection returns — useful outside the big cities.',
      },
      {
        title: 'Our home state',
        text: 'Our studio is in Lucknow, so for UP businesses we share your hours and your language, with calls, WhatsApp and shared prototypes.',
      },
    ],
    industries: ['manufacturing', 'distribution', 'education', 'healthcare', 'retail'],
    districts: [
      {
        district: 'Lucknow',
        product: 'Chikankari and zari-zardozi',
        fits: ['textile-garment-erp', 'ecommerce-website-development'],
      },
      {
        district: 'Kanpur Nagar',
        product: 'Leather products',
        fits: ['manufacturing-erp', 'e-invoice-eway-bill-software'],
      },
      {
        district: 'Agra',
        product: 'Leather products (footwear)',
        fits: ['manufacturing-erp', 'inventory-purchase-erp'],
      },
      {
        district: 'Varanasi',
        product: 'Banarasi silk sarees',
        fits: ['textile-garment-erp', 'd2c-shopping-app'],
      },
      {
        district: 'Moradabad',
        product: 'Metal craft (brassware)',
        fits: ['manufacturing-erp', 'ai-quotation-generator'],
      },
      {
        district: 'Aligarh',
        product: 'Locks and hardware',
        fits: ['manufacturing-erp', 'distributor-management-system'],
      },
      {
        district: 'Meerut',
        product: 'Sports goods',
        fits: ['manufacturing-erp', 'distributor-management-system'],
      },
      {
        district: 'Firozabad',
        product: 'Glassware',
        fits: ['manufacturing-erp', 'inventory-purchase-erp'],
      },
      {
        district: 'Bhadohi',
        product: 'Carpets',
        fits: ['manufacturing-erp', 'ai-product-photo-generator'],
      },
      {
        district: 'Saharanpur',
        product: 'Wood carving',
        fits: ['ecommerce-website-development', 'ai-product-photo-generator'],
      },
      {
        district: 'Bulandshahr (Khurja)',
        product: 'Ceramics',
        fits: ['manufacturing-erp', 'ai-defect-detection'],
      },
      {
        district: 'Gautam Buddha Nagar',
        product: 'Readymade garments',
        fits: ['textile-garment-erp', 'hrms-payroll-software'],
      },
      {
        district: 'Ghaziabad',
        product: 'Engineering goods',
        fits: ['manufacturing-erp', 'maintenance-management-cmms'],
      },
      {
        district: 'Kannauj',
        product: 'Perfume (ittar)',
        fits: ['d2c-shopping-app', 'ecommerce-website-development'],
      },
      {
        district: 'Gorakhpur',
        product: 'Terracotta',
        fits: ['ecommerce-website-development', 'ai-product-photo-generator'],
      },
      {
        district: 'Hathras',
        product: 'Hing (asafoetida)',
        fits: ['distributor-management-system', 'd2c-shopping-app'],
      },
    ],
    faqs: [
      {
        q: 'Do you work with businesses outside Lucknow in Uttar Pradesh?',
        a: 'Yes. Projects run over calls, WhatsApp and screen-shared prototypes, so a business in Kanpur, Varanasi or Meerut works with us the same way as one down the road in Lucknow.',
      },
      {
        q: 'Can the software be in Hindi?',
        a: 'Yes. Screens, invoices, receipts and WhatsApp messages can be in Hindi, English or both, and each user can pick their language.',
      },
      {
        q: 'Can an ODOP exporter run job work, stock and export paperwork in one system?',
        a: 'Yes. Material issued to karigars, pieces returned, finished stock, packing lists and invoices live in one place, with job-work (ITC-04) details and e-way bills generated from the same entries.',
      },
      {
        q: 'What does it take to get started?',
        a: 'A call about how your business runs today. We then build a clickable prototype with your own products, karigars and reports before anything final is built.',
      },
    ],
    nearby: ['lucknow', 'kanpur', 'agra', 'varanasi', 'moradabad', 'delhi-ncr'],
    tone: 'orange',
    updated: UPDATED,
  },
  {
    slug: 'lucknow',
    kind: 'city',
    name: 'Lucknow',
    state: 'Uttar Pradesh',
    h1: 'Software and apps for *Lucknow businesses.*',
    keyword: 'website development company in Lucknow',
    seoTitle: 'Website, App & Software Company in Lucknow',
    description:
      'Website, app, software and AI development company in Lucknow — GST billing, school and hospital software, chikan e-commerce and apps. Try live demos.',
    answer:
      'Arcade Alliance Network is a web, app and AI development company based in Lucknow. We build websites, mobile apps, GST billing, ERPs, school and hospital software and AI chatbots for Lucknow businesses — chikankari brands, clinics, coaching institutes, restaurants and traders — each set up around how that business already runs.',
    clusters: [
      {
        name: 'Chikankari and zardozi',
        text: 'Lucknow’s embroidery trade runs on karigars working from home: fabric goes out, finished pieces come back, and more sellers now sell online across India and abroad. Tracking who has which piece — and photographing hundreds of designs — is where the time goes.',
        fits: ['textile-garment-erp', 'ecommerce-website-development', 'ai-product-photo-generator'],
      },
      {
        name: 'Hospitals, clinics and labs',
        text: 'Lucknow is a referral centre for much of the state, with large government institutes alongside private hospitals, clinics, diagnostic labs and pharmacies. Queues, reports and follow-ups are the daily pressure.',
        fits: ['hospital-management-software', 'clinic-appointment-queue-app', 'pathology-lab-software'],
      },
      {
        name: 'Schools and coaching',
        text: 'Schools, colleges and coaching institutes for competitive exams across the city juggle fees, batches, tests and parents’ questions — mostly on registers and WhatsApp groups.',
        fits: ['school-management-software', 'coaching-institute-software', 'admissions-counsellor-bot'],
      },
      {
        name: 'Food, sweets and markets',
        text: 'Awadhi restaurants, sweet shops, caterers and the busy markets of Aminabad, Hazratganj and Chowk bill at the counter, take aggregator orders and manage stock that spoils.',
        fits: ['qr-ordering-kitchen-display', 'retail-pos-software', 'food-delivery-app-development'],
      },
    ],
    notes: [
      {
        title: 'Same city, same hours',
        text: 'Our studio is in Lucknow — same hours, same language. Reviews happen on a call or a screen-shared prototype, whichever is quicker for you.',
      },
      {
        title: 'Hindi for staff, English for customers',
        text: 'Counter staff can use Hindi screens while invoices and the website stay in English — or both, chosen per user.',
      },
      {
        title: 'GST from day one',
        text: 'GST invoices, e-way bills and, above ₹5 crore turnover, e-invoices with an IRN — from the same entry your staff already make.',
      },
      {
        title: 'Eid, Diwali and wedding peaks',
        text: 'Chikan sellers, sweet shops and caterers see their biggest weeks around festivals and the wedding season; builds plan for bulk orders, advance bookings and extra logins.',
      },
    ],
    industries: ['retail', 'healthcare', 'education', 'restaurants', 'real-estate'],
    faqs: [
      {
        q: 'Where are you based?',
        a: 'Our studio is in Lucknow, Uttar Pradesh. We work with businesses across the city and the rest of India over calls, WhatsApp and shared prototypes.',
      },
      {
        q: 'Can you build an online store for a chikankari brand?',
        a: 'Yes — size and fabric options, COD and UPI, shipping through a courier aggregator, and an admin that tracks each piece from karigar to customer. The e-commerce demo shows the flow.',
      },
      {
        q: 'Do you build software for clinics and hospitals in Lucknow?',
        a: 'Yes — OPD queues, appointments, billing, lab reports and pharmacy stock, set up around your departments and doctors, with role-based access and audit logs for patient data.',
      },
      {
        q: 'Can I see a demo before deciding?',
        a: 'Yes. Every solution here opens a live demo with sample data, and before a build starts we make a clickable prototype using your own terms.',
      },
    ],
    nearby: ['uttar-pradesh', 'kanpur', 'varanasi', 'agra', 'delhi-ncr'],
    tone: 'amber',
    updated: UPDATED,
  },
  {
    slug: 'kanpur',
    kind: 'city',
    name: 'Kanpur',
    state: 'Uttar Pradesh',
    h1: 'Software for *Kanpur’s leather and trading businesses.*',
    keyword: 'software company in Kanpur',
    seoTitle: 'Software Development in Kanpur — ERP, Billing & Apps',
    description:
      'ERP, GST billing, stock and export paperwork for Kanpur’s leather units, garment makers and wholesalers — built around your process. Try the live demos.',
    answer:
      'For Kanpur businesses we build manufacturing ERPs, GST billing and e-way bills, distributor software and apps — for tanneries and leather-goods makers, hosiery and garment units, and wholesale traders. Each system is set up around your lots, job workers and credit terms by our team in Lucknow, a short drive away.',
    clusters: [
      {
        name: 'Leather and tanneries',
        text: 'Tanneries at Jajmau and leather-goods makers supply saddlery, footwear and accessories to buyers in India and abroad. Each lot needs its hides, chemicals and test reports traced — European buyers, for one, limit chromium VI in leather.',
        fits: ['manufacturing-erp', 'inventory-purchase-erp', 'e-invoice-eway-bill-software'],
      },
      {
        name: 'Hosiery and garments',
        text: 'Small units make hosiery, uniforms and garments, sending fabric out to cutting, stitching and finishing job workers and paying many of them by the piece.',
        fits: ['textile-garment-erp', 'hrms-payroll-software', 'geo-face-attendance-app'],
      },
      {
        name: 'Wholesale trade',
        text: 'Kanpur’s wholesale markets supply shops across central UP — orders on the phone, credit in a bahi-khata and salesmen on fixed beats.',
        fits: ['distributor-management-system', 'field-sales-tracking-app', 'invoicing-payment-reminders'],
      },
      {
        name: 'Industrial estates',
        text: 'Panki, Dada Nagar and the other industrial areas host engineering, plastics and chemical units where one breakdown can stop a whole shift.',
        fits: ['maintenance-management-cmms', 'asset-management-software'],
      },
    ],
    notes: [
      {
        title: 'Lot-wise traceability',
        text: 'Each hide lot or fabric roll keeps its source, process and test reports, so a buyer’s question is answered from one screen.',
      },
      {
        title: 'Job work under GST',
        text: 'Material sent to job workers goes out on a delivery challan; returns and ITC-04 details come from the same records.',
      },
      {
        title: 'Export paperwork',
        text: 'Commercial invoices and packing lists come straight from the order, and e-invoices carry an IRN where your turnover requires one.',
      },
      {
        title: 'Close to our studio',
        text: 'Our studio is in Lucknow, a short drive away; projects run over calls, WhatsApp and shared prototypes.',
      },
    ],
    industries: ['manufacturing', 'distribution', 'retail'],
    faqs: [
      {
        q: 'Can a tannery track each lot from raw hide to finished leather?',
        a: 'Yes. Each lot keeps its source, chemicals and processes, yields at each stage and test reports, so a buyer’s question or an audit is answered from one screen.',
      },
      {
        q: 'Can the software handle job work and ITC-04?',
        a: 'Yes. Material issued to job workers goes out on a challan, returns are matched against it, and ITC-04 details are ready from the same records.',
      },
      {
        q: 'Do you build software for Kanpur wholesalers?',
        a: 'Yes — orders, schemes, credit limits, salesmen’s beats and payment reminders on WhatsApp, with Tally sync if your accountant uses it.',
      },
      {
        q: 'How do we work together from Kanpur?',
        a: 'Over calls, WhatsApp and a clickable prototype of your system. Our team is in Lucknow, so we share your hours and your language.',
      },
    ],
    nearby: ['lucknow', 'uttar-pradesh', 'agra', 'delhi-ncr'],
    tone: 'red',
    updated: UPDATED,
  },
  {
    slug: 'agra',
    kind: 'city',
    name: 'Agra',
    state: 'Uttar Pradesh',
    h1: 'Software for *Agra’s footwear, hotels and crafts.*',
    keyword: 'software company in Agra',
    seoTitle: 'Software & App Development in Agra — Built Around You',
    description:
      'Footwear ERPs, hotel booking and management, and online stores for Agra’s marble-inlay and craft sellers — built around how you work. Try the live demos.',
    answer:
      'For Agra businesses we build footwear manufacturing ERPs, hotel booking websites and management software, taxi and tour apps, and online stores for marble-inlay and handicraft sellers — set up around your orders, rooms and seasons, with Hindi and English screens, by our team in Lucknow.',
    clusters: [
      {
        name: 'Footwear',
        text: 'Agra is one of India’s biggest shoe-making centres, from small workshops to exporters. Uppers, soles and finishing often happen in different places, and orders mix sizes, colours and buyers.',
        fits: ['manufacturing-erp', 'inventory-purchase-erp', 'sales-demand-forecasting'],
      },
      {
        name: 'Hotels and tourism',
        text: 'Visitors to the Taj Mahal keep hotels, guesthouses, guides and taxi operators busy, with sharp peaks in the winter season and on long weekends.',
        fits: ['hotel-booking-website', 'hotel-management-software', 'taxi-booking-app-development'],
      },
      {
        name: 'Marble inlay and handicrafts',
        text: 'Pietra dura inlay, marble and soapstone crafts sell to tourists and, more and more, online — where good photos, custom orders and safe shipping make or break the sale.',
        fits: ['ecommerce-website-development', 'ai-product-photo-generator', 'multi-vendor-marketplace'],
      },
      {
        name: 'Petha and sweets',
        text: 'Petha makers and sweet shops sell over the counter, to tourists and to distributors in other cities — each with its own prices and credit.',
        fits: ['retail-pos-software', 'distributor-management-system'],
      },
    ],
    notes: [
      {
        title: 'Tourist season',
        text: 'Room rates, staff rosters and stock planned for October to March and the festival weeks.',
      },
      {
        title: 'Direct bookings',
        text: 'A hotel website with its own booking engine and payment link lets guests book direct, alongside the booking portals.',
      },
      {
        title: 'Size-colour stock',
        text: 'Footwear is stocked by article, size and colour, so a buyer’s size-set order is checked before it’s promised.',
      },
      {
        title: 'Shipping fragile pieces',
        text: 'Courier booking, packing notes and insured value captured with each order.',
      },
    ],
    industries: ['manufacturing', 'hospitality', 'retail', 'logistics'],
    faqs: [
      {
        q: 'Can footwear software track stock by size and colour?',
        a: 'Yes. Every article is stocked by size and colour, size-set orders are checked against stock, and work sent to upper and sole workshops is tracked until it returns.',
      },
      {
        q: 'Can my hotel take direct bookings on its own website?',
        a: 'Yes. A booking website with live room availability and online payment, linked to a management system for check-in, housekeeping and billing — try the hotel demos.',
      },
      {
        q: 'Can you build an online store for marble-inlay products?',
        a: 'Yes — product photos, size and custom-order options, international shipping rules and an enquiry form for large pieces.',
      },
      {
        q: 'Do you have an office in Agra?',
        a: 'No. Our studio is in Lucknow, and Agra projects run remotely over calls, WhatsApp and shared prototypes, in Hindi or English.',
      },
    ],
    nearby: ['uttar-pradesh', 'lucknow', 'kanpur', 'delhi-ncr', 'jaipur'],
    tone: 'rose',
    updated: UPDATED,
  },
  {
    slug: 'varanasi',
    kind: 'city',
    name: 'Varanasi',
    state: 'Uttar Pradesh',
    h1: 'Software for *Varanasi’s weavers, hotels and hospitals.*',
    keyword: 'software company in Varanasi',
    seoTitle: 'Software & App Development in Varanasi',
    description:
      'Online stores for Banarasi saree sellers, weaving job-work tracking, hotel booking and hospital software for Varanasi — built around you. Try the live demos.',
    answer:
      'For Varanasi businesses we build online stores and job-work tracking for Banarasi saree weavers and sellers, booking websites and management software for hotels and guesthouses, and hospital, school and coaching software — set up around your designs, rooms and patients by our team in Lucknow.',
    clusters: [
      {
        name: 'Banarasi silk',
        text: 'Banarasi sarees carry a GI tag and are woven by thousands of handloom and powerloom weavers, with yarn, zari and designs passing between traders, master weavers and karigars. Selling online means showing the weave and photographing every piece.',
        fits: ['textile-garment-erp', 'ecommerce-website-development', 'ai-product-photo-generator'],
      },
      {
        name: 'Pilgrimage and tourism',
        text: 'Visitors to the ghats and Kashi Vishwanath keep hotels, guesthouses, boat and tour operators busy, with festival peaks like Dev Deepawali.',
        fits: ['hotel-booking-website', 'hotel-management-software', 'taxi-booking-app-development'],
      },
      {
        name: 'Healthcare',
        text: 'Large hospitals in the city serve patients from eastern UP and Bihar, alongside clinics, labs and pharmacies — with long queues and reports to chase.',
        fits: ['hospital-management-software', 'pathology-lab-software', 'pharmacy-inventory-software'],
      },
      {
        name: 'Education',
        text: 'A university town with schools, colleges and coaching institutes drawing students from across the region.',
        fits: ['school-management-software', 'coaching-institute-software', 'elearning-app-development'],
      },
    ],
    notes: [
      {
        title: 'A design library',
        text: 'Each saree design keeps its photos, yarn, motif and the weaver who made it, so reorders and custom requests are quick.',
      },
      {
        title: 'Festival peaks',
        text: 'Bookings, staff and stock planned around Dev Deepawali, the wedding season and holiday weeks.',
      },
      {
        title: 'Hindi for weavers',
        text: 'Simple Hindi screens or WhatsApp messages for weavers recording work and returns.',
      },
      {
        title: 'Buyers worldwide',
        text: 'International shipping, currency display and enquiry forms for buyers abroad.',
      },
    ],
    industries: ['retail', 'hospitality', 'healthcare', 'education'],
    faqs: [
      {
        q: 'Can saree sellers track yarn and work given to weavers?',
        a: 'Yes. Yarn and zari issued, designs assigned, pieces returned and payments due are tracked per weaver, with photos of each finished saree.',
      },
      {
        q: 'Can you build an online store for Banarasi sarees?',
        a: 'Yes — zoomable photos, fabric and weave details, custom-order requests, COD and UPI in India, and international shipping for buyers abroad.',
      },
      {
        q: 'Do you build booking websites for guesthouses near the ghats?',
        a: 'Yes. Room availability, online payment, pick-up add-ons and guest messages on WhatsApp, linked to a simple front-desk system.',
      },
      {
        q: 'Is the software available in Hindi?',
        a: 'Yes. Staff and weaver screens can be in Hindi, with English for buyers and the website.',
      },
    ],
    nearby: ['uttar-pradesh', 'lucknow', 'kanpur', 'kolkata'],
    tone: 'fuchsia',
    updated: UPDATED,
  },
  {
    slug: 'moradabad',
    kind: 'city',
    name: 'Moradabad',
    state: 'Uttar Pradesh',
    h1: 'Software for *Moradabad’s brass and metal exporters.*',
    keyword: 'software for Moradabad exporters',
    seoTitle: 'Software for Moradabad Exporters — ERP, Quotes & Catalogues',
    description:
      'Export ERPs, buyer quotations, catalogue photos and job-work tracking for Moradabad’s brass, metal and handicraft exporters. Try the live demos.',
    answer:
      'For Moradabad’s metal-craft exporters we build ERPs that follow each order from buyer sample to shipment, job-work tracking with artisans and platers, buyer quotations and catalogues, and product-photo tools — set up around your designs, finishes and buyers by our team in Lucknow.',
    clusters: [
      {
        name: 'Brass and metal handicrafts',
        text: 'Known as Peetal Nagri, the brass city, Moradabad exports brass, aluminium, iron and steel handicrafts and home décor. One order may pass through casting, polishing, plating and packing at different workshops.',
        fits: ['manufacturing-erp', 'inventory-purchase-erp'],
      },
      {
        name: 'Samples and quotes',
        text: 'Buyers from the US and Europe ask for samples, photos and prices on dozens of designs at once, often against trade-fair deadlines.',
        fits: ['ai-quotation-generator', 'ai-product-photo-generator', 'lead-pipeline-crm'],
      },
      {
        name: 'Buyer specifications',
        text: 'Buyers send product specs, test requirements and packing instructions, and every shipment’s documents must match the order exactly.',
        fits: ['document-qa-chatbot', 'e-invoice-eway-bill-software'],
      },
      {
        name: 'Fairs and online',
        text: 'Exporters meet buyers at fairs like the IHGF Delhi Fair — and, more and more, through their own websites and catalogues.',
        fits: ['corporate-website', 'ecommerce-website-development'],
      },
    ],
    notes: [
      {
        title: 'Design and finish matrix',
        text: 'Each design keeps its sizes, finishes, materials, costing and photos, so a quote for forty designs comes out of the catalogue in one go.',
      },
      {
        title: 'Costing that follows metal rates',
        text: 'Quotes recalculate when brass or aluminium rates change, so margins don’t vanish between sample and order.',
      },
      {
        title: 'Job work and challans',
        text: 'Pieces sent for polishing or plating go out on challans and are tracked until they return.',
      },
      {
        title: 'Buyers’ time zones',
        text: 'Quotes and order updates go out in the buyer’s morning, with automatic follow-ups.',
      },
    ],
    industries: ['manufacturing', 'distribution'],
    faqs: [
      {
        q: 'Can an export ERP follow an order through every workshop?',
        a: 'Yes. Each order is split by stage — casting, polishing, plating, packing — with the workshop, quantity and due date at each step, and delays flagged before they hit the ship date.',
      },
      {
        q: 'Can quotes update when metal prices change?',
        a: 'Yes. Each design’s costing keeps its metal weight, labour and finish, so a new brass or aluminium rate recalculates every open quote.',
      },
      {
        q: 'Can you help with catalogue photos?',
        a: 'We build product-photo tools that turn one clean photo into consistent catalogue shots on different backgrounds — the AI product-photo demo shows how it works.',
      },
      {
        q: 'Do you work with exporters outside Lucknow?',
        a: 'Yes. Moradabad projects run over calls, WhatsApp and shared prototypes from our studio in Lucknow.',
      },
    ],
    nearby: ['uttar-pradesh', 'delhi-ncr', 'lucknow', 'jaipur'],
    tone: 'yellow',
    updated: UPDATED,
  },
  {
    slug: 'delhi-ncr',
    kind: 'region',
    name: 'Delhi NCR',
    state: 'Delhi',
    alsoCovers: ['New Delhi', 'Noida', 'Gurugram', 'Ghaziabad', 'Faridabad'],
    h1: 'Software and apps for *Delhi NCR businesses.*',
    keyword: 'software company in Delhi NCR',
    seoTitle: 'App & Software Development in Delhi NCR',
    description:
      'SaaS, apps, ERPs and AI for Delhi, Noida, Gurugram and Ghaziabad businesses — wholesalers, garment exporters, manufacturers and start-ups. Try the demos.',
    answer:
      'For businesses across Delhi, Noida, Gurugram, Ghaziabad and Faridabad we build SaaS products, mobile apps, distributor and garment ERPs, CRMs and AI agents — for start-ups, wholesalers, exporters and manufacturers — each set up around how that business runs, by our team in Lucknow.',
    clusters: [
      {
        name: 'Wholesale markets',
        text: 'Sadar Bazaar, Chandni Chowk, Karol Bagh, Bhagirath Palace and Delhi’s other wholesale markets supply retailers across North India on credit, phone orders and transport dispatch.',
        fits: ['distributor-management-system', 'invoicing-payment-reminders', 'whatsapp-ai-sales-agent'],
      },
      {
        name: 'Garment exports',
        text: 'Okhla, Noida and Gurugram are major garment-export centres, with sampling, buyer approvals and many job workers on every order.',
        fits: ['textile-garment-erp', 'hrms-payroll-software', 'geo-face-attendance-app'],
      },
      {
        name: 'Electronics and automobiles',
        text: 'Noida and Greater Noida assemble phones and electronics; Gurugram and Manesar make cars and two-wheelers, with hundreds of component suppliers around them.',
        fits: ['manufacturing-erp', 'ai-defect-detection', 'maintenance-management-cmms'],
      },
      {
        name: 'Start-ups and services',
        text: 'Gurugram and Noida are home to start-ups, SaaS companies and corporate offices that need products built fast and internal tools that fit.',
        fits: ['multi-tenant-saas-platform', 'saas-marketing-website', 'helpdesk-ticketing-system'],
      },
    ],
    notes: [
      {
        title: 'Three states, one business',
        text: 'A Delhi shop, a Noida warehouse and a Gurugram office mean three GST registrations — each with its own invoice series, stock moving between them on the right documents, one dashboard.',
      },
      {
        title: 'MVPs for start-ups',
        text: 'A working first version with payments, an admin panel and analytics, then features in short cycles.',
      },
      {
        title: 'Credit and collections',
        text: 'Udhaar is the norm in wholesale; ledgers, statements and reminders go out on WhatsApp automatically.',
      },
      {
        title: 'Remote, in your hours',
        text: 'Our team is in Lucknow; NCR projects run over calls, WhatsApp and shared project boards.',
      },
    ],
    industries: ['distribution', 'manufacturing', 'retail', 'professional-services', 'real-estate'],
    faqs: [
      {
        q: 'Do you build MVPs for start-ups in Gurugram and Noida?',
        a: 'Yes. We start with a clickable prototype, then build a working first version with sign-up, payments, an admin panel and analytics, and add features in short cycles.',
      },
      {
        q: 'Can a Delhi wholesaler run orders, credit and dispatch in one system?',
        a: 'Yes. Orders from salesmen, WhatsApp or the counter, credit limits per customer, dispatch through transporters and WhatsApp payment reminders — with Tally sync if your accountant uses it.',
      },
      {
        q: 'Can the software handle GST registrations in Delhi, UP and Haryana?',
        a: 'Yes. Each registration keeps its own invoice series and returns data, and stock moves between them on the right documents.',
      },
      {
        q: 'Do you have an office in Delhi NCR?',
        a: 'No. Our studio is in Lucknow, and NCR projects run remotely — calls, WhatsApp, shared prototypes and project boards.',
      },
    ],
    nearby: ['uttar-pradesh', 'lucknow', 'jaipur', 'ludhiana', 'moradabad', 'agra'],
    tone: 'indigo',
    updated: UPDATED,
  },
  {
    slug: 'mumbai',
    kind: 'city',
    name: 'Mumbai',
    state: 'Maharashtra',
    alsoCovers: ['Thane', 'Navi Mumbai', 'Bhiwandi'],
    h1: 'Software and apps for *Mumbai businesses.*',
    keyword: 'software development company in Mumbai',
    seoTitle: 'App & Software Development for Mumbai Businesses',
    description:
      'Fintech, D2C, real-estate CRM, logistics and AI builds for Mumbai businesses — KYC automation, warehouse software and apps, built around you. Try the demos.',
    answer:
      'For Mumbai businesses we build fintech tools like KYC extraction and fraud checks, D2C stores and apps, real-estate CRMs, warehouse and logistics software, and AI chatbots — each set up around how that business already runs, by our team in Lucknow working in your hours.',
    clusters: [
      {
        name: 'Finance and fintech',
        text: 'India’s financial capital is home to banks, NBFCs, brokers and insurers, where onboarding means KYC documents, checks and an audit trail for every step.',
        fits: ['kyc-document-extraction', 'fraud-anomaly-detection', 'document-qa-chatbot'],
      },
      {
        name: 'Real estate',
        text: 'Projects across Mumbai, Thane and Navi Mumbai sell through channel partners, site visits and MahaRERA-registered launches.',
        fits: ['real-estate-crm', 'real-estate-listing-portal', 'whatsapp-ai-sales-agent'],
      },
      {
        name: 'Ports and warehousing',
        text: 'Nhava Sheva (JNPT), India’s busiest container port, and the warehouses of Bhiwandi move a huge share of the country’s imports and e-commerce stock.',
        fits: ['warehouse-management-system', 'fleet-transport-management', 'delivery-driver-app'],
      },
      {
        name: 'D2C brands and media',
        text: 'Mumbai’s consumer brands, studios and creators sell direct online and on WhatsApp, and need content out every day.',
        fits: ['d2c-shopping-app', 'ecommerce-website-development', 'ai-social-media-content-generator'],
      },
    ],
    notes: [
      {
        title: 'Regulated data',
        text: 'KYC data handled with RBI rules and the DPDP Act in mind: consent, masking, role-based access and audit logs.',
      },
      {
        title: 'MahaRERA details',
        text: 'Project listings and ads show the MahaRERA registration number and QR code.',
      },
      {
        title: 'Marathi, Hindi and English',
        text: 'Customer messages, receipts and staff screens in the language each person uses.',
      },
      {
        title: 'Remote, in your hours',
        text: 'Our team is in Lucknow; Mumbai projects run over calls, shared prototypes and regular demos.',
      },
    ],
    industries: ['finance', 'real-estate', 'logistics', 'retail'],
    faqs: [
      {
        q: 'Can you automate KYC for an NBFC or broker?',
        a: 'Yes. Documents are read automatically, fields are cross-checked and flagged for review, and every step is logged — the KYC extraction demo shows the flow with sample documents.',
      },
      {
        q: 'Do you build CRMs for Mumbai developers and channel partners?',
        a: 'Yes. Leads from portals and ads, site-visit scheduling, unit inventory, bookings and channel-partner payouts in one CRM, with MahaRERA details on every listing.',
      },
      {
        q: 'Can warehouse software handle e-commerce returns?',
        a: 'Yes. Inbound, putaway, picking, packing and returns are scanned bin by bin, with courier labels and marketplace orders kept in sync.',
      },
      {
        q: 'Can a Mumbai company work with a team based in Lucknow?',
        a: 'Yes. Work runs over calls, written updates and shared project boards in your working hours, with regular demos you can test.',
      },
    ],
    nearby: ['pune', 'ahmedabad', 'surat', 'bengaluru'],
    tone: 'blue',
    updated: UPDATED,
  },
  {
    slug: 'pune',
    kind: 'city',
    name: 'Pune',
    state: 'Maharashtra',
    alsoCovers: ['Pimpri-Chinchwad', 'Chakan'],
    h1: 'Software for *Pune’s manufacturers, colleges and IT firms.*',
    keyword: 'software company in Pune',
    seoTitle: 'Software Development in Pune — ERP, Apps & AI',
    description:
      'Manufacturing ERP, AI defect detection, maintenance and HR software for Pune’s auto-component makers, plus college and coaching software. Try the demos.',
    answer:
      'For Pune businesses we build manufacturing ERPs, AI defect detection and maintenance software for auto-component and engineering plants in Chakan, Pimpri-Chinchwad and Ranjangaon, HR and payroll systems, and software for colleges and coaching institutes — set up around your lines, shifts and batches by our team in Lucknow.',
    clusters: [
      {
        name: 'Auto and auto components',
        text: 'Pune is one of India’s largest automotive hubs, with vehicle makers and hundreds of component suppliers in Chakan, Pimpri-Chinchwad and Ranjangaon working to OEM schedules and quality audits.',
        fits: ['manufacturing-erp', 'ai-defect-detection', 'sales-demand-forecasting'],
      },
      {
        name: 'Engineering and machine shops',
        text: 'Forging, machining and fabrication units run CNC machines where one breakdown stops a line — and a missed service date shows up in the next audit.',
        fits: ['maintenance-management-cmms', 'asset-management-software', 'amc-service-crm'],
      },
      {
        name: 'IT and services',
        text: 'Hinjewadi, Kharadi and Magarpatta host IT and services firms that need internal tools, dashboards and SaaS products of their own.',
        fits: ['multi-tenant-saas-platform', 'project-management-timesheets', 'business-intelligence-dashboard'],
      },
      {
        name: 'Colleges and coaching',
        text: 'Long called the Oxford of the East, Pune has hundreds of colleges and coaching institutes and students from all over India.',
        fits: ['school-college-website', 'coaching-institute-software', 'admissions-counsellor-bot'],
      },
    ],
    notes: [
      {
        title: 'Audit-ready quality records',
        text: 'Inspection results, rejections and corrective actions recorded per part and batch, ready for IATF 16949 and customer audits.',
      },
      {
        title: 'Shift-wise plants',
        text: 'Attendance, contract labour and overtime by shift, feeding payroll with PF and ESI.',
      },
      {
        title: 'Marathi and English',
        text: 'Shop-floor screens in Marathi or Hindi, management reports in English.',
      },
      {
        title: 'Remote, in your hours',
        text: 'Our team is in Lucknow; Pune projects run over calls, shared prototypes and regular demos.',
      },
    ],
    industries: ['manufacturing', 'automotive', 'education', 'professional-services'],
    faqs: [
      {
        q: 'Can a manufacturing ERP follow an OEM’s delivery schedule?',
        a: 'Yes. Customer schedules feed production plans, material requirements and dispatch, with alerts when a part is at risk of missing its date.',
      },
      {
        q: 'Can AI spot defects on our parts?',
        a: 'Yes — a camera on the line checks each part against good samples and flags scratches, dents or missing features for a person to confirm. Accuracy depends on your parts and lighting, so we test on your samples first.',
      },
      {
        q: 'Do you build software for Pune colleges and coaching institutes?',
        a: 'Yes — admissions, fees, timetables, attendance and results, plus websites and AI admission counsellors that answer enquiries at any hour.',
      },
      {
        q: 'Can payroll handle contract labour and shifts?',
        a: 'Yes. Shift attendance, overtime, contractor-wise labour and deductions like PF and ESI all flow into payroll.',
      },
    ],
    nearby: ['mumbai', 'ahmedabad', 'bengaluru', 'indore'],
    tone: 'violet',
    updated: UPDATED,
  },
  {
    slug: 'surat',
    kind: 'city',
    name: 'Surat',
    state: 'Gujarat',
    h1: 'Software for *Surat’s textile and diamond businesses.*',
    keyword: 'software company in Surat',
    seoTitle: 'Software for Surat Textile & Diamond Businesses',
    description:
      'Textile ERPs, job-work and e-way bill tracking, diamond lot inventory and payment reminders for Surat’s weavers, traders and polishers. Try the live demos.',
    answer:
      'For Surat businesses we build textile ERPs for weaving, embroidery and processing units, trading software for the textile markets, lot-wise inventory for diamond units and payment reminders for credit-heavy trade — set up around your qualities, job workers and credit terms by our team in Lucknow.',
    clusters: [
      {
        name: 'Man-made textiles',
        text: 'Surat is India’s largest centre for man-made fabrics — polyester and nylon woven on thousands of looms, then dyed, printed and embroidered, often by different job workers.',
        fits: ['textile-garment-erp', 'manufacturing-erp', 'e-invoice-eway-bill-software'],
      },
      {
        name: 'Textile markets',
        text: 'Hundreds of wholesale markets along Ring Road sell sarees and dress materials to traders across India, mostly on credit and through agents.',
        fits: ['distributor-management-system', 'invoicing-payment-reminders', 'whatsapp-ai-sales-agent'],
      },
      {
        name: 'Diamond cutting and polishing',
        text: 'Most of the world’s diamonds are cut and polished in Surat. Each lot is weighed, assorted and sent through planning, cutting and polishing — and every carat must be accounted for.',
        fits: ['jewellery-software', 'inventory-purchase-erp', 'hrms-payroll-software'],
      },
      {
        name: 'A fast-growing city',
        text: 'New housing and commercial projects keep developers, contractors and brokers busy with leads, site visits and progress billing.',
        fits: ['real-estate-crm', 'construction-erp'],
      },
    ],
    notes: [
      {
        title: 'Quality-wise stock',
        text: 'Fabric tracked by quality, design, colour and taka, from grey cloth to finished goods.',
      },
      {
        title: 'Agents and credit',
        text: 'Sales through dalals, with commission, credit days and outstanding per party, and reminders on WhatsApp.',
      },
      {
        title: 'Gujarati screens',
        text: 'Screens, slips and messages in Gujarati, Hindi or English.',
      },
      {
        title: 'Job work and e-way bills',
        text: 'Grey fabric sent for dyeing or embroidery moves on challans and e-way bills generated from the same entry.',
      },
    ],
    industries: ['manufacturing', 'distribution', 'retail', 'real-estate'],
    faqs: [
      {
        q: 'Can textile software track fabric by taka from grey to finished?',
        a: 'Yes. Each taka keeps its quality, metres, design and the job worker it’s with — weaving, dyeing, printing or embroidery — until it comes back as finished stock.',
      },
      {
        q: 'Can it handle agents and long credit periods?',
        a: 'Yes. Each sale keeps its agent, commission and credit days; outstanding by party and agent is one tap away, and reminders go out on WhatsApp.',
      },
      {
        q: 'Can diamond units track every lot and carat?',
        a: 'Yes. Lots are weighed in, split by assortment, issued to planners, cutters and polishers and weighed back at every step, so losses show up the same day.',
      },
      {
        q: 'Is the software available in Gujarati?',
        a: 'Yes. Staff screens, slips and messages can be in Gujarati, with English or Hindi for other users.',
      },
    ],
    nearby: ['ahmedabad', 'mumbai', 'pune', 'indore'],
    tone: 'teal',
    updated: UPDATED,
  },
  {
    slug: 'ahmedabad',
    kind: 'city',
    name: 'Ahmedabad',
    state: 'Gujarat',
    alsoCovers: ['Gandhinagar'],
    h1: 'Software for *Ahmedabad’s pharma, chemical and textile firms.*',
    keyword: 'software company in Ahmedabad',
    seoTitle: 'Software Development in Ahmedabad — ERP, Apps & AI',
    description:
      'Batch-wise manufacturing ERP, distributor software, maintenance and AI tools for Ahmedabad’s pharma, chemical, textile and engineering firms. Try the demos.',
    answer:
      'For Ahmedabad businesses we build batch-wise manufacturing ERPs for pharma and chemical units, distributor and dealer software, maintenance systems for engineering plants, and fintech and AI tools — set up around your batches, dealers and approvals, with Gujarati or English screens, by our team in Lucknow.',
    clusters: [
      {
        name: 'Pharmaceuticals',
        text: 'Ahmedabad and its industrial belt host many pharma makers, from formulations to APIs, where every batch needs its materials, approvals and records traceable.',
        fits: ['manufacturing-erp', 'document-qa-chatbot', 'maintenance-management-cmms'],
      },
      {
        name: 'Chemicals and dyes',
        text: 'Estates like Vatva, Naroda and Odhav produce dyes, chemicals and intermediates, sold in drums and tankers to buyers across India and abroad.',
        fits: ['inventory-purchase-erp', 'e-invoice-eway-bill-software', 'fleet-transport-management'],
      },
      {
        name: 'Textiles and engineering',
        text: 'Once called the Manchester of the East, the city still has textile mills and processors alongside engineering and auto-component units.',
        fits: ['textile-garment-erp', 'manufacturing-erp'],
      },
      {
        name: 'Fintech and start-ups',
        text: 'GIFT City in neighbouring Gandhinagar and a growing start-up scene bring fintech and SaaS products that need building.',
        fits: ['kyc-document-extraction', 'multi-tenant-saas-platform', 'saas-marketing-website'],
      },
    ],
    notes: [
      {
        title: 'Batch traceability',
        text: 'Every batch keeps its raw-material lots, process steps, QC results and approvals.',
      },
      {
        title: 'Tanker and drum dispatch',
        text: 'Dispatches carry e-way bills, transporter details and safety documents captured at the gate.',
      },
      {
        title: 'Gujarati and English',
        text: 'Shop-floor screens in Gujarati, reports and buyer documents in English.',
      },
      {
        title: 'Dealer networks',
        text: 'Dealer orders, schemes and outstanding across Gujarat and beyond, with field visits tracked.',
      },
    ],
    industries: ['manufacturing', 'distribution', 'finance', 'healthcare'],
    faqs: [
      {
        q: 'Can a manufacturing ERP keep batch records for a pharma unit?',
        a: 'Yes. Each batch links its raw-material lots, process steps, in-process and final QC results and approvals, so a batch record or recall search comes from one screen.',
      },
      {
        q: 'Can our SOPs be searchable for staff?',
        a: 'Yes. A document Q&A assistant answers questions from your own SOPs and manuals and shows the page each answer came from.',
      },
      {
        q: 'Do you build software for chemical traders and dye makers?',
        a: 'Yes — stock by grade and pack size, tanker and drum dispatches with e-way bills, and dealer orders with credit control.',
      },
      {
        q: 'Do you work with GIFT City and Ahmedabad start-ups?',
        a: 'Yes. We build fintech and SaaS products — onboarding, KYC, dashboards and admin panels — from a clickable prototype to a working first version.',
      },
    ],
    nearby: ['surat', 'mumbai', 'indore', 'jaipur'],
    tone: 'emerald',
    updated: UPDATED,
  },
  {
    slug: 'ludhiana',
    kind: 'city',
    name: 'Ludhiana',
    state: 'Punjab',
    h1: 'Software for *Ludhiana’s hosiery, cycle and parts makers.*',
    keyword: 'software company in Ludhiana',
    seoTitle: 'Software for Ludhiana Manufacturers — ERP, Billing & Apps',
    description:
      'ERPs for Ludhiana’s hosiery and knitwear units, bicycle and auto-parts makers — job work, dealer orders, GST billing and field sales. Try the live demos.',
    answer:
      'For Ludhiana businesses we build ERPs for hosiery and knitwear units, manufacturing and dealer software for bicycle, auto-part and hand-tool makers, GST billing and field-sales apps — set up around your designs, job workers and dealer network, with Punjabi, Hindi or English screens, by our team in Lucknow.',
    clusters: [
      {
        name: 'Hosiery and knitwear',
        text: 'Ludhiana is India’s woollen and hosiery hub — sweaters, thermals and T-shirts made in a winter-driven rush, with knitting, dyeing and stitching often at separate units.',
        fits: ['textile-garment-erp', 'sales-demand-forecasting', 'e-invoice-eway-bill-software'],
      },
      {
        name: 'Bicycles and parts',
        text: 'Most of India’s bicycles and their parts are made in and around Ludhiana, by assemblers and hundreds of component suppliers.',
        fits: ['manufacturing-erp', 'inventory-purchase-erp', 'distributor-management-system'],
      },
      {
        name: 'Auto parts, tools and machinery',
        text: 'Forging, machining, hand-tool and sewing-machine-parts units supply OEMs and the replacement market across India.',
        fits: ['manufacturing-erp', 'maintenance-management-cmms'],
      },
      {
        name: 'Dealers and field sales',
        text: 'Products reach shops through dealer networks across North India, with salesmen on the road and schemes changing every season.',
        fits: ['field-sales-tracking-app', 'distributor-management-system', 'invoicing-payment-reminders'],
      },
    ],
    notes: [
      {
        title: 'Seasonal production',
        text: 'Winter-wear is made months ahead, so last season’s sales decide how much yarn to buy.',
      },
      {
        title: 'Design, size and colour',
        text: 'Knitwear tracked by design, size and colour; parts by drawing number and revision.',
      },
      {
        title: 'Punjabi, Hindi or English',
        text: 'Screens and messages in the language your staff and dealers use.',
      },
      {
        title: 'Remote, in your hours',
        text: 'Our team is in Lucknow; projects run over calls, WhatsApp and shared prototypes.',
      },
    ],
    industries: ['manufacturing', 'distribution', 'automotive'],
    faqs: [
      {
        q: 'Can hosiery software plan for the winter season?',
        a: 'Yes. Last season’s sales by design and size feed a forecast, which turns into yarn purchases and production plans — the demand forecasting demo shows the idea.',
      },
      {
        q: 'Can it track knitting, dyeing and stitching at different units?',
        a: 'Yes. Yarn and fabric issued to each unit, pieces returned and wastage are tracked per lot, with job-work challans and e-way bills from the same entries.',
      },
      {
        q: 'Can dealers place orders themselves?',
        a: 'Yes — through an app or WhatsApp, with their price list, schemes and credit limit applied automatically.',
      },
      {
        q: 'Do you have an office in Punjab?',
        a: 'No. Our studio is in Lucknow, and Ludhiana projects run remotely over calls, WhatsApp and shared prototypes, in Hindi or English.',
      },
    ],
    nearby: ['delhi-ncr', 'jaipur', 'uttar-pradesh'],
    tone: 'lime',
    updated: UPDATED,
  },
  {
    slug: 'jaipur',
    kind: 'city',
    name: 'Jaipur',
    state: 'Rajasthan',
    h1: 'Software for *Jaipur’s gem, craft and hotel businesses.*',
    keyword: 'software company in Jaipur',
    seoTitle: 'Software & Apps for Jaipur Jewellers, Crafts & Hotels',
    description:
      'Jewellery and gemstone software, online stores for block-print and craft sellers, and hotel booking and management for Jaipur businesses. Try the demos.',
    answer:
      'For Jaipur businesses we build jewellery and gemstone inventory software, online stores and marketplaces for block-print, blue-pottery and handicraft sellers, and booking websites and management software for hotels and heritage properties — set up around your stock, designs and seasons by our team in Lucknow.',
    clusters: [
      {
        name: 'Gems and jewellery',
        text: 'Jaipur is a world centre for cutting coloured gemstones, and its jewellers sell to shops and buyers across India and abroad. Stones, gold and work given to karigars must be tracked to the carat and the gram.',
        fits: ['jewellery-software', 'inventory-purchase-erp', 'ai-product-photo-generator'],
      },
      {
        name: 'Block prints and handicrafts',
        text: 'Sanganer and Bagru block prints, blue pottery and handicrafts sell to tourists, exporters and online buyers — each with different prices and order sizes.',
        fits: ['ecommerce-website-development', 'multi-vendor-marketplace', 'textile-garment-erp'],
      },
      {
        name: 'Heritage hotels and weddings',
        text: 'Palaces, havelis and hotels host tourists and destination weddings, with room blocks, guest lists and vendors to manage and a busy winter season.',
        fits: ['hotel-booking-website', 'hotel-management-software', 'event-ticketing-website'],
      },
    ],
    notes: [
      {
        title: 'Hallmark and HUID',
        text: 'Gold jewellery carries a BIS hallmark with a six-digit HUID, stored against each piece.',
      },
      {
        title: 'Stone details',
        text: 'Each gemstone keeps its type, carat, cut, treatment and certificate.',
      },
      {
        title: 'Winter and wedding peaks',
        text: 'Room blocks, rates and staff planned around the season and wedding dates.',
      },
      {
        title: 'Selling abroad',
        text: 'International shipping, currency display and export invoices for overseas buyers.',
      },
    ],
    industries: ['retail', 'hospitality', 'manufacturing'],
    faqs: [
      {
        q: 'Can jewellery software track stones sent to karigars?',
        a: 'Yes. Gold and stones issued, pieces returned and loss per karigar are weighed in and out, with the HUID and certificate kept on each finished piece.',
      },
      {
        q: 'Can you build an online store for block-print products?',
        a: 'Yes — fabric, size and print options, COD and UPI in India, international shipping, and wholesale enquiry forms for bulk buyers.',
      },
      {
        q: 'Can a heritage hotel take direct bookings?',
        a: 'Yes. A booking website with room photos, live availability and online payment, linked to a front-desk system for check-in, housekeeping and billing.',
      },
      {
        q: 'Do you have an office in Jaipur?',
        a: 'No. Our studio is in Lucknow, and Jaipur projects run over calls, WhatsApp and shared prototypes in Hindi or English.',
      },
    ],
    nearby: ['delhi-ncr', 'agra', 'ahmedabad', 'indore'],
    tone: 'pink',
    updated: UPDATED,
  },
  {
    slug: 'indore',
    kind: 'city',
    name: 'Indore',
    state: 'Madhya Pradesh',
    alsoCovers: ['Pithampur'],
    h1: 'Software for *Indore’s traders, makers and coaching institutes.*',
    keyword: 'software company in Indore',
    seoTitle: 'Software Development in Indore — ERP, Apps & AI',
    description:
      'Distributor and FMCG software, manufacturing ERP for Pithampur plants, coaching institute software and apps for Indore businesses. Try the live demos.',
    answer:
      'For Indore businesses we build distributor and FMCG software, field-sales apps, manufacturing ERPs for plants in Pithampur and along Sanwer Road, and software for coaching institutes and schools — set up around your beats, batches and students, with Hindi or English screens, by our team in Lucknow.',
    clusters: [
      {
        name: 'Trade and FMCG distribution',
        text: 'Indore is central India’s commercial hub, with distributors and wholesalers supplying shops across Madhya Pradesh.',
        fits: ['distributor-management-system', 'field-sales-tracking-app', 'sales-demand-forecasting'],
      },
      {
        name: 'Pithampur and Sanwer Road',
        text: 'Pithampur hosts auto, pharma and packaging plants, with more units along Sanwer Road — shifts, maintenance and supplier schedules to keep in step.',
        fits: ['manufacturing-erp', 'maintenance-management-cmms', 'hrms-payroll-software'],
      },
      {
        name: 'Namkeen and food',
        text: 'Indore’s namkeen and snack makers sell through distributors and, more and more, direct to customers online.',
        fits: ['d2c-shopping-app', 'ecommerce-website-development', 'retail-pos-software'],
      },
      {
        name: 'Coaching and education',
        text: 'Coaching institutes, colleges and schools draw students from across Madhya Pradesh.',
        fits: ['coaching-institute-software', 'elearning-app-development', 'school-management-software'],
      },
    ],
    notes: [
      {
        title: 'Beat-wise selling',
        text: 'Salesmen’s beats, shop visits, orders and collections in one app, with GPS check-ins.',
      },
      {
        title: 'Schemes and claims',
        text: 'Company schemes applied on each invoice, and claims tracked until the company settles them.',
      },
      {
        title: 'Hindi first',
        text: 'Screens and messages in Hindi for staff and retailers.',
      },
      {
        title: 'Remote, in your hours',
        text: 'Our team is in Lucknow; projects run over calls, WhatsApp and shared prototypes.',
      },
    ],
    industries: ['distribution', 'manufacturing', 'education', 'retail'],
    faqs: [
      {
        q: 'Can distributor software track salesmen on their beats?',
        a: 'Yes. Each salesman’s beat, shop visits with GPS check-ins, orders and collections show on one map, with the day’s summary on WhatsApp.',
      },
      {
        q: 'Can it handle company schemes and claims?',
        a: 'Yes. Schemes are applied automatically on each invoice, and claims are tracked until the company settles them.',
      },
      {
        q: 'Do you build software for Indore coaching institutes?',
        a: 'Yes — enquiries, admissions, batches, fees, tests and results, plus learning apps with recorded classes and doubt chat.',
      },
      {
        q: 'Can a namkeen brand sell online across India?',
        a: 'Yes. A store or app with UPI and COD, courier integration, shelf-life-aware stock and repeat-order reminders.',
      },
    ],
    nearby: ['ahmedabad', 'pune', 'jaipur', 'uttar-pradesh'],
    tone: 'orange',
    updated: UPDATED,
  },
  {
    slug: 'bengaluru',
    kind: 'city',
    name: 'Bengaluru',
    state: 'Karnataka',
    h1: 'Software and AI for *Bengaluru’s start-ups and companies.*',
    keyword: 'software development company in Bengaluru',
    seoTitle: 'SaaS, App & AI Development for Bengaluru Start-ups',
    description:
      'SaaS MVPs, AI agents and RAG chatbots, dashboards and internal tools for Bengaluru start-ups and companies — built around your product. Try the live demos.',
    answer:
      'For Bengaluru start-ups and companies we build SaaS MVPs and multi-tenant platforms, AI agents, RAG chatbots and ask-your-data tools, dashboards and internal tools — set up around your product and workflows by our team in Lucknow, working in your hours.',
    clusters: [
      {
        name: 'SaaS and start-ups',
        text: 'India’s start-up capital, full of SaaS and consumer companies that need an MVP fast or extra hands on a product.',
        fits: ['multi-tenant-saas-platform', 'saas-marketing-website', 'customer-churn-prediction'],
      },
      {
        name: 'AI on your own data',
        text: 'Teams want AI that works on their data: support bots, search across documents, and questions answered straight from the database.',
        fits: ['document-qa-chatbot', 'ask-your-data-ai', 'website-ai-chatbot'],
      },
      {
        name: 'Aerospace, electronics and biotech',
        text: 'Aerospace and defence suppliers, electronics makers and biotech labs need traceable records and equipment that never misses a service.',
        fits: ['manufacturing-erp', 'maintenance-management-cmms', 'asset-management-software'],
      },
      {
        name: 'Internal tools',
        text: 'Growing teams outgrow spreadsheets for support, hiring, timesheets and reporting.',
        fits: ['helpdesk-ticketing-system', 'ai-resume-screening', 'project-management-timesheets'],
      },
    ],
    notes: [
      {
        title: 'Product, not just code',
        text: 'Clickable prototypes, analytics and admin panels from the first version, with features shipped in short cycles.',
      },
      {
        title: 'AI with guardrails',
        text: 'Answers grounded in your documents, sources shown, sensitive data masked and a handoff to a person.',
      },
      {
        title: 'Your cloud, your code',
        text: 'Built on your cloud account — AWS, Google Cloud or Azure — with code, accounts and documentation handed over.',
      },
      {
        title: 'Kannada, Hindi and English',
        text: 'Customer-facing apps and bots in the language your customers use.',
      },
    ],
    industries: ['professional-services', 'finance', 'manufacturing', 'healthcare'],
    faqs: [
      {
        q: 'Can you build an MVP for a Bengaluru start-up?',
        a: 'Yes. A clickable prototype first, then a working version with sign-up, payments, admin and analytics, then features in short cycles. You own the code once it’s paid for.',
      },
      {
        q: 'Do you build RAG chatbots on our own documents?',
        a: 'Yes. The assistant answers from your documents, shows the source for each answer and says when it doesn’t know — try the document Q&A demo.',
      },
      {
        q: 'Can you work alongside our in-house engineers?',
        a: 'Yes. We can build a separate module or product on your stack and repository, with documentation and a handover to your team.',
      },
      {
        q: 'Do you have an office in Bengaluru?',
        a: 'No. Our studio is in Lucknow; Bengaluru projects run remotely with calls in your hours, written updates and shared boards.',
      },
    ],
    nearby: ['chennai', 'hyderabad', 'pune', 'kochi', 'coimbatore'],
    tone: 'sky',
    updated: UPDATED,
  },
  {
    slug: 'hyderabad',
    kind: 'city',
    name: 'Hyderabad',
    state: 'Telangana',
    h1: 'Software for *Hyderabad’s pharma, real-estate and tech firms.*',
    keyword: 'software company in Hyderabad',
    seoTitle: 'Software Development in Hyderabad — ERP, Apps & AI',
    description:
      'Batch-wise ERP, lab and maintenance software for Hyderabad’s pharma makers, real-estate CRMs and AI tools for tech firms — built around you. Try the demos.',
    answer:
      'For Hyderabad businesses we build batch-wise manufacturing ERPs, maintenance and lab software for pharma and life-sciences units, CRMs and portals for real-estate developers, and AI assistants and dashboards for technology firms — set up around your batches, projects and teams by our team in Lucknow.',
    clusters: [
      {
        name: 'Pharma and life sciences',
        text: 'Known for its bulk-drug and vaccine makers, Hyderabad has pharma clusters and Genome Valley for life sciences — where batches, equipment and SOPs must stay inspection-ready.',
        fits: ['manufacturing-erp', 'maintenance-management-cmms', 'document-qa-chatbot'],
      },
      {
        name: 'Real estate',
        text: 'Fast-growing western corridors such as Gachibowli, Kokapet and Tellapur see many launches selling through ads, site visits and channel partners.',
        fits: ['real-estate-crm', 'real-estate-listing-portal', 'construction-erp'],
      },
      {
        name: 'IT and capability centres',
        text: 'HITEC City hosts IT firms and global capability centres that need internal tools and AI on their own data.',
        fits: ['ask-your-data-ai', 'helpdesk-ticketing-system', 'hr-policy-assistant'],
      },
      {
        name: 'Hospitals and diagnostics',
        text: 'Large hospitals and diagnostic chains serve patients from Telangana and neighbouring states.',
        fits: ['hospital-management-software', 'pathology-lab-software', 'telemedicine-app-development'],
      },
    ],
    notes: [
      {
        title: 'Inspection-ready records',
        text: 'Batch records, equipment logs and calibration due dates kept with an audit trail.',
      },
      {
        title: 'Telangana RERA details',
        text: 'Project listings and ads show the RERA registration number.',
      },
      {
        title: 'Telugu, Hindi and English',
        text: 'Screens and messages in the language your staff and customers use.',
      },
      {
        title: 'Remote, in your hours',
        text: 'Our team is in Lucknow; Hyderabad projects run over calls, shared prototypes and regular demos.',
      },
    ],
    industries: ['manufacturing', 'healthcare', 'real-estate', 'professional-services'],
    faqs: [
      {
        q: 'Can a maintenance system keep calibration and equipment logs inspection-ready?',
        a: 'Yes. Each instrument keeps its calibration dates, certificates and history; overdue items are flagged and every change is logged with who made it.',
      },
      {
        q: 'Do you build CRMs for Hyderabad real-estate developers?',
        a: 'Yes — leads from portals and ads, site visits, unit inventory, bookings, payment schedules and channel-partner payouts in one system.',
      },
      {
        q: 'Can AI answer HR policy questions for a large team?',
        a: 'Yes. An HR assistant answers from your own policies, shows the source and hands sensitive questions to a person — try the HR assistant demo.',
      },
      {
        q: 'Do you have an office in Hyderabad?',
        a: 'No. Our studio is in Lucknow; Hyderabad projects run remotely over calls, shared prototypes and regular demos.',
      },
    ],
    nearby: ['bengaluru', 'chennai', 'pune'],
    tone: 'purple',
    updated: UPDATED,
  },
  {
    slug: 'chennai',
    kind: 'city',
    name: 'Chennai',
    state: 'Tamil Nadu',
    alsoCovers: ['Sriperumbudur', 'Oragadam'],
    h1: 'Software for *Chennai’s auto, electronics and healthcare firms.*',
    keyword: 'software company in Chennai',
    seoTitle: 'Software Development in Chennai — ERP, Apps & AI',
    description:
      'Manufacturing ERP and AI quality checks for Chennai’s auto and electronics plants, hospital and telemedicine software, helpdesks and SaaS. Try the demos.',
    answer:
      'For Chennai businesses we build manufacturing ERPs and AI defect detection for auto and electronics plants, warehouse software near the ports, hospital and telemedicine systems, and helpdesks and SaaS products — set up around your lines, patients and customers by our team in Lucknow.',
    clusters: [
      {
        name: 'Cars and components',
        text: 'Often called the Detroit of Asia, Chennai and its corridors to Sriperumbudur and Oragadam host car makers and their component suppliers.',
        fits: ['manufacturing-erp', 'ai-defect-detection', 'sales-demand-forecasting'],
      },
      {
        name: 'Electronics manufacturing',
        text: 'Sriperumbudur and nearby estates assemble phones and electronics at huge volumes, with suppliers working to tight quality limits and large shift workforces.',
        fits: ['maintenance-management-cmms', 'asset-management-software', 'hrms-payroll-software'],
      },
      {
        name: 'Healthcare',
        text: 'A long-standing destination for medical travellers, with large hospitals, clinics and diagnostic centres.',
        fits: ['hospital-management-software', 'telemedicine-app-development', 'hospital-clinic-website'],
      },
      {
        name: 'Ports, logistics and SaaS',
        text: 'Chennai and Kamarajar ports move cars and containers, and the city is also known for its SaaS companies.',
        fits: ['warehouse-management-system', 'helpdesk-ticketing-system', 'multi-tenant-saas-platform'],
      },
    ],
    notes: [
      {
        title: 'Line-side quality',
        text: 'Inspection results, rejections and fixes recorded per part, batch and line.',
      },
      {
        title: 'Large shift workforces',
        text: 'Attendance, shifts, contract labour and bus or canteen rosters feeding payroll.',
      },
      {
        title: 'Tamil and English',
        text: 'Shop-floor screens and patient messages in Tamil or English.',
      },
      {
        title: 'Patients from abroad',
        text: 'Hospital websites and apps with enquiry forms, appointment requests and teleconsults before travel.',
      },
    ],
    industries: ['manufacturing', 'automotive', 'healthcare', 'logistics'],
    faqs: [
      {
        q: 'Can AI check parts on an assembly line?',
        a: 'Yes. A camera checks each part against good samples and flags defects for a person to confirm. We test on your own parts and lighting before promising an accuracy.',
      },
      {
        q: 'Can hospital software handle international patients?',
        a: 'Yes — enquiries and estimates, appointment booking, teleconsults before travel, and billing in the right currency.',
      },
      {
        q: 'Do you build helpdesk software?',
        a: 'Yes. Tickets from email, WhatsApp and the web in one queue, with SLAs, routing and reports — try the helpdesk demo.',
      },
      {
        q: 'Do you have an office in Chennai?',
        a: 'No. Our studio is in Lucknow; Chennai projects run remotely over calls, shared prototypes and regular demos.',
      },
    ],
    nearby: ['bengaluru', 'coimbatore', 'hyderabad', 'kochi'],
    tone: 'cyan',
    updated: UPDATED,
  },
  {
    slug: 'coimbatore',
    kind: 'city',
    name: 'Coimbatore',
    state: 'Tamil Nadu',
    alsoCovers: ['Tiruppur'],
    h1: 'Software for *Coimbatore and Tiruppur manufacturers.*',
    keyword: 'software company in Coimbatore',
    seoTitle: 'Software for Coimbatore & Tiruppur — ERP, Service & Apps',
    description:
      'ERPs for Coimbatore’s pump, motor and foundry units, service CRMs, and knitwear ERPs for Tiruppur exporters — built around you. Try the live demos.',
    answer:
      'For Coimbatore and Tiruppur businesses we build manufacturing ERPs for pump, motor, foundry and textile-machinery units, service and AMC software for after-sales teams, and knitwear ERPs for Tiruppur’s garment exporters — set up around your products, dealers and buyers by our team in Lucknow.',
    clusters: [
      {
        name: 'Pumps and motors',
        text: 'Coimbatore makes a large share of India’s pumps and motors, sold through dealers to farms, homes and industry, with after-sales service in the field.',
        fits: ['manufacturing-erp', 'amc-service-crm', 'distributor-management-system'],
      },
      {
        name: 'Foundries and engineering',
        text: 'Foundries, machine shops and textile-machinery makers supply OEMs across India, where castings are checked and machines must keep running.',
        fits: ['maintenance-management-cmms', 'ai-defect-detection'],
      },
      {
        name: 'Spinning mills',
        text: 'Coimbatore’s spinning mills turn cotton into yarn for weavers and knitters across India, buying cotton against changing prices.',
        fits: ['inventory-purchase-erp', 'sales-demand-forecasting'],
      },
      {
        name: 'Tiruppur knitwear',
        text: 'Tiruppur, about an hour away, is India’s knitwear capital, exporting T-shirts and innerwear to global brands with buyer approvals and many job workers per order.',
        fits: ['textile-garment-erp', 'hrms-payroll-software', 'geo-face-attendance-app'],
      },
    ],
    notes: [
      {
        title: 'Warranty and service',
        text: 'Each pump or motor keeps its serial number, warranty and service history.',
      },
      {
        title: 'Buyer approvals',
        text: 'Samples, approvals, orders and inspections tracked per buyer and style.',
      },
      {
        title: 'Tamil and English',
        text: 'Shop-floor and technician screens in Tamil or English.',
      },
      {
        title: 'Remote, in your hours',
        text: 'Our team is in Lucknow; projects run over calls, WhatsApp and shared prototypes.',
      },
    ],
    industries: ['manufacturing', 'distribution', 'automotive'],
    faqs: [
      {
        q: 'Can service software track pump warranties and service visits?',
        a: 'Yes. Each unit keeps its serial number, sale date, warranty and visits; complaints go to technicians and customers get updates on WhatsApp.',
      },
      {
        q: 'Can a Tiruppur exporter track each style through job workers?',
        a: 'Yes. Fabric issued for cutting, printing, stitching and packing is tracked per style and job worker, with buyer approvals and inspection dates on the same screen.',
      },
      {
        q: 'Can a spinning mill plan cotton purchases?',
        a: 'Yes — a forecast from past orders and seasons feeds cotton buying and production plans, with stock by count and lot.',
      },
      {
        q: 'Do you have an office in Tamil Nadu?',
        a: 'No. Our studio is in Lucknow; projects run remotely over calls, WhatsApp and shared prototypes.',
      },
    ],
    nearby: ['chennai', 'bengaluru', 'kochi'],
    tone: 'green',
    updated: UPDATED,
  },
  {
    slug: 'kolkata',
    kind: 'city',
    name: 'Kolkata',
    state: 'West Bengal',
    h1: 'Software for *Kolkata’s traders, jute and leather firms.*',
    keyword: 'software company in Kolkata',
    seoTitle: 'Software Development in Kolkata — ERP, Billing & Apps',
    description:
      'Distributor and wholesale software, jute and leather ERPs, warehouse and fleet systems and Tally sync for Kolkata businesses. Try the live demos.',
    answer:
      'For Kolkata businesses we build wholesale and distributor software with Tally sync, ERPs for jute mills and leather-goods makers, and warehouse and fleet systems for traders shipping across eastern and north-eastern India — set up around your parties, lots and routes by our team in Lucknow.',
    clusters: [
      {
        name: 'Wholesale trade',
        text: 'Burrabazar is one of India’s largest wholesale markets, supplying traders across eastern and north-eastern India on long-standing credit relationships.',
        fits: ['distributor-management-system', 'tally-integration', 'invoicing-payment-reminders'],
      },
      {
        name: 'Jute',
        text: 'West Bengal makes most of India’s jute goods, from sacking for food grain to bags and décor for export.',
        fits: ['manufacturing-erp', 'inventory-purchase-erp'],
      },
      {
        name: 'Leather goods',
        text: 'The Bantala leather complex and the city’s workshops make bags and accessories for export, with samples and quotes for every buyer.',
        fits: ['ai-quotation-generator', 'ai-product-photo-generator'],
      },
      {
        name: 'Tea, ports and logistics',
        text: 'Tea from Darjeeling, the Dooars and Assam is traded through Kolkata, and its port serves Nepal, Bhutan and the north-east.',
        fits: ['warehouse-management-system', 'fleet-transport-management'],
      },
    ],
    notes: [
      {
        title: 'Tally stays',
        text: 'Your accountant keeps Tally; orders, stock and outstanding sync to it automatically.',
      },
      {
        title: 'Bengali, Hindi and English',
        text: 'Screens and messages in the language your staff and customers use.',
      },
      {
        title: 'Puja season',
        text: 'Stock, staff and dispatch planned for Durga Puja, the year’s biggest selling weeks.',
      },
      {
        title: 'Remote, in your hours',
        text: 'Our team is in Lucknow; Kolkata projects run over calls, WhatsApp and shared prototypes.',
      },
    ],
    industries: ['distribution', 'manufacturing', 'logistics', 'retail'],
    faqs: [
      {
        q: 'Can wholesale software work with Tally?',
        a: 'Yes. Orders, invoices, stock and receipts sync to Tally, so your accountant keeps working as before — the Tally integration demo shows the sync log.',
      },
      {
        q: 'Can a jute mill track production by quality and order?',
        a: 'Yes. Raw jute by grade, production by quality and loom, and dispatches against each order, with stock and wastage per lot.',
      },
      {
        q: 'Can I plan stock for Durga Puja?',
        a: 'Yes. Last year’s sales by item and week feed a forecast, so purchase orders go out early enough for the festive rush.',
      },
      {
        q: 'Do you have an office in Kolkata?',
        a: 'No. Our studio is in Lucknow; Kolkata projects run remotely over calls, WhatsApp and shared prototypes.',
      },
    ],
    nearby: ['varanasi', 'uttar-pradesh', 'delhi-ncr'],
    tone: 'red',
    updated: UPDATED,
  },
  {
    slug: 'kochi',
    kind: 'city',
    name: 'Kochi',
    state: 'Kerala',
    h1: 'Software for *Kochi’s seafood, spice and tourism businesses.*',
    keyword: 'software company in Kochi',
    seoTitle: 'Software Development in Kochi — ERP, Apps & AI',
    description:
      'Export ERPs for Kochi’s seafood and spice traders, hotel and homestay booking, hospital software and WhatsApp AI for Kerala businesses. Try the demos.',
    answer:
      'For Kochi and Kerala businesses we build export ERPs and cold-chain stock for seafood and spice traders, booking websites and management software for hotels, homestays and houseboats, and hospital and clinic systems — set up around your lots, rooms and patients by our team in Lucknow.',
    clusters: [
      {
        name: 'Seafood exports',
        text: 'Kochi is one of India’s main seafood-export centres, where processors freeze, pack and ship shrimp and fish to buyers abroad under strict traceability rules.',
        fits: ['warehouse-management-system', 'manufacturing-erp', 'e-invoice-eway-bill-software'],
      },
      {
        name: 'Spices',
        text: 'Pepper, cardamom and other spices from Kerala’s hills are traded, cleaned, graded and exported through Kochi.',
        fits: ['inventory-purchase-erp', 'ecommerce-website-development', 'ai-quotation-generator'],
      },
      {
        name: 'Tourism',
        text: 'Hotels, homestays, houseboats and Ayurveda resorts host visitors from India and abroad.',
        fits: ['hotel-booking-website', 'hotel-management-software', 'whatsapp-ai-sales-agent'],
      },
      {
        name: 'Healthcare',
        text: 'Kerala’s hospitals and clinics serve local patients, medical travellers and the families of a large Gulf diaspora.',
        fits: ['hospital-management-software', 'telemedicine-app-development', 'clinic-appointment-queue-app'],
      },
    ],
    notes: [
      {
        title: 'Lot traceability',
        text: 'Each export lot keeps its source, processing date, cold-store location and buyer.',
      },
      {
        title: 'Malayalam and English',
        text: 'Staff screens and customer messages in Malayalam or English.',
      },
      {
        title: 'Families in the Gulf',
        text: 'Apps and websites handle international numbers, currencies and time zones for relatives abroad.',
      },
      {
        title: 'Seasons',
        text: 'Rates and offers set for the winter peak, the monsoon Ayurveda season and festivals like Onam.',
      },
    ],
    industries: ['manufacturing', 'hospitality', 'healthcare', 'distribution'],
    faqs: [
      {
        q: 'Can seafood exporters trace every lot?',
        a: 'Yes. Each lot keeps its raw-material source, processing and freezing dates, cold-store location and the shipment it left in, so a buyer’s query is answered from one screen.',
      },
      {
        q: 'Can a houseboat or homestay take direct bookings?',
        a: 'Yes. A booking website with photos, live availability and online payment, with confirmations and directions sent on WhatsApp.',
      },
      {
        q: 'Can families abroad book teleconsults for parents in Kerala?',
        a: 'Yes — a telemedicine app can let a family member in the Gulf book and pay for a parent’s consult and receive the prescription.',
      },
      {
        q: 'Do you have an office in Kerala?',
        a: 'No. Our studio is in Lucknow; Kochi projects run remotely over calls, WhatsApp and shared prototypes.',
      },
    ],
    nearby: ['bengaluru', 'coimbatore', 'chennai'],
    tone: 'teal',
    updated: UPDATED,
  },
];
