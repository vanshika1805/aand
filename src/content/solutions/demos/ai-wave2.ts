/**
 * Sample data for the wave-2 AI demos (D-053, D-054). Scripted conversations and documents, placeholder
 * names; amounts are sample data. Patterns are case-insensitive regular expression sources, checked in order.
 */
import type { ChatSkin, ExtractSkin, ForecastSkin, GenerateSkin, VisionSkin } from '../skins';

// ─── HR policy assistant ────────────────────────────────────────────────
export const hrAssistantDemo: ChatSkin = {
  engine: 'chat',
  mode: 'assistant',
  address: 'hr.yourcompany.in/ask',
  assistant: 'HR assistant',
  greeting: 'Hi! I answer from our HR policies and your own HR records — leave, reimbursements, notice period and more.',
  start: ['What’s my leave balance?', 'How do I claim my mobile bill?', 'What is the notice period?', 'Maternity leave policy?'],
  docs: [
    { title: 'HR policy 2026', pages: 42, updated: 'Apr 2026' },
    { title: 'Leave policy', pages: 12, updated: 'Apr 2026' },
    { title: 'Travel & expense policy', pages: 18, updated: 'Jul 2026' },
    { title: 'Code of conduct', pages: 24, updated: 'Jan 2026' },
  ],
  intents: [
    {
      id: 'restricted',
      match: 'salary of|someone else|colleague.*(salary|pay)|how much does .* earn',
      confidence: 0.97,
      steps: [{ icon: 'guard', text: 'Access check: other people’s pay is never shared' }],
      reply: 'I can’t share anyone else’s salary or personal details. I can help with your own records and with policies.',
    },
    {
      id: 'posh',
      match: 'harass|posh|unsafe|inappropriate',
      confidence: 0.96,
      handoff: true,
      steps: [
        { icon: 'guard', text: 'Sensitive topic: offer a person straight away' },
        { icon: 'source', text: 'Code of conduct · §7, Internal Committee' },
      ],
      reply: 'I’m sorry you’re dealing with this. You can raise a complaint in confidence with the **Internal Committee** (ic@yourcompany.in), under the POSH Act. I’m connecting you with HR now.',
    },
    {
      id: 'carry',
      match: 'carry forward|carry over|lapse',
      confidence: 0.92,
      steps: [{ icon: 'source', text: 'Leave policy · §2.3' }],
      reply: 'Casual leave **doesn’t carry forward** — unused casual leave lapses on 31 March. Earned leave carries forward up to **30 days**.\nSource: Leave policy, §2.3.',
    },
    {
      id: 'balance',
      match: 'balance|how many leaves|leaves left|leave left',
      confidence: 0.95,
      steps: [
        { icon: 'tool', text: 'hrms.leave_balance(employee = you)' },
        { icon: 'source', text: 'Leave policy · §2' },
      ],
      reply: 'You have **9 casual**, **6 sick** and **14 earned** leaves left this year.\nSource: your HR record and the Leave policy, §2.',
      quick: ['How do I apply for leave?', 'Can I carry forward casual leave?'],
    },
    {
      id: 'reimburse',
      match: 'reimburs|claim|expense|mobile|internet|bill',
      confidence: 0.93,
      steps: [{ icon: 'source', text: 'Travel & expense policy · §6' }],
      reply: 'Mobile and internet bills are reimbursed up to **₹1,000 a month**. Upload the bill in the HR app under **Claims** by the 5th of the next month.\nSource: Travel & expense policy, §6.',
    },
    {
      id: 'apply',
      match: 'apply|request|take leave|how do i',
      confidence: 0.91,
      steps: [{ icon: 'source', text: 'Leave policy · §4' }],
      reply: 'Apply in the HR app under **Leave → New request**, at least **3 working days** ahead for planned leave. Your manager approves it there, and your balance updates.\nSource: Leave policy, §4.',
    },
    {
      id: 'maternity',
      match: 'maternity|paternity|parental|baby',
      confidence: 0.94,
      steps: [{ icon: 'source', text: 'HR policy · §9' }],
      reply: 'Maternity leave is **26 weeks** for the first two children, as the Maternity Benefit Act provides. Paternity leave is **5 working days** under our policy.\nSource: HR policy, §9.',
    },
    {
      id: 'notice',
      match: 'notice|resign|quit|leaving the company',
      confidence: 0.93,
      steps: [{ icon: 'source', text: 'HR policy · §14' }],
      reply: 'The notice period is **30 days** for staff and **60 days** for managers. It can be shortened or bought out with your manager’s approval.\nSource: HR policy, §14.',
    },
    {
      id: 'human',
      match: 'human|person|someone from hr|talk to',
      confidence: 0.99,
      handoff: true,
      steps: [{ icon: 'handoff', text: 'Handoff → HR team, with a summary' }],
      reply: 'Connecting you with someone from HR — they’ll see this chat.',
    },
  ],
  fallback: {
    id: 'not_found',
    match: '.^',
    confidence: 0.39,
    steps: [{ icon: 'guard', text: 'Not in the HR documents — don’t guess' }],
    reply: 'That isn’t covered in our HR documents, so I won’t guess. I’ve sent your question to the HR team, and they’ll reply here.',
    quick: ['Talk to a person'],
  },
  human: { name: 'Priya (HR)', reply: 'Hi, this is Priya from HR. I’ve read your question — I’m here, take your time.' },
};

// ─── Hindi & multilingual chatbot ───────────────────────────────────────
export const hindiChatbotDemo: ChatSkin = {
  engine: 'chat',
  mode: 'widget',
  address: 'yourstore.in',
  assistant: 'Store assistant',
  site: { brand: 'Your Store', title: 'Ghar ka saaman, ghar tak.', text: 'Groceries and home essentials delivered across Lucknow — order on the website or on WhatsApp.' },
  greeting: 'नमस्ते! मैं हिंदी, English या Hinglish में मदद कर सकता हूँ। ऑर्डर, डिलीवरी या returns — क्या जानना है?',
  start: ['मेरा ऑर्डर कहाँ है?', 'Delivery kitne time mein hogi?', 'Can I return an item?', 'COD available hai?'],
  intents: [
    {
      id: 'order_hi',
      match: 'ऑर्डर|कहाँ',
      confidence: 0.95,
      steps: [
        { icon: 'intent', text: 'Language: Hindi · reply in Hindi' },
        { icon: 'tool', text: 'orders.lookup("#4471") → packed' },
      ],
      reply: 'आपका ऑर्डर **#4471** पैक हो गया है और **आज शाम 7 बजे तक** पहुँच जाएगा। डिलीवरी पार्टनर के निकलते ही WhatsApp पर ट्रैकिंग लिंक आ जाएगा।',
      quick: ['Delivery kitne time mein hogi?'],
    },
    {
      id: 'delivery',
      match: 'kitne|time|kab tak|delivery',
      confidence: 0.92,
      steps: [
        { icon: 'intent', text: 'Language: Hinglish · reply in Hinglish' },
        { icon: 'source', text: 'Delivery policy · Lucknow zones' },
      ],
      reply: 'Lucknow mein order **2–3 ghante** mein deliver hota hai. Shaam 6 baje ke baad ka order **agle din subah** aata hai.',
      quick: ['COD available hai?'],
    },
    {
      id: 'return_yes',
      match: 'haan|shuru|^yes|start a return',
      confidence: 0.93,
      steps: [
        { icon: 'intent', text: 'Language: Hinglish' },
        { icon: 'tool', text: 'returns.create("#4471") → RT-882' },
      ],
      reply: 'Ho gaya! Return request **RT-882** ban gayi hai. Pickup kal subah **10–12 baje** ke beech hoga.',
    },
    {
      id: 'return_en',
      match: 'return|refund|exchange|damaged',
      confidence: 0.93,
      steps: [
        { icon: 'intent', text: 'Language: English · reply in English' },
        { icon: 'source', text: 'Returns policy · §1' },
      ],
      reply: 'Yes — unopened items can be returned within **48 hours**, and damaged items are replaced free. Shall I start a return for order #4471?',
      quick: ['Haan, return shuru karo', 'No thanks'],
    },
    {
      id: 'cod',
      match: 'cod|cash|paise|payment|upi',
      confidence: 0.92,
      steps: [
        { icon: 'intent', text: 'Language: Hinglish' },
        { icon: 'source', text: 'Payments FAQ' },
      ],
      reply: 'Haan, **₹2,000 tak** ke order par cash on delivery milti hai. UPI aur card bhi chalte hain.',
    },
    {
      id: 'no',
      match: '^(no|nahi|nahin)\\b',
      confidence: 0.9,
      steps: [{ icon: 'intent', text: 'Conversation closing' }],
      reply: 'Theek hai! Kuch aur chahiye toh yahin likhiye — din ho ya raat.',
    },
    {
      id: 'human',
      match: 'insaan|person|human|baat karni|agent|talk',
      confidence: 0.99,
      handoff: true,
      steps: [{ icon: 'handoff', text: 'Handoff → support team (Sunita, online)' }],
      reply: 'Bilkul — aapko hamari team ki **Sunita** se jod raha hoon. Unhe is chat ki summary mil gayi hai.',
    },
    {
      id: 'greeting',
      match: '^(hi|hello|namaste|नमस्ते)\\b',
      confidence: 0.98,
      steps: [{ icon: 'intent', text: 'Greeting' }],
      reply: 'Namaste! Order, delivery ya returns — kya jaanna hai?',
    },
  ],
  fallback: {
    id: 'unknown',
    match: '.^',
    confidence: 0.4,
    steps: [{ icon: 'guard', text: 'No source above the threshold — don’t guess' }],
    reply: 'Maaf kijiye, iska jawab mere paas pakka nahi hai — main andaaza nahi lagaunga. Kya main aapko team se jod doon?',
    quick: ['Team se baat karni hai'],
  },
  human: { name: 'Sunita', reply: 'Namaste! Main Sunita, support team se. Bataiye, kaise madad karoon?' },
};

// ─── Admissions counsellor bot ──────────────────────────────────────────
export const admissionsBotDemo: ChatSkin = {
  engine: 'chat',
  mode: 'widget',
  address: 'yourcollege.edu.in/admissions',
  assistant: 'Admissions assistant',
  site: { brand: 'Your College', title: 'Admissions 2027 are open.', text: 'BBA, BCA, B.Com and MBA — scholarships, hostels and a placement cell. Ask the assistant anything.' },
  greeting: 'Hi! I can help with **courses, eligibility, fees, hostels and scholarships** — or book a call with a counsellor.',
  start: ['Am I eligible for BCA?', 'What are the BBA fees?', 'Is there a hostel?', 'Book a counselling call'],
  intents: [
    {
      id: 'book_details',
      match: '\\d{5}|tomorrow|today at|\\d+ ?am|\\d+ ?pm',
      confidence: 0.95,
      steps: [
        { icon: 'tool', text: 'calendar.book(counsellor, "tomorrow 11:00")' },
        { icon: 'tool', text: 'whatsapp.send(brochure + confirmation)' },
      ],
      reply: 'Booked, **Aman**! Your counselling call for **BCA** is **tomorrow at 11 am**. The brochure is on its way to WhatsApp.',
      capture: [
        { label: 'Name', value: 'Aman' },
        { label: 'Phone', value: '98390 •••••' },
        { label: 'Course', value: 'BCA' },
        { label: 'Call', value: 'Tomorrow, 11 am' },
      ],
    },
    {
      id: 'eligibility',
      match: 'eligib|qualif|percentage|marks|12th|class 12',
      confidence: 0.94,
      steps: [{ icon: 'source', text: 'Admission brochure 2027 · p. 6' }],
      reply: 'For **BCA** you need Class 12 in any stream with **at least 50%** (45% for reserved categories), with Mathematics or Computer Science as a subject.\nSource: Admission brochure 2027, p. 6.',
      quick: ['What are the BBA fees?', 'Book a counselling call'],
    },
    {
      id: 'fees',
      match: 'fee|cost|instal|emi',
      confidence: 0.92,
      steps: [{ icon: 'source', text: 'Fee structure 2027' }],
      reply: 'BBA is **₹78,000 a year**, payable in two instalments. Merit scholarships are available for 80% and above in Class 12.\nSource: Fee structure 2027.',
      quick: ['How do scholarships work?', 'Book a counselling call'],
    },
    {
      id: 'scholarship',
      match: 'scholar|merit|concession',
      confidence: 0.92,
      steps: [{ icon: 'source', text: 'Scholarship policy · §2' }],
      reply: 'Scholarships follow Class 12 marks: **80–89%: 10%**, **90–94%: 25%**, **95% and above: 50%** of tuition, renewed each year with a 7 CGPA.\nSource: Scholarship policy, §2.',
    },
    {
      id: 'hostel',
      match: 'hostel|stay|accommodation|room|mess',
      confidence: 0.93,
      steps: [{ icon: 'source', text: 'Hostel guide 2027' }],
      reply: 'Yes — separate on-campus hostels for boys and girls, with mess, Wi-Fi and 24×7 security, on twin sharing.\nSource: Hostel guide 2027.',
      quick: ['Book a campus visit'],
    },
    {
      id: 'placement',
      match: 'placement|job|package|recruit|compan',
      confidence: 0.9,
      steps: [
        { icon: 'source', text: 'Placement cell overview' },
        { icon: 'guard', text: 'Policy: no salary claims in chat' },
      ],
      reply: 'The placement cell runs training from the second year and invites recruiters for campus drives. I can’t quote salaries here — a counsellor can share last year’s placement report on a call.',
      quick: ['Book a counselling call'],
    },
    {
      id: 'book',
      match: 'book|call|counsel|visit|talk',
      confidence: 0.96,
      steps: [
        { icon: 'tool', text: 'calendar.free_slots("counsellor")' },
        { icon: 'tool', text: 'crm.create_lead({ source: "website chat" })' },
      ],
      reply: 'Counsellors are free **today 4–7 pm** and **tomorrow 10 am–1 pm**. Share your **name, phone and course** with a time.',
      quick: ['Aman, 98390 12345, BCA — tomorrow 11 am'],
    },
    {
      id: 'human',
      match: 'human|person|someone|real',
      confidence: 0.99,
      handoff: true,
      steps: [{ icon: 'handoff', text: 'Handoff → admissions office' }],
      reply: 'Connecting you with the admissions office — they can see this chat.',
    },
  ],
  fallback: {
    id: 'unknown',
    match: '.^',
    confidence: 0.4,
    steps: [{ icon: 'guard', text: 'Not in the admission documents — don’t guess' }],
    reply: 'I don’t have that in our admission documents, so I won’t guess. Shall I book a call with a counsellor?',
    quick: ['Book a counselling call'],
  },
  human: { name: 'Ms Kapoor', reply: 'Hello, I’m Ms Kapoor from admissions. Happy to help — what would you like to know?' },
};

// ─── AI email triage ────────────────────────────────────────────────────
export const emailTriageDemo: ExtractSkin = {
  engine: 'extract',
  mode: 'fields',
  address: 'mail.yourbrand.in/support',
  title: 'Shared inbox — support@',
  button: 'Read 6 new emails',
  docs: [
    {
      id: 'm1',
      name: 'Refund still not received — order #1043',
      kind: 'From Neha G. · 9:12 am',
      preview: ['It has been 8 days since I returned the earbuds…', 'This is the third time I am writing.'],
      fields: [
        { label: 'Type', value: 'Refund', confidence: 0.96 },
        { label: 'Urgency', value: 'High — 8 days waiting, third email', confidence: 0.91 },
        { label: 'Customer', value: 'Neha G. · repeat buyer', confidence: 0.97 },
        { label: 'Order', value: '#1043 · ₹2,499', confidence: 0.95 },
        { label: 'Route to', value: 'Refunds team', confidence: 0.93 },
        { label: 'Draft reply', value: 'Apologises; confirms the refund was issued on 22 Oct with the UTR; expected in 2 days', confidence: 0.84 },
      ],
      checks: [
        { label: 'Customer found', ok: true },
        { label: 'Order matched', ok: true },
        { label: 'Calm tone', ok: false, note: 'Frustrated customer — a person checks the draft before it goes' },
      ],
      verdict: 'Refunds team · high priority · draft ready for review.',
    },
    {
      id: 'm2',
      name: 'Quotation for 200 units',
      kind: 'From Agarwal Traders · 9:40 am',
      preview: ['We are interested in 200 units for our stores in Kanpur…', 'Please share your best price.'],
      fields: [
        { label: 'Type', value: 'Sales enquiry (B2B)', confidence: 0.94 },
        { label: 'Urgency', value: 'Medium', confidence: 0.86 },
        { label: 'Customer', value: 'New — Agarwal Traders, Kanpur', confidence: 0.88 },
        { label: 'Route to', value: 'Sales (B2B)', confidence: 0.95 },
        { label: 'Draft reply', value: 'Thanks them; asks for delivery city and timeline; attaches the price list', confidence: 0.87 },
      ],
      checks: [
        { label: 'Customer found', ok: false, note: 'New customer — lead created in the CRM' },
        { label: 'Calm tone', ok: true },
      ],
      verdict: 'Lead created · sales team assigned · draft ready.',
    },
    {
      id: 'm3',
      name: 'Invoice INV-2214 has the wrong GSTIN',
      kind: 'From Sharma Traders, accounts · 10:05 am',
      preview: ['Our GSTIN on the invoice is incorrect…', 'Please send a revised invoice.'],
      fields: [
        { label: 'Type', value: 'Billing correction', confidence: 0.95 },
        { label: 'Urgency', value: 'Medium', confidence: 0.88 },
        { label: 'Customer', value: 'Sharma Traders', confidence: 0.96 },
        { label: 'Reference', value: 'INV-2214', confidence: 0.98 },
        { label: 'Route to', value: 'Accounts', confidence: 0.96 },
        { label: 'Draft reply', value: 'Confirms the correct GSTIN and promises a revised invoice today', confidence: 0.86 },
      ],
      checks: [
        { label: 'Customer found', ok: true },
        { label: 'Invoice matched', ok: true },
        { label: 'Calm tone', ok: true },
      ],
      verdict: 'Accounts · draft ready.',
    },
    {
      id: 'm4',
      name: 'Please unsubscribe me',
      kind: 'From r.mehta@… · 10:20 am',
      preview: ['Please stop sending me promotional emails.'],
      fields: [
        { label: 'Type', value: 'Unsubscribe', confidence: 0.99 },
        { label: 'Action', value: 'Removed from the marketing list', confidence: 0.99 },
      ],
      checks: [{ label: 'Handled automatically', ok: true }],
      verdict: 'Done automatically — no reply needed.',
    },
    {
      id: 'm5',
      name: 'Your delivery partner was rude',
      kind: 'From Imran Q. · 10:31 am',
      preview: ['The delivery person shouted at my mother…', 'I want to speak to a manager.'],
      fields: [
        { label: 'Type', value: 'Complaint', confidence: 0.95 },
        { label: 'Urgency', value: 'High', confidence: 0.93 },
        { label: 'Customer', value: 'Imran Q. · order #1061', confidence: 0.9 },
        { label: 'Route to', value: 'Customer experience lead', confidence: 0.94 },
      ],
      checks: [
        { label: 'Customer found', ok: true },
        { label: 'Calm tone', ok: false, note: 'Upset customer asking for a manager — no automatic reply' },
      ],
      verdict: 'Escalated to a person · no draft sent.',
    },
    {
      id: 'm6',
      name: 'Re: carton supply for December',
      kind: 'From a packaging supplier · 10:44 am',
      preview: ['Attached is our revised rate card for December…'],
      fields: [
        { label: 'Type', value: 'Supplier', confidence: 0.92 },
        { label: 'Urgency', value: 'Low', confidence: 0.85 },
        { label: 'Route to', value: 'Purchase', confidence: 0.93 },
      ],
      checks: [{ label: 'Attachment saved', ok: true }],
      verdict: 'Routed to purchase · rate card filed.',
    },
  ],
};

// ─── KYC document extraction ────────────────────────────────────────────
export const kycDemo: ExtractSkin = {
  engine: 'extract',
  mode: 'fields',
  address: 'onboard.yourfinance.in/applications/LA-5520',
  title: 'Loan application LA-5520 — KYC',
  button: 'Read 5 documents',
  docs: [
    {
      id: 'k1',
      name: 'PAN card',
      kind: 'Phone photo',
      preview: ['INCOME TAX DEPARTMENT', 'Permanent Account Number Card'],
      fields: [
        { label: 'Name', value: 'RAKESH KUMAR SINGH', confidence: 0.97 },
        { label: 'PAN', value: 'ABCPS1234K', confidence: 0.98 },
        { label: 'Father’s name', value: 'RAM PRAKASH SINGH', confidence: 0.93 },
        { label: 'Date of birth', value: '14/08/1986', confidence: 0.95 },
      ],
      checks: [
        { label: 'PAN format', ok: true },
        { label: 'Name matches application', ok: true },
      ],
      verdict: 'Verified.',
    },
    {
      id: 'k2',
      name: 'Aadhaar — front',
      kind: 'Scan',
      preview: ['Government of India', 'XXXX XXXX 4821'],
      fields: [
        { label: 'Name', value: 'Rakesh Kumar Singh', confidence: 0.96 },
        { label: 'Aadhaar', value: 'XXXX XXXX 4821 (masked)', confidence: 0.99 },
        { label: 'Date of birth', value: '14-08-1986', confidence: 0.94 },
        { label: 'Gender', value: 'Male', confidence: 0.97 },
      ],
      checks: [
        { label: 'Number masked before storing', ok: true },
        { label: 'Date of birth matches PAN', ok: true },
      ],
      verdict: 'Verified · first 8 digits masked.',
    },
    {
      id: 'k3',
      name: 'Bank statement — Aug to Oct',
      kind: 'PDF · 6 pages',
      preview: ['Statement of account', 'Opening balance… Closing balance…'],
      fields: [
        { label: 'Account holder', value: 'RAKESH K SINGH', confidence: 0.92 },
        { label: 'Average balance', value: '₹42,300', confidence: 0.88 },
        { label: 'Monthly salary credit', value: '₹58,000', confidence: 0.9 },
        { label: 'Bounced cheques', value: '0', confidence: 0.96 },
      ],
      checks: [
        { label: 'Name matches', ok: true, note: 'Initial “K” matched to “Kumar”' },
        { label: 'Covers 3 months', ok: true },
      ],
      verdict: 'Verified.',
    },
    {
      id: 'k4',
      name: 'Electricity bill — address proof',
      kind: 'Scan',
      preview: ['Electricity bill', 'Consumer no. ••••••2210'],
      fields: [
        { label: 'Name on bill', value: 'Smt. Sunita Singh', confidence: 0.9 },
        { label: 'Address', value: '12/4 Vikas Nagar, Lucknow 226022', confidence: 0.86 },
        { label: 'Bill date', value: '05/10/2026', confidence: 0.93 },
      ],
      checks: [
        { label: 'Name matches applicant', ok: false, note: 'The bill is in the spouse’s name — ask for proof of relationship' },
        { label: 'Within 3 months', ok: true },
      ],
      verdict: 'Sent to review: name differs.',
    },
    {
      id: 'k5',
      name: 'Loan application form',
      kind: 'PDF · filled by hand',
      preview: ['Personal loan application', 'Applicant details…'],
      fields: [
        { label: 'Applicant', value: 'Rakesh Kumar Singh', confidence: 0.89 },
        { label: 'Mobile', value: '98•• ••• 210', confidence: 0.72 },
        { label: 'Loan amount', value: '₹3,00,000', confidence: 0.91 },
        { label: 'Employer', value: 'Sample Pvt Ltd', confidence: 0.76 },
      ],
      checks: [
        { label: 'Mobile number legible', ok: false, note: 'Handwritten digits — confirm on a call' },
        { label: 'Signature present', ok: true },
      ],
      verdict: 'Sent to review: two fields under 80%.',
    },
  ],
};

// ─── Automated WhatsApp reports ─────────────────────────────────────────
export const whatsappReportsDemo: GenerateSkin = {
  engine: 'generate',
  address: 'reports.yourbusiness.in/whatsapp',
  title: 'Morning summary on WhatsApp',
  hint: 'Written from your ERP, POS and accounts every morning, in your language.',
  source: {
    label: 'Yesterday’s data (sample)',
    lines: ['Sales: ₹4,82,300 from 214 bills', 'Collections: ₹3,10,000 · overdue ₹6.4 L with 31 retailers', 'Stock: 3 items below 5 days of cover', 'Top seller: mustard oil 1 L'],
  },
  inputs: [
    { id: 'report', label: 'Report', options: ['Daily', 'Weekly'] },
    { id: 'lang', label: 'Language', options: ['English', 'Hindi'] },
  ],
  button: 'Write the summary',
  format: 'message',
  output: {
    title: 'Summary',
    linesBy: 'lang',
    lines: {
      English: [
        'Good morning! Your {report} summary for {brand}:',
        '- **Sales:** ₹4.82 L from 214 bills — 6% above the same day last week',
        '- **Collections:** ₹3.10 L received; ₹6.4 L overdue with 31 retailers (largest: Gupta Kirana, City Mart, Balaji Traders)',
        '- **Stock:** sugar, atta and tea run out within 5 days — a draft PO is ready',
        '- **Top seller:** mustard oil 1 L',
        'Reply **1** for the overdue list, **2** to approve the PO.',
      ],
      Hindi: [
        'सुप्रभात! {brand} की {report} रिपोर्ट:',
        '- **बिक्री:** ₹4.82 लाख, 214 बिल — पिछले हफ़्ते इसी दिन से 6% ज़्यादा',
        '- **वसूली:** ₹3.10 लाख आए; 31 रिटेलर्स पर ₹6.4 लाख बाकी',
        '- **स्टॉक:** चीनी, आटा और चाय 5 दिन में ख़त्म होंगे — PO तैयार है',
        '- **सबसे ज़्यादा बिका:** सरसों का तेल 1 लीटर',
        'बाकी लिस्ट के लिए **1**, PO मंज़ूर करने के लिए **2** लिखें।',
      ],
    },
  },
  actions: [
    { label: 'Approve the schedule', toast: 'Scheduled — the {report} summary goes to WhatsApp at 8 am.' },
    { label: 'Copy text', toast: 'Summary copied.' },
  ],
};

// ─── Sales & demand forecasting ─────────────────────────────────────────
export const forecastingDemo: ForecastSkin = {
  engine: 'forecast',
  address: 'forecast.yourbusiness.in',
  title: 'Demand forecast — festive season',
  hint: 'Weekly sales by item. Switch festival effects off to see the plain trend.',
  periods: {
    history: ['31 Aug', '7 Sep', '14 Sep', '21 Sep', '28 Sep', '5 Oct', '12 Oct', '19 Oct', '26 Oct'],
    forecast: ['2 Nov', '9 Nov', '16 Nov', '23 Nov', '30 Nov', '7 Dec', '14 Dec', '21 Dec'],
  },
  items: [
    { id: 'gift', name: 'Dry-fruit gift box', unit: 'boxes', history: [120, 130, 128, 140, 150, 170, 210, 260, 320], forecast: [380, 300, 180, 150, 140, 135, 140, 150], stock: 600, leadPeriods: 2 },
    { id: 'ghee', name: 'Ghee 1 L', unit: 'L', history: [400, 410, 395, 420, 430, 450, 470, 500, 520], forecast: [540, 560, 520, 500, 510, 505, 500, 495], stock: 1400, leadPeriods: 2 },
    { id: 'sugar', name: 'Sugar 5 kg', unit: 'bags', history: [600, 610, 590, 620, 640, 650, 680, 700, 720], forecast: [740, 760, 700, 690, 700, 690, 680, 680], stock: 1200, leadPeriods: 1 },
  ],
  events: [
    { label: 'Diwali', index: 1, lift: 0.45 },
    { label: 'Weddings', index: 4, lift: 0.18 },
  ],
  whatIf: { label: 'Price change', min: -10, max: 10, step: 2, unit: '%', elasticity: -0.012 },
};

// ─── AI defect detection ────────────────────────────────────────────────
const printOk = { x: 128, y: 78, w: 64, h: 34, label: 'Print OK', confidence: 0.97, kind: 'ok' as const };

export const defectDetectionDemo: VisionSkin = {
  engine: 'vision',
  address: 'qc.yourfactory.in/line-2',
  title: 'Inspection — steel brackets',
  camera: 'Line 2 · camera 1',
  button: 'Next part',
  frames: [
    { id: 'p1', label: 'Part #1201', boxes: [printOk], note: 'Clean part — holes and print within tolerance.' },
    { id: 'p2', label: 'Part #1202', boxes: [{ x: 150, y: 120, w: 60, h: 22, label: 'Scratch', confidence: 0.91, kind: 'defect' }, printOk], note: 'Scratch across the lower face — rejected at every sensitivity (91%).' },
    { id: 'p3', label: 'Part #1203', boxes: [{ x: 205, y: 60, w: 26, h: 26, label: 'Dent', confidence: 0.63, kind: 'defect' }, printOk], note: 'Faint dent — rejected only on High sensitivity (63%).' },
    { id: 'p4', label: 'Part #1204', boxes: [{ x: 130, y: 80, w: 60, h: 30, label: 'Misprint', confidence: 0.88, kind: 'defect' }], note: 'Smudged batch print — rejected so the code stays readable (88%).' },
    { id: 'p5', label: 'Part #1205', boxes: [printOk], note: 'Clean part.' },
    { id: 'p6', label: 'Part #1206', boxes: [{ x: 74, y: 96, w: 28, h: 16, label: 'Edge burr', confidence: 0.76, kind: 'defect' }, printOk], note: 'Burr on the left edge — rejected on Normal and High (76%).' },
  ],
};

// ─── AI tutor ───────────────────────────────────────────────────────────
export const aiTutorDemo: ChatSkin = {
  engine: 'chat',
  mode: 'assistant',
  address: 'learn.yourinstitute.in/tutor',
  assistant: 'AI tutor · Class 10',
  greeting: 'Hi! I explain step by step from your class notes. Ask a doubt — or say “quiz me”.',
  start: ['Explain the quadratic formula', 'Why does a spoon look bent in water?', 'Quiz me on triangles', 'I don’t understand probability'],
  docs: [
    { title: 'Class 10 Maths — your notes', pages: 186, updated: 'Oct 2026' },
    { title: 'Physics — Light (notes)', pages: 22, updated: 'Sep 2026' },
    { title: 'Previous year papers', pages: 64, updated: 'Jun 2026' },
    { title: 'Teacher’s solved examples', pages: 40, updated: 'Oct 2026' },
  ],
  intents: [
    {
      id: 'answer_ok',
      match: '3 and 1/2|3 and 0\\.5|0\\.5 and 3|1/2 and 3',
      confidence: 0.97,
      steps: [{ icon: 'tool', text: 'progress.record("quadratics", correct)' }],
      reply: '**Correct!** D = 49 − 24 = 25, so x = (7 ± 5) ÷ 4 = **3 or 1/2**. That’s 2 out of 2 on quadratics today.',
      quick: ['Quiz me on triangles'],
    },
    {
      id: 'discriminant',
      match: '^25$|d ?= ?25',
      confidence: 0.95,
      steps: [{ icon: 'intent', text: 'Checking a step' }],
      reply: 'Yes — D = 25, and √25 = 5. Now x = (7 ± 5) ÷ 4. Work out both values.',
      quick: ['3 and 1/2'],
    },
    {
      id: 'quiz_right',
      match: '\\b10\\b',
      confidence: 0.96,
      steps: [{ icon: 'tool', text: 'progress.record("triangles", correct)' }],
      reply: '**Right** — √(6² + 8²) = √100 = 10 cm, by Pythagoras. Another one tomorrow!',
    },
    {
      id: 'quiz_wrong',
      match: '\\b14\\b',
      confidence: 0.96,
      steps: [{ icon: 'tool', text: 'progress.record("triangles", needs revision)' }],
      reply: 'Not quite — 14 is 6 + 8. Use Pythagoras: hypotenuse² = 6² + 8² = 100, so it’s **10 cm**. I’ve added triangles to your revision list.',
    },
    {
      id: 'stuck',
      match: 'stuck|hint|don.?t know',
      confidence: 0.92,
      steps: [{ icon: 'source', text: 'Teacher’s solved examples · quadratics' }],
      reply: 'Hint: here a = 2, b = −7 and c = 3. So D = (−7)² − 4 × 2 × 3. What do you get?',
      quick: ['25', '3 and 1/2'],
    },
    {
      id: 'practice',
      match: 'one to try|practice|another|give me',
      confidence: 0.93,
      steps: [{ icon: 'tool', text: 'questions.pick(topic = "quadratics", level = 2)' }],
      reply: 'Try this: **2x² − 7x + 3 = 0**. Find D first, then the roots. Type your answer like “3 and 1/2”.',
      quick: ['3 and 1/2', 'I’m stuck'],
    },
    {
      id: 'guard',
      match: 'do my homework|write my assignment|answer key|leak',
      confidence: 0.95,
      steps: [{ icon: 'guard', text: 'Policy: explain, don’t do the work' }],
      reply: 'I can’t do the homework for you — but I’ll explain it step by step so you can. Which question are you on?',
    },
    {
      id: 'quadratic',
      match: 'quadratic|formula|roots|discriminant',
      confidence: 0.95,
      steps: [{ icon: 'source', text: 'Your notes · Chapter 4, p. 3' }],
      reply: 'For **ax² + bx + c = 0**, the roots are **x = (−b ± √(b² − 4ac)) ÷ 2a**.\nStep 1: find **D = b² − 4ac**.\nStep 2: D > 0 gives two real roots, D = 0 one, D < 0 none.\nExample: x² − 5x + 6 = 0 → D = 1, so x = (5 ± 1) ÷ 2 = **3 or 2**.\nSource: your notes, Chapter 4, p. 3.',
      quick: ['Give me one to try', 'Quiz me on triangles'],
    },
    {
      id: 'light',
      match: 'spoon|bent|refraction|light|water',
      confidence: 0.94,
      steps: [{ icon: 'source', text: 'Physics notes · Light, p. 12' }],
      reply: 'That’s **refraction**: light bends as it passes from water into air, because it travels at different speeds in them. Your eye traces the light back in a straight line, so the part under water looks higher — and the spoon looks bent.\nSource: Physics notes, Light, p. 12.',
      quick: ['Quiz me on triangles'],
    },
    {
      id: 'quiz',
      match: 'quiz|test me',
      confidence: 0.95,
      steps: [{ icon: 'tool', text: 'questions.pick(topic = "triangles", level = 1)' }],
      reply: 'Quick one: a right triangle has sides of **6 cm** and **8 cm** around the right angle. How long is the hypotenuse?',
      quick: ['10 cm', '14 cm'],
    },
    {
      id: 'probability',
      match: 'probab|chance|dice|coin',
      confidence: 0.93,
      steps: [{ icon: 'source', text: 'Your notes · Chapter 15, p. 2' }],
      reply: 'Probability = **favourable outcomes ÷ total outcomes**. A fair die has 6 faces, so the chance of a 4 is **1/6**, and of an even number (2, 4, 6) it’s **3/6 = 1/2**.\nSource: your notes, Chapter 15, p. 2.',
    },
    {
      id: 'teacher',
      match: 'teacher|sir|madam|human',
      confidence: 0.99,
      handoff: true,
      steps: [{ icon: 'handoff', text: 'Send the doubt to the teacher’s queue' }],
      reply: 'I’ve sent your doubt to your teacher with this conversation.',
    },
  ],
  fallback: {
    id: 'not_in_notes',
    match: '.^',
    confidence: 0.38,
    steps: [{ icon: 'guard', text: 'Not in the study material — don’t guess' }],
    reply: 'That isn’t in your notes, so I won’t guess. I’ve sent the question to your teacher for tomorrow’s doubt class.',
  },
  human: { name: 'Mr Rao (teacher)', reply: 'Hi, Mr Rao here. I’ve seen your doubt — let’s go through it in tomorrow’s doubt class.' },
};

// ─── AI quotation generator ─────────────────────────────────────────────
const quoteLines = (extra: string[]) => [
  'Quotation for Sample Infotech, Noida — for the attention of Ankit (Procurement)',
  'Thank you for your enquiry. Here is our offer for your new office, from our current price list:',
  ...extra,
];

export const quotationDemo: GenerateSkin = {
  engine: 'generate',
  address: 'quotes.yourbusiness.in/new',
  title: 'Quotation from an enquiry',
  hint: 'From the enquiry, your price list and your discount rules — a person approves before it goes.',
  source: {
    label: 'Enquiry · WhatsApp, 9:42 am',
    lines: ['Need 40 office chairs (mesh, with arms) and 8 conference tables for our new Noida office.', 'Delivery by 20 Nov. Please send your best quote.', '— Ankit, Procurement, Sample Infotech'],
  },
  inputs: [
    { id: 'discount', label: 'Discount', options: ['0%', '5%', '8%'] },
    { id: 'delivery', label: 'Delivery', options: ['Free delivery', 'At actuals'] },
  ],
  button: 'Draft the quotation',
  format: 'document',
  output: {
    title: 'Quotation QT-118',
    linesBy: 'discount',
    lines: {
      '0%': quoteLines([]),
      '5%': quoteLines(['- A **5% volume discount** is applied, within your standard rules.']),
      '8%': quoteLines(['- An **8% discount** is above the 5% limit, so this draft is **sent to the sales manager for approval** first.']),
    },
    items: [
      { name: 'Mesh office chair with arms — MC-20', qty: 40, unit: 'pcs', rate: 6450 },
      { name: 'Conference table, 8-seater — CT-8', qty: 8, unit: 'pcs', rate: 28500 },
      { name: 'Installation & assembly', qty: 1, unit: 'lot', rate: 8000 },
    ],
    gst: 18,
    footer: 'Delivery: {delivery}, by 20 Nov 2026 · Valid for 15 days · Drafted by AI from your price list.',
  },
  actions: [
    { label: 'Approve & send', toast: 'Quotation sent to Ankit on WhatsApp and email — follow-up set for 2 days.' },
    { label: 'Copy', toast: 'Quotation copied.' },
  ],
};
