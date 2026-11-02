/**
 * Sample data for the wave-3 AI demos (D-053, D-054). Scripted: the replies, scores and pictures are
 * written for the demo, not produced by a live model. Placeholder names and brands; amounts are sample data.
 */
import type { ChatSkin, ExtractSkin, GenerateSkin, StudioSkin, VisionSkin, WorkspaceSkin } from '../skins';

const tile = (id: string, label: string, state: string, sub?: string) => ({ id, label, state, sub });

// ─── AI shopping assistant ──────────────────────────────────────────────
export const shoppingAssistantDemo: ChatSkin = {
  engine: 'chat',
  mode: 'widget',
  address: 'yoursports.in/running-shoes',
  assistant: 'Shoe advisor',
  site: {
    brand: 'Your Sports',
    title: 'Running shoes for every stride.',
    text: 'Road, trail and gym shoes — free size exchanges within 15 days.',
    cta: 'Shop now',
  },
  captureLabel: 'Added to the cart',
  greeting: 'Hi! Not sure which shoe? Tell me **where you run and how often**, and I’ll suggest two from our range — with reasons.',
  start: ['Help me choose a running shoe', 'Which shoe for flat feet?', 'Something for the gym', 'What is your return policy?'],
  intents: [
    {
      id: 'size',
      match: '\\buk ?\\d+|size \\d+',
      confidence: 0.96,
      steps: [
        { icon: 'tool', text: 'inventory.check("stride-support-2", "UK 9") → 6 in stock' },
        { icon: 'tool', text: 'cart.add("stride-support-2", "UK 9")' },
      ],
      reply: 'Done — **Stride Support 2, UK 9** is in your cart. If the size doesn’t fit, exchanges are free within 15 days.',
      capture: [
        { label: 'Shoe', value: 'Stride Support 2' },
        { label: 'Size', value: 'UK 9' },
        { label: 'Price', value: '₹4,299' },
        { label: 'Why', value: 'Arch support for flat feet on the road' },
      ],
      quick: ['What is your return policy?'],
    },
    {
      id: 'compare',
      match: 'compare|difference|\\bvs\\b|which one|better',
      confidence: 0.9,
      steps: [{ icon: 'source', text: 'Product specs · stability and cushioning' }],
      reply: '**Stride Support 2** is firmer, with support that stops the foot rolling in — best for flat feet and longer runs. **Cloud Daily** is lighter and softer, for short, easy runs. For road running with flat feet, I’d pick **Stride Support 2**.',
      quick: ['UK 9', 'UK 10'],
    },
    {
      id: 'flat_feet',
      match: 'flat|arch|overpronat|knee|rolls? in',
      confidence: 0.92,
      steps: [
        { icon: 'intent', text: 'Needs: stability · road · regular runs' },
        { icon: 'tool', text: 'catalogue.search({ type: "stability", surface: "road" })' },
        { icon: 'source', text: 'Reviews from flat-footed runners · 412' },
      ],
      reply: 'For flat feet on the road, I’d suggest **Stride Support 2** (₹4,299) — firm arch support and a durable sole — or **Cloud Daily** (₹3,599), softer and lighter with mild support. What’s your usual size?',
      quick: ['UK 9', 'Compare the two'],
    },
    {
      id: 'gym',
      match: 'gym|treadmill|indoor|weights|workout',
      confidence: 0.9,
      steps: [{ icon: 'tool', text: 'catalogue.search({ type: "training" })' }],
      reply: '**Flex Trainer** (₹2,999) has a flat, stable sole for weights and short treadmill runs. If you run more than 5 km on the treadmill, **Cloud Daily** gives more cushioning.',
      quick: ['UK 9', 'Help me choose a running shoe'],
    },
    {
      id: 'returns',
      match: 'return|exchange|refund|policy',
      confidence: 0.93,
      steps: [{ icon: 'source', text: 'Returns policy · §1–2' }],
      reply: 'Returns and size exchanges are **free within 15 days** if the shoes haven’t been worn outdoors. We pick up from your door, and refunds reach you in 5–7 days.',
      quick: ['Help me choose a running shoe'],
    },
    {
      id: 'choose',
      match: 'choose|help|which shoe|recommend|suggest|running shoe|road',
      confidence: 0.88,
      steps: [{ icon: 'intent', text: 'Guided choice · ask about surface and feet' }],
      reply: 'Happy to help! **Where do you run** — road, treadmill or trail — and **do you have any foot or knee issues**, like flat feet?',
      quick: ['3 times a week on the road, flat feet', 'Mostly gym and treadmill'],
    },
    {
      id: 'human',
      match: 'human|person|someone|staff|talk to',
      confidence: 0.99,
      handoff: true,
      steps: [{ icon: 'handoff', text: 'Handoff → store team (Karan, online)' }],
      reply: 'Sure — connecting you with **Karan** from our store team. He can see this chat.',
    },
    {
      id: 'greeting',
      match: '^(hi|hello|hey|namaste)\\b',
      confidence: 0.98,
      steps: [{ icon: 'intent', text: 'Greeting' }],
      reply: 'Hi! Looking for a running shoe, a gym shoe, or something else?',
      quick: ['Help me choose a running shoe', 'Something for the gym'],
    },
  ],
  fallback: {
    id: 'unknown',
    match: '.^',
    confidence: 0.38,
    steps: [{ icon: 'guard', text: 'Only recommends products from your catalogue — no guessing' }],
    reply: 'I can only help with shoes from our store. Tell me where you run, or I can connect you with the store team.',
    quick: ['Help me choose a running shoe', 'Talk to a person'],
  },
  human: { name: 'Karan', reply: 'Hi, I’m Karan from the store 👋 Want me to check if Stride Support 2 in UK 9 is in our Lucknow store, so you can try it on?' },
};

// ─── Lead enrichment ────────────────────────────────────────────────────
export const leadEnrichmentDemo: ExtractSkin = {
  engine: 'extract',
  mode: 'rank',
  address: 'crm.yourcompany.in/leads/new',
  title: 'New leads — this morning',
  button: 'Research 5 leads',
  labels: {
    items: 'leads',
    brief: 'Ideal customer',
    must: 'Must have',
    nice: 'Good signs',
    score: 'fit',
    met: 'Fit every must-have',
    pick: 'Assign',
    picked: 'Assigned',
    send: 'Send to sales',
    sent: '{count} leads assigned with their briefs — first calls added to the CRM.',
  },
  job: {
    title: 'Mid-size manufacturers that need an ERP',
    mustHave: ['Manufacturer with 50–500 staff', 'In India', 'Contact is an owner, director or operations head'],
    niceToHave: ['Growing — hiring or a new plant', 'Uses Tally today', 'Exports'],
  },
  docs: [
    {
      id: 'l1',
      name: 'Rajesh Agarwal — Sample Polymers',
      kind: 'Website form · 9:12 am',
      preview: ['“Looking for an ERP for our two plants”', 'rajesh@samplepolymers.in', 'Phone given'],
      fields: [
        { label: 'Company', value: 'Sample Polymers Pvt Ltd', confidence: 0.97 },
        { label: 'Industry', value: 'Plastic packaging manufacturer', confidence: 0.93 },
        { label: 'Size', value: '180–220 staff', confidence: 0.82 },
        { label: 'Location', value: 'Ahmedabad, Gujarat', confidence: 0.95 },
        { label: 'Role', value: 'Director, operations', confidence: 0.9 },
        { label: 'Signals', value: 'Hiring 6 production roles; second plant opened', confidence: 0.78 },
      ],
      checks: [
        { label: 'Manufacturer, 50–500 staff', ok: true },
        { label: 'In India', ok: true },
        { label: 'Decision maker', ok: true },
      ],
      score: 92,
      reasons: ['A manufacturer of the right size, with two plants', 'Operations director — owns the ERP decision', 'Hiring and expanding: a good time to change systems'],
      verdict: 'Hot — call today; open with stock across two plants.',
    },
    {
      id: 'l2',
      name: 'Amit Shah — Shah Engineering Works',
      kind: 'Missed call · 10:05 am',
      preview: ['Caller ID matched to a website', 'shahengineering.in', 'No message left'],
      fields: [
        { label: 'Company', value: 'Shah Engineering Works', confidence: 0.91 },
        { label: 'Industry', value: 'Precision machining — auto parts', confidence: 0.9 },
        { label: 'Size', value: '90–120 staff', confidence: 0.8 },
        { label: 'Location', value: 'Pune, Maharashtra', confidence: 0.94 },
        { label: 'Role', value: 'Owner', confidence: 0.86 },
        { label: 'Signals', value: 'Exports to 3 countries; Tally user (job post)', confidence: 0.74 },
      ],
      checks: [
        { label: 'Manufacturer, 50–500 staff', ok: true },
        { label: 'In India', ok: true },
        { label: 'Decision maker', ok: true },
      ],
      score: 88,
      reasons: ['Owner of a manufacturer in the target range', 'Uses Tally — our sync is an easy first step', 'Exports, so documentation matters to them'],
      verdict: 'Hot — call back within the hour; lead with Tally sync and export documents.',
    },
    {
      id: 'l3',
      name: 'info@ — Bright Textiles',
      kind: 'Website form · 7:55 am',
      preview: ['“Please share details of your ERP”', 'info@brighttextiles.in', 'No name given'],
      fields: [
        { label: 'Company', value: 'Bright Textiles Ltd', confidence: 0.92 },
        { label: 'Industry', value: 'Textile mill — yarn and fabric', confidence: 0.89 },
        { label: 'Size', value: '400–600 staff', confidence: 0.7 },
        { label: 'Location', value: 'Ludhiana, Punjab', confidence: 0.93 },
        { label: 'Role', value: 'Shared inbox', confidence: 0.95 },
        { label: 'Signals', value: 'None found', confidence: 0.6 },
      ],
      checks: [
        { label: 'Manufacturer, 50–500 staff', ok: true, note: 'Around 500 — at the top of the range' },
        { label: 'In India', ok: true },
        { label: 'Decision maker', ok: false, note: 'A shared inbox — find the operations head' },
      ],
      score: 61,
      reasons: ['A good-sized manufacturer', 'No named contact yet', 'No buying signals found'],
      verdict: 'Warm — find the operations head on LinkedIn before calling.',
    },
    {
      id: 'l4',
      name: 'Priya N. — Green Foods',
      kind: 'LinkedIn ad · 8:40 am',
      preview: ['Downloaded “ERP buyer’s guide”', 'priya@greenfoods.in', 'Marketing manager'],
      fields: [
        { label: 'Company', value: 'Green Foods (D2C snacks)', confidence: 0.94 },
        { label: 'Industry', value: 'Packaged foods — contract manufactured', confidence: 0.8 },
        { label: 'Size', value: '25–40 staff', confidence: 0.78 },
        { label: 'Location', value: 'Bengaluru, Karnataka', confidence: 0.92 },
        { label: 'Role', value: 'Marketing manager', confidence: 0.95 },
        { label: 'Signals', value: 'Raised a seed round', confidence: 0.66 },
      ],
      checks: [
        { label: 'Manufacturer, 50–500 staff', ok: false, note: 'About 30 staff, and production is outsourced' },
        { label: 'In India', ok: true },
        { label: 'Decision maker', ok: false, note: 'Marketing, not operations' },
      ],
      score: 34,
      reasons: ['Small and does not manufacture in-house', 'Contact is in marketing', 'Downloaded a guide — early research'],
      verdict: 'Nurture — send the case-study email series; no call yet.',
    },
    {
      id: 'l5',
      name: 'Mark T. — Sample Trading LLC',
      kind: 'Website form · 6:30 am',
      preview: ['“Need software for our trading business”', 'mark@sampletrading.ae', '+971 number'],
      fields: [
        { label: 'Company', value: 'Sample Trading LLC', confidence: 0.9 },
        { label: 'Industry', value: 'Trading — no manufacturing', confidence: 0.85 },
        { label: 'Size', value: '10–20 staff', confidence: 0.72 },
        { label: 'Location', value: 'Dubai, UAE', confidence: 0.97 },
        { label: 'Role', value: 'General manager', confidence: 0.84 },
        { label: 'Signals', value: 'None found', confidence: 0.6 },
      ],
      checks: [
        { label: 'Manufacturer, 50–500 staff', ok: false, note: 'A trader with about 15 staff' },
        { label: 'In India', ok: false, note: 'Based in Dubai' },
        { label: 'Decision maker', ok: true },
      ],
      score: 12,
      reasons: ['Not a manufacturer', 'Outside India', 'Small team'],
      verdict: 'Not a fit — polite reply with a partner suggestion.',
    },
  ],
};

// ─── AI meeting notes ───────────────────────────────────────────────────
export const meetingNotesDemo: GenerateSkin = {
  engine: 'generate',
  address: 'notes.yourcompany.in/meetings/weekly-ops',
  title: 'Notes from the weekly ops meeting',
  hint: 'From the recording: summary, decisions and actions — checked by the organiser before they go out.',
  source: {
    label: 'Transcript · 38 min · Hindi & English (excerpt)',
    lines: [
      'Neha: Dispatch delays are mostly the Kanpur route — truck 2 is down till Friday.',
      'Ravi: Hum spare truck hire kar lete hain, ₹4,000 per day lagega.',
      'Neha: Fine, hire it till Friday. Amit, can you call the transporter today?',
      'Amit: Haan, aaj kar dunga. Also the stock count is due on the 5th.',
      'Neha: Let’s move the count to the 8th, after the festival rush.',
    ],
  },
  inputs: [
    { id: 'style', label: 'Summary', options: ['Short', 'Detailed'] },
    { id: 'send', label: 'Send to', options: ['Attendees', 'Attendees + managers'] },
  ],
  button: 'Write the notes',
  format: 'document',
  output: {
    title: 'Meeting notes',
    linesBy: 'style',
    lines: {
      Short: [
        '**Weekly ops · 30 Oct** — 5 attendees, 38 minutes',
        '**Decisions**',
        '- Hire a spare truck for the Kanpur route until Friday (₹4,000 a day)',
        '- Move the stock count from the 5th to the 8th',
        '**Actions**',
        '- **Amit** — call the transporter about the spare truck · **today**',
        '- **Ravi** — tell Kanpur customers about the delay · **tomorrow**',
        '- **Neha** — confirm the new stock-count date with the stores · **Mon 2 Nov**',
      ],
      Detailed: [
        '**Weekly ops · 30 Oct** — 5 attendees, 38 minutes',
        '**Summary**',
        'Dispatch delays this week came mostly from the Kanpur route, where truck 2 is under repair until Friday. The team agreed to hire a spare truck rather than delay orders, and to move the monthly stock count until after the festival rush.',
        '**Decisions**',
        '- Hire a spare truck for the Kanpur route until Friday (₹4,000 a day)',
        '- Move the stock count from the 5th to the 8th',
        '**Actions**',
        '- **Amit** — call the transporter about the spare truck · **today**',
        '- **Ravi** — tell Kanpur customers about the delay · **tomorrow**',
        '- **Neha** — confirm the new stock-count date with the stores · **Mon 2 Nov**',
        '**Open question**',
        '- Keep the spare truck through Diwali week? Neha to decide by Friday.',
      ],
    },
    footer: 'To: {send}. Actions go to your task tool with owners and dates. Drafted by AI from the recording; checked by the organiser.',
  },
  actions: [
    { label: 'Send & create tasks', toast: 'Notes sent to {send}; 3 tasks created with owners and due dates.' },
    { label: 'Copy', toast: 'Notes copied.' },
  ],
  sentLabel: 'Sent, and tasks created',
};

// ─── AI social media content ────────────────────────────────────────────
export const socialContentDemo: GenerateSkin = {
  engine: 'generate',
  address: 'content.yourcafe.in/this-week',
  title: 'This week’s posts',
  hint: 'Drafted in your brand voice from your offers and calendar — your team edits and approves.',
  source: {
    label: 'Brand notes & this week',
    lines: [
      'Voice: cosy, playful, never pushy',
      'Offer: Diwali hamper — 4 cookies + 2 cold brews, ₹699',
      'Calendar: Diwali on Saturday · hot chocolate launches Monday',
      'Avoid: “cheap”, “hurry”, discount shouting',
    ],
  },
  inputs: [
    { id: 'platform', label: 'Platform', options: ['Instagram', 'LinkedIn', 'WhatsApp status'] },
    { id: 'tone', label: 'Tone', options: ['Playful', 'Warm'] },
  ],
  button: 'Draft the posts',
  format: 'document',
  output: {
    title: '{platform} drafts',
    linesBy: 'platform',
    lines: {
      Instagram: [
        '**Post 1 · Thursday, 6 pm — Diwali hamper**',
        'Lights up, cookies out 🪔 Our Diwali hamper is here: 4 fresh-baked cookies and 2 cold brews, wrapped and ready to gift — ₹699.',
        'Pick one up at the counter or DM us “HAMPER”.',
        '#Diwali #LucknowCafe #GiftIdeas #{brand}',
        '**Post 2 · Monday, 9 am — hot chocolate**',
        'Winter called. We answered with a thick, slow-stirred hot chocolate ☕ Here from Monday.',
        '**Image ideas**',
        '- The hamper on a wooden table with diyas, from above',
        '- A close-up of the hot chocolate being poured',
      ],
      LinkedIn: [
        '**Post · Thursday, 11 am**',
        'Gifting your team this Diwali? Our hampers — cookies baked that morning and two cold brews — are ₹699 each, and we deliver office orders of 20 or more across Lucknow.',
        'Order by Wednesday for Friday delivery: reply here or message us.',
        '#CorporateGifting #Diwali #Lucknow',
        '**Image idea**',
        '- A stack of wrapped hampers with a handwritten “Happy Diwali, team” card',
      ],
      'WhatsApp status': [
        '**Status · Thursday**',
        '🪔 Our Diwali hamper is here! 4 cookies + 2 cold brews · ₹699',
        'Reply “HAMPER” to order 🎁',
        '**Status · Monday**',
        '☕ New: slow-stirred hot chocolate. Come and say hi!',
      ],
    },
    footer: 'Written in a {tone} tone. Drafts only — nothing is posted without your approval.',
  },
  actions: [
    { label: 'Approve & schedule', toast: 'Scheduled on {platform} — your team gets a reminder to answer comments.' },
    { label: 'Copy', toast: 'Post copied.' },
  ],
  sentLabel: 'Approved and scheduled',
};

// ─── Customer churn prediction ──────────────────────────────────────────
export const churnDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'insights.yourbroadband.in/churn',
  org: 'Your Broadband',
  kpis: [
    { label: 'Customers', value: '12,480' },
    { label: 'High risk now', value: '', count: { view: 'risk', status: ['high'] }, tone: 'red' },
    { label: 'Offers sent', value: '', count: { view: 'risk', status: ['offered', 'visit'] }, tone: 'blue' },
    { label: 'Scored', value: 'Every Monday', tone: 'green' },
  ],
  views: [
    {
      kind: 'table',
      id: 'risk',
      label: 'At risk',
      title: 'Customers most likely to leave in 60 days',
      hint: 'Each score comes with its reasons, so the team knows what to fix.',
      nameKey: 'customer',
      columns: [
        { key: 'customer', label: 'Customer' },
        { key: 'plan', label: 'Plan' },
        { key: 'risk', label: 'Risk', align: 'right' },
        { key: 'why', label: 'Main reason' },
      ],
      rows: [
        { id: 'c1', cells: { customer: 'Ankit S.', plan: '100 Mbps · 14 months', risk: '87%', why: '3 slow-speed complaints in 30 days' }, status: 'high' },
        { id: 'c2', cells: { customer: 'Meera K.', plan: '50 Mbps · 26 months', risk: '81%', why: 'Usage down 60% — moving house?' }, status: 'high' },
        { id: 'c3', cells: { customer: 'Sample Studio', plan: 'Business 300 Mbps', risk: '64%', why: 'Asked about another provider’s price' }, status: 'medium' },
        { id: 'c4', cells: { customer: 'Rohit P.', plan: '100 Mbps · 7 months', risk: '58%', why: 'Two late payments' }, status: 'medium' },
      ],
      statuses: {
        high: { label: 'High risk', tone: 'red' },
        medium: { label: 'Medium risk', tone: 'amber' },
        offered: { label: 'Offer sent', tone: 'blue' },
        visit: { label: 'Technician booked', tone: 'green' },
      },
      rowAction: { label: 'Send the suggested action', when: ['high', 'medium'], to: 'offered', toast: '{name}: suggested action sent — a retention call is on the team’s list.' },
      bulk: { label: 'Act on all high risk', when: ['high'], to: 'offered', toast: 'Actions sent for {count} high-risk customers.' },
    },
    {
      kind: 'run',
      id: 'score',
      label: 'Score customers',
      title: 'Monday scoring — 12,480 customers',
      hint: 'Every customer, every week, from data you already have.',
      button: 'Score everyone',
      steps: [
        'Read usage, tickets, payments and plan history',
        'Score each customer’s risk of leaving in 60 days',
        'Give the top reasons for each score',
        'Suggest an action: a technician visit, an offer or a call',
        'Check last month’s scores against who actually left',
      ],
      result: {
        title: 'This week',
        columns: [
          { key: 'band', label: 'Risk' },
          { key: 'count', label: 'Customers', align: 'right', format: 'num' },
          { key: 'action', label: 'Suggested action' },
        ],
        rows: [
          { band: 'High (over 75%)', count: 312, action: 'Call within 2 days' },
          { band: 'Medium (50–75%)', count: 1046, action: 'Offer or technician visit' },
          { band: 'Low', count: 11122, action: 'No action' },
        ],
        total: { label: 'Flagged', value: '1,358 customers' },
      },
      toast: '1,358 customers flagged — the high-risk list is on the retention team’s screen.',
    },
    {
      kind: 'chart',
      id: 'reasons',
      label: 'Why they leave',
      title: 'Main reason, customers who left last quarter (%)',
      categories: ['Slow speed', 'Outages', 'Price', 'Moving', 'Service'],
      series: [{ label: 'Share of leavers', values: [34, 22, 19, 15, 10] }],
      format: 'num',
      note: 'Slow-speed complaints come before most departures — a technician visit is often worth more than a discount.',
    },
  ],
};

// ─── Review sentiment analysis ──────────────────────────────────────────
export const reviewsDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'reviews.yourkitchen.in/this-week',
  org: 'Your Kitchen',
  kpis: [
    { label: 'New reviews this week', value: '412' },
    { label: 'Average rating', value: '4.2 ★', tone: 'green' },
    { label: 'Replies to approve', value: '', count: { view: 'reviews', status: ['draft'] }, tone: 'amber' },
    { label: 'Sent to managers', value: '', count: { view: 'reviews', status: ['escalated'] }, tone: 'red' },
  ],
  views: [
    {
      kind: 'chart',
      id: 'topics',
      label: 'Topics',
      title: 'What reviews talk about — mentions this week',
      categories: ['Taste', 'Delivery time', 'Staff', 'Price', 'Cleanliness'],
      series: [
        { label: 'Positive', values: [148, 41, 66, 30, 22] },
        { label: 'Negative', values: [12, 58, 9, 21, 6] },
      ],
      format: 'num',
      note: 'Delivery time is the only topic with more complaints than praise — most of them at Gomti Nagar.',
    },
    {
      kind: 'table',
      id: 'reviews',
      label: 'Reviews',
      title: 'Reviews with drafted replies',
      hint: 'Replies are drafted in your tone; complaints about hygiene or staff go to the outlet manager.',
      nameKey: 'outlet',
      columns: [
        { key: 'outlet', label: 'Outlet' },
        { key: 'stars', label: 'Rating' },
        { key: 'review', label: 'Review' },
        { key: 'topic', label: 'Topic' },
      ],
      rows: [
        { id: 'r1', cells: { outlet: 'Gomti Nagar', stars: '★★', review: '“Food was great but took 75 minutes to arrive.”', topic: 'Delivery time' }, status: 'draft' },
        { id: 'r2', cells: { outlet: 'Hazratganj', stars: '★★★★★', review: '“Best paneer tikka in town, and the staff were lovely.”', topic: 'Taste, staff' }, status: 'draft' },
        { id: 'r3', cells: { outlet: 'Aliganj', stars: '★', review: '“Found a hair in the dal.”', topic: 'Cleanliness' }, status: 'escalated' },
        { id: 'r4', cells: { outlet: 'Indira Nagar', stars: '★★★★', review: '“Good food, a bit pricey for the portion.”', topic: 'Price' }, status: 'draft' },
      ],
      statuses: { draft: { label: 'Reply drafted', tone: 'amber' }, replied: { label: 'Replied', tone: 'green' }, escalated: { label: 'With the manager', tone: 'red' } },
      rowAction: { label: 'Approve reply', when: ['draft'], to: 'replied', toast: 'Reply to the {name} review posted.' },
      bulk: { label: 'Approve all drafts', when: ['draft'], to: 'replied', toast: '{count} replies posted.' },
    },
    {
      kind: 'run',
      id: 'read',
      label: 'This week',
      title: 'Read this week’s reviews',
      button: 'Read and sort reviews',
      steps: [
        'Collect 412 new reviews from Google, Zomato and Swiggy',
        'Tag each with topics and sentiment',
        'Compare every outlet with last week',
        'Draft replies; send hygiene and staff complaints to managers',
      ],
      result: {
        title: 'By outlet',
        columns: [
          { key: 'outlet', label: 'Outlet' },
          { key: 'count', label: 'Reviews', align: 'right', format: 'num' },
          { key: 'rating', label: 'Rating', align: 'right' },
          { key: 'change', label: 'vs last week', align: 'right' },
        ],
        rows: [
          { outlet: 'Hazratganj', count: 132, rating: '4.5', change: '+0.1' },
          { outlet: 'Aliganj', count: 96, rating: '4.3', change: '0.0' },
          { outlet: 'Indira Nagar', count: 88, rating: '4.1', change: '−0.1' },
          { outlet: 'Gomti Nagar', count: 96, rating: '3.8', change: '−0.3' },
        ],
        total: { label: 'Replies drafted', value: '389 · 23 sent to managers' },
      },
      toast: '412 reviews sorted — Gomti Nagar’s delivery times flagged to its manager.',
    },
  ],
};

// ─── Number plate recognition ───────────────────────────────────────────
const plate = { x: 126, y: 122, w: 68, h: 20 };
const car = { x: 84, y: 60, w: 152, h: 86 };

export const anprDemo: VisionSkin = {
  engine: 'vision',
  scene: 'gate',
  address: 'gate.yourresidency.in/main-gate',
  title: 'Main gate — number plates',
  camera: 'Gate 1 · entry lane',
  button: 'Next vehicle',
  frames: [
    { id: 'v1', label: 'UP32 AB 1234', plate: 'UP32 AB 1234', color: '#9ca3af', boxes: [{ ...car, label: 'Resident · B-204', confidence: 0.98, kind: 'ok' }], note: 'Plate read and matched to a resident — barrier opened, entry logged.' },
    { id: 'v2', label: 'UP78 CD 5521', plate: 'UP78 CD 5521', color: '#1d4ed8', boxes: [{ ...plate, label: 'Not on any list', confidence: 0.95, kind: 'defect' }], note: 'An unknown car — the guard asks who they’re visiting, and the resident approves on WhatsApp.' },
    { id: 'v3', label: 'UP32 TR 4471', plate: 'UP32 TR 4471', color: '#f59e0b', boxes: [{ ...car, label: 'Expected delivery · PO 4471', confidence: 0.96, kind: 'ok' }], note: 'Matched to today’s expected deliveries — the stores team is told it has arrived.' },
    {
      id: 'v4',
      label: 'UP32 EF 9012',
      plate: 'UP32 EF 9012',
      color: '#e5e7eb',
      boxes: [
        { ...car, label: 'Resident · A-101', confidence: 0.66, kind: 'ok' },
        { x: 160, y: 122, w: 34, h: 20, label: 'Plate partly hidden', confidence: 0.66, kind: 'defect' },
      ],
      note: 'Mud over part of the plate: matched to a resident at 66%. High sensitivity holds it for the guard to check.',
    },
    { id: 'v5', label: 'UP32 GH 7788', plate: 'UP32 GH 7788', color: '#111827', boxes: [{ ...plate, label: 'Blocked — parking dues', confidence: 0.97, kind: 'defect' }], note: 'On the block list for unpaid parking dues — held, and the committee is told.' },
    { id: 'v6', label: 'UP32 JK 3300', plate: 'UP32 JK 3300', color: '#dc2626', boxes: [{ ...car, label: 'Staff · housekeeping van', confidence: 0.94, kind: 'ok' }], note: 'A staff vehicle within its allowed hours — let in.' },
  ],
};

// ─── People counting ────────────────────────────────────────────────────
export const peopleCountDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'footfall.yourstores.in/today',
  org: 'Your Stores',
  kpis: [
    { label: 'Footfall today', value: '1,846' },
    { label: 'Conversion', value: '23%', tone: 'blue' },
    { label: 'Average time in store', value: '14 min' },
    { label: 'Stores needing attention', value: '', count: { view: 'stores', status: ['low', 'queue'] }, tone: 'red' },
  ],
  views: [
    {
      kind: 'chart',
      id: 'hours',
      label: 'By hour',
      title: 'Hazratganj — people in vs bills, by hour',
      categories: ['10', '11', '12', '1 pm', '2', '3', '4', '5', '6', '7', '8', '9'],
      series: [
        { label: 'People in', values: [42, 66, 81, 74, 58, 61, 79, 104, 148, 171, 152, 90] },
        { label: 'Bills', values: [11, 17, 21, 19, 15, 16, 19, 23, 28, 31, 30, 22] },
      ],
      format: 'num',
      note: 'Evening footfall doubles, but bills don’t keep up: conversion falls from 26% at noon to 18% at 7 pm.',
    },
    {
      kind: 'table',
      id: 'stores',
      label: 'Stores',
      title: 'Stores today',
      nameKey: 'store',
      columns: [
        { key: 'store', label: 'Store' },
        { key: 'people', label: 'People in', align: 'right', format: 'num' },
        { key: 'bills', label: 'Bills', align: 'right', format: 'num' },
        { key: 'conversion', label: 'Conversion', align: 'right' },
      ],
      rows: [
        { id: 's1', cells: { store: 'Hazratganj', people: 1126, bills: 252, conversion: '22%' }, status: 'queue' },
        { id: 's2', cells: { store: 'Gomti Nagar', people: 412, bills: 118, conversion: '29%' }, status: 'ok' },
        { id: 's3', cells: { store: 'Aliganj', people: 308, bills: 52, conversion: '17%' }, status: 'low' },
      ],
      statuses: {
        ok: { label: 'On track', tone: 'green' },
        low: { label: 'Conversion under 20%', tone: 'amber' },
        queue: { label: 'Billing queue over 6', tone: 'red' },
        alerted: { label: 'Manager alerted', tone: 'blue' },
      },
      rowAction: { label: 'Alert the manager', when: ['low', 'queue'], to: 'alerted', toast: '{name}’s manager alerted on WhatsApp with the numbers.' },
    },
    {
      kind: 'tiles',
      id: 'zones',
      label: 'Zones now',
      title: 'Hazratganj — zones right now',
      hint: 'Tap a zone to change it.',
      states: [
        { id: 'quiet', label: 'Quiet', tone: 'grey' },
        { id: 'busy', label: 'Busy', tone: 'amber' },
        { id: 'crowded', label: 'Crowded', tone: 'red' },
      ],
      groups: [
        { label: 'Ground floor', tiles: [tile('z1', 'Entrance', 'busy', '9 people'), tile('z2', 'Women’s wear', 'crowded', '31 people'), tile('z3', 'Billing', 'crowded', '7 in queue')] },
        { label: 'First floor', tiles: [tile('z4', 'Men’s wear', 'busy', '14 people'), tile('z5', 'Kids', 'quiet', '4 people'), tile('z6', 'Trial rooms', 'busy', '5 waiting')] },
      ],
    },
    {
      kind: 'run',
      id: 'count',
      label: 'Last hour',
      title: 'Count from CCTV — Hazratganj, 6–7 pm',
      hint: 'Your existing cameras; only counts are kept, never faces.',
      button: 'Count the last hour',
      steps: [
        'Read 4 existing cameras',
        'Count people crossing the entrance line, in and out',
        'Leave out staff, by uniform and staff-only areas',
        'Measure time in each zone and the billing queue',
        'Keep only the counts — no faces stored',
      ],
      result: {
        title: '6–7 pm',
        columns: [
          { key: 'metric', label: 'Measure' },
          { key: 'value', label: 'Value', align: 'right' },
        ],
        rows: [
          { metric: 'Walked in', value: '171' },
          { metric: 'Walked out', value: '158' },
          { metric: 'Longest billing queue', value: '7 people' },
          { metric: 'Average time in store', value: '16 min' },
        ],
        total: { label: 'Inside at 7 pm', value: '13 shoppers' },
      },
      toast: 'Last hour counted — the billing queue went over 6, so a second counter was suggested.',
    },
  ],
};

// ─── Fraud & anomaly detection ──────────────────────────────────────────
export const fraudDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'risk.yourfinance.in/alerts',
  org: 'Your Finance',
  kpis: [
    { label: 'Transactions today', value: '48,210' },
    { label: 'Waiting for review', value: '', count: { view: 'alerts', status: ['review'] }, tone: 'amber' },
    { label: 'Blocked', value: '', count: { view: 'alerts', status: ['blocked'] }, tone: 'red' },
    { label: 'Held or blocked', value: '0.02%', tone: 'blue' },
  ],
  views: [
    {
      kind: 'table',
      id: 'alerts',
      label: 'Alerts',
      title: 'Alerts to review',
      hint: 'Each alert says why it looked unusual. A person decides.',
      nameKey: 'ref',
      columns: [
        { key: 'ref', label: 'Reference' },
        { key: 'what', label: 'What' },
        { key: 'why', label: 'Why it was flagged' },
        { key: 'score', label: 'Score', align: 'right' },
      ],
      rows: [
        { id: 'a1', cells: { ref: 'TX-88412', what: '₹49,900 UPI to a new payee, 2:14 am', why: 'New phone + new payee + 9× the usual amount', score: '96' }, status: 'review' },
        { id: 'a2', cells: { ref: 'LN-2231', what: 'Loan application', why: 'Same PAN on 3 applications in 24 h, different phones', score: '91' }, status: 'review' },
        { id: 'a3', cells: { ref: 'TX-88390', what: '₹12,000 card payment', why: 'Delhi, then Mumbai 40 minutes later', score: '88' }, status: 'blocked' },
        { id: 'a4', cells: { ref: 'CL-0417', what: 'Expense claim ₹8,600', why: 'Same bill number claimed by two employees', score: '79' }, status: 'review' },
      ],
      statuses: {
        review: { label: 'Held for review', tone: 'amber' },
        blocked: { label: 'Blocked automatically', tone: 'red' },
        called: { label: 'Customer being called', tone: 'blue' },
        cleared: { label: 'Cleared', tone: 'green' },
      },
      rowAction: { label: 'Hold & call the customer', when: ['review'], to: 'called', toast: '{name} kept on hold — the customer is being called to confirm.' },
    },
    {
      kind: 'doc',
      id: 'case',
      label: 'Case file',
      title: 'Case file — TX-88412',
      doc: {
        heading: 'Case TX-88412',
        sub: 'Why the model held it',
        meta: [
          ['Customer since', 'March 2022'],
          ['Score', '96 of 100'],
        ],
        lines: [
          { label: 'Usual UPI payments', value: '₹3,000–6,000, daytime' },
          { label: 'Phone', value: 'New — first seen at 2:09 am' },
          { label: 'Payee', value: 'Added at 2:11 am' },
          { label: 'Amount', value: '₹49,900 — just under the ₹50,000 limit' },
          { label: 'Action', value: 'Held; customer called', strong: true },
        ],
        footer: 'Sample case. A person decides every case; the model shows what looked unusual.',
      },
    },
    {
      kind: 'run',
      id: 'score',
      label: 'Today',
      title: 'Score today’s transactions',
      button: 'Score the day',
      steps: [
        'Learn each customer’s normal: amounts, times, phones and payees',
        'Score 48,210 transactions as they happen',
        'Let the normal ones through without delay',
        'Hold the unusual ones for a person, with the reasons',
      ],
      result: {
        title: 'Today',
        columns: [
          { key: 'band', label: 'Outcome' },
          { key: 'count', label: 'Transactions', align: 'right', format: 'num' },
        ],
        rows: [
          { band: 'Let through', count: 48198 },
          { band: 'Held for review', count: 9 },
          { band: 'Blocked — known fraud patterns', count: 3 },
        ],
        total: { label: 'Held or blocked', value: '12 (0.02%)' },
      },
      toast: '12 transactions held or blocked; the review team has 9 cases with reasons.',
    },
    {
      kind: 'chart',
      id: 'reasons',
      label: 'Reasons',
      title: 'Flags in the last 30 days — and how many were fraud',
      categories: ['New phone', 'Odd hour', 'Unusual amount', 'Duplicate documents', 'Impossible travel'],
      series: [
        { label: 'Flagged', values: [118, 74, 96, 22, 15] },
        { label: 'Confirmed fraud', values: [9, 3, 11, 14, 6] },
      ],
      format: 'num',
      note: 'Duplicate documents are flagged least often, but most of those flags (14 of 22) turned out to be fraud.',
    },
  ],
};

// ─── AI resume & interview coach ────────────────────────────────────────
export const interviewCoachDemo: ChatSkin = {
  engine: 'chat',
  mode: 'assistant',
  address: 'prep.yourcollege.in/mock-interview',
  assistant: 'Interview coach',
  greeting: 'Hi Riya! Let’s practise for **Data Analyst (fresher)** at Sample Retail. I’ll ask a question, you answer, and I’ll give feedback. Ready?',
  start: ['Start the mock interview', 'Improve my CV summary', 'What will they ask a fresher?'],
  docs: [
    { title: 'Riya’s CV', pages: 1, updated: 'Oct 2026' },
    { title: 'Job description — Data Analyst, Sample Retail', pages: 2, updated: 'Oct 2026' },
    { title: 'Placement cell answer guide', pages: 14, updated: 'Sep 2026' },
  ],
  docsNote: 'The coach uses only this student’s CV and the job they chose.',
  captureLabel: 'Scorecard',
  intents: [
    {
      id: 'strong_answer',
      match: 'power bi|dashboard|sales data|cut the|i built',
      confidence: 0.91,
      steps: [
        { icon: 'intent', text: 'Answer scored: structure 4/5 · specifics 4/5 · result 4/5' },
        { icon: 'source', text: 'Job description · “Power BI, SQL, reports for managers”' },
        { icon: 'source', text: 'Answer guide · the STAR method' },
      ],
      reply: 'Strong answer ✅ You named the tool, what you did and what changed. One upgrade: say **who used it** — “the store manager used it in weekly reviews”. Next question: **Why do you want to work in retail analytics?**',
      capture: [
        { label: 'Q1 · A project', value: 'Strong · 12/15' },
        { label: 'Tip', value: 'Say who used your work' },
      ],
      quick: ['I like finding patterns in what people buy'],
    },
    {
      id: 'weak_answer',
      match: 'college project|i know excel|not much|did a project',
      confidence: 0.89,
      steps: [
        { icon: 'intent', text: 'Answer scored: structure 2/5 · specifics 1/5 · result 0/5' },
        { icon: 'source', text: 'Answer guide · the STAR method' },
      ],
      reply: 'Good start, but too general. Try **STAR**: the Situation, your Task, the Action you took and the Result. Your CV mentions an internship — what did you build there, with which tool, and what changed?',
      capture: [{ label: 'Q1 · A project', value: 'Needs work · 3/15' }],
      quick: ['I built a Power BI dashboard from 6 months of sales data and cut the weekly report from 2 days to 2 hours'],
    },
    {
      id: 'why_retail',
      match: 'patterns|what people buy|why retail|i like',
      confidence: 0.88,
      steps: [
        { icon: 'intent', text: 'Answer scored: genuine 4/5 · specific to the company 2/5' },
        { icon: 'source', text: 'Job description · “200 stores across North India”' },
      ],
      reply: 'Nice — that sounds genuine. Make it about them: mention Sample Retail’s **200 stores** and how data could help decide what each store stocks. That shows you read the job description. End of this round — **overall 7.5 / 10**.',
      capture: [
        { label: 'Q2 · Motivation', value: 'Good · 7/10' },
        { label: 'Overall', value: '7.5 / 10' },
      ],
      quick: ['Improve my CV summary', 'Start the mock interview'],
    },
    {
      id: 'cv',
      match: '\\bcv\\b|resume|summary',
      confidence: 0.92,
      steps: [
        { icon: 'tool', text: 'cv.read("Riya_CV.pdf")' },
        { icon: 'source', text: 'Job description · must-haves: SQL, Power BI' },
        { icon: 'guard', text: 'Uses only what is in the CV — nothing invented' },
      ],
      reply: 'A sharper summary, from your own CV: “**Commerce graduate with SQL, Excel and Power BI. Built a sales dashboard used in weekly store reviews during a 3-month retail internship.**” It names the tools the job asks for and a real result.',
      quick: ['Start the mock interview'],
    },
    {
      id: 'fresher_questions',
      match: 'what will they ask|fresher|which questions',
      confidence: 0.9,
      steps: [{ icon: 'source', text: 'Answer guide · data analyst, fresher' }],
      reply: 'Expect: **a project you’ve done**, **SQL basics** (joins, GROUP BY), **an Excel or Power BI task**, **why this company**, and **a time you worked in a team**. Shall we practise the first one?',
      quick: ['Start the mock interview'],
    },
    {
      id: 'start',
      match: 'start|ready|begin|mock|interview',
      confidence: 0.95,
      steps: [{ icon: 'intent', text: 'Mock interview · question 1 of 2' }],
      reply: 'Question 1: **Tell me about a data project you’ve done — what was the problem, what did you do, and what changed?** Answer in your own words; in the app you can also answer by voice.',
      quick: ['I did a college project on Excel', 'I built a Power BI dashboard from 6 months of sales data and cut the weekly report from 2 days to 2 hours'],
    },
    {
      id: 'human',
      match: 'human|person|mentor|placement officer|talk to',
      confidence: 0.99,
      handoff: true,
      steps: [{ icon: 'handoff', text: 'Handoff → placement cell (Ms Kapoor)' }],
      reply: 'I’ll ask **Ms Kapoor** from the placement cell to join — she can see your scorecard.',
    },
    {
      id: 'greeting',
      match: '^(hi|hello|hey|namaste)\\b',
      confidence: 0.98,
      steps: [{ icon: 'intent', text: 'Greeting' }],
      reply: 'Hi Riya! Shall we start the mock interview, or work on your CV first?',
      quick: ['Start the mock interview', 'Improve my CV summary'],
    },
  ],
  fallback: {
    id: 'unknown',
    match: '.^',
    confidence: 0.4,
    steps: [{ icon: 'guard', text: 'Not recognised as an answer — ask again' }],
    reply: 'I didn’t catch that as an answer. Try two or three sentences about what you did and what changed — or ask me what interviewers look for.',
    quick: ['Start the mock interview', 'What will they ask a fresher?'],
  },
  human: { name: 'Ms Kapoor', reply: 'Hi Riya, Ms Kapoor from the placement cell. Good scorecard! Let’s do a 15-minute mock together on Friday at 3 pm.' },
};

// ─── AI product photo generator ─────────────────────────────────────────
export const productPhotoDemo: StudioSkin = {
  engine: 'studio',
  address: 'studio.yourbrand.in/new-product',
  title: 'New product photos',
  hint: 'One phone photo becomes catalogue shots, in your brand’s scenes and every size you sell in.',
  products: [
    { id: 'mug', name: 'Ceramic mug', shape: 'mug', color: '#0f766e' },
    { id: 'bottle', name: 'Steel bottle', shape: 'bottle', color: '#2563eb' },
    { id: 'attar', name: 'Attar bottle', shape: 'perfume', color: '#b45309' },
  ],
  scenes: [
    { id: 'white', label: 'Plain white', background: '#ffffff', floor: 'linear-gradient(#ffffff, #f4f4f5)' },
    { id: 'marble', label: 'Marble', background: 'linear-gradient(135deg, #f5f5f4 0%, #e7e5e4 45%, #fafaf9 60%, #d6d3d1 100%)', floor: 'linear-gradient(#e7e5e4, #d6d3d1)' },
    {
      id: 'festive',
      label: 'Festive',
      background: 'radial-gradient(circle at 18% 22%, #fde68a 0 3%, transparent 4%), radial-gradient(circle at 78% 18%, #fca5a5 0 3%, transparent 4%), radial-gradient(circle at 62% 34%, #fde68a 0 2%, transparent 3%), linear-gradient(#7c2d12, #431407)',
      floor: 'linear-gradient(#92400e, #78350f)',
    },
    { id: 'outdoor', label: 'Outdoor', background: 'linear-gradient(#bae6fd 0%, #e0f2fe 60%)', floor: 'linear-gradient(#86efac, #4ade80)' },
  ],
  sizes: [
    { id: 'square', label: '1:1 marketplace', ratio: '1 / 1' },
    { id: 'portrait', label: '4:5 Instagram', ratio: '4 / 5' },
    { id: 'banner', label: '16:9 banner', ratio: '16 / 9' },
  ],
  steps: ['Remove the background', 'Place it in the scene', 'Match the light and shadow', 'Export at {size}'],
  button: 'Make catalogue shots',
  actions: [
    { label: 'Download all sizes', toast: '3 images exported — 1:1 for marketplaces, 4:5 for Instagram and 16:9 for your banner.' },
    { label: 'Send to the catalogue', toast: 'Images added to the product listing — the original photo is kept.' },
  ],
};

// ─── AI contract drafting ───────────────────────────────────────────────
const llCommon = (term: string) => [
  '**Leave and licence agreement** — draft for review',
  'Between **S. Kulkarni** (Licensor) and **A. Mehta** (Licensee), for a 2 BHK flat at Baner, Pune.',
  `- **Term:** ${term} from 1 December 2026`,
  '- **Licence fee:** ₹28,000 a month, payable by the 5th',
  '- **Deposit:** ₹1,00,000, refunded within 15 days of handing back the flat, less any dues',
  '- **Lock-in:** {lockin}',
  '- **Notice:** one month by either side after any lock-in',
];

export const contractDemo: GenerateSkin = {
  engine: 'generate',
  address: 'legal.yourfirm.in/drafts/new',
  title: 'New agreement',
  hint: 'From your approved templates and clause library — a lawyer reviews every draft.',
  source: {
    label: 'Request from the client',
    lines: ['Leave and licence for a 2 BHK flat in Pune', 'Licensor: S. Kulkarni · Licensee: A. Mehta', 'Licence fee ₹28,000 a month · deposit ₹1,00,000', 'Start: 1 December 2026'],
  },
  inputs: [
    { id: 'term', label: 'Term', options: ['11 months', '24 months'] },
    { id: 'lockin', label: 'Lock-in', options: ['None', '6 months'] },
    { id: 'raise', label: 'Yearly increase', options: ['5%', '8%'] },
  ],
  button: 'Draft the agreement',
  format: 'document',
  output: {
    title: 'Draft agreement',
    linesBy: 'term',
    lines: {
      '11 months': [
        ...llCommon('11 months'),
        '- **On renewal:** licence fee rises by {raise}',
        '**Review notes**',
        '- ⚠ Leave and licence agreements in Maharashtra must be registered — stamp duty and the fee are added at signing',
        '- ✓ Clauses 1–14 match your approved template',
      ],
      '24 months': [
        ...llCommon('24 months'),
        '- **Increase:** licence fee rises by {raise} from month 13',
        '**Review notes**',
        '- ⚠ Leave and licence agreements in Maharashtra must be registered — stamp duty and the fee are added at signing',
        '- ⚠ A 24-month term changes the stamp duty — check the amount before signing',
        '- ✓ Clauses 1–14 match your approved template; clause 6 uses the 24-month variant',
      ],
    },
    footer: 'Drafted from your template “Leave and licence — residential, Maharashtra v3”. Not legal advice until reviewed by your lawyer.',
  },
  actions: [
    { label: 'Send for lawyer review', toast: 'Draft sent to Adv. Joshi for review — changes will be tracked as version 2.' },
    { label: 'Copy', toast: 'Draft copied.' },
  ],
  sentLabel: 'Sent for review',
};
