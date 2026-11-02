/**
 * Sample data for the wave-2 app and website demos (D-053, D-054). Placeholder brands; prices inside the
 * demos are sample data for an imaginary business, not our prices (D-043).
 */
import type { AppSkin, SiteSkin } from '../skins';

// ─── Grocery delivery app ───────────────────────────────────────────────
export const groceryDemo: AppSkin = {
  engine: 'app',
  app: 'Your Grocery',
  promo: { title: 'Free delivery above ₹399', text: 'On every order this week' },
  list: {
    title: 'Quick picks',
    hint: 'From your nearest store · 20–30 min',
    multi: true,
    items: [
      { id: 'atta', name: 'Whole-wheat atta, 5 kg', sub: 'Chakki-fresh', price: 265, tag: 'Bestseller', tone: 'amber' },
      { id: 'milk', name: 'Toned milk, 1 L', sub: 'Delivered chilled', price: 58, tag: 'Fresh today', tone: 'sky' },
      { id: 'onion', name: 'Onions, 1 kg', sub: 'Hand-picked', price: 42, tone: 'rose' },
      { id: 'rice', name: 'Basmati rice, 1 kg', sub: 'Long grain', price: 139, tone: 'yellow' },
      { id: 'banana', name: 'Bananas, 6', sub: 'Robusta', price: 48, tone: 'lime' },
      { id: 'butter', name: 'Butter, 100 g', sub: 'Salted', price: 58, tone: 'orange' },
    ],
  },
  slots: { title: 'When should we deliver?', options: ['Now · 20–30 min', 'Today, 6–8 pm', 'Today, 8–10 pm', 'Tomorrow, 7–9 am'] },
  checkout: {
    title: 'Your basket',
    fees: [
      { label: 'Delivery', amount: 25 },
      { label: 'Handling', amount: 5 },
    ],
    pay: ['UPI', 'Card', 'Cash on delivery'],
  },
  track: {
    title: 'Order #G-4410 · live',
    steps: [
      { label: 'Order placed — the store is notified', partner: '' },
      { label: 'Neha is picking your items', partner: 'Accept & start picking' },
      { label: 'Packed — rider Vikas is collecting it', partner: 'All packed — hand to rider' },
      { label: 'On the way · about 8 min', partner: 'Picked up — start trip' },
      { label: 'Delivered — enjoy!', partner: 'Delivered (OTP checked)' },
    ],
  },
  partner: { title: 'Store & rider app', name: 'Picker: Neha · Rider: Vikas', detail: 'Aliganj store', stats: [{ label: 'Orders packed today', value: '64' }, { label: 'Riders out', value: '5' }] },
  finish: {
    title: 'Delivered',
    lines: ['Bill with item-wise GST sent on WhatsApp', 'Substitutes only with your OK — none needed today', 'Your usual list saved for one-tap reordering'],
    button: 'Reorder your list',
  },
};

// ─── Taxi booking app ───────────────────────────────────────────────────
export const taxiDemo: AppSkin = {
  engine: 'app',
  app: 'Your Cabs',
  promo: { title: 'Airport rides at a fixed fare', text: 'No surge · book up to 7 days ahead' },
  list: {
    title: 'Choose a ride',
    hint: 'Charbagh station → Gomti Nagar · 11 km',
    multi: false,
    items: [
      { id: 'auto', name: 'Auto', sub: '3 seats · 4 min away', price: 160, tone: 'yellow' },
      { id: 'mini', name: 'Mini', sub: '4 seats · AC · 3 min away', price: 220, tag: 'Fastest', tone: 'sky' },
      { id: 'sedan', name: 'Sedan', sub: '4 seats · more boot space', price: 265, tone: 'indigo' },
      { id: 'suv', name: 'SUV', sub: '6 seats · 7 min away', price: 340, tone: 'emerald' },
      { id: 'rental', name: 'Rental, 4 hours', sub: '40 km included', price: 1199, tone: 'violet' },
    ],
  },
  slots: { title: 'When?', options: ['Now', 'In 15 minutes', 'In 30 minutes', 'Tomorrow, 6:00 am'] },
  checkout: {
    title: 'Confirm your ride',
    fees: [{ label: 'Booking fee', amount: 10 }],
    pay: ['UPI', 'Cash', 'Wallet'],
  },
  track: {
    title: 'Ride #R-9082 · live',
    steps: [
      { label: 'Finding a driver near you', partner: '' },
      { label: 'Arjun accepted · UP32 •• 7781 · 3 min away', partner: 'Accept ride' },
      { label: 'Arjun has arrived — share OTP 4821', partner: 'Arrived at pickup' },
      { label: 'On the trip · arriving in 24 min · shared with family', partner: 'Start trip (OTP 4821)' },
      { label: 'Trip ended — pay and rate', partner: 'End trip' },
    ],
  },
  partner: { title: 'Driver app', name: 'Driver: Arjun S.', detail: 'UP32 •• 7781 · documents verified', stats: [{ label: 'Trips today', value: '9' }, { label: 'Earned today', value: '₹2,140' }] },
  finish: {
    title: 'Trip complete',
    lines: ['Fare, route map and invoice sent on WhatsApp', 'SOS and live trip sharing were on for the whole ride', 'Rate Arjun and save this place as “Home”'],
    button: 'Book another ride',
  },
};

// ─── School parent app ──────────────────────────────────────────────────
export const schoolParentDemo: AppSkin = {
  engine: 'app',
  app: 'Your School',
  promo: { title: 'Parent–teacher meeting on Saturday', text: 'Book your 10-minute slot in the app' },
  list: {
    title: 'Fees due',
    hint: 'Aarav · Class 6 B · Term 2',
    multi: false,
    items: [
      { id: 'term', name: 'Tuition fee — Term 2', sub: 'Due 10 November', price: 18500, tag: 'Due soon', tone: 'indigo' },
      { id: 'bus', name: 'Transport — Oct to Dec', sub: 'Route 7 · Aliganj', price: 4200, tone: 'amber' },
      { id: 'activity', name: 'Annual activity fee', sub: 'Sports, arts & trips', price: 2000, tone: 'emerald' },
      { id: 'all', name: 'Everything due', sub: 'Tuition, transport & activity', price: 24700, tone: 'violet' },
    ],
  },
  checkout: {
    title: 'Pay school fees',
    fees: [{ label: 'Convenience fee (UPI)', amount: 0 }],
    pay: ['UPI', 'Net banking', 'Card'],
  },
  track: {
    title: 'Payment #FEE-22101',
    steps: [
      { label: 'Paid — the bank confirmed it', partner: '' },
      { label: 'Receipt 22101 issued by the school office', partner: 'Issue receipt' },
      { label: 'Ledger updated — Aarav has no dues', partner: 'Post to the fee ledger' },
      { label: 'Class teacher told: fees clear', partner: 'Notify the class teacher' },
    ],
  },
  partner: { title: 'School office app', name: 'Accounts: Mrs Sharma', detail: 'Fee desk · receipts & passes', stats: [{ label: 'Fees received today', value: '₹3.4 L' }, { label: 'Receipts issued', value: '41' }] },
  finish: {
    title: 'All fees paid',
    lines: ['Receipt saved in the app and sent on WhatsApp', 'Today: Aarav present — 8:02 am, bus 7', 'Homework: Maths ex. 4.2; English essay due Friday', 'Notice: parent–teacher meeting Saturday, 10 am — book a slot'],
    button: 'Back to home',
  },
};

// ─── Field sales tracking app ───────────────────────────────────────────
export const fieldSalesDemo: AppSkin = {
  engine: 'app',
  app: 'Your Sales',
  promo: { title: 'This month: atta 10+1', text: 'Show the scheme at every shop on your beat' },
  list: {
    title: 'Order at Gupta Kirana',
    hint: 'Beat: Aliganj · visit 4 of 12 · checked in 9 m away',
    multi: true,
    items: [
      { id: 'atta', name: 'Atta 10 kg', sub: 'Last order: 6 · scheme 10+1', price: 412, tag: 'Scheme', tone: 'amber' },
      { id: 'oil', name: 'Mustard oil 1 L', sub: 'Last order: 24', price: 168, tone: 'yellow' },
      { id: 'rice', name: 'Basmati 5 kg', sub: 'Last order: 4', price: 610, tone: 'lime' },
      { id: 'tea', name: 'Tea 500 g', sub: 'New launch · show the retailer', price: 245, tag: 'New', tone: 'emerald' },
      { id: 'salt', name: 'Iodised salt 1 kg', sub: 'Last order: 30', price: 26, tone: 'sky' },
    ],
  },
  slots: { title: 'Delivery', options: ['Tomorrow, morning van', 'Tomorrow, evening van', 'Day after tomorrow'] },
  checkout: {
    title: 'Order summary · ₹38,000 credit left',
    fees: [],
    pay: ['On credit', 'UPI now', 'Cheque'],
    confirm: 'Place order',
  },
  track: {
    title: 'Order SO-1188',
    steps: [
      { label: 'Order sent to the distributor', partner: '' },
      { label: 'Approved — within the credit limit', partner: 'Approve order' },
      { label: 'Invoice and pick list ready', partner: 'Create invoice' },
      { label: 'Loaded on van 2', partner: 'Load on van' },
      { label: 'Delivered — the retailer signed', partner: 'Delivered (signature taken)' },
    ],
  },
  partner: { title: 'Distributor app', name: 'Sharma Distributors', detail: 'Aliganj · van 2', stats: [{ label: 'Orders today', value: '26' }, { label: 'Value today', value: '₹4.8 L' }] },
  finish: {
    title: 'Visit done',
    lines: ['Order and a shelf photo saved against the visit', 'Next: Balaji Traders, 350 m away', 'Today so far: 4 visits · 3 orders · ₹1.36 L booked'],
    button: 'Next visit',
  },
};

// ─── E-learning app ─────────────────────────────────────────────────────
export const elearningDemo: AppSkin = {
  engine: 'app',
  app: 'Your Academy',
  promo: { title: 'New batch starts Monday', text: 'Spoken English · 3 seats left' },
  list: {
    title: 'Courses',
    hint: 'Live classes + recordings · Hindi & English',
    multi: false,
    items: [
      { id: 'english', name: 'Spoken English — 8 weeks', sub: 'Live · 3 classes a week', price: 2999, tag: 'Bestseller', tone: 'sky' },
      { id: 'maths10', name: 'Class 10 Maths — full year', sub: 'CBSE · live + recorded', price: 4999, tone: 'indigo' },
      { id: 'python', name: 'Python for beginners', sub: '6 weeks · projects', price: 3499, tone: 'emerald' },
      { id: 'excel', name: 'Excel for office work', sub: '4 weeks · certificate', price: 1499, tone: 'lime' },
      { id: 'gk', name: 'Government exam GK', sub: 'Daily quizzes · Hindi', price: 1999, tone: 'orange' },
    ],
  },
  slots: { title: 'Choose a batch', options: ['Mon, Wed, Fri · 7 pm', 'Tue, Thu · 8 pm', 'Weekends · 10 am', 'Self-paced (recordings)'] },
  checkout: {
    title: 'Enrol',
    fees: [],
    pay: ['UPI', 'Card', 'EMI'],
  },
  track: {
    title: 'Enrolment #EN-3307',
    steps: [
      { label: 'Enrolled — welcome pack sent', partner: '' },
      { label: 'Added to the batch by Ms Iyer', partner: 'Add to batch' },
      { label: 'Live class started — join link sent', partner: 'Start live class' },
      { label: 'Quiz posted after class', partner: 'Post quiz' },
      { label: 'Recording and notes uploaded', partner: 'Upload recording' },
    ],
  },
  partner: { title: 'Teacher app', name: 'Teacher: Ms Iyer', detail: 'Batch of 32 · Hindi & English', stats: [{ label: 'Classes today', value: '4' }, { label: 'Students live now', value: '58' }] },
  finish: {
    title: 'First class done',
    lines: ['Recording and notes saved in your library', 'Quiz: 8 of 10 — course progress 6%', 'A doubt? Ask in the batch chat or book a 10-minute call'],
    button: 'Go to my courses',
  },
};

// ─── Landing page ───────────────────────────────────────────────────────
export const landingPageDemo: SiteSkin = {
  engine: 'site',
  address: 'https://learn.yourbrand.in/data-analytics',
  brand: 'Your Academy',
  pages: [
    {
      id: 'home',
      label: 'Course',
      sections: [
        {
          kind: 'hero',
          eyebrow: 'Weekend batch · starts 15 November',
          title: 'Job-ready in data analytics in 12 weekends.',
          text: 'Excel, SQL, Power BI and Python — live classes on Saturdays and Sundays, six real projects and help with placements.',
          cta: 'Reserve a seat',
          cta2: 'Download the syllabus',
          art: 'chart',
        },
        { kind: 'strip', items: ['Live on weekends', '6 real projects', 'Placement help', 'EMI available'] },
        {
          kind: 'features',
          title: 'What you’ll be able to do',
          items: [
            { title: 'Clean and query data', text: 'Excel and SQL on real sales and HR datasets.' },
            { title: 'Build dashboards', text: 'Power BI reports a manager can actually use.' },
            { title: 'Automate with Python', text: 'Pandas basics to stop repeating the same work.' },
          ],
        },
        { kind: 'steps', title: 'How it works', items: ['Free counselling call', 'Reserve your seat', 'Learn on weekends', 'Build your portfolio'] },
        { kind: 'cta', title: '18 of 40 seats left in the November batch.', button: 'Reserve a seat' },
      ],
    },
    {
      id: 'reserve',
      label: 'Reserve',
      sections: [
        {
          kind: 'form',
          title: 'Reserve a seat',
          text: 'Leave your number — a counsellor calls within two hours.',
          fields: ['Name', 'Phone', 'Email', 'Current role'],
          button: 'Call me back',
          success: 'You’re in the CRM, the counsellor is notified, and a WhatsApp confirmation is on its way.',
        },
      ],
    },
  ],
};

// ─── School & college website ───────────────────────────────────────────
export const schoolSiteDemo: SiteSkin = {
  engine: 'site',
  address: 'https://yourschool.edu.in',
  brand: 'Your School',
  pages: [
    {
      id: 'home',
      label: 'Home',
      sections: [
        {
          kind: 'hero',
          eyebrow: 'CBSE · Nursery to Class 12 · Lucknow',
          title: 'A school where every child is known by name.',
          text: 'Small classes, strong academics, sport and the arts. Admissions for 2027-28 are open.',
          cta: 'Apply for admission',
          cta2: 'Book a campus visit',
          art: 'school',
        },
        { kind: 'strip', items: ['Affiliation details on the page', 'Transport on 14 routes', 'Smart classrooms', 'Day boarding'] },
        {
          kind: 'features',
          title: 'Why parents choose us',
          items: [
            { title: 'Academics', text: 'Class sizes under 30, with remedial and enrichment groups.' },
            { title: 'Sport & arts', text: 'Football, swimming, music and theatre in the timetable.' },
            { title: 'Safety', text: 'CCTV, GPS on every bus and RFID attendance at the gate.' },
          ],
        },
      ],
    },
    {
      id: 'admissions',
      label: 'Admissions',
      sections: [
        { kind: 'steps', title: 'Admission in four steps', items: ['Apply online', 'Interaction & assessment', 'Offer & fee payment', 'Welcome day'] },
        {
          kind: 'form',
          title: 'Admission enquiry',
          text: 'Tell us about your child — the admissions office calls within a working day.',
          fields: ['Parent’s name', 'Phone', 'Child’s name', 'Class applying for'],
          button: 'Send enquiry',
          success: 'Enquiry received — the prospectus is on WhatsApp and the admissions office will call you.',
        },
      ],
    },
    {
      id: 'notices',
      label: 'Notices',
      sections: [
        {
          kind: 'listings',
          title: 'Notices & events',
          filters: ['Circulars', 'Events', 'Results'],
          art: 'notice',
          cta: 'Read',
          ctaToast: '“{title}” opened — parents also get it in the school app.',
          items: [
            { id: 'n1', title: 'Parent–teacher meeting, Classes 6–8', place: 'Circular · 28 Oct', price: 'Sat 7 Nov', facts: '10 am–1 pm · book a slot in the app', filter: 'Circulars', tone: 'indigo' },
            { id: 'n2', title: 'Annual sports day', place: 'Event · all classes', price: 'Fri 20 Nov', facts: 'Parents welcome from 9 am', filter: 'Events', tone: 'emerald' },
            { id: 'n3', title: 'Half-yearly results', place: 'Results · Classes 9–12', price: 'Out now', facts: 'Report cards in the parent app', filter: 'Results', tone: 'amber' },
            { id: 'n4', title: 'Winter uniform from 15 November', place: 'Circular · all classes', price: '15 Nov', facts: 'Uniform shop open on Saturdays', filter: 'Circulars', tone: 'sky' },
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
          title: 'Contact the school',
          text: 'Questions about admissions, transport or fees — we reply the same day.',
          fields: ['Name', 'Phone', 'Your question'],
          button: 'Send',
          success: 'Message sent to the school office — you’ll get a reply on WhatsApp today.',
        },
      ],
    },
  ],
};

// ─── Hospital & clinic website ──────────────────────────────────────────
export const hospitalSiteDemo: SiteSkin = {
  engine: 'site',
  address: 'https://yourhospital.in',
  brand: 'Your Hospital',
  pages: [
    {
      id: 'home',
      label: 'Home',
      sections: [
        {
          kind: 'hero',
          eyebrow: 'Multi-speciality · 24×7 emergency · Lucknow',
          title: 'Book the right doctor in two taps.',
          text: 'Find a specialist, see their OPD days and get a token on WhatsApp — reports and prescriptions come to your phone too.',
          cta: 'Book an appointment',
          cta2: 'Emergency: call now',
          art: 'hospital',
        },
        { kind: 'strip', items: ['24×7 emergency & pharmacy', 'Cashless with major insurers', 'Reports on WhatsApp', 'Accreditations listed on the page'] },
        { kind: 'steps', title: 'Your visit', items: ['Book online', 'Token on WhatsApp', 'See the doctor', 'Reports & prescription on your phone'] },
      ],
    },
    {
      id: 'doctors',
      label: 'Doctors',
      sections: [
        {
          kind: 'listings',
          title: 'Find a doctor',
          filters: ['Cardiology', 'Orthopaedics', 'Paediatrics', 'Gynaecology'],
          art: 'doctor',
          cta: 'Book',
          ctaToast: 'Appointment request with {title} sent — confirmation and token number on WhatsApp.',
          items: [
            { id: 'd1', title: 'Dr A. Rao', place: 'Cardiology · 18 years', price: 'Mon, Wed, Fri', facts: '10 am–2 pm · Hindi, English, Telugu', filter: 'Cardiology', tone: 'rose' },
            { id: 'd2', title: 'Dr S. Kapoor', place: 'Orthopaedics · joint replacement', price: 'Tue–Sat', facts: '11 am–3 pm · Hindi, English', filter: 'Orthopaedics', tone: 'sky' },
            { id: 'd3', title: 'Dr N. Iyer', place: 'Paediatrics · 12 years', price: 'Mon–Sat', facts: '9 am–1 pm · English, Tamil', filter: 'Paediatrics', tone: 'lime' },
            { id: 'd4', title: 'Dr R. Mehta', place: 'Gynaecology & obstetrics', price: 'Mon–Fri', facts: '4–8 pm · Hindi, English', filter: 'Gynaecology', tone: 'pink' },
            { id: 'd5', title: 'Dr P. Das', place: 'Cardiology · interventional', price: 'Tue, Thu, Sat', facts: '5–8 pm · Hindi, Bengali', filter: 'Cardiology', tone: 'red' },
          ],
        },
      ],
    },
    {
      id: 'services',
      label: 'Departments',
      sections: [
        {
          kind: 'features',
          title: 'Departments',
          items: [
            { title: 'Emergency & critical care', text: 'Round-the-clock emergency, ICU and ambulance.' },
            { title: 'Diagnostics', text: 'Pathology, X-ray, ultrasound and CT under one roof.' },
            { title: 'Health check-ups', text: 'Packages for every age, with a doctor’s review.' },
          ],
        },
        { kind: 'cta', title: 'Not sure which doctor to see?', button: 'Ask the help desk' },
      ],
    },
    {
      id: 'contact',
      label: 'Contact',
      sections: [
        {
          kind: 'form',
          title: 'Request a call back',
          text: 'Tell us what you need — the help desk calls back within 30 minutes during OPD hours.',
          fields: ['Name', 'Phone', 'Department', 'Preferred day'],
          button: 'Request call back',
          success: 'Request sent — the help desk is notified and will call you back.',
        },
      ],
    },
  ],
};

// ─── Hotel booking website ──────────────────────────────────────────────
export const hotelSiteDemo: SiteSkin = {
  engine: 'site',
  address: 'https://yourhotel.in',
  brand: 'Your Hotel',
  pages: [
    {
      id: 'home',
      label: 'Home',
      sections: [
        {
          kind: 'hero',
          eyebrow: 'Boutique stay · 5 minutes from the ghats · Varanasi',
          title: 'Wake up to the Ganga. Book direct for the best rate.',
          text: 'Twenty-four rooms, a rooftop café and sunrise boat rides. Book on our website and breakfast and late check-out are included.',
          cta: 'Check availability',
          cta2: 'See rooms',
          art: 'hotel',
        },
        { kind: 'strip', items: ['Best rate when you book direct', 'Free cancellation up to 48 hours', 'Pay online or at the hotel', 'Airport and station pick-up'] },
        {
          kind: 'features',
          title: 'Why guests book direct',
          items: [
            { title: 'Breakfast included', text: 'On every direct booking, served on the rooftop.' },
            { title: 'Late check-out', text: 'Until 1 pm, when the room is free.' },
            { title: 'Talk to us', text: 'Questions answered on WhatsApp by the front desk.' },
          ],
        },
      ],
    },
    {
      id: 'rooms',
      label: 'Rooms',
      sections: [
        {
          kind: 'listings',
          title: 'Rooms & suites',
          filters: ['Deluxe', 'Suite', 'Family'],
          art: 'hotel',
          cta: 'Check dates',
          ctaToast: 'Your dates are available for {title} — book direct and breakfast is included.',
          items: [
            { id: 'r1', title: 'Deluxe, river view', place: '2 guests · 220 sq ft', price: '₹4,200 / night', facts: 'Balcony facing the river', filter: 'Deluxe', tone: 'sky' },
            { id: 'r2', title: 'Deluxe, city side', place: '2 guests · 200 sq ft', price: '₹3,400 / night', facts: 'Quiet side · work desk', filter: 'Deluxe', tone: 'teal' },
            { id: 'r3', title: 'Heritage suite', place: '2 guests · 380 sq ft', price: '₹7,800 / night', facts: 'Sitting room · river view · bathtub', filter: 'Suite', tone: 'amber' },
            { id: 'r4', title: 'Family room', place: '4 guests · 340 sq ft', price: '₹5,600 / night', facts: 'Two queen beds · extra bed on request', filter: 'Family', tone: 'emerald' },
          ],
        },
      ],
    },
    {
      id: 'experiences',
      label: 'Experiences',
      sections: [
        { kind: 'steps', title: 'A day with us', items: ['Sunrise boat ride', 'Breakfast on the rooftop', 'Walk through the old city', 'Evening aarti at the ghat'] },
        { kind: 'cta', title: 'Add a boat ride or a guided walk to your stay.', button: 'Plan my stay' },
      ],
    },
    {
      id: 'contact',
      label: 'Contact',
      sections: [
        {
          kind: 'form',
          title: 'Ask us anything',
          text: 'Dates, rooms, pick-ups or special requests — the front desk replies on WhatsApp.',
          fields: ['Name', 'Phone', 'Dates', 'Guests'],
          button: 'Send',
          success: 'Thanks — the front desk has your message and will reply on WhatsApp.',
        },
      ],
    },
  ],
};
