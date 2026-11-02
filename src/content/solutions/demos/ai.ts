/**
 * Sample data for the AI engine demos (D-053). Scripted conversations, placeholder names and brands;
 * amounts are sample data. Patterns are case-insensitive regular expression sources, checked in order.
 */
import type { AskDataSkin, ChatSkin, ExtractSkin, VoiceSkin } from '../skins';

// ─── AI voice calling agent ─────────────────────────────────────────────
export const voiceAgentDemo: VoiceSkin = {
  engine: 'voice',
  business: 'Your Business',
  scenarios: [
    {
      id: 'appointment',
      label: 'Book an appointment',
      direction: 'inbound',
      who: 'Caller · +91 98•• ••43 21',
      context: 'A patient calls the clinic after hours to book a skin specialist. The AI agent answers, checks the doctor’s calendar and books — no one at the desk needed.',
      turns: [
        {
          agent: 'Namaste, you’ve reached {business}. I’m the AI assistant — I can book, move or cancel appointments. How can I help?',
          choices: [{ label: 'I’d like to see the skin specialist this week.' }, { label: 'Is the skin doctor available on Saturday?' }],
        },
        {
          agent: 'Dr Mehta, our dermatologist, is free on Thursday at 5:30 pm or Saturday at 11 am. Which would you like?',
          choices: [
            { label: 'Saturday at 11, please.', reply: 'Done — Saturday 2 November, 11 am, with Dr Mehta.', action: 'Appointment booked: Sat 11:00 · Dr Mehta, dermatology' },
            { label: 'Thursday evening works.', reply: 'Done — Thursday 31 October, 5:30 pm, with Dr Mehta.', action: 'Appointment booked: Thu 17:30 · Dr Mehta, dermatology' },
          ],
        },
        {
          agent: 'May I have the patient’s name? And is this the number for the confirmation?',
          choices: [
            { label: 'Kavita Sharma — yes, this number.', reply: 'Thank you, Kavita. The confirmation and directions are on their way on WhatsApp.', action: 'Patient record created · WhatsApp confirmation sent' },
            { label: 'It’s for my father, Ramesh. Same number.', reply: 'Thank you. It’s booked for Ramesh, with the confirmation on WhatsApp to this number.', action: 'Patient record created for Ramesh · WhatsApp confirmation sent' },
          ],
        },
        {
          agent: 'You’ll get a reminder the evening before. Is there anything else I can help with?',
          choices: [
            { label: 'No, that’s all. Thank you!', reply: 'Thank you for calling {business}. Take care!', action: 'Reminder scheduled for the evening before' },
            { label: 'Do I need to bring old reports?', reply: 'Yes, please bring any earlier prescriptions or reports. Thank you for calling {business} — take care!', action: 'Reminder scheduled, with “bring old reports” added' },
          ],
        },
      ],
      summary: ['Inbound call answered out of hours', 'Dermatology appointment booked in Dr Mehta’s calendar', 'Patient record created; confirmation and reminder on WhatsApp'],
    },
    {
      id: 'lead',
      label: 'Follow up a new lead',
      direction: 'outbound',
      who: 'Calling · Rohan B. (Meta ad lead)',
      context: 'A buyer filled in a Meta ad form for a 2 BHK minutes ago. The AI agent calls straight away, asks the qualifying questions and books a site visit for the sales team.',
      turns: [
        {
          agent: 'Hello Rohan, this is the AI assistant from {business}. You asked about our 2 BHK homes a few minutes ago — is now a good time for two quick questions?',
          choices: [{ label: 'Yes, go ahead.' }, { label: 'Quickly, please — I’m between meetings.', reply: 'Of course, I’ll keep it short.' }],
        },
        {
          agent: 'Are you planning to buy in the next three months, and roughly what budget do you have in mind?',
          choices: [
            { label: 'Within three months, around 70 to 80 lakh.', action: 'Lead scored hot · budget ₹70–80 L · buying in 0–3 months' },
            { label: 'Just exploring for now.', action: 'Lead scored warm · added to WhatsApp nurture' },
          ],
        },
        {
          agent: 'Thanks. Would you like to see the sample flat? We have Saturday at 11 am or Sunday at 4 pm.',
          choices: [
            { label: 'Sunday at 4 works.', reply: 'Booked — Sunday at 4 pm. Our sales manager Ankit will meet you at the site office.', action: 'Site visit booked: Sun 16:00 · assigned to Ankit' },
            { label: 'Send me the details first.', reply: 'Sure — the brochure, floor plans and location are on their way on WhatsApp.', action: 'Brochure and floor plans sent on WhatsApp' },
          ],
        },
        {
          agent: 'Is there anything you’d like me to pass on to the team?',
          choices: [
            { label: 'Ask them about parking and loan options.', reply: 'Noted — Ankit will cover parking and home-loan options. Have a good day!', action: 'Notes added to the CRM: parking, home loan' },
            { label: 'No, that’s all.', reply: 'Thank you, Rohan. Have a good day!' },
          ],
        },
      ],
      summary: ['Lead called within minutes of the form', 'Budget and timeline captured; lead scored', 'Next step booked and the sales team’s CRM updated'],
    },
    {
      id: 'payment',
      label: 'Payment reminder',
      direction: 'outbound',
      who: 'Calling · Sharma Traders, accounts',
      context: 'An invoice is five days overdue. Within permitted calling hours, the AI agent calls politely, records a promise to pay and sends a payment link.',
      turns: [
        {
          agent: 'Good afternoon, this is the AI assistant calling from {business} about invoice INV-2214, which was due on 24 October. Am I speaking with accounts?',
          choices: [{ label: 'Yes, this is accounts.' }, { label: 'This is Mr Sharma — go ahead.' }],
        },
        {
          agent: 'Thank you. The invoice is for ₹48,600. Could you tell me when the payment will be made?',
          choices: [
            { label: 'We’ll pay this Friday.', reply: 'Thank you — I’ve noted payment by Friday, 1 November.', action: 'Promise to pay recorded: Fri 1 Nov' },
            { label: 'We never received the invoice.', reply: 'I’m sorry about that — I’ve just sent it again on WhatsApp and email.', action: 'Invoice resent on WhatsApp and email' },
          ],
        },
        {
          agent: 'Would a UPI payment link on WhatsApp make it easier?',
          choices: [
            { label: 'Yes, send the link.', reply: 'Sent. Paying through the link updates our records automatically.', action: 'UPI payment link sent on WhatsApp' },
            { label: 'We pay by bank transfer.', reply: 'That’s fine — the bank details are on the invoice. Please share the UTR once it’s done.', action: 'Noted: pays by bank transfer' },
          ],
        },
        { agent: 'If anything changes, just reply on WhatsApp. Thank you for your time.' },
      ],
      summary: ['Overdue invoice followed up politely, within calling hours', 'Promise to pay (or resend) recorded against the invoice', 'Payment link sent; the call shows in the receivables report'],
    },
  ],
};

// ─── Website AI chatbot ─────────────────────────────────────────────────
export const websiteChatbotDemo: ChatSkin = {
  engine: 'chat',
  mode: 'widget',
  address: 'yourinstitute.in/courses',
  assistant: 'Course assistant',
  site: {
    brand: 'Your Institute',
    title: 'Courses that get you hired.',
    text: 'Data analytics, full-stack and digital marketing programmes — weekend and weekday batches, in Lucknow and online.',
  },
  greeting: 'Hi! I can tell you about **courses, batches, fees and placements** — or book a free counselling call.',
  start: ['Which course is right for me?', 'When does the next batch start?', 'What are the fees?', 'Book a counselling call'],
  intents: [
    {
      id: 'book_details',
      match: '\\d{5}|my name|tomorrow|today at|11 ?am|6 ?pm',
      confidence: 0.95,
      steps: [
        { icon: 'tool', text: 'calendar.book(counsellor, "tomorrow 11:00")' },
        { icon: 'tool', text: 'whatsapp.send(confirmation)' },
      ],
      reply: 'Booked! **Riya**, your counselling call is **tomorrow at 11 am**. A confirmation is on its way to WhatsApp. Anything else?',
      capture: [
        { label: 'Name', value: 'Riya' },
        { label: 'Phone', value: '98765 •••••' },
        { label: 'Interested in', value: 'Data Analytics' },
        { label: 'Call', value: 'Tomorrow, 11 am' },
      ],
      quick: ['Do you help with placements?'],
    },
    {
      id: 'background',
      match: 'graduate|student|commerce|fresher|i work|in sales|switch|experience',
      confidence: 0.88,
      steps: [
        { icon: 'intent', text: 'Profile: career switch · no coding background' },
        { icon: 'source', text: 'Course guide · who each programme suits' },
      ],
      reply: 'Then **Data Analytics** is a strong fit: Excel, SQL, Power BI and Python basics — no coding background needed. It runs for **16 weeks**, weekends or weekday evenings, with placement support at the end.',
      quick: ['When does the next batch start?', 'What are the fees?', 'Book a counselling call'],
    },
    {
      id: 'course_match',
      match: 'which course|right for me|suggest|recommend|career|beginner',
      confidence: 0.9,
      steps: [
        { icon: 'tool', text: 'courses.match(profile)' },
        { icon: 'source', text: 'Catalogue · Data Analytics, Full-stack, Digital Marketing' },
      ],
      reply: 'Happy to help! Are you a **student**, a **working professional** or **switching careers**?',
      quick: ['I’m a commerce graduate', 'I work in sales and want to switch'],
    },
    {
      id: 'next_batch',
      match: 'batch|start|when|timing|weekend|weekday|schedule',
      confidence: 0.93,
      steps: [
        { icon: 'tool', text: 'batches.next("data-analytics")' },
        { icon: 'source', text: 'Batch calendar · November 2026' },
      ],
      reply: 'The next **Data Analytics** batches start on **9 November** (weekends, 10 am–1 pm) and **11 November** (weekdays, 7–9 pm). Each batch has 30 seats.',
      quick: ['What are the fees?', 'Book a counselling call'],
    },
    {
      id: 'fees',
      match: 'fee|cost|price|emi|instal|pay|discount|scholarship',
      confidence: 0.91,
      steps: [
        { icon: 'source', text: 'Fee policy 2026–27 · §2' },
        { icon: 'source', text: 'EMI options · §4' },
      ],
      reply: 'The Data Analytics programme is **₹45,000**, payable in **3 instalments** or as no-cost EMI. Early sign-ups this month get a **10% scholarship**.',
      quick: ['Book a counselling call', 'Do you help with placements?'],
    },
    {
      id: 'placements',
      match: 'placement|job|hire|salary|internship|compan',
      confidence: 0.9,
      steps: [
        { icon: 'source', text: 'Placement policy · §1' },
        { icon: 'guard', text: 'Policy: never promise a salary' },
      ],
      reply: 'Yes — every learner gets **CV reviews, mock interviews and job referrals** for six months after the course. We don’t promise a salary, but the counsellor can show you where past batches went.',
      quick: ['Book a counselling call'],
    },
    {
      id: 'book',
      match: 'book|call|counsel|demo class|visit|appointment',
      confidence: 0.96,
      steps: [
        { icon: 'tool', text: 'calendar.free_slots("counsellor")' },
        { icon: 'tool', text: 'crm.create_lead({ course: "Data Analytics", source: "website chat" })' },
      ],
      reply: 'Lovely! Counsellors are free **today at 6 pm** or **tomorrow at 11 am**. Share your **name and phone number** with a time, and you’ll get a WhatsApp confirmation.',
      quick: ['Riya, 98765 43210 — tomorrow 11 am'],
    },
    {
      id: 'human',
      match: 'human|person|someone|real|agent|staff|talk to',
      confidence: 0.99,
      handoff: true,
      steps: [
        { icon: 'handoff', text: 'Handoff → admissions team (Neha, online)' },
        { icon: 'tool', text: 'crm.note(summary of this chat)' },
      ],
      reply: 'Sure — connecting you with **Neha** from admissions. She can see this chat, so you won’t have to repeat yourself.',
    },
    {
      id: 'greeting',
      match: '^(hi|hello|hey|namaste|hii+)\\b',
      confidence: 0.98,
      steps: [{ icon: 'intent', text: 'Greeting' }],
      reply: 'Hi! What would you like to know — courses, batches, fees or placements?',
      quick: ['Which course is right for me?', 'Book a counselling call'],
    },
  ],
  fallback: {
    id: 'unknown',
    match: '.^',
    confidence: 0.41,
    steps: [
      { icon: 'guard', text: 'No source above the 0.7 threshold — don’t guess' },
      { icon: 'handoff', text: 'Offer a person instead' },
    ],
    reply: 'I’m not sure about that one, and I don’t want to guess. Shall I connect you with our admissions team?',
    quick: ['Talk to a person', 'Book a counselling call'],
  },
  human: { name: 'Neha', reply: 'Hi, I’m Neha from admissions 👋 I can see you’re looking at Data Analytics — shall I hold a seat in the weekend batch for you?' },
};

// ─── Document Q&A chatbot ───────────────────────────────────────────────
export const documentQaDemo: ChatSkin = {
  engine: 'chat',
  mode: 'assistant',
  address: 'docs.yourcompany.in/ask',
  assistant: 'Ask the documents',
  greeting: 'Hi! Ask me anything about the documents on the left — I’ll answer with the page I found it on.',
  start: ['Torque for the X-200 spindle bolts?', 'Notice period to end the Supplier A contract?', 'How do we inspect incoming steel?', 'Travel allowance for Delhi?'],
  docs: [
    { title: 'Employee handbook 2026', pages: 84, updated: 'Sep 2026' },
    { title: 'Machine X-200 service manual', pages: 212, updated: 'Jun 2026' },
    { title: 'Vendor contract — Supplier A', pages: 36, updated: 'Aug 2026' },
    { title: 'Quality SOP — incoming inspection', pages: 18, updated: 'Oct 2026' },
  ],
  intents: [
    {
      id: 'restricted',
      match: 'salary of|how much does .* earn|ceo.*(pay|salary)|everyone.*salar',
      confidence: 0.97,
      steps: [{ icon: 'guard', text: 'Access check: salary data is restricted to HR' }],
      reply: 'I can’t share other people’s salary details — that information is limited to HR. I can help with policies, manuals and contracts.',
    },
    {
      id: 'torque',
      match: 'torque|spindle|bolt|tighten',
      confidence: 0.94,
      steps: [
        { icon: 'tool', text: 'search(“spindle bolt torque”, docs = X-200 manual)' },
        { icon: 'source', text: 'X-200 service manual · p. 118, table 7.2' },
      ],
      reply: 'Tighten the X-200 spindle bolts to **45 N·m** in a criss-cross pattern, in two passes (20 N·m, then 45 N·m).\nSource: X-200 service manual, p. 118 (table 7.2).',
      quick: ['Service interval for the X-200?', 'How do we inspect incoming steel?'],
    },
    {
      id: 'service',
      match: 'service interval|maintenance|how often|oil|lubric|x-?200',
      confidence: 0.9,
      steps: [{ icon: 'source', text: 'X-200 service manual · p. 96' }],
      reply: 'Change the spindle oil every **500 running hours** and inspect the belts every **250 hours**.\nSource: X-200 service manual, p. 96.',
    },
    {
      id: 'notice',
      match: 'notice|terminat|end the|exit|cancel|supplier a',
      confidence: 0.93,
      steps: [
        { icon: 'tool', text: 'search(“termination notice”, docs = Supplier A contract)' },
        { icon: 'source', text: 'Vendor contract — Supplier A · clause 14.2, p. 22' },
      ],
      reply: 'Either side can end the Supplier A contract with **60 days’ written notice**; orders already confirmed must still be delivered.\nSource: Supplier A contract, clause 14.2 (p. 22).',
      quick: ['What are the late-delivery penalties?'],
    },
    {
      id: 'penalty',
      match: 'penalt|late deliver|delay|liquidated',
      confidence: 0.9,
      steps: [{ icon: 'source', text: 'Vendor contract — Supplier A · clause 9.1, p. 15' }],
      reply: 'For late delivery the supplier pays **0.5% of the order value per week**, capped at **5%**.\nSource: Supplier A contract, clause 9.1 (p. 15).',
    },
    {
      id: 'inspection',
      match: 'inspect|incoming|steel|quality|sampl|test',
      confidence: 0.92,
      steps: [{ icon: 'source', text: 'Quality SOP · section 3, pp. 4–6' }],
      reply: 'For incoming steel: check the mill test certificate, measure thickness at **5 points** per sheet and bend-test **1 coil in 20**. Tag and reject anything outside ±0.05 mm.\nSource: Quality SOP, section 3 (pp. 4–6).',
    },
    {
      id: 'travel',
      match: 'travel|allowance|\\bda\\b|delhi|hotel|per diem|trip',
      confidence: 0.91,
      steps: [
        { icon: 'tool', text: 'access.check(role = “Sales executive”)' },
        { icon: 'source', text: 'Employee handbook · §8.3, p. 41' },
      ],
      reply: 'For Delhi (a Tier-1 city), sales executives can claim a hotel up to **₹4,500 a night** and a daily allowance of **₹1,200**, with bills.\nSource: Employee handbook, §8.3 (p. 41).',
    },
    {
      id: 'human',
      match: 'human|person|someone|expert|talk to',
      confidence: 0.99,
      handoff: true,
      steps: [{ icon: 'handoff', text: 'Route to the document owner with a summary' }],
      reply: 'I’ll pass this to the right person with a summary of your question.',
    },
  ],
  fallback: {
    id: 'not_found',
    match: '.^',
    confidence: 0.38,
    steps: [{ icon: 'guard', text: 'Nothing relevant in the documents you can access — don’t guess' }],
    reply: 'I couldn’t find that in the documents I can read, so I won’t guess. Try rephrasing — or I can send the question to the document’s owner.',
    quick: ['Talk to a person'],
  },
  human: { name: 'Anil', reply: 'Hi, Anil from the plant team — I’ve seen your question. What do you need?' },
};

// ─── AI resume screening ────────────────────────────────────────────────
export const resumeScreeningDemo: ExtractSkin = {
  engine: 'extract',
  mode: 'rank',
  address: 'hire.yourcompany.in/openings/inside-sales',
  title: 'Screening — Inside Sales Executive',
  button: 'Read and rank 6 CVs',
  job: {
    title: 'Inside Sales Executive — B2B software',
    mustHave: ['1+ year of B2B or inside sales', 'English and Hindi', 'Has used a CRM'],
    niceToHave: ['Software or IT sales', 'Lucknow, or open to relocate', 'Graduate in any stream'],
  },
  docs: [
    {
      id: 'c1',
      name: 'Aditi Verma',
      kind: 'CV · 2 pages · PDF',
      preview: ['Inside sales, SaaS — 2.5 years', 'Zoho CRM, LinkedIn Sales Navigator', 'Lucknow'],
      fields: [
        { label: 'Experience', value: '2 yrs 6 mos, inside sales (SaaS)', confidence: 0.96 },
        { label: 'Languages', value: 'English, Hindi', confidence: 0.93 },
        { label: 'CRM', value: 'Zoho CRM', confidence: 0.95 },
        { label: 'Location', value: 'Lucknow', confidence: 0.98 },
        { label: 'Education', value: 'BBA, 2021', confidence: 0.97 },
      ],
      checks: [
        { label: 'B2B sales', ok: true },
        { label: 'English & Hindi', ok: true },
        { label: 'CRM', ok: true },
      ],
      score: 91,
      reasons: ['Two and a half years of inside sales for a software product — a direct match', 'Uses Zoho CRM daily and lists monthly targets', 'Already in Lucknow'],
      verdict: 'Strong match — every must-have, plus software sales.',
    },
    {
      id: 'c2',
      name: 'Mohit Gupta',
      kind: 'CV · 1 page · Word',
      preview: ['Telecaller, real estate — 1 year', 'Excel', 'Kanpur'],
      fields: [
        { label: 'Experience', value: '1 yr 2 mos, telecalling (home buyers)', confidence: 0.9 },
        { label: 'Languages', value: 'Hindi; English (basic)', confidence: 0.71 },
        { label: 'CRM', value: 'Not mentioned', confidence: 0.88 },
        { label: 'Location', value: 'Kanpur, open to relocate', confidence: 0.9 },
        { label: 'Education', value: 'B.Com, 2022', confidence: 0.96 },
      ],
      checks: [
        { label: 'B2B sales', ok: false, note: 'Calling home buyers is consumer (B2C) sales, not B2B' },
        { label: 'English & Hindi', ok: false, note: 'English listed as basic — confirm on a call' },
        { label: 'CRM', ok: false, note: 'No CRM mentioned' },
      ],
      score: 46,
      reasons: ['Sales calling experience, but with consumers rather than businesses', 'No CRM on the CV', 'Open to relocating'],
      verdict: 'Misses two must-haves — review only if the pipeline is thin.',
    },
    {
      id: 'c3',
      name: 'Sana Khan',
      kind: 'CV · 2 pages · PDF',
      preview: ['Business development, IT services — 3 years', 'HubSpot, Apollo', 'Noida'],
      fields: [
        { label: 'Experience', value: '3 yrs, business development (IT services)', confidence: 0.94 },
        { label: 'Languages', value: 'English, Hindi, Urdu', confidence: 0.92 },
        { label: 'CRM', value: 'HubSpot', confidence: 0.95 },
        { label: 'Location', value: 'Noida', confidence: 0.97 },
        { label: 'Education', value: 'B.Tech, 2020', confidence: 0.96 },
      ],
      checks: [
        { label: 'B2B sales', ok: true },
        { label: 'English & Hindi', ok: true },
        { label: 'CRM', ok: true },
      ],
      score: 84,
      reasons: ['Three years selling IT services to businesses', 'HubSpot and outbound prospecting tools', 'Based in Noida — relocation not mentioned'],
      verdict: 'Strong match — ask about moving to Lucknow.',
    },
    {
      id: 'c4',
      name: 'Rahul Yadav',
      kind: 'CV · 1 page · PDF',
      preview: ['Field sales, FMCG — 4 years', 'Salesforce (basic)', 'Lucknow'],
      fields: [
        { label: 'Experience', value: '4 yrs, distributor sales (FMCG)', confidence: 0.93 },
        { label: 'Languages', value: 'Hindi, English', confidence: 0.86 },
        { label: 'CRM', value: 'Salesforce (basic)', confidence: 0.78 },
        { label: 'Location', value: 'Lucknow', confidence: 0.98 },
        { label: 'Education', value: 'BA, 2018', confidence: 0.95 },
      ],
      checks: [
        { label: 'B2B sales', ok: true, note: 'Selling to distributors and retailers counts as B2B' },
        { label: 'English & Hindi', ok: true },
        { label: 'CRM', ok: true, note: 'Listed as basic' },
      ],
      score: 72,
      reasons: ['Four years of B2B selling, in the field rather than inside sales', 'Some CRM use', 'In Lucknow'],
      verdict: 'Good match on the basics — no software sales yet.',
    },
    {
      id: 'c5',
      name: 'Neha Joshi',
      kind: 'CV · 1 page · PDF',
      preview: ['MBA (marketing), 2026', 'Internship: inside sales, 3 months', 'Lucknow'],
      fields: [
        { label: 'Experience', value: '3-month internship, inside sales', confidence: 0.95 },
        { label: 'Languages', value: 'English, Hindi', confidence: 0.94 },
        { label: 'CRM', value: 'HubSpot (internship)', confidence: 0.82 },
        { label: 'Location', value: 'Lucknow', confidence: 0.98 },
        { label: 'Education', value: 'MBA, 2026', confidence: 0.97 },
      ],
      checks: [
        { label: 'B2B sales', ok: false, note: 'Three-month internship only' },
        { label: 'English & Hindi', ok: true },
        { label: 'CRM', ok: true },
      ],
      score: 58,
      reasons: ['Relevant internship and a CRM, but under the one-year bar', 'Strong education for the role'],
      verdict: 'Promising fresher — below the experience bar.',
    },
    {
      id: 'c6',
      name: 'Imran Siddiqui',
      kind: 'CV · 2 pages · PDF',
      preview: ['Inside sales, ed-tech — 1.5 years', 'LeadSquared', 'Lucknow'],
      fields: [
        { label: 'Experience', value: '1 yr 6 mos, inside sales (ed-tech)', confidence: 0.95 },
        { label: 'Languages', value: 'English, Hindi', confidence: 0.91 },
        { label: 'CRM', value: 'LeadSquared', confidence: 0.94 },
        { label: 'Location', value: 'Lucknow', confidence: 0.98 },
        { label: 'Education', value: 'B.Sc, 2022', confidence: 0.96 },
      ],
      checks: [
        { label: 'B2B sales', ok: true, note: 'Ed-tech inside sales, mostly to colleges' },
        { label: 'English & Hindi', ok: true },
        { label: 'CRM', ok: true },
      ],
      score: 79,
      reasons: ['A year and a half of inside sales with daily CRM use', 'Sold programmes to colleges — business buyers', 'In Lucknow'],
      verdict: 'Good match — inside sales with a CRM.',
    },
  ],
};

// ─── Ask your data ──────────────────────────────────────────────────────
export const askYourDataDemo: AskDataSkin = {
  engine: 'askdata',
  address: 'ask.yourbusiness.in',
  source: 'ERP · sales, items, customers, stock',
  tables: [
    { name: 'sales', columns: ['date', 'item_id', 'customer_id', 'qty', 'amount'] },
    { name: 'items', columns: ['item_id', 'name', 'category'] },
    { name: 'customers', columns: ['customer_id', 'name', 'city'] },
    { name: 'stock', columns: ['item_id', 'godown', 'qty'] },
  ],
  questions: [
    {
      q: 'Which products sold less this month than last?',
      match: 'less|drop|declin|fell|lower|down',
      sql: `SELECT i.name,
       SUM(CASE WHEN s.date <  '2026-10-01' THEN s.amount END) AS september,
       SUM(CASE WHEN s.date >= '2026-10-01' THEN s.amount END) AS october
FROM sales s
JOIN items i ON i.item_id = s.item_id
WHERE s.date >= '2026-09-01'
GROUP BY i.name
HAVING october < september
ORDER BY september - october DESC
LIMIT 5;`,
      columns: ['Item', 'September ₹', 'October ₹', 'Drop ₹'],
      rows: [
        ['Mustard oil 1 L', 412000, 318500, 93500],
        ['Basmati rice 5 kg', 386000, 341200, 44800],
        ['Tea 500 g', 214500, 186900, 27600],
        ['Toor dal 1 kg', 168200, 152400, 15800],
        ['Cream biscuits', 98300, 91700, 6600],
      ],
      chart: { label: 0, value: 3 },
      answer: 'Five items sold less in October than in September; mustard oil fell the most — by ₹93,500, or 23%.',
    },
    {
      q: 'Who are our top 5 customers this quarter?',
      match: 'top|best|biggest|largest|customer',
      sql: `SELECT c.name, c.city, SUM(s.amount) AS sales
FROM sales s
JOIN customers c ON c.customer_id = s.customer_id
WHERE s.date >= '2026-10-01'
GROUP BY c.name, c.city
ORDER BY sales DESC
LIMIT 5;`,
      columns: ['Customer', 'City', 'Sales ₹'],
      rows: [
        ['Gupta Kirana Stores', 'Lucknow', 612400],
        ['Shree Balaji Traders', 'Kanpur', 548900],
        ['New Fresh Mart', 'Lucknow', 497300],
        ['Agarwal & Sons', 'Barabanki', 402100],
        ['City Supermarket', 'Sitapur', 371800],
      ],
      chart: { label: 0, value: 2 },
      answer: 'Gupta Kirana Stores leads this quarter with ₹6.12 lakh; together the top five bought ₹24.33 lakh.',
    },
    {
      q: 'Sales by city in October',
      match: 'city|cities|region|area|where',
      sql: `SELECT c.city, SUM(s.amount) AS sales,
       COUNT(DISTINCT s.customer_id) AS customers
FROM sales s
JOIN customers c ON c.customer_id = s.customer_id
WHERE s.date >= '2026-10-01' AND s.date < '2026-11-01'
GROUP BY c.city
ORDER BY sales DESC;`,
      columns: ['City', 'Sales ₹', 'Customers'],
      rows: [
        ['Lucknow', 3184500, 142],
        ['Kanpur', 1672300, 68],
        ['Barabanki', 742800, 31],
        ['Sitapur', 618200, 27],
        ['Unnao', 402600, 19],
      ],
      chart: { label: 0, value: 1 },
      answer: 'Lucknow brought in 48% of October’s sales — ₹31.8 lakh from 142 customers.',
    },
    {
      q: 'Which items will run out next week?',
      match: 'run out|stock|out of|reorder|next week',
      sql: `SELECT i.name, st.qty AS in_stock,
       ROUND(st.qty / (SUM(s.qty) / 28.0), 1) AS days_left
FROM stock st
JOIN items i ON i.item_id = st.item_id
JOIN sales s ON s.item_id = st.item_id
            AND s.date >= CURRENT_DATE - 28
GROUP BY i.name, st.qty
HAVING st.qty / (SUM(s.qty) / 28.0) < 7
ORDER BY days_left;`,
      columns: ['Item', 'In stock', 'Days left'],
      rows: [
        ['Sugar 1 kg', 140, 2.4],
        ['Wheat atta 5 kg', 96, 3.1],
        ['Tea 250 g', 210, 5.6],
      ],
      chart: { label: 0, value: 2 },
      answer: 'At the last four weeks’ pace, three items run out within a week — sugar first, in about 2 days.',
    },
  ],
  fallback: 'I couldn’t turn that into a safe query on this data. Try asking about sales, items, customers or stock — ideally with a time period.',
};
