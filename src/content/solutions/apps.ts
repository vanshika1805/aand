import type { CatalogueEntry } from './types';
import { appsLiveWave3 } from './live/apps-web-wave3';
import { appsLiveWave2 } from './live/apps-web-wave2';
import { appsLive } from './live/apps';

/** App development samples. Groups: Shopping & delivery · Bookings & mobility · Health & fitness · Education · Business & community. */

export const apps: CatalogueEntry[] = [
  ...appsLiveWave3,
  ...appsLiveWave2,
  ...appsLive,
  // ─── Live (full pages) ───────────────────────────────────────────
  {
    slug: 'd2c-shopping-app',
    status: 'live',
    demo: 'shop',
    name: 'D2C Shopping App',
    system: 'Shop',
    category: 'app',
    group: 'Shopping & delivery',
    kind: 'Mobile app',
    industries: ['retail'],
    audience: 'D2C brands & retail',
    pain: 'Shoppers fill their cart — then leave without paying.',
    title: 'A checkout people *actually finish.*',
    summary:
      'A shopping app prototype for a D2C brand: one-screen checkout, UPI first, COD confirmed by OTP and a free-delivery nudge that lifts the order value.',
    hero: 'Browse, add, pay — on one screen. UPI opens in a tap, cash-on-delivery is confirmed by OTP, and a progress bar shows how close the cart is to free delivery.',
    tone: 'rose',
    facts: [
      { value: '1', label: 'Screen checkout' },
      { value: 'UPI', label: 'First, COD second' },
      { value: 'OTP', label: 'COD confirmation' },
      { value: 'iOS + Android', label: 'One codebase' },
    ],
    scenario: [
      'A D2C snack brand sells on marketplaces and pays a large commission on every order. Its own website gets traffic, but the mobile checkout is five pages long and asks for an account first.',
      'Shoppers drop off between cart and payment, and many cash-on-delivery orders are refused at the door — paid for twice in shipping.',
    ],
    costs: [
      { title: 'Abandoned carts', text: 'Every extra step at checkout loses shoppers.' },
      { title: 'Returned COD orders', text: 'Unconfirmed orders come back with two-way shipping costs.' },
      { title: 'Small baskets', text: 'Shoppers stop at one item when nothing nudges them on.' },
      { title: 'Marketplace fees', text: 'Commission on every order that could have been direct.' },
    ],
    approach: [
      { title: 'One-screen checkout', text: 'Address, delivery and payment on a single screen, with the pincode checked as it is typed. No account needed to buy.' },
      { title: 'UPI first', text: 'UPI opens the shopper’s payment app in a tap; cards and wallets are one step away.' },
      { title: 'COD you can trust', text: 'Cash-on-delivery is confirmed with an OTP on WhatsApp, which filters out orders that would be refused.' },
      { title: 'Nudges that lift the basket', text: 'A free-delivery progress bar and “goes well with” suggestions, plus a WhatsApp reminder for carts left behind.' },
    ],
    beforeAfter: [
      { topic: 'Checkout', before: 'Five pages and an account', after: 'One screen, guest checkout' },
      { topic: 'Payment', before: 'Card form first', after: 'UPI in one tap' },
      { topic: 'Cash on delivery', before: 'Anyone, unconfirmed', after: 'Confirmed by OTP' },
      { topic: 'Left carts', before: 'Lost', after: 'WhatsApp reminder after 30 minutes' },
    ],
    modules: ['Catalogue & search', 'One-screen checkout', 'UPI, cards & COD with OTP', 'Offers & free-delivery nudge', 'Abandoned-cart reminders', 'Order tracking & returns'],
    flow: {
      inputs: ['Product catalogue', 'Shopper & pincode', 'Payment choice'],
      engine: ['Cart & offer rules', 'Payment gateway (UPI)', 'COD OTP check'],
      outputs: ['Confirmed order', 'Courier booking', 'WhatsApp updates & reminders'],
    },
    measures: [
      { title: 'Checkout completion', text: 'Share of carts that become paid orders.' },
      { title: 'Average order value', text: 'Basket size, before and after the nudges.' },
      { title: 'COD return rate', text: 'Cash orders refused at the door.' },
      { title: 'Repeat purchases', text: 'Customers who order again within 90 days.' },
    ],
    stack: ['React Native / Flutter', 'Next.js storefront', 'Node.js', 'Razorpay (UPI)', 'Shiprocket', 'WhatsApp Business API'],
    tryThis: [
      'Add two products and watch the free-delivery bar fill.',
      'Open the cart and choose cash on delivery — see the OTP step.',
      'Place the order to see tracking.',
    ],
    services: ['app-development', 'web-development'],
    keyword: 'ecommerce app development',
    question: 'What is a D2C shopping app?',
    seoTitle: 'D2C Shopping App Development — Live Demo',
    answer:
      'A D2C shopping app lets a brand sell straight to customers on their phones instead of through marketplaces. Ours puts address, delivery and payment on one screen, opens UPI in a tap, confirms cash-on-delivery orders by OTP and nudges shoppers towards free delivery to lift the order value.',
    result: {
      label: 'Checkout',
      before: '5 pages and an account',
      after: '1 screen, guest checkout',
      basis: 'fact',
      how: 'The demo checkout puts address, delivery and payment on a single screen with no sign-up.',
    },
    customise: {
      core: ['Catalogue & search', 'One-screen checkout', 'UPI, cards & COD', 'Order tracking'],
      addOns: ['COD OTP confirmation', 'Free-delivery nudge & cross-sell', 'Abandoned-cart WhatsApp reminders', 'Subscriptions', 'Loyalty points', 'Reviews & ratings', 'Referral codes'],
      integrations: ['Razorpay / Cashfree', 'Shiprocket / Delhivery', 'WhatsApp Business API', 'Shopify or WooCommerce catalogue', 'Google Analytics 4', 'Meta pixel'],
      typical: ['Your brand look and product photos', 'Pincode-based delivery rules', 'Combo and bundle offers', 'Hindi or a regional language', 'A seller panel for a marketplace later'],
    },
    faqs: [
      { q: 'Should a D2C brand build an app or a website first?', a: 'Most brands start with a fast mobile website and add an app when repeat customers justify it. Both can share one catalogue and order system, so nothing is built twice.' },
      { q: 'Why confirm cash-on-delivery orders by OTP?', a: 'An OTP on WhatsApp confirms that the shopper really placed the order, which filters out many orders that would be refused at the door and shipped both ways.' },
      { q: 'Can the app use our Shopify catalogue?', a: 'Yes. The app can read products, stock and orders from Shopify or WooCommerce, or run on its own back-end if you are moving off them.' },
      { q: 'Do you build for both Android and iOS?', a: 'Yes, from one codebase with React Native or Flutter, published on the Play Store and the App Store under your own account.' },
      { q: 'How do abandoned-cart reminders work?', a: 'If a shopper leaves items in the cart, an approved WhatsApp template reminds them after a delay you choose, with a link straight back to the cart.' },
    ],
    updated: '2026-10-15',
  },
  {
    slug: 'clinic-appointment-queue-app',
    status: 'live',
    demo: 'clinic',
    name: 'Clinic Appointments & Live Queue',
    system: 'OPD',
    category: 'app',
    group: 'Health & fitness',
    kind: 'Mobile app',
    industries: ['healthcare'],
    audience: 'Clinics, diagnostics & hospitals',
    pain: 'Our waiting room is always packed — and patients still miss their turn.',
    title: 'Wait at home, *not in the waiting room.*',
    summary:
      'A clinic app: patients book a token, follow the live queue on their phone and get a WhatsApp alert near their turn; reception runs it from one screen.',
    hero: 'Patients book a token, watch the queue move on their phone and leave home when the app says so. Reception moves the queue with one tap.',
    tone: 'teal',
    facts: [
      { value: 'Live', label: 'Queue on the patient’s phone' },
      { value: 'ETA', label: 'From real consult times' },
      { value: '1-tap', label: 'Reception console' },
      { value: 'WhatsApp', label: 'Turn alerts' },
    ],
    scenario: [
      'A multi-doctor clinic books by phone and a paper register, and takes walk-ins on top. Patients arrive at 10 for a 1 pm turn because they don’t know how the queue is moving.',
      'Reception spends the day answering “how long?”, the waiting room overflows, and patients who step out miss their turn.',
    ],
    costs: [
      { title: 'Crowded waiting rooms', text: 'Uncomfortable for patients, risky for infections.' },
      { title: 'Busy reception', text: 'Phones ring all day with the same question.' },
      { title: 'No-shows', text: 'Empty slots that nobody else could book.' },
      { title: 'Missed turns', text: 'Patients who step out lose their place.' },
    ],
    approach: [
      { title: 'Book a token anywhere', text: 'Patients choose a doctor and a time window in the app or on WhatsApp; walk-ins get a token at the desk.' },
      { title: 'A queue you can see', text: 'The app shows the token being served, people ahead and an estimated time based on the doctor’s average consult length.' },
      { title: 'Leave when it says so', text: 'An alert goes out when the patient is a few tokens away, so they arrive just in time.' },
      { title: 'One-tap reception', text: 'Reception marks arrived, in consultation and done; no-shows are skipped and their slot released.' },
    ],
    beforeAfter: [
      { topic: 'Booking', before: 'Phone call and a paper register', after: 'App or WhatsApp, any time' },
      { topic: '“How long?”', before: 'Asked at the desk all day', after: 'Live on the patient’s phone' },
      { topic: 'Arriving', before: 'Hours early, just in case', after: 'When the alert says “leave now”' },
      { topic: 'No-shows', before: 'Gaps in the day', after: 'Skipped automatically, slot released' },
    ],
    modules: ['Online booking & tokens', 'Live queue & ETA', 'WhatsApp alerts', 'Reception console', 'No-show handling', 'Prescriptions & follow-ups'],
    flow: {
      inputs: ['Bookings (app, WhatsApp, desk)', 'Doctor schedules', 'Reception taps'],
      engine: ['Token queue', 'ETA from consult times', 'Alert rules'],
      outputs: ['Live queue on phones', '“Leave now” alerts', 'Daily OPD report'],
    },
    measures: [
      { title: 'Time in the waiting room', text: 'From arrival to consultation.' },
      { title: 'No-show rate', text: 'Booked tokens that never arrive.' },
      { title: 'Calls to reception', text: 'Phone enquiries per day.' },
      { title: 'Patients per doctor', text: 'Consultations per session.' },
    ],
    stack: ['Flutter / React Native', 'Node.js', 'PostgreSQL', 'WebSockets', 'WhatsApp Business API'],
    tryThis: [
      'Book a token with any doctor and time slot.',
      'Use the reception console to call the next patient — the ETA updates.',
      'Keep going until the “leave now” alert appears.',
    ],
    services: ['app-development', 'software-solutions'],
    keyword: 'clinic appointment app',
    question: 'What is a clinic appointment and queue app?',
    seoTitle: 'Clinic Appointment & Live Queue App — Live Demo',
    answer:
      'A clinic appointment and queue app lets patients book a token on their phone or on WhatsApp, follow the live queue with an estimated time and get an alert when their turn is near. Reception moves the queue with one tap, and no-shows are skipped automatically.',
    result: {
      label: 'Moving the queue at reception',
      before: 'Calls and a paper register',
      after: '1 tap per patient',
      basis: 'steps',
      how: 'Counted on the demo: reception marks arrived, in consultation and done with one tap each.',
    },
    calculator: { task: '“how long?” phone call', per: 'day', defaultVolume: 40, defaultMinutesNow: 2, minutesWithSystem: 0.3 },
    customise: {
      core: ['Online booking & tokens', 'Live queue & ETA', 'Reception console', 'WhatsApp alerts'],
      addOns: ['Several doctors & branches', 'Online payment', 'E-prescriptions', 'Follow-up reminders', 'Patient records', 'Lab report delivery'],
      integrations: ['WhatsApp Business API', 'Razorpay', 'ABHA (ABDM) health ID', 'Google Calendar', 'SMS gateway'],
      typical: ['Your doctors’ session timings', 'Walk-in versus booked rules', 'A token screen for the waiting room', 'Hindi patient messages', 'Separate queues per department'],
    },
    faqs: [
      { q: 'How is the waiting time estimated?', a: 'From the doctor’s average consultation time and the number of patients ahead, updated every time reception moves the queue.' },
      { q: 'Can patients book on WhatsApp instead of an app?', a: 'Yes. Booking, the token and the turn alerts can all run on WhatsApp, so patients don’t have to install anything.' },
      { q: 'What happens if a patient doesn’t turn up?', a: 'Reception skips a no-show in one tap; the queue moves on and the slot can be given to someone else.' },
      { q: 'Does it work for several doctors and branches?', a: 'Yes. Each doctor and branch has its own queue, and the reception console can show all of them at once.' },
      { q: 'Can it link to ABHA health IDs?', a: 'A custom build can integrate with the Ayushman Bharat Digital Mission so records link to a patient’s ABHA number, subject to ABDM certification.' },
    ],
    posts: ['how-to-choose-hospital-management-software'],
    updated: '2026-10-15',
  },
  // ─── Shopping & delivery ────────────────────────────────────────


  // ─── Health & fitness ───────────────────────────────────────────


  // ─── Business & community ───────────────────────────────────────
];
