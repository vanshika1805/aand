/**
 * Sample data for the wave-3 app and website demos (D-053, D-054). Placeholder brands; prices inside the
 * demos are sample data for an imaginary business, not our prices (D-043).
 */
import type { AppSkin, SiteSkin } from '../skins';

// ─── Delivery driver app ────────────────────────────────────────────────
export const deliveryDriverDemo: AppSkin = {
  engine: 'app',
  app: 'Your Deliveries',
  list: {
    title: 'Today’s route · 14 drops',
    hint: 'In route order · 3 done, 11 to go',
    multi: false,
    items: [
      { id: 'd4', name: 'Drop 4 · Gupta Kirana, Aliganj', sub: '2 cartons · cash on delivery · 350 m', price: 1240, tag: 'Next', tone: 'amber' },
      { id: 'd5', name: 'Drop 5 · Sharma residence, B-12', sub: '1 parcel · cash on delivery', price: 899, tone: 'sky' },
      { id: 'd6', name: 'Drop 6 · City Clinic', sub: '3 boxes · signature needed', price: 4320, tone: 'teal' },
      { id: 'd7', name: 'Drop 7 · Sample Studio', sub: '1 parcel · cash on delivery', price: 650, tone: 'violet' },
    ],
  },
  slots: { title: 'Proof of delivery', options: ['OTP from the customer', 'Photo at the door', 'Signature on screen'] },
  checkout: {
    title: 'Collect payment',
    fees: [],
    pay: ['Cash', 'UPI QR', 'Already paid'],
    confirm: 'Delivered',
  },
  track: {
    title: 'Drop status',
    steps: [
      { label: 'Delivered — proof saved with time and location', partner: '' },
      { label: 'Office checked the proof', partner: 'Accept proof' },
      { label: 'Customer got the delivery proof on WhatsApp', partner: 'Send proof to customer' },
      { label: 'Payment matched to today’s collection', partner: 'Reconcile payment' },
      { label: 'Next drop released · route updated', partner: 'Release next drop' },
    ],
  },
  partner: { title: 'Office dashboard', name: 'Dispatcher: Pooja', detail: 'Live map · 6 drivers', stats: [{ label: 'Drivers out', value: '6' }, { label: 'Drops done', value: '38 of 84' }] },
  finish: {
    title: 'Drop done',
    lines: ['Proof saved: OTP or photo, time and location', 'Cash in hand matched at the depot at day end', 'Next drop is 600 m away — navigation opened'],
    button: 'Next drop',
  },
};

// ─── Fitness & gym app ──────────────────────────────────────────────────
export const fitnessAppDemo: AppSkin = {
  engine: 'app',
  app: 'Your Fitness',
  promo: { title: '4-week strength challenge', text: 'Join free — starts Monday' },
  list: {
    title: 'Book a class or session',
    hint: 'Drop-in prices · included in Gold plans',
    multi: false,
    items: [
      { id: 'hiit', name: 'HIIT · 45 min', sub: 'Coach Vikram · 8 spots left', price: 300, tag: 'Popular', tone: 'red' },
      { id: 'yoga', name: 'Power yoga · 60 min', sub: 'Coach Anjali · 11 spots left', price: 250, tone: 'teal' },
      { id: 'pt', name: 'Personal training · 60 min', sub: 'Coach Rohit · one-to-one', price: 800, tone: 'indigo' },
      { id: 'zumba', name: 'Zumba · 45 min', sub: 'Coach Meena · 14 spots left', price: 250, tone: 'pink' },
    ],
  },
  slots: { title: 'Pick a time', options: ['Today, 6:00 pm', 'Today, 7:00 pm', 'Tomorrow, 6:30 am', 'Tomorrow, 7:30 am'] },
  checkout: {
    title: 'Your booking',
    fees: [],
    pay: ['UPI', 'Card', 'Class credit (3 left)'],
  },
  track: {
    title: 'Your class',
    steps: [
      { label: 'Booked — reminder set for an hour before', partner: '' },
      { label: 'Checked in at the front desk with your QR', partner: 'Desk: scan member QR' },
      { label: 'Class started', partner: 'Coach: start class' },
      { label: 'Workout logged — 45 min, 420 kcal', partner: 'Coach: close class' },
    ],
  },
  partner: { title: 'Coach app', name: 'Coach Vikram', detail: 'Today’s classes · attendance', stats: [{ label: 'Classes today', value: '6' }, { label: 'Checked in', value: '142' }] },
  finish: {
    title: 'Workout logged',
    lines: ['Streak: 4 workouts this week 🔥', 'Coach’s tip: protein within an hour of training', 'Your plan ends on 18 Nov — renew in the app to keep your streak'],
    button: 'Book the next class',
  },
};

// ─── Expense management app ─────────────────────────────────────────────
export const expenseAppDemo: AppSkin = {
  engine: 'app',
  app: 'Your Expenses',
  list: {
    title: 'Receipts read',
    hint: 'Snap a bill — amount, date and vendor are read for you',
    multi: true,
    items: [
      { id: 'taxi', name: 'Taxi — airport', sub: 'App cab · 28 Oct', price: 640, tone: 'sky' },
      { id: 'hotel', name: 'Hotel — 1 night, Pune', sub: 'GST bill · 28 Oct · limit ₹4,000', price: 4200, tag: '₹200 over', tone: 'amber' },
      { id: 'lunch', name: 'Client lunch, 3 people', sub: 'Sample Bistro · 29 Oct', price: 1650, tone: 'lime' },
      { id: 'fuel', name: 'Fuel', sub: 'Petrol pump · 30 Oct', price: 2100, tone: 'orange' },
    ],
  },
  slots: { title: 'Charge to', options: ['Project: Metro Logistics', 'Project: Green Foods', 'Sales travel', 'Office'] },
  checkout: {
    title: 'Your claim',
    fees: [],
    pay: ['To my bank account', 'Adjust against my advance'],
    confirm: 'Submit claim',
  },
  track: {
    title: 'Claim status',
    steps: [
      { label: 'Submitted — policy checks run, 1 item flagged', partner: '' },
      { label: 'Approved by your manager, with a note', partner: 'Approve with note' },
      { label: 'Bills checked by finance', partner: 'Verify bills' },
      { label: 'Paid to your bank account', partner: 'Pay by NEFT' },
    ],
  },
  partner: { title: 'Approver app', name: 'Manager: S. Rao', detail: 'Policy: hotel up to ₹4,000 a night', stats: [{ label: 'Claims to approve', value: '7' }, { label: 'Claimed this month', value: '₹1.86 L' }] },
  finish: {
    title: 'Claim paid',
    lines: ['Paid by NEFT — the reference is in the app', 'The hotel bill over the limit was approved with your manager’s note', 'Every bill is attached to the entry in accounts'],
    button: 'Snap another receipt',
  },
};

// ─── Loyalty & rewards app ──────────────────────────────────────────────
export const loyaltyAppDemo: AppSkin = {
  engine: 'app',
  app: 'Your Café',
  promo: { title: 'Double points before 11 am', text: 'On every coffee, all week' },
  list: {
    title: 'Order ahead',
    hint: 'Gold member · 240 points = ₹60 off',
    multi: true,
    items: [
      { id: 'brew', name: 'Cold brew', sub: 'Earns 18 points', price: 180, tag: 'Your usual', tone: 'amber' },
      { id: 'capp', name: 'Cappuccino', sub: 'Earns 16 points', price: 160, tone: 'orange' },
      { id: 'croissant', name: 'Almond croissant', sub: 'Earns 14 points', price: 140, tone: 'yellow' },
      { id: 'sandwich', name: 'Grilled chicken sandwich', sub: 'Earns 22 points', price: 220, tone: 'lime' },
    ],
  },
  slots: { title: 'Pick up', options: ['In 10 minutes', 'In 20 minutes', 'In 30 minutes'] },
  checkout: {
    title: 'Your order',
    fees: [{ label: 'Points used (240)', amount: -60 }],
    pay: ['UPI', 'Card', 'Pay at the counter'],
  },
  track: {
    title: 'Your order',
    steps: [
      { label: 'Order received — points applied', partner: '' },
      { label: 'Being made by Arjun', partner: 'Start order' },
      { label: 'Ready at the pick-up counter', partner: 'Mark ready' },
      { label: 'Picked up — new points added', partner: 'Hand over' },
    ],
  },
  partner: { title: 'Counter app', name: 'Barista: Arjun', detail: 'Pick-up counter', stats: [{ label: 'Orders queued', value: '3' }, { label: 'Ready for pick-up', value: '1' }] },
  finish: {
    title: 'Enjoy!',
    lines: ['New points added — you’re close to Platinum', 'Refer a friend: you both get a free cold brew', 'Your usual order is saved for one tap'],
    button: 'Order again',
  },
};

// ─── Community & club app ───────────────────────────────────────────────
export const communityAppDemo: AppSkin = {
  engine: 'app',
  app: 'Your Club',
  promo: { title: 'Diwali family night — 7 Nov', text: 'Book before the tables run out' },
  list: {
    title: 'Events & dues',
    hint: 'Member since 2019',
    multi: true,
    items: [
      { id: 'diwali', name: 'Diwali family night · 7 Nov', sub: 'Dinner and music · per person', price: 800, tag: 'Filling fast', tone: 'amber' },
      { id: 'tennis', name: 'Tennis doubles · 15 Nov', sub: 'Entry per pair', price: 500, tone: 'lime' },
      { id: 'talk', name: 'Alumni talk: starting up · 21 Nov', sub: 'Seats limited', price: 200, tone: 'sky' },
      { id: 'dues', name: 'Annual dues 2027–28', sub: 'Pay before March, save 10%', price: 5400, tone: 'violet' },
    ],
  },
  slots: { title: 'Who is coming?', options: ['Just me', 'Me + 1 guest', 'Me + 2 guests', 'Family of 4'] },
  checkout: {
    title: 'Pay',
    fees: [],
    pay: ['UPI', 'Card', 'Bill to my account'],
  },
  track: {
    title: 'Your RSVP',
    steps: [
      { label: 'Paid — RSVP confirmed', partner: '' },
      { label: 'Table assigned', partner: 'Confirm RSVP' },
      { label: 'Entry passes with QR sent', partner: 'Issue passes' },
      { label: 'Checked in at the gate', partner: 'Scan pass at the gate' },
    ],
  },
  partner: { title: 'Club office app', name: 'Secretary: Mr Bhatia', detail: 'Events & membership', stats: [{ label: 'RSVPs so far', value: '212' }, { label: 'Dues paid this month', value: '64' }] },
  finish: {
    title: 'See you there!',
    lines: ['QR passes are in the app for you and your guests', 'Directory: find members by city, batch or profession', 'Notice: AGM on 14 December — agenda in the app'],
    button: 'Back to the club',
  },
};

// ─── SaaS marketing website ─────────────────────────────────────────────
export const saasSiteDemo: SiteSkin = {
  engine: 'site',
  address: 'https://yoursaas.io',
  brand: 'Your SaaS',
  pages: [
    {
      id: 'home',
      label: 'Product',
      sections: [
        {
          kind: 'hero',
          eyebrow: 'Field-service software',
          title: 'Every technician, job and invoice — in one app.',
          text: 'Schedule jobs, track technicians and get paid on the spot. Works offline, sends WhatsApp updates and makes GST invoices.',
          cta: 'Start free trial',
          cta2: 'Book a demo',
          art: 'chart',
        },
        { kind: 'strip', items: ['Works offline', 'GST invoices', 'Hindi and English', 'WhatsApp updates'] },
        {
          kind: 'features',
          title: 'Why service teams switch',
          items: [
            { title: 'Jobs on a map', text: 'Assign the nearest technician and see every job’s status live.' },
            { title: 'Paid on the spot', text: 'Invoice and collect by UPI before the technician leaves.' },
            { title: 'Customers kept in the loop', text: 'ETA, photos and the signed report on WhatsApp.' },
          ],
        },
        { kind: 'steps', title: 'Live in a day', items: ['Sign up', 'Import customers', 'Invite technicians', 'Send the first job'] },
      ],
    },
    {
      id: 'docs',
      label: 'Docs',
      sections: [
        {
          kind: 'listings',
          title: 'Help centre',
          filters: ['Getting started', 'Billing', 'API'],
          art: 'notice',
          cta: 'Read',
          ctaToast: '“{title}” opened in the help centre.',
          items: [
            { id: 'k1', title: 'Import your customers from Excel', place: 'Getting started · 4 min', price: 'Guide', facts: 'Template included', filter: 'Getting started', tone: 'sky' },
            { id: 'k2', title: 'Set up your technicians’ app', place: 'Getting started · 3 min', price: 'Guide', facts: 'Android and iOS', filter: 'Getting started', tone: 'teal' },
            { id: 'k3', title: 'GST invoices and credit notes', place: 'Billing · 6 min', price: 'Guide', facts: 'With e-invoice', filter: 'Billing', tone: 'amber' },
            { id: 'k4', title: 'Webhooks for job updates', place: 'API · 8 min', price: 'Reference', facts: 'With code samples', filter: 'API', tone: 'violet' },
          ],
        },
      ],
    },
    {
      id: 'signup',
      label: 'Sign up',
      sections: [
        {
          kind: 'form',
          title: 'Start your free trial',
          text: 'No card needed. Your workspace is ready in a minute.',
          fields: ['Name', 'Work email', 'Company', 'Team size'],
          button: 'Create my workspace',
          success: 'Your workspace is ready — the login link is in your email, and the lead is in the CRM with its source.',
        },
      ],
    },
  ],
};

// ─── Personal brand website ─────────────────────────────────────────────
export const personalBrandDemo: SiteSkin = {
  engine: 'site',
  address: 'https://yourname.in',
  brand: 'Your Name',
  pages: [
    {
      id: 'home',
      label: 'Home',
      sections: [
        {
          kind: 'hero',
          eyebrow: 'Business coach for family businesses',
          title: 'Grow the family business without losing what made it work.',
          text: 'One-to-one coaching, team workshops and a weekly letter for second-generation owners.',
          cta: 'Book a discovery call',
          cta2: 'Read the weekly letter',
          art: 'person',
        },
        { kind: 'strip', items: ['1:1 coaching', 'Workshops for teams', 'Weekly letter', 'Hindi and English'] },
        {
          kind: 'features',
          title: 'How I help',
          items: [
            { title: 'Coaching', text: 'Monthly sessions on hiring, systems and handing over decisions.' },
            { title: 'Workshops', text: 'Half-day sessions for the family and senior staff.' },
            { title: 'The weekly letter', text: 'One practical idea a week, in five minutes.' },
          ],
        },
      ],
    },
    {
      id: 'writing',
      label: 'Writing',
      sections: [
        {
          kind: 'listings',
          title: 'Recent letters',
          filters: ['Growth', 'Succession', 'Hiring'],
          art: 'notice',
          cta: 'Read',
          ctaToast: '“{title}” opened — readers can subscribe at the end.',
          items: [
            { id: 'w1', title: 'When to stop approving every purchase', place: 'Growth · 5 min', price: 'This week', facts: 'With a simple approval table', filter: 'Growth', tone: 'lime' },
            { id: 'w2', title: 'Talking to your father about retirement', place: 'Succession · 7 min', price: 'Last week', facts: 'Three conversations, in order', filter: 'Succession', tone: 'amber' },
            { id: 'w3', title: 'Your first manager from outside the family', place: 'Hiring · 6 min', price: 'October', facts: 'What to give them on day one', filter: 'Hiring', tone: 'sky' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Book a call',
      sections: [
        {
          kind: 'form',
          title: 'Book a discovery call',
          text: 'Thirty minutes to see if coaching is right for you.',
          fields: ['Name', 'Business', 'Phone', 'What would you like to fix?'],
          button: 'Request a call',
          success: 'Thanks — a calendar link to pick a time is on its way on WhatsApp.',
        },
      ],
    },
  ],
};

// ─── Multi-vendor marketplace ───────────────────────────────────────────
export const marketplaceDemo: SiteSkin = {
  engine: 'site',
  address: 'https://yourbazaar.in',
  brand: 'Your Bazaar',
  pages: [
    {
      id: 'home',
      label: 'Shop',
      sections: [
        {
          kind: 'hero',
          eyebrow: 'Handmade, straight from the makers',
          title: 'Crafts from across India, sold by the people who make them.',
          text: 'Every product is listed by its maker. You pay once; each maker is paid automatically.',
          cta: 'Shop crafts',
          cta2: 'Sell with us',
          art: 'store',
        },
        {
          kind: 'products',
          title: 'Popular this week',
          items: [
            { id: 'p1', name: 'Blue pottery vase', price: 1450, tag: 'Jaipur Clay Co.', tone: 'blue' },
            { id: 'p2', name: 'Kantha throw', price: 2800, tag: 'Bolpur Stitch', tone: 'rose' },
            { id: 'p3', name: 'Brass diya set', price: 950, tag: 'Moradabad Metals', tone: 'amber' },
            { id: 'p4', name: 'Wooden toy train', price: 720, tag: 'Channapatna Woodworks', tone: 'lime' },
          ],
        },
        { kind: 'strip', items: ['One checkout, many makers', 'Every maker verified', 'Easy returns', 'Ships across India'] },
      ],
    },
    {
      id: 'sell',
      label: 'Sell with us',
      sections: [
        { kind: 'steps', title: 'Start selling in four steps', items: ['Sign up and verify (GST or PAN)', 'List your products', 'Ship with our courier partner', 'Get paid every week'] },
        {
          kind: 'features',
          title: 'For makers',
          items: [
            { title: 'Your own dashboard', text: 'Orders, stock and payouts in one place.' },
            { title: 'Automatic payouts', text: 'Commission is deducted and the rest reaches your bank weekly.' },
            { title: 'Help with listings', text: 'Photo and description help for your first ten products.' },
          ],
        },
        {
          kind: 'form',
          title: 'Apply to sell',
          text: 'Tell us what you make — our seller team will be in touch.',
          fields: ['Name', 'Brand', 'Phone', 'What do you make?'],
          button: 'Apply',
          success: 'Application received — the seller team will verify your details and call you.',
        },
      ],
    },
  ],
};

// ─── Salon, spa & gym booking website ───────────────────────────────────
export const salonSiteDemo: SiteSkin = {
  engine: 'site',
  address: 'https://yoursalon.in',
  brand: 'Your Salon',
  pages: [
    {
      id: 'home',
      label: 'Home',
      sections: [
        {
          kind: 'hero',
          eyebrow: 'Hair · skin · spa — Gomti Nagar',
          title: 'Book your stylist in 30 seconds.',
          text: 'See live slots for each stylist, pay online or at the salon, and get a reminder on WhatsApp.',
          cta: 'Book now',
          cta2: 'See services',
          art: 'salon',
        },
        { kind: 'strip', items: ['Live slots', 'Pay online or at the salon', 'WhatsApp reminders', 'Free cancellation up to 2 hours before'] },
        {
          kind: 'features',
          title: 'Our stylists',
          items: [
            { title: 'Meena', text: 'Colour specialist — balayage and global colour.' },
            { title: 'Arif', text: 'Cuts and styling for every hair type.' },
            { title: 'Sonal', text: 'Facials, skin treatments and bridal make-up.' },
          ],
        },
      ],
    },
    {
      id: 'services',
      label: 'Services',
      sections: [
        {
          kind: 'listings',
          title: 'Services',
          filters: ['Hair', 'Skin', 'Spa'],
          art: 'salon',
          cta: 'Book',
          ctaToast: 'Pick a slot for {title} — three stylists have time today.',
          items: [
            { id: 's1', title: 'Haircut & styling', place: '45 min · any stylist', price: '₹700', facts: 'Wash and blow-dry included', filter: 'Hair', tone: 'pink' },
            { id: 's2', title: 'Global hair colour', place: '2 hours · Meena', price: '₹3,200', facts: 'Patch test 48 hours before', filter: 'Hair', tone: 'fuchsia' },
            { id: 's3', title: 'Hydra facial', place: '60 min · Sonal', price: '₹2,500', facts: 'For all skin types', filter: 'Skin', tone: 'teal' },
            { id: 's4', title: 'Deep-tissue massage', place: '60 min', price: '₹2,200', facts: 'Couple rooms available', filter: 'Spa', tone: 'violet' },
            { id: 's5', title: 'Keratin treatment', place: '3 hours', price: '₹5,500', facts: 'Lasts up to 4 months', filter: 'Hair', tone: 'amber' },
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
          title: 'Ask us anything',
          text: 'Bridal packages, group bookings or a quick question — we reply on WhatsApp.',
          fields: ['Name', 'Phone', 'Service', 'Preferred day'],
          button: 'Send',
          success: 'Thanks — the front desk will reply on WhatsApp shortly.',
        },
      ],
    },
  ],
};

// ─── NGO donation website ───────────────────────────────────────────────
export const ngoSiteDemo: SiteSkin = {
  engine: 'site',
  address: 'https://yourfoundation.org',
  brand: 'Your Foundation',
  pages: [
    {
      id: 'home',
      label: 'Home',
      sections: [
        {
          kind: 'hero',
          eyebrow: 'Education for girls in rural Uttar Pradesh',
          title: 'Keep a girl in school this year.',
          text: '₹1,500 covers a year of books, uniform and transport for one girl. Every donor gets an 80G receipt and a yearly impact report.',
          cta: 'Donate now',
          cta2: 'See our work',
          art: 'cause',
        },
        { kind: 'strip', items: ['80G receipt by email', 'UPI, card or net banking', 'Audited accounts online', 'An impact report every year'] },
        { kind: 'steps', title: 'Where your money goes', items: ['Books and uniform', 'Transport to school', 'Remedial classes', 'A yearly report to you'] },
      ],
    },
    {
      id: 'campaigns',
      label: 'Campaigns',
      sections: [
        {
          kind: 'listings',
          title: 'Campaigns',
          filters: ['Education', 'Health', 'Relief'],
          art: 'cause',
          cta: 'Donate',
          ctaToast: 'Thank you for supporting “{title}” — your 80G receipt is emailed as soon as the payment clears.',
          items: [
            { id: 'c1', title: 'School kits for 500 girls', place: 'Barabanki · Education', price: '₹3.2 L of ₹5 L', facts: '214 donors · ends 30 Nov', filter: 'Education', tone: 'green' },
            { id: 'c2', title: 'Mobile health camp', place: 'Sitapur · Health', price: '₹1.1 L of ₹2 L', facts: '88 donors · ends 15 Dec', filter: 'Health', tone: 'teal' },
            { id: 'c3', title: 'Flood relief kits', place: 'Bahraich · Relief', price: '₹4.6 L of ₹6 L', facts: '512 donors · ongoing', filter: 'Relief', tone: 'sky' },
          ],
        },
      ],
    },
    {
      id: 'donate',
      label: 'Donate',
      sections: [
        {
          kind: 'form',
          title: 'Donate',
          text: 'Your PAN is needed for the 80G receipt.',
          fields: ['Name', 'Email', 'PAN', 'Amount (₹)'],
          button: 'Donate by UPI or card',
          success: 'Thank you! Your payment link is ready — the 80G receipt is emailed automatically once it’s paid.',
        },
      ],
    },
  ],
};

// ─── Job portal ─────────────────────────────────────────────────────────
export const jobPortalDemo: SiteSkin = {
  engine: 'site',
  address: 'https://yourjobs.in',
  brand: 'Your Jobs',
  pages: [
    {
      id: 'home',
      label: 'Home',
      sections: [
        {
          kind: 'hero',
          eyebrow: 'Jobs in Lucknow and Kanpur',
          title: 'Find work near you — apply in one tap.',
          text: 'Verified employers, a salary on every job, and alerts on WhatsApp.',
          cta: 'Find jobs',
          cta2: 'Post a job',
          art: 'job',
        },
        { kind: 'strip', items: ['Verified employers', 'Salary on every job', 'WhatsApp job alerts', 'Hindi and English'] },
      ],
    },
    {
      id: 'jobs',
      label: 'Jobs',
      sections: [
        {
          kind: 'listings',
          title: 'Jobs for you',
          filters: ['Sales', 'Operations', 'Tech'],
          art: 'job',
          cta: 'Apply',
          ctaToast: 'Applied to {title} — your profile went to the employer; updates will come on WhatsApp.',
          items: [
            { id: 'j1', title: 'Field sales executive', place: 'Sample Foods · Lucknow', price: '₹18–24k / month', facts: '1–3 years · two-wheeler needed', filter: 'Sales', tone: 'amber' },
            { id: 'j2', title: 'Inside sales, B2B software', place: 'Sample Infotech · Lucknow', price: '₹25–35k / month', facts: 'English and Hindi · CRM experience', filter: 'Sales', tone: 'sky' },
            { id: 'j3', title: 'Warehouse supervisor', place: 'Metro Logistics · Kanpur', price: '₹22–28k / month', facts: 'Night shifts on rotation', filter: 'Operations', tone: 'lime' },
            { id: 'j4', title: 'React developer', place: 'Sample Labs · remote', price: '₹6–9 L / year', facts: '2+ years · TypeScript', filter: 'Tech', tone: 'violet' },
            { id: 'j5', title: 'Store manager', place: 'Your Mart · Kanpur', price: '₹30–38k / month', facts: 'Retail experience · team of 12', filter: 'Operations', tone: 'teal' },
          ],
        },
      ],
    },
    {
      id: 'employers',
      label: 'Employers',
      sections: [
        { kind: 'steps', title: 'Hire in four steps', items: ['Post your job', 'Get matched CVs', 'Shortlist and call', 'Hire'] },
        {
          kind: 'form',
          title: 'Post a job',
          text: 'Jobs go live after a quick check of your company.',
          fields: ['Company', 'Role', 'Location', 'Salary range'],
          button: 'Post job',
          success: 'Job submitted — it goes live after a quick check, and matching candidates are alerted.',
        },
      ],
    },
  ],
};

// ─── News & magazine portal ─────────────────────────────────────────────
export const newsPortalDemo: SiteSkin = {
  engine: 'site',
  address: 'https://yourcitynews.in',
  brand: 'Your City News',
  pages: [
    {
      id: 'home',
      label: 'Home',
      sections: [
        {
          kind: 'hero',
          eyebrow: 'Explainers · updated this morning',
          title: 'How to pay property tax online, step by step.',
          text: 'Screenshots of each step, the documents you need, and what to do if the payment fails.',
          cta: 'Read the guide',
          cta2: 'Get the morning newsletter',
          art: 'news',
        },
        {
          kind: 'listings',
          title: 'Latest',
          filters: ['City', 'Money', 'Food'],
          art: 'news',
          cta: 'Read',
          ctaToast: 'Opening “{title}”.',
          items: [
            { id: 'a1', title: 'Five weekend walks in the old city', place: 'City · 6 min read', price: 'Today', facts: 'With a map and timings', filter: 'City', tone: 'amber' },
            { id: 'a2', title: 'Your home’s monsoon checklist', place: 'City · 3 min read', price: 'Today', facts: 'Drains, wiring and roofs', filter: 'City', tone: 'sky' },
            { id: 'a3', title: 'Opening a savings account online: what to keep ready', place: 'Money · 4 min read', price: 'Yesterday', facts: 'KYC documents explained', filter: 'Money', tone: 'green' },
            { id: 'a4', title: 'Where to eat kebabs near the old market', place: 'Food · 5 min read', price: 'Yesterday', facts: 'Eight places, with timings', filter: 'Food', tone: 'red' },
          ],
        },
      ],
    },
    {
      id: 'newsletter',
      label: 'Newsletter',
      sections: [
        { kind: 'strip', items: ['Every morning at 7', 'Five stories, five minutes', 'Hindi or English', 'Unsubscribe any time'] },
        {
          kind: 'form',
          title: 'The morning newsletter',
          text: 'The five stories that matter in your city, before breakfast.',
          fields: ['Name', 'Email', 'Language'],
          button: 'Subscribe',
          success: 'You’re subscribed — the first newsletter arrives tomorrow at 7 am.',
        },
      ],
    },
    {
      id: 'advertise',
      label: 'Advertise',
      sections: [
        {
          kind: 'features',
          title: 'Advertise with us',
          items: [
            { title: 'Local readers', text: 'Reach people in your city, by neighbourhood and interest.' },
            { title: 'Clear reports', text: 'Views and clicks for every campaign.' },
            { title: 'Labelled clearly', text: 'Sponsored content is always marked.' },
          ],
        },
        { kind: 'cta', title: 'Plan a campaign with our team.', button: 'Talk to us' },
      ],
    },
  ],
};

// ─── Event ticketing website ────────────────────────────────────────────
export const eventTicketsDemo: SiteSkin = {
  engine: 'site',
  address: 'https://yourevents.in/winter-music-night',
  brand: 'Your Events',
  pages: [
    {
      id: 'home',
      label: 'Event',
      sections: [
        {
          kind: 'hero',
          eyebrow: 'Sat 12 Dec · 6 pm · Sample Grounds, Lucknow',
          title: 'Winter Music Night',
          text: 'Six bands, food stalls and a bonfire. Your ticket arrives on WhatsApp with a QR code — skip the queue at the gate.',
          cta: 'Get tickets',
          cta2: 'See the line-up',
          art: 'ticket',
        },
        {
          kind: 'products',
          title: 'Tickets',
          items: [
            { id: 't1', name: 'Early bird', price: 799, tag: 'Ends Sunday', tone: 'amber' },
            { id: 't2', name: 'Regular', price: 1199, tone: 'sky' },
            { id: 't3', name: 'VIP — front zone & lounge', price: 2999, tag: 'Limited', tone: 'violet' },
            { id: 't4', name: 'Group of 4', price: 3999, tone: 'lime' },
          ],
        },
        { kind: 'strip', items: ['QR ticket on WhatsApp', 'Scanned at the gate', 'Refund if the event is cancelled', 'UPI or card'] },
      ],
    },
    {
      id: 'lineup',
      label: 'Line-up',
      sections: [
        { kind: 'steps', title: 'The evening', items: ['6 pm · gates open', '7 pm · first band', '9 pm · headliner', '11 pm · close'] },
        {
          kind: 'features',
          title: 'At the venue',
          items: [
            { title: 'Food stalls', text: 'Twelve local kitchens, cashless.' },
            { title: 'Parking', text: 'On site, with a QR pass for VIP.' },
            { title: 'Families', text: 'Children under 8 free with an adult.' },
          ],
        },
      ],
    },
    {
      id: 'groups',
      label: 'Groups',
      sections: [
        {
          kind: 'form',
          title: 'Group or company booking',
          text: 'Ten tickets or more? We’ll send one invoice and a link for each guest.',
          fields: ['Name', 'Company', 'Phone', 'Tickets needed'],
          button: 'Send request',
          success: 'Request sent — the organiser will reply with an invoice on WhatsApp.',
        },
      ],
    },
  ],
};
