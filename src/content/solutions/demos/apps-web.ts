/**
 * Sample data for the app and website engine demos (D-053). Placeholder brands; prices inside the demos
 * are sample data for an imaginary business, not our prices (D-043).
 */
import type { AppSkin, SiteSkin } from '../skins';

// ─── Food delivery app ──────────────────────────────────────────────────
export const foodDeliveryDemo: AppSkin = {
  engine: 'app',
  app: 'Your Kitchen',
  promo: { title: 'Free dessert on orders above ₹499', text: 'Today only · added at checkout' },
  list: {
    title: 'Today’s menu',
    hint: 'Delivering in 35–40 min',
    multi: true,
    items: [
      { id: 'paneer', name: 'Paneer tikka bowl', sub: 'Rice, salad, mint chutney', price: 249, tag: 'Bestseller', tone: 'orange' },
      { id: 'biryani', name: 'Chicken biryani', sub: 'Serves one · with raita', price: 299, tone: 'amber' },
      { id: 'dal', name: 'Dal makhani & 2 rotis', sub: 'Slow-cooked overnight', price: 199, tone: 'red' },
      { id: 'roll', name: 'Veg kathi roll', sub: 'Spicy · 2 pieces', price: 149, tone: 'yellow' },
      { id: 'lassi', name: 'Sweet lassi', sub: '300 ml', price: 79, tone: 'sky' },
    ],
  },
  checkout: {
    title: 'Your order',
    fees: [
      { label: 'Delivery', amount: 29 },
      { label: 'Packaging', amount: 15 },
    ],
    pay: ['UPI', 'Card', 'Cash on delivery'],
  },
  track: {
    title: 'Order #K-2214 · live',
    steps: [
      { label: 'Order placed — kitchen notified', partner: '' },
      { label: 'Accepted · your food is being prepared', partner: 'Accept order' },
      { label: 'Rider Aman is picking it up', partner: 'Food ready — hand to rider' },
      { label: 'On the way · about 12 min', partner: 'Picked up — start trip' },
      { label: 'Delivered — enjoy your meal', partner: 'Delivered (OTP checked)' },
    ],
  },
  partner: { title: 'Kitchen & rider app', name: 'Rider: Aman K.', detail: 'Bike · UP32 •• 4821', stats: [{ label: 'Orders today', value: '48' }, { label: 'Average prep time', value: '14 min' }] },
  finish: {
    title: 'Delivered',
    lines: ['Receipt sent on WhatsApp', 'Rate the meal and get ₹30 off the next order', 'Favourites saved for one-tap reordering'],
    button: 'Order again',
  },
};

// ─── Home services booking app ──────────────────────────────────────────
export const homeServicesDemo: AppSkin = {
  engine: 'app',
  app: 'Your Home Services',
  promo: { title: 'AC service before summer', text: 'Technicians are free this week' },
  list: {
    title: 'What needs fixing?',
    hint: 'Verified technicians · fixed visit charge',
    multi: false,
    items: [
      { id: 'ac', name: 'AC service', sub: 'Split or window · 45 min', price: 599, tag: 'Popular', tone: 'sky' },
      { id: 'plumber', name: 'Plumber visit', sub: 'Leaks, taps, fittings', price: 299, tone: 'blue' },
      { id: 'electrician', name: 'Electrician visit', sub: 'Switches, fans, wiring', price: 299, tone: 'amber' },
      { id: 'clean', name: 'Bathroom deep clean', sub: 'Two bathrooms · 2 hours', price: 999, tone: 'teal' },
      { id: 'ro', name: 'Water purifier service', sub: 'Filter check and clean', price: 449, tone: 'cyan' },
    ],
  },
  slots: { title: 'Pick a time', options: ['Today, 4–6 pm', 'Today, 6–8 pm', 'Tomorrow, 9–11 am', 'Tomorrow, 11 am–1 pm', 'Tomorrow, 2–4 pm', 'Tomorrow, 4–6 pm'] },
  checkout: {
    title: 'Booking summary',
    fees: [{ label: 'Convenience fee', amount: 49 }],
    pay: ['Pay after the job', 'UPI now'],
  },
  track: {
    title: 'Booking #HS-7731 · live',
    steps: [
      { label: 'Booking confirmed', partner: '' },
      { label: 'Technician assigned: Suresh', partner: 'Accept job' },
      { label: 'Suresh is on the way · about 20 min', partner: 'Start travelling' },
      { label: 'Work in progress · estimate approved', partner: 'Arrived — share estimate' },
      { label: 'Job done — pay and rate', partner: 'Job done — collect payment' },
    ],
  },
  partner: { title: 'Technician app', name: 'Technician: Suresh P.', detail: 'AC & appliances', stats: [{ label: 'Jobs today', value: '5' }, { label: 'Rating', value: '4.8 ★' }] },
  finish: {
    title: 'Job complete',
    lines: ['Invoice sent on WhatsApp', 'Service warranty recorded against the booking', 'Reminder set for the next service'],
    button: 'Book another service',
  },
};

// ─── Telemedicine app ───────────────────────────────────────────────────
export const telemedicineDemo: AppSkin = {
  engine: 'app',
  app: 'Your Clinic Online',
  promo: { title: 'Doctors online now', text: 'A general physician within 10 minutes' },
  list: {
    title: 'Choose a doctor',
    hint: 'Video consultation · e-prescription',
    multi: false,
    items: [
      { id: 'gp', name: 'Dr S. Kapoor', sub: 'General physician · Hindi, English', price: 400, tag: 'Free in 10 min', tone: 'teal' },
      { id: 'derm', name: 'Dr R. Mehta', sub: 'Dermatologist · Hindi, English', price: 600, tone: 'pink' },
      { id: 'paed', name: 'Dr A. Rao', sub: 'Paediatrician · English, Telugu', price: 500, tone: 'sky' },
      { id: 'diet', name: 'N. Iyer', sub: 'Dietitian · English, Tamil', price: 350, tone: 'lime' },
    ],
  },
  slots: { title: 'Pick a time', options: ['In 10 minutes', 'Today, 6:30 pm', 'Today, 7:00 pm', 'Tomorrow, 10:00 am'] },
  checkout: {
    title: 'Consultation',
    fees: [{ label: 'Platform fee', amount: 0 }],
    pay: ['UPI', 'Card'],
  },
  track: {
    title: 'Consultation #TC-5520',
    steps: [
      { label: 'Booked · consent recorded', partner: '' },
      { label: 'The doctor is in the waiting room', partner: 'Join waiting room' },
      { label: 'Video consultation in progress', partner: 'Start video call' },
      { label: 'The doctor is writing your prescription', partner: 'End call — write prescription' },
      { label: 'E-prescription sent', partner: 'Sign & send prescription' },
    ],
  },
  partner: { title: 'Doctor app', name: 'Doctor on call', detail: 'Registration number printed on the prescription', stats: [{ label: 'Consults today', value: '12' }, { label: 'Waiting', value: '2 patients' }] },
  finish: {
    title: 'Prescription ready',
    lines: ['Rx: sample medicine — dose and duration as written by the doctor', 'Advice and follow-up date from the consultation', 'Signed e-prescription with the doctor’s registration number, sent on WhatsApp'],
    button: 'Book a follow-up',
  },
};

// ─── Corporate website ──────────────────────────────────────────────────
export const corporateSiteDemo: SiteSkin = {
  engine: 'site',
  address: 'https://yourcompany.in',
  brand: 'Your Company',
  pages: [
    {
      id: 'home',
      label: 'Home',
      sections: [
        {
          kind: 'hero',
          eyebrow: 'Sheet-metal parts for OEMs',
          title: 'Parts made to drawing. Delivered on schedule.',
          text: 'Laser cutting, bending and powder coating for electrical, auto and furniture makers — from first prototype to repeat production.',
          cta: 'Request a quote',
          cta2: 'Download brochure',
          art: 'factory',
        },
        { kind: 'strip', items: ['CNC laser & bending', 'In-house powder coating', 'Drawings in DXF, STEP or PDF', 'Pan-India dispatch'] },
        {
          kind: 'features',
          title: 'What we make',
          items: [
            { title: 'Laser-cut parts', text: 'Mild steel, stainless and aluminium, cut from your drawings.' },
            { title: 'Bent & welded assemblies', text: 'Brackets, enclosures and frames, welded and checked.' },
            { title: 'Powder-coated finish', text: 'An in-house line with the colours you specify.' },
          ],
        },
        { kind: 'cta', title: 'Have a drawing? Send it for a quote.', button: 'Send your drawing' },
      ],
    },
    {
      id: 'process',
      label: 'How we work',
      sections: [
        { kind: 'steps', title: 'From drawing to dispatch', items: ['Send a drawing', 'Quote within a working day', 'Sample for approval', 'Production & dispatch'] },
        {
          kind: 'features',
          title: 'Quality, on record',
          items: [
            { title: 'First-article checks', text: 'Every new part is measured against the drawing before production.' },
            { title: 'Batch records', text: 'Material and inspection records kept for every batch.' },
            { title: 'Packed to travel', text: 'Packing chosen for the route, not just the part.' },
          ],
        },
      ],
    },
    {
      id: 'contact',
      label: 'Contact',
      sections: [
        {
          kind: 'form',
          title: 'Request a quote',
          text: 'Tell us the part, quantity and timeline. We reply within one working day.',
          fields: ['Name', 'Company', 'Phone', 'Part and quantity'],
          button: 'Send enquiry',
          success: 'Thanks — your enquiry is in the CRM and the sales team has been told on WhatsApp.',
        },
      ],
    },
  ],
};

// ─── E-commerce store ───────────────────────────────────────────────────
export const ecommerceSiteDemo: SiteSkin = {
  engine: 'site',
  address: 'https://yourbrand.in',
  brand: 'Your Brand',
  pages: [
    {
      id: 'home',
      label: 'Home',
      sections: [
        {
          kind: 'hero',
          eyebrow: 'Small-batch snacks',
          title: 'Snacks made the way they are at home.',
          text: 'Roasted makhana, millet chips and nut mixes with no palm oil — delivered across India.',
          cta: 'Ask us anything',
          art: 'store',
        },
        { kind: 'strip', items: ['Free delivery above ₹499', 'UPI, cards & cash on delivery', 'Delivered in 3–5 days'] },
        {
          kind: 'products',
          title: 'Bestsellers',
          items: [
            { id: 'mk', name: 'Peri-peri makhana 80 g', price: 149, tag: 'Bestseller', tone: 'orange' },
            { id: 'mc', name: 'Ragi millet chips 100 g', price: 99, tone: 'amber' },
            { id: 'nm', name: 'Trail nut mix 200 g', price: 349, tag: 'New', tone: 'lime' },
            { id: 'ck', name: 'Jaggery peanut chikki 150 g', price: 129, tone: 'yellow' },
          ],
        },
        { kind: 'cta', title: 'First order? Ask for this week’s welcome offer.', button: 'Ask us' },
      ],
    },
    {
      id: 'shop',
      label: 'Shop',
      sections: [
        {
          kind: 'products',
          title: 'All snacks',
          items: [
            { id: 'mk', name: 'Peri-peri makhana 80 g', price: 149, tag: 'Bestseller', tone: 'orange' },
            { id: 'mc', name: 'Ragi millet chips 100 g', price: 99, tone: 'amber' },
            { id: 'nm', name: 'Trail nut mix 200 g', price: 349, tag: 'New', tone: 'lime' },
            { id: 'ck', name: 'Jaggery peanut chikki 150 g', price: 129, tone: 'yellow' },
            { id: 'pm', name: 'Pudina makhana 80 g', price: 149, tone: 'emerald' },
            { id: 'jc', name: 'Jowar puffs 90 g', price: 89, tone: 'sky' },
            { id: 'dm', name: 'Dark chocolate almonds 150 g', price: 299, tone: 'rose' },
            { id: 'sb', name: 'Snack box of 6', price: 699, tag: 'Gift', tone: 'violet' },
          ],
        },
      ],
    },
    {
      id: 'contact',
      label: 'Contact',
      sections: [
        {
          kind: 'form',
          title: 'Questions about an order?',
          text: 'Write to us — we reply on WhatsApp, 9 am to 9 pm.',
          fields: ['Name', 'Phone', 'Order number', 'Your question'],
          button: 'Send',
          success: 'Thanks — we’ll reply on WhatsApp shortly.',
        },
      ],
    },
  ],
};

// ─── Real estate listing portal ─────────────────────────────────────────
export const realEstatePortalDemo: SiteSkin = {
  engine: 'site',
  address: 'https://yourhomes.in',
  brand: 'Your Homes',
  pages: [
    {
      id: 'home',
      label: 'Home',
      sections: [
        {
          kind: 'hero',
          eyebrow: 'Homes in Lucknow',
          title: 'Find a home that fits your family — and your budget.',
          text: 'Ready and under-construction homes with floor plans, RERA details and prices on the page — book a site visit in one tap.',
          cta: 'Talk to an advisor',
          cta2: 'Download the price list',
          art: 'building',
        },
        {
          kind: 'listings',
          title: 'Homes you can visit this week',
          filters: ['2 BHK', '3 BHK', 'Plots'],
          items: [
            { id: 'l1', title: '2 BHK · Tower A, 7th floor', place: 'Gomti Nagar Extension', price: '₹74 L', facts: '1,120 sq ft · ready to move · RERA no. on the brochure', filter: '2 BHK', tone: 'violet' },
            { id: 'l2', title: '3 BHK · Tower B, 12th floor', place: 'Sushant Golf City', price: '₹1.12 Cr', facts: '1,640 sq ft · possession Dec 2027', filter: '3 BHK', tone: 'indigo' },
            { id: 'l3', title: 'Plot · 1,500 sq ft', place: 'Shaheed Path', price: '₹63 L', facts: 'East-facing · gated layout', filter: 'Plots', tone: 'emerald' },
            { id: 'l4', title: '2 BHK · Tower C, 3rd floor', place: 'Aliganj', price: '₹58 L', facts: '980 sq ft · ready to move', filter: '2 BHK', tone: 'sky' },
            { id: 'l5', title: '3 BHK villa', place: 'Raebareli Road', price: '₹1.45 Cr', facts: '2,100 sq ft · private garden', filter: '3 BHK', tone: 'amber' },
            { id: 'l6', title: 'Plot · 2,000 sq ft', place: 'Sultanpur Road', price: '₹79 L', facts: 'Corner plot · approved layout', filter: 'Plots', tone: 'lime' },
          ],
        },
      ],
    },
    {
      id: 'why',
      label: 'Why us',
      sections: [
        {
          kind: 'features',
          title: 'Buying, made clear',
          items: [
            { title: 'RERA-registered projects', text: 'Every listing shows its RERA registration and approvals.' },
            { title: 'Prices on the page', text: 'All-inclusive prices — no “call for price”.' },
            { title: 'Home-loan help', text: 'Loan paperwork handled with partner banks.' },
          ],
        },
        { kind: 'steps', title: 'How buying works', items: ['Shortlist online', 'Site visit', 'Booking & agreement', 'Possession'] },
      ],
    },
    {
      id: 'contact',
      label: 'Contact',
      sections: [
        {
          kind: 'form',
          title: 'Book a site visit',
          text: 'Pick a project and a day — an advisor confirms on WhatsApp.',
          fields: ['Name', 'Phone', 'Project', 'Preferred day'],
          button: 'Book visit',
          success: 'Visit request sent — an advisor will confirm on WhatsApp within the hour.',
        },
      ],
    },
  ],
};
