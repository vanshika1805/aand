import type { CatalogueEntry } from './types';
import { aiLiveWave3 } from './live/ai-wave3';
import { aiLiveWave2 } from './live/ai-wave2';
import { aiLive } from './live/ai';

/** AI development samples. Groups: AI agents & chatbots · AI automation · Custom AI & ML · AI-powered apps. */

export const ai: CatalogueEntry[] = [
  ...aiLiveWave3,
  ...aiLiveWave2,
  ...aiLive,
  // ─── Live (full pages) ───────────────────────────────────────────
  {
    slug: 'whatsapp-ai-sales-agent',
    status: 'live',
    demo: 'agent',
    name: 'WhatsApp AI Sales & Support Agent',
    system: 'Agent',
    category: 'ai',
    group: 'AI agents & chatbots',
    kind: 'AI tool',
    industries: ['retail', 'education', 'professional-services', 'real-estate'],
    audience: 'E-commerce, education & services',
    pain: 'Our team answers the same fifty questions all day — and misses the real buyers.',
    title: 'Answers in seconds, *a human when it matters.*',
    summary:
      'A WhatsApp AI agent that answers from your own policies and catalogue, checks orders, captures leads and hands over to a person with a summary.',
    hero: 'Order status, returns, product advice and fees — answered instantly from your own data, day and night. When a question needs a person, the agent hands over with the context.',
    tone: 'indigo',
    facts: [
      { value: '24×7', label: 'Answers' },
      { value: 'Sources', label: 'Shown with every answer' },
      { value: '3', label: 'Tools: orders, CRM, tickets' },
      { value: 'Handoff', label: 'To a human, with a summary' },
    ],
    scenario: [
      'An online store or coaching institute gets hundreds of WhatsApp messages a day. Most are the same questions: where is my order, what is the return policy, which product suits me, what are the fees.',
      'Two people answer by hand. Replies take hours at peak, nobody answers after 9 pm, and a buyer ready to pay waits in the same queue as “where is my parcel?”.',
    ],
    costs: [
      { title: 'Slow replies', text: 'Shoppers buy from whoever answers first.' },
      { title: 'Night-time silence', text: 'Enquiries after hours go cold by morning.' },
      { title: 'Repetitive work', text: 'Skilled staff spend the day on copy-paste answers.' },
      { title: 'Buyers lost in the queue', text: 'Hot leads wait behind routine questions.' },
    ],
    approach: [
      { title: 'Grounded in your data', text: 'The agent answers from your policies, catalogue and FAQs (retrieval), and shows which source it used. If it isn’t in the sources, it doesn’t guess.' },
      { title: 'Tools, not just talk', text: 'It looks up orders, opens return tickets and saves leads to the CRM through your existing systems.' },
      { title: 'Knows when to hand over', text: 'Low confidence, an upset customer or a big order goes to a person, with a summary of the chat so far.' },
      { title: 'Tested before launch', text: 'A set of real customer questions is run on every change, and conversations are reviewed for accuracy and tone.' },
    ],
    beforeAfter: [
      { topic: '“Where is my order?”', before: 'Staff check the courier site', after: 'Answered from the order system in seconds' },
      { topic: 'After 9 pm', before: 'No reply until morning', after: 'Answered, leads captured' },
      { topic: 'Product advice', before: 'Depends who is on shift', after: 'Consistent, from the catalogue' },
      { topic: 'Tricky case', before: 'Lost in a long queue', after: 'Handed to a person with context' },
    ],
    modules: ['Knowledge base (RAG)', 'Order & CRM tools', 'Lead capture', 'Human handoff inbox', 'Guardrails & evaluations', 'Conversation analytics'],
    flow: {
      inputs: ['WhatsApp messages', 'Policies, catalogue & FAQs', 'Order system & CRM'],
      engine: ['Intent & retrieval', 'Language model (Claude, GPT or Gemini)', 'Guardrails & confidence check'],
      outputs: ['Grounded replies with sources', 'Tickets & leads in your tools', 'Human handoff with summary'],
    },
    measures: [
      { title: 'First response time', text: 'Seconds instead of hours.' },
      { title: 'Resolved without a human', text: 'Share of chats the agent closes correctly.' },
      { title: 'After-hours leads', text: 'Enquiries captured while the office is closed.' },
      { title: 'Customer rating', text: 'Thumbs up / down after each chat.' },
    ],
    stack: ['Claude / GPT / Gemini', 'WhatsApp Business API', 'Vector database', 'Node.js', 'Your order system & CRM APIs'],
    tryThis: [
      'Tap “Where is my order?” — watch the agent call the order tool.',
      'Ask for product advice, then ask for a person to see the handoff.',
      'Type your own question; the panel shows what the agent did.',
    ],
    services: ['ai-agents', 'ai-automation', 'custom-ai'],
    keyword: 'WhatsApp AI chatbot',
    question: 'What is a WhatsApp AI chatbot?',
    seoTitle: 'WhatsApp AI Chatbot for Sales & Support — Live Demo',
    answer:
      'A WhatsApp AI agent answers customer messages from your own policies, catalogue and FAQs, looks up orders, saves leads to your CRM and hands the chat to a person — with a summary — when a question needs one. It replies day and night on the official WhatsApp Business Platform.',
    result: {
      label: 'Reply to a message sent after office hours',
      before: 'Next morning',
      after: 'At once, 24×7',
      basis: 'fact',
      how: 'The agent runs around the clock. In this demo the replies are scripted to show what a built agent does.',
    },
    calculator: { task: 'routine question', per: 'day', defaultVolume: 150, defaultMinutesNow: 2, minutesWithSystem: 0.2 },
    customise: {
      core: ['Knowledge base from your documents', 'Order & CRM look-ups', 'Lead capture', 'Human handoff'],
      addOns: ['Instagram & website chat', 'Hindi and regional languages', 'Voice notes understood', 'Payment links', 'Appointment booking', 'Broadcast follow-ups', 'Conversation analytics'],
      integrations: ['WhatsApp Business Platform', 'Shopify / WooCommerce', 'Zoho, HubSpot or your CRM', 'Google Sheets', 'Razorpay', 'Freshdesk / Zendesk'],
      typical: ['Your brand voice and greeting', 'Topics the agent must not answer', 'When to hand over to a person', 'Working-hours rules', 'The languages your customers write in'],
    },
    faqs: [
      { q: 'Is an AI chatbot allowed on WhatsApp?', a: 'Yes, on the official WhatsApp Business Platform. Messages to a customer more than 24 hours after their last message must use pre-approved templates.' },
      { q: 'What happens when the AI doesn’t know the answer?', a: 'It doesn’t guess. It says it will check and hands the chat to a person with a summary of the conversation so far.' },
      { q: 'Which AI model does it use?', a: 'We choose per project — Claude, GPT or Gemini — by language, accuracy and cost, and can switch later without rebuilding the agent.' },
      { q: 'Can it reply in Hindi?', a: 'Yes. It understands and replies in Hindi, Hinglish and other Indian languages, in whichever language the customer writes.' },
      { q: 'Is the demo on this page a real AI?', a: 'No — it is scripted, so it behaves the same for everyone and needs no API key. A built agent uses a language model that answers from your own data.' },
    ],
    posts: ['ai-agents-for-business'],
    updated: '2026-10-15',
  },
  {
    slug: 'ai-invoice-reader',
    status: 'live',
    demo: 'reader',
    name: 'AI Bill Reader',
    system: 'Bills',
    category: 'ai',
    group: 'AI automation',
    kind: 'AI tool',
    industries: ['distribution', 'manufacturing', 'professional-services', 'retail'],
    audience: 'Accounts teams, distributors & manufacturers',
    pain: 'Our accounts team retypes every supplier bill into the accounting software.',
    title: 'Supplier bills that *enter themselves.*',
    summary:
      'AI reads supplier bills, checks them against the purchase order and GSTIN rules, and posts them to accounting — people review only what is flagged.',
    hero: 'Forward a bill — PDF, photo or scan. The AI reads every field, checks it against the purchase order and the tax rules, and only asks a person about what doesn’t match.',
    tone: 'blue',
    facts: [
      { value: '3', label: 'Sample bills to try' },
      { value: '6', label: 'Automatic checks' },
      { value: 'PO match', label: 'Rates & quantities' },
      { value: 'Tally / Zoho', label: 'Posting targets' },
    ],
    scenario: [
      'An accounts team receives hundreds of supplier bills a month — PDFs by email, photos on WhatsApp, paper with the delivery. Each one is typed into the accounting software by hand.',
      'Typing is slow, but checking is worse: a rate that differs from the purchase order, a duplicate bill or a wrong GSTIN is easy to miss until money has already gone out.',
    ],
    costs: [
      { title: 'Hours of typing', text: 'Every field of every bill, keyed in by hand.' },
      { title: 'Overpayments', text: 'Rates that don’t match the PO slip through.' },
      { title: 'Duplicate payments', text: 'The same bill arrives twice, by email and WhatsApp.' },
      { title: 'Late month-end', text: 'Books close days after the month ends.' },
    ],
    approach: [
      { title: 'Read anything', text: 'A vision language model reads PDFs, photos and scans into supplier, GSTIN, dates, line items and tax — with a confidence score per field.' },
      { title: 'Check everything', text: 'GSTIN check digit, totals that add up, tax split versus place of supply, and duplicates by supplier and bill number.' },
      { title: 'Match to the PO', text: 'Rates and quantities are matched against the purchase order and goods receipt, line by line.' },
      { title: 'People review exceptions', text: 'Clean bills post straight to Tally or Zoho Books; only flagged fields go to a reviewer.' },
    ],
    beforeAfter: [
      { topic: 'Data entry', before: 'Every field typed by hand', after: 'Read automatically, confidence per field' },
      { topic: 'PO check', before: 'Spot checks, if there is time', after: 'Every line matched to the PO' },
      { topic: 'Duplicates', before: 'Noticed after paying twice', after: 'Blocked before posting' },
      { topic: 'Reviewer’s time', before: 'Spent on every bill', after: 'Spent only on exceptions' },
    ],
    modules: ['Capture (email, WhatsApp, upload)', 'AI extraction', 'Validation rules', 'PO & GRN matching', 'Review queue', 'Tally / Zoho Books sync'],
    flow: {
      inputs: ['PDF, photo or scan', 'Purchase orders & GRNs', 'Supplier master'],
      engine: ['Vision language model', 'Validation & duplicate rules', 'Three-way match'],
      outputs: ['Vouchers in Tally / Zoho', 'Review queue for exceptions', 'Audit trail'],
    },
    measures: [
      { title: 'Minutes per bill', text: 'From arrival to posted.' },
      { title: 'Straight-through rate', text: 'Bills posted with no human edits.' },
      { title: 'Mismatches caught', text: 'Rate, quantity and duplicate issues found before payment.' },
      { title: 'Month-end close', text: 'Days from month end to closed books.' },
    ],
    stack: ['Claude / Gemini vision', 'OCR fallback', 'Python', 'PostgreSQL', 'Tally XML / Zoho Books API'],
    tryThis: [
      'Pick the “Rate mismatch” bill and press “Read bill”.',
      'Watch each field fill in with its confidence score.',
      'See which checks fail — and why it goes to review instead of posting.',
    ],
    services: ['ai-automation', 'custom-ai', 'ai-agents'],
    keyword: 'AI invoice processing',
    seoTitle: 'AI Invoice Processing — Bills Into Tally, Live Demo',
    answer:
      'AI invoice processing reads supplier bills — PDFs, photos or scans — into fields such as supplier, GSTIN, dates, line items and tax, checks them against the purchase order and GST rules, and posts clean bills to Tally or Zoho Books. People only review the fields the AI flags.',
    result: {
      label: 'Checks run on every bill',
      before: 'Spot checks, if there is time',
      after: '6 automatic checks',
      basis: 'fact',
      how: 'The demo runs six checks on each bill: GSTIN, totals, tax split, duplicates, PO rates and PO quantities.',
    },
    calculator: { task: 'supplier bill', per: 'month', defaultVolume: 400, defaultMinutesNow: 5, minutesWithSystem: 1 },
    customise: {
      core: ['Capture by email, WhatsApp & upload', 'AI extraction', 'Validation rules', 'Review queue'],
      addOns: ['PO & GRN three-way match', 'Duplicate blocking', 'Vendor master clean-up', 'Expense receipts', 'Approval workflows', 'Payment file for the bank'],
      integrations: ['Tally (XML)', 'Zoho Books', 'SAP Business One', 'Gmail / Outlook', 'WhatsApp Business API', 'Google Drive'],
      typical: ['Your ledgers and cost centres', 'Tolerance for rate differences', 'Approval limits by amount', 'Supplier-specific layouts', 'Month-end reports'],
    },
    faqs: [
      { q: 'How accurate is AI invoice extraction?', a: 'It depends on the bills. Every field gets a confidence score; low-confidence fields and failed checks go to a reviewer, so mistakes are caught before posting rather than after.' },
      { q: 'Can it read photos taken on a phone?', a: 'Yes. Vision language models read PDFs, scans and phone photos. Very blurred or cut-off photos are flagged for a person.' },
      { q: 'Does it post straight into Tally?', a: 'Yes. Approved bills are posted as purchase vouchers through Tally’s XML interface, or to Zoho Books through its API.' },
      { q: 'What is a three-way match?', a: 'Comparing the bill with the purchase order and the goods receipt, line by line, so you pay only for what you ordered and actually received.' },
      { q: 'Is our financial data safe?', a: 'Bills travel over encrypted connections, are stored on the server you choose, and are processed through AI providers whose business APIs do not train on your data.' },
    ],
    updated: '2026-10-15',
  },



  // ─── AI-powered apps ────────────────────────────────────────────
];
