/**
 * Sample data for the wave-2 business-software demos (D-053, D-054). Placeholder names and brands;
 * rupee amounts are sample data, not our prices (D-043).
 */
import type { BookingSkin, PipelineSkin, WorkspaceSkin } from '../skins';

const tile = (id: string, label: string, state: string, sub?: string) => ({ id, label, state, sub });

// ─── E-invoice & e-way bill ─────────────────────────────────────────────
export const eInvoiceDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'billing.yourfactory.in/e-invoice',
  org: 'Your Factory',
  kpis: [
    { label: 'IRN pending', value: '', count: { view: 'invoices', status: ['pending'] }, tone: 'amber' },
    { label: 'Generated today', value: '', count: { view: 'invoices', status: ['generated'] }, tone: 'green' },
    { label: 'E-way bills today', value: '6' },
    { label: 'Rejected by the IRP', value: '', count: { view: 'invoices', status: ['failed'] }, tone: 'red' },
  ],
  views: [
    {
      kind: 'table',
      id: 'invoices',
      label: 'B2B invoices',
      title: 'B2B invoices — today',
      hint: 'IRN and signed QR come back from the Invoice Registration Portal in seconds.',
      nameKey: 'invoice',
      columns: [
        { key: 'invoice', label: 'Invoice' },
        { key: 'buyer', label: 'Buyer' },
        { key: 'gstin', label: 'Buyer GSTIN' },
        { key: 'value', label: 'Value', align: 'right', format: 'inr' },
      ],
      rows: [
        { id: 'i1', cells: { invoice: 'INV-3391', buyer: 'Sample Electricals, Kanpur', gstin: '09AAACS••••1Z5', value: 184500 }, status: 'pending' },
        { id: 'i2', cells: { invoice: 'INV-3392', buyer: 'Metro Switchgear, Noida', gstin: '09AABCM••••1Z2', value: 96200 }, status: 'pending' },
        { id: 'i3', cells: { invoice: 'INV-3393', buyer: 'Delta Panels, Delhi', gstin: '07AADCD••••1Z9', value: 238400 }, status: 'pending' },
        { id: 'i4', cells: { invoice: 'INV-3389', buyer: 'Kiran Traders, Lucknow', gstin: '09ABKPK••••1Z1', value: 41800 }, status: 'generated' },
        { id: 'i5', cells: { invoice: 'INV-3390', buyer: 'Old Supplier Co.', gstin: '09AAFCO••••1Z3', value: 27500 }, status: 'failed' },
      ],
      statuses: {
        pending: { label: 'IRN pending', tone: 'amber' },
        generated: { label: 'IRN generated', tone: 'green' },
        failed: { label: 'GSTIN inactive', tone: 'red' },
      },
      rowAction: { label: 'Generate IRN', when: ['pending'], to: 'generated', toast: '{name}: IRN and signed QR received and printed on the invoice.' },
      bulk: { label: 'Generate all pending', when: ['pending'], to: 'generated', toast: 'IRNs generated for {count} invoices — QR codes added.' },
    },
    {
      kind: 'run',
      id: 'eway',
      label: 'E-way bill',
      title: 'E-way bill — INV-3391 to Kanpur',
      hint: 'Created from the invoice: no retyping on the portal.',
      button: 'Create e-way bill',
      steps: ['Read INV-3391: ₹1,84,500, 2 items', 'Distance from pincode 226010 to 208001: 82 km', 'Validity: 1 day for up to 200 km', 'Vehicle UP32 •• 4821 added (Part B)', 'E-way bill generated and attached'],
      result: {
        title: 'E-way bill',
        columns: [
          { key: 'field', label: 'Field' },
          { key: 'value', label: 'Value' },
        ],
        rows: [
          { field: 'EWB number', value: '3910 •••• 2214' },
          { field: 'Valid until', value: '31 Oct 2026, 11:59 pm' },
          { field: 'From', value: 'Lucknow 226010' },
          { field: 'To', value: 'Kanpur 208001' },
          { field: 'Vehicle', value: 'UP32 •• 4821' },
        ],
      },
      toast: 'E-way bill created from INV-3391 and shared with the transporter on WhatsApp.',
    },
    {
      kind: 'doc',
      id: 'einvoice',
      label: 'E-invoice',
      title: 'E-invoice with IRN',
      doc: {
        heading: 'Tax invoice',
        sub: 'GSTIN 09ABCDE1234F1ZY · sample',
        meta: [
          ['Invoice', 'INV-3391'],
          ['Date', '30 Oct 2026'],
          ['IRN', 'a5c1…9f2e'],
          ['Ack. no.', '1121 •••• 0907'],
        ],
        lines: [
          { label: 'Steel brackets × 1,500', value: '₹1,35,000' },
          { label: 'Fastener kits × 500', value: '₹21,350' },
          { label: 'Taxable value', value: '₹1,56,350' },
          { label: 'CGST 9%', value: '₹14,071.50' },
          { label: 'SGST 9%', value: '₹14,071.50' },
          { label: 'Round off', value: '₹7.00' },
          { label: 'Total', value: '₹1,84,500', strong: true },
        ],
        footer: 'Signed QR code from the IRP printed on the invoice. Sample data.',
      },
    },
  ],
};

// ─── Invoicing & payment reminders ──────────────────────────────────────
export const receivablesDemo: PipelineSkin = {
  engine: 'pipeline',
  address: 'billing.youragency.in/receivables',
  title: 'Receivables',
  hint: 'Reminders go out before and after the due date — automatically, politely.',
  stages: [
    { id: 'draft', label: 'Draft' },
    { id: 'sent', label: 'Sent' },
    { id: 'due', label: 'Due this week' },
    { id: 'overdue', label: 'Overdue' },
    { id: 'paid', label: 'Paid' },
  ],
  doneStage: 'paid',
  noun: ['invoice', 'invoices'],
  tags: [
    { label: 'WhatsApp', tone: 'green' },
    { label: 'Email', tone: 'blue' },
    { label: 'Both', tone: 'brand' },
  ],
  owners: ['NK', 'PS'],
  cards: [
    { id: 'v1', title: 'INV-0412 · October retainer', subtitle: 'Sample Studio · net 15', value: 85000, tag: 'Both', owner: 'NK', stage: 'overdue', due: -6, log: ['Sent 1 Oct', 'Reminder 1 on the due date', 'Reminder 2 sent'] },
    { id: 'v2', title: 'INV-0415 · Website, milestone 2', subtitle: 'Green Foods Pvt Ltd · net 7', value: 120000, tag: 'Email', owner: 'PS', stage: 'due', due: 2, log: ['Sent 23 Oct', 'Friendly reminder scheduled for the due date'] },
    { id: 'v3', title: 'INV-0416 · Social media, Oct', subtitle: 'City Clinic · net 15', value: 45000, tag: 'WhatsApp', owner: 'NK', stage: 'sent', due: 12, log: ['Sent 26 Oct with UPI link'] },
    { id: 'v4', title: 'INV-0409 · App support', subtitle: 'Metro Logistics · net 30', value: 60000, tag: 'Both', owner: 'PS', stage: 'overdue', due: -18, log: ['Sent 11 Sep', 'Three reminders sent', 'Escalated to the account manager'] },
    { id: 'v5', title: 'INV-0417 · Video edits ×12', subtitle: 'Creator channel · advance', value: 36000, tag: 'WhatsApp', owner: 'NK', stage: 'draft', due: 3, log: ['Draft from the timesheet'] },
    { id: 'v6', title: 'INV-0410 · Branding', subtitle: 'Sharma Traders · net 15', value: 75000, tag: 'Email', owner: 'PS', stage: 'paid', due: 0, log: ['Paid by UPI on 20 Oct — receipt sent'] },
  ],
  incoming: [
    { id: 'n1', title: 'INV-0418 · November retainer', subtitle: 'Sample Studio · net 15', value: 85000, tag: 'Both' },
    { id: 'n2', title: 'INV-0419 · Landing page', subtitle: 'Green Foods Pvt Ltd · net 7', value: 40000, tag: 'Email' },
  ],
  newLabel: 'Simulate a new invoice',
  value: { label: 'Outstanding', format: 'inr' },
  dueUnit: 'd',
  overdueLabel: 'Overdue',
  actions: [
    { label: 'Send reminder', icon: 'message', log: 'Polite reminder with a UPI link sent on WhatsApp and email', toast: 'Reminder sent for {name}, with a payment link.', due: 3 },
    { label: 'Record payment', icon: 'check', log: 'Payment received — receipt sent, reminders stopped', toast: '{name} marked paid — reminders stopped.', toStage: 'paid' },
    { label: 'Share statement', icon: 'file', log: 'Account statement shared with the client', toast: 'Statement of account shared for {name}.' },
  ],
};

// ─── Tally integration ──────────────────────────────────────────────────
export const tallyDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'sync.yourbusiness.in/tally',
  org: 'Your Business',
  kpis: [
    { label: 'Last sync', value: '10:02 am' },
    { label: 'Records today', value: '495', tone: 'blue' },
    { label: 'Needs attention', value: '', count: { view: 'log', status: ['failed'] }, tone: 'red' },
    { label: 'Totals match', value: 'Yes', tone: 'green' },
  ],
  views: [
    {
      kind: 'run',
      id: 'sync',
      label: 'Sync now',
      title: 'Two-way sync with Tally',
      hint: 'Runs every 15 minutes; press the button to run it now.',
      button: 'Run sync',
      steps: ['Connect to TallyPrime — company “Your Business”', 'Push 42 sales invoices from the website and POS', 'Push 9 receipts with UTRs', 'Pull stock for 318 items', 'Pull outstanding for 126 parties', 'Check totals match on both sides'],
      result: {
        title: 'Sync result',
        columns: [
          { key: 'record', label: 'Records' },
          { key: 'sent', label: 'Sent', align: 'right', format: 'num' },
          { key: 'ok', label: 'Synced', align: 'right', format: 'num' },
          { key: 'issues', label: 'Issues', align: 'right', format: 'num' },
        ],
        rows: [
          { record: 'Sales invoices', sent: 42, ok: 42, issues: 0 },
          { record: 'Receipts', sent: 9, ok: 8, issues: 1 },
          { record: 'Stock items', sent: 318, ok: 318, issues: 0 },
          { record: 'Outstanding by party', sent: 126, ok: 126, issues: 0 },
        ],
        total: { label: 'Status', value: 'Synced · 1 receipt needs a party' },
      },
      toast: 'Sync done — 494 of 495 records in step; 1 receipt waits for a party in Tally.',
    },
    {
      kind: 'table',
      id: 'log',
      label: 'Sync log',
      title: 'Sync log',
      hint: 'Every record, both directions, with retries.',
      nameKey: 'record',
      columns: [
        { key: 'time', label: 'Time' },
        { key: 'record', label: 'Record' },
        { key: 'direction', label: 'Direction' },
        { key: 'detail', label: 'Detail' },
      ],
      rows: [
        { id: 'l1', cells: { time: '10:02', record: 'Receipt RCP-0981', direction: 'To Tally', detail: 'Party “Gupta Kirana (Kanpur)” not found in Tally' }, status: 'failed' },
        { id: 'l2', cells: { time: '10:02', record: 'Invoice WEB-2214', direction: 'To Tally', detail: 'Sales voucher created' }, status: 'ok' },
        { id: 'l3', cells: { time: '10:01', record: 'Stock: Atta 5 kg', direction: 'From Tally', detail: 'Closing stock 412' }, status: 'ok' },
        { id: 'l4', cells: { time: '09:47', record: 'Invoice POS-8831', direction: 'To Tally', detail: 'Tally was closed — retried' }, status: 'retry' },
        { id: 'l5', cells: { time: '09:47', record: 'Outstanding: City Mart', direction: 'From Tally', detail: '₹1,42,300 · 38 days' }, status: 'ok' },
      ],
      statuses: { ok: { label: 'Synced', tone: 'green' }, retry: { label: 'Synced on retry', tone: 'blue' }, failed: { label: 'Needs attention', tone: 'red' } },
      rowAction: { label: 'Create party & retry', when: ['failed'], to: 'ok', toast: '{name}: party created in Tally and synced.' },
    },
    {
      kind: 'table',
      id: 'mapping',
      label: 'Ledger mapping',
      title: 'Ledger mapping',
      hint: 'How your app’s fields land in Tally — set once.',
      nameKey: 'field',
      columns: [
        { key: 'field', label: 'From your app' },
        { key: 'ledger', label: 'Tally ledger' },
      ],
      rows: [
        { id: 'm1', cells: { field: 'Website sales (GST 18%)', ledger: 'Sales — Online 18%' }, status: 'mapped' },
        { id: 'm2', cells: { field: 'Shipping charges', ledger: 'Freight outward' }, status: 'mapped' },
        { id: 'm3', cells: { field: 'Razorpay fees', ledger: '— not mapped —' }, status: 'unmapped' },
        { id: 'm4', cells: { field: 'COD collections', ledger: 'Courier receivable' }, status: 'mapped' },
      ],
      statuses: { mapped: { label: 'Mapped', tone: 'green' }, unmapped: { label: 'Not mapped', tone: 'amber' } },
      rowAction: { label: 'Map to “Bank charges”', when: ['unmapped'], to: 'mapped', toast: '{name} now posts to Bank charges.' },
    },
  ],
};

// ─── Distributor management ─────────────────────────────────────────────
export const dmsDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'dms.yourbrand.in/orders',
  org: 'Your Brand',
  kpis: [
    { label: 'Orders today', value: '64' },
    { label: 'On credit hold', value: '', count: { view: 'orders', status: ['credit'] }, tone: 'red' },
    { label: 'Outstanding', value: '₹18.4 L', tone: 'amber' },
    { label: 'Fill rate', value: '96%', tone: 'green' },
  ],
  views: [
    {
      kind: 'table',
      id: 'orders',
      label: 'Orders',
      title: 'Retailer orders — today',
      hint: 'Booked by salesmen in the field, checked against credit and stock.',
      nameKey: 'retailer',
      columns: [
        { key: 'retailer', label: 'Retailer' },
        { key: 'beat', label: 'Beat' },
        { key: 'lines', label: 'Lines', align: 'right', format: 'num' },
        { key: 'value', label: 'Value', align: 'right', format: 'inr' },
      ],
      rows: [
        { id: 'o1', cells: { retailer: 'Gupta Kirana', beat: 'Aliganj', lines: 9, value: 48200 }, status: 'new' },
        { id: 'o2', cells: { retailer: 'City Mart', beat: 'Hazratganj', lines: 14, value: 76300 }, status: 'credit' },
        { id: 'o3', cells: { retailer: 'New Fresh Store', beat: 'Indira Nagar', lines: 6, value: 21900 }, status: 'new' },
        { id: 'o4', cells: { retailer: 'Balaji Traders', beat: 'Aliganj', lines: 11, value: 53400 }, status: 'approved' },
        { id: 'o5', cells: { retailer: 'Sai General Store', beat: 'Gomti Nagar', lines: 4, value: 12800 }, status: 'dispatched' },
      ],
      statuses: {
        new: { label: 'New', tone: 'blue' },
        approved: { label: 'Approved', tone: 'green' },
        credit: { label: 'Credit hold', tone: 'red' },
        dispatched: { label: 'Dispatched', tone: 'brand' },
      },
      rowAction: { label: 'Approve', when: ['new'], to: 'approved', toast: '{name}’s order approved — invoice and pick list created.' },
      bulk: { label: 'Approve all new', when: ['new'], to: 'approved', toast: '{count} orders approved and sent to the godown.' },
    },
    {
      kind: 'run',
      id: 'scheme',
      label: 'Schemes',
      title: 'Apply schemes — order SO-882, Gupta Kirana',
      hint: 'Free goods, slab discounts and credit checks, worked out the same way every time.',
      button: 'Apply schemes',
      steps: ['Read SO-882: 9 lines, ₹48,200', 'Find active schemes for a “Silver” retailer', 'Buy 10 cases of atta, get 1 free — applies', '2% off above ₹40,000 — applies', 'Credit check: ₹62,000 used of ₹1,20,000 — OK'],
      result: {
        title: 'SO-882 after schemes',
        columns: [
          { key: 'line', label: 'Line' },
          { key: 'detail', label: 'Detail' },
          { key: 'value', label: 'Value', align: 'right', format: 'inr' },
        ],
        rows: [
          { line: 'Order value', detail: '9 lines', value: 48200 },
          { line: 'Free goods', detail: '1 case atta 5 kg (scheme AT-10+1)', value: 0 },
          { line: 'Slab discount', detail: '2% above ₹40,000', value: -964 },
        ],
        total: { label: 'Order value after schemes', value: '₹47,236' },
      },
      toast: 'Schemes applied to SO-882 — claim for the free case recorded for the brand.',
    },
    {
      kind: 'table',
      id: 'outstanding',
      label: 'Outstanding',
      title: 'Outstanding by retailer',
      nameKey: 'retailer',
      columns: [
        { key: 'retailer', label: 'Retailer' },
        { key: 'amount', label: 'Due', align: 'right', format: 'inr' },
        { key: 'days', label: 'Oldest bill', align: 'right' },
      ],
      rows: [
        { id: 'd1', cells: { retailer: 'City Mart', amount: 142300, days: '38 days' }, status: 'hold' },
        { id: 'd2', cells: { retailer: 'Gupta Kirana', amount: 62000, days: '19 days' }, status: 'ok' },
        { id: 'd3', cells: { retailer: 'Shree Ram Stores', amount: 38400, days: '27 days' }, status: 'late' },
        { id: 'd4', cells: { retailer: 'New Fresh Store', amount: 15800, days: '9 days' }, status: 'ok' },
      ],
      statuses: { ok: { label: 'Within terms', tone: 'green' }, late: { label: 'Overdue', tone: 'amber' }, hold: { label: 'Credit hold', tone: 'red' }, reminded: { label: 'Reminder sent', tone: 'blue' } },
      rowAction: { label: 'Send reminder', when: ['late', 'hold'], to: 'reminded', toast: 'Statement and UPI link sent to {name} on WhatsApp.' },
    },
    {
      kind: 'chart',
      id: 'secondary',
      label: 'Secondary sales',
      title: 'Secondary sales by distributor (₹ lakh)',
      categories: ['Lucknow', 'Kanpur', 'Barabanki', 'Sitapur', 'Unnao'],
      series: [
        { label: 'October', values: [31.8, 16.7, 7.4, 6.2, 4.0] },
        { label: 'September', values: [29.1, 17.9, 6.8, 5.9, 3.6] },
      ],
      note: 'Kanpur fell about 7% — mostly mustard oil. Every other distributor grew.',
    },
  ],
};

// ─── Fleet & transport ──────────────────────────────────────────────────
export const fleetDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'fleet.yourtransport.in/trips',
  org: 'Your Transport',
  kpis: [
    { label: 'On the road', value: '18 of 24' },
    { label: 'Delayed trips', value: '', count: { view: 'trips', status: ['delayed'] }, tone: 'amber' },
    { label: 'Documents due', value: '', count: { view: 'docs', status: ['soon', 'expired'] }, tone: 'red' },
    { label: 'Fuel this month', value: '₹3.9 L', tone: 'blue' },
  ],
  views: [
    {
      kind: 'table',
      id: 'trips',
      label: 'Trips',
      title: 'Trips — today',
      hint: 'Live from GPS; e-way bills attached to each trip.',
      nameKey: 'trip',
      columns: [
        { key: 'trip', label: 'Trip' },
        { key: 'vehicle', label: 'Vehicle' },
        { key: 'route', label: 'Route' },
        { key: 'driver', label: 'Driver' },
      ],
      rows: [
        { id: 't1', cells: { trip: 'TR-7731', vehicle: 'UP32 •• 4821', route: 'Lucknow → Kanpur', driver: 'Ramesh Y.' }, status: 'transit' },
        { id: 't2', cells: { trip: 'TR-7732', vehicle: 'UP32 •• 1190', route: 'Lucknow → Varanasi', driver: 'Salim K.' }, status: 'delayed' },
        { id: 't3', cells: { trip: 'TR-7733', vehicle: 'UP78 •• 5502', route: 'Kanpur → Agra', driver: 'Mahesh P.' }, status: 'loading' },
        { id: 't4', cells: { trip: 'TR-7729', vehicle: 'UP32 •• 3307', route: 'Lucknow → Bareilly', driver: 'Vinod S.' }, status: 'delivered' },
      ],
      statuses: { loading: { label: 'Loading', tone: 'blue' }, transit: { label: 'In transit', tone: 'brand' }, delayed: { label: 'Delayed 1 h 20 m', tone: 'amber' }, delivered: { label: 'Delivered', tone: 'green' } },
      rowAction: { label: 'Mark delivered', when: ['transit', 'delayed'], to: 'delivered', toast: '{name} delivered — POD photo saved, customer notified.' },
    },
    {
      kind: 'run',
      id: 'cost',
      label: 'Trip cost',
      title: 'Trip cost — TR-7729, Lucknow → Bareilly and back',
      button: 'Work out trip cost',
      steps: ['Distance from GPS: 252 km each way', 'Diesel from the fuel card: 126 L', 'FASTag tolls: 4 plazas', 'Driver allowance for 2 days', 'Cost per km worked out'],
      result: {
        title: 'TR-7729 cost',
        columns: [
          { key: 'item', label: 'Item' },
          { key: 'amount', label: 'Amount', align: 'right', format: 'inr' },
        ],
        rows: [
          { item: 'Diesel · 126 L', amount: 11970 },
          { item: 'Tolls (FASTag)', amount: 1480 },
          { item: 'Driver allowance', amount: 1200 },
          { item: 'Total', amount: 14650 },
        ],
        total: { label: 'Cost per km (504 km)', value: '₹29.07' },
      },
      toast: 'Trip TR-7729 costed at ₹29.07 per km — compared with the freight charged.',
    },
    {
      kind: 'table',
      id: 'docs',
      label: 'Documents',
      title: 'Vehicle documents',
      hint: 'Reminders 15 days before anything expires.',
      nameKey: 'vehicle',
      columns: [
        { key: 'vehicle', label: 'Vehicle' },
        { key: 'doc', label: 'Document' },
        { key: 'expires', label: 'Expires' },
      ],
      rows: [
        { id: 'c1', cells: { vehicle: 'UP32 •• 1190', doc: 'Insurance', expires: '9 Nov 2026' }, status: 'soon' },
        { id: 'c2', cells: { vehicle: 'UP78 •• 5502', doc: 'PUC', expires: '28 Oct 2026' }, status: 'expired' },
        { id: 'c3', cells: { vehicle: 'UP32 •• 4821', doc: 'National permit', expires: '14 Mar 2027' }, status: 'ok' },
        { id: 'c4', cells: { vehicle: 'UP32 •• 3307', doc: 'Fitness', expires: '12 Nov 2026' }, status: 'soon' },
      ],
      statuses: { ok: { label: 'Valid', tone: 'green' }, soon: { label: 'Expires soon', tone: 'amber' }, expired: { label: 'Expired', tone: 'red' }, renewed: { label: 'Renewal booked', tone: 'blue' } },
      rowAction: { label: 'Book renewal', when: ['soon', 'expired'], to: 'renewed', toast: 'Renewal booked for {name} — the vehicle is blocked from new trips until it’s done.' },
    },
    {
      kind: 'tiles',
      id: 'vehicles',
      label: 'Fleet now',
      title: 'Fleet now',
      states: [
        { id: 'moving', label: 'Moving', tone: 'green' },
        { id: 'idle', label: 'Idle', tone: 'grey' },
        { id: 'service', label: 'In service', tone: 'blue' },
        { id: 'breakdown', label: 'Breakdown', tone: 'red' },
      ],
      groups: [
        { label: 'Lucknow hub', tiles: [tile('v1', '4821', 'moving'), tile('v2', '1190', 'moving'), tile('v3', '3307', 'idle'), tile('v4', '6610', 'service'), tile('v5', '2245', 'moving'), tile('v6', '9083', 'idle')] },
        { label: 'Kanpur hub', tiles: [tile('v7', '5502', 'idle'), tile('v8', '7741', 'moving'), tile('v9', '1029', 'breakdown'), tile('v10', '3356', 'moving')] },
      ],
    },
  ],
};

// ─── Construction ERP ───────────────────────────────────────────────────

export const constructionDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'erp.yourbuilders.in/site-b',
  org: 'Your Builders',
  kpis: [
    { label: 'Indents to approve', value: '', count: { view: 'indents', status: ['requested'] }, tone: 'amber' },
    { label: 'Workers on site', value: '86' },
    { label: 'RA bills pending', value: '3', tone: 'blue' },
    { label: 'Budget used', value: '58%' },
  ],
  views: [
    {
      kind: 'table',
      id: 'indents',
      label: 'Material',
      title: 'Material indents — Site B',
      hint: 'Requested from site, approved, issued from the store — every bag accounted for.',
      nameKey: 'item',
      columns: [
        { key: 'item', label: 'Item' },
        { key: 'qty', label: 'Qty' },
        { key: 'need', label: 'Needed by' },
        { key: 'for', label: 'For' },
      ],
      rows: [
        { id: 'n1', cells: { item: 'Cement OPC 53', qty: '220 bags', need: 'Tomorrow', for: 'Tower B · 9th slab' }, status: 'requested' },
        { id: 'n2', cells: { item: 'TMT 12 mm', qty: '3.2 t', need: 'Mon', for: 'Tower B · columns' }, status: 'requested' },
        { id: 'n3', cells: { item: 'AAC blocks', qty: '1,800 nos', need: 'Wed', for: 'Tower A · 6th floor' }, status: 'short' },
        { id: 'n4', cells: { item: 'River sand', qty: '12 m³', need: 'Today', for: 'Plaster, Tower A' }, status: 'issued' },
      ],
      statuses: { requested: { label: 'Requested', tone: 'amber' }, issued: { label: 'Issued to site', tone: 'green' }, short: { label: 'Short in store — PO raised', tone: 'red' } },
      rowAction: { label: 'Approve & issue', when: ['requested'], to: 'issued', toast: '{name} issued to Site B — store stock and site consumption updated.' },
      bulk: { label: 'Approve all requested', when: ['requested'], to: 'issued', toast: '{count} indents approved and issued.' },
    },
    {
      kind: 'run',
      id: 'ra',
      label: 'RA bill',
      title: 'RA bill 4 — Contractor A, blockwork',
      hint: 'From measured work, BOQ rates and recoveries — no spreadsheet.',
      button: 'Prepare RA bill 4',
      steps: ['Measured this period: 1,240 m² blockwork', 'BOQ rate ₹410 per m²', 'Retention 5%', 'Recover material issued to the contractor', 'TDS 1% under section 194C (individual contractor)', 'Bill ready for the project manager'],
      result: {
        title: 'RA bill 4 · Contractor A',
        columns: [
          { key: 'item', label: 'Item' },
          { key: 'amount', label: 'Amount', align: 'right', format: 'inr' },
        ],
        rows: [
          { item: 'Gross work done (1,240 m² × ₹410)', amount: 508400 },
          { item: 'Retention 5%', amount: -25420 },
          { item: 'Material recovery', amount: -42000 },
          { item: 'TDS 1% (194C)', amount: -5084 },
        ],
        total: { label: 'Net payable', value: '₹4,35,896' },
      },
      toast: 'RA bill 4 sent to the project manager for approval.',
    },
    {
      kind: 'tiles',
      id: 'labour',
      label: 'Labour',
      title: 'Labour attendance — Site B, today',
      hint: 'Marked by contractors’ supervisors on a phone. Tap to correct.',
      states: [
        { id: 'present', label: 'Present', tone: 'green' },
        { id: 'half', label: 'Half day', tone: 'amber' },
        { id: 'absent', label: 'Absent', tone: 'red' },
      ],
      groups: [
        { label: 'Masonry · Contractor A', tiles: [tile('w1', 'Mason 1', 'present'), tile('w2', 'Mason 2', 'present'), tile('w3', 'Mason 3', 'absent'), tile('w4', 'Helper 1', 'present'), tile('w5', 'Helper 2', 'half')] },
        { label: 'Steel · Contractor B', tiles: [tile('w6', 'Fitter 1', 'present'), tile('w7', 'Fitter 2', 'present'), tile('w8', 'Helper 3', 'present')] },
        { label: 'Electrical · Contractor C', tiles: [tile('w9', 'Electrician 1', 'present'), tile('w10', 'Helper 4', 'absent')] },
      ],
    },
    {
      kind: 'chart',
      id: 'budget',
      label: 'Budget',
      title: 'Spent vs budget — Tower B (₹ lakh)',
      categories: ['Foundation', 'Structure', 'Masonry', 'MEP', 'Finishes'],
      series: [
        { label: 'Spent', values: [176, 438, 92, 48, 0] },
        { label: 'Budget', values: [180, 420, 160, 210, 260] },
      ],
      note: 'Structure is about 4% over budget — steel prices rose in August.',
    },
  ],
};

// ─── AMC & service CRM ──────────────────────────────────────────────────
export const amcDemo: PipelineSkin = {
  engine: 'pipeline',
  address: 'service.yourcompany.in/complaints',
  title: 'Service complaints',
  hint: 'From call or WhatsApp to a signed service report. Red ones have missed their promised time.',
  stages: [
    { id: 'new', label: 'New' },
    { id: 'assigned', label: 'Technician assigned' },
    { id: 'visit', label: 'On visit' },
    { id: 'parts', label: 'Waiting for parts' },
    { id: 'done', label: 'Resolved' },
  ],
  doneStage: 'done',
  noun: ['complaint', 'complaints'],
  tags: [
    { label: 'AMC', tone: 'green' },
    { label: 'Warranty', tone: 'blue' },
    { label: 'Paid visit', tone: 'amber' },
  ],
  owners: ['SP', 'MK', 'RV'],
  cards: [
    { id: 'c1', title: '#C-2210 AC not cooling', subtitle: 'Sharma residence · split AC 1.5 t', tag: 'AMC', owner: 'SP', stage: 'assigned', due: -2, priority: 'High', log: ['Call logged', 'Assigned to Suresh P. (nearest)'] },
    { id: 'c2', title: '#C-2211 RO leaking', subtitle: 'Green Valley flat B-204', tag: 'Warranty', owner: 'MK', stage: 'visit', due: 3, priority: 'Medium', log: ['WhatsApp complaint', 'Technician on site'] },
    { id: 'c3', title: '#C-2207 Inverter battery weak', subtitle: 'City Clinic', tag: 'Paid visit', owner: 'RV', stage: 'parts', due: 20, priority: 'Medium', log: ['Visited', 'Battery ordered — arrives Saturday'] },
    { id: 'c4', title: '#C-2212 Geyser not heating', subtitle: 'Verma house, Aliganj', tag: 'AMC', owner: 'SP', stage: 'new', due: 4, priority: 'Low', log: ['Missed call → callback booked'] },
    { id: 'c5', title: '#C-2201 AC service (AMC visit 2/3)', subtitle: 'Sample Infotech', tag: 'AMC', owner: 'MK', stage: 'done', due: 0, priority: 'Low', log: ['Service report signed by customer'] },
  ],
  incoming: [
    { id: 'n1', title: '#C-2213 Washing machine noise', subtitle: 'Kapoor residence', tag: 'Warranty', priority: 'Medium' },
    { id: 'n2', title: '#C-2214 AC remote not working', subtitle: 'Sample Studio', tag: 'AMC', priority: 'Low' },
  ],
  newLabel: 'Simulate a new complaint',
  dueUnit: 'h',
  overdueLabel: 'SLA breached',
  actions: [
    { label: 'Send technician ETA', icon: 'message', log: 'Technician name, photo and ETA sent on WhatsApp', toast: 'ETA sent for {name}.' },
    { label: 'Order spare part', icon: 'file', log: 'Spare part ordered from the store', toast: 'Spare ordered for {name} — customer told on WhatsApp.', toStage: 'parts' },
    { label: 'Close with report', icon: 'check', log: 'Service report signed by the customer on the technician’s phone', toast: '{name} resolved — signed report and invoice sent.', toStage: 'done' },
  ],
};

// ─── Geo-fenced & face attendance ───────────────────────────────────────
export const attendanceDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'attend.yourcompany.in/site-b',
  org: 'Your Company',
  kpis: [
    { label: 'Present', value: '142 of 150', tone: 'green' },
    { label: 'Late', value: '6', tone: 'blue' },
    { label: 'To review', value: '', count: { view: 'exceptions', status: ['review'] }, tone: 'amber' },
    { label: 'Proxy attempts blocked', value: '2', tone: 'red' },
  ],
  views: [
    {
      kind: 'run',
      id: 'checkin',
      label: 'Check-in',
      title: 'Check-in — Ravi K. at Site B',
      hint: 'What happens in the two seconds after a worker taps “Check in”.',
      button: 'Check in',
      steps: ['Location 18 m from Site B — inside the 150 m fence', 'Selfie taken; liveness check passed', 'Face matched to Ravi K. (98%)', 'Shift General 9:00 — checked in at 8:56, on time', 'Synced to attendance and payroll'],
      result: {
        title: 'Check-in recorded',
        columns: [
          { key: 'field', label: 'Field' },
          { key: 'value', label: 'Value' },
        ],
        rows: [
          { field: 'Employee', value: 'Ravi K. · EMP-221' },
          { field: 'Site', value: 'Site B — Gomti Nagar' },
          { field: 'Time', value: '8:56 am' },
          { field: 'Location', value: 'Inside the fence (18 m)' },
          { field: 'Face match', value: '98%' },
        ],
        total: { label: 'Status', value: 'Present · on time' },
      },
      toast: 'Ravi K. checked in at Site B — present, on time.',
    },
    {
      kind: 'table',
      id: 'exceptions',
      label: 'Exceptions',
      title: 'Exceptions to review',
      hint: 'Only these need a person; everything else is automatic.',
      nameKey: 'employee',
      columns: [
        { key: 'employee', label: 'Employee' },
        { key: 'issue', label: 'Issue' },
        { key: 'time', label: 'Time' },
      ],
      rows: [
        { id: 'x1', cells: { employee: 'Arif H.', issue: 'Outside the fence — 320 m away', time: '9:04' }, status: 'review' },
        { id: 'x2', cells: { employee: 'Pooja V.', issue: 'Face match 71% in low light', time: '8:58' }, status: 'review' },
        { id: 'x3', cells: { employee: 'Kunal D.', issue: 'Second check-in from the same phone', time: '9:01' }, status: 'rejected' },
        { id: 'x4', cells: { employee: 'Sana R.', issue: 'Client visit — manager pre-approved', time: '9:15' }, status: 'approved' },
      ],
      statuses: { review: { label: 'To review', tone: 'amber' }, approved: { label: 'Approved', tone: 'green' }, rejected: { label: 'Blocked', tone: 'red' } },
      rowAction: { label: 'Approve', when: ['review'], to: 'approved', toast: '{name}’s check-in approved with a note.' },
    },
    {
      kind: 'tiles',
      id: 'today',
      label: 'Today',
      title: 'Site B — today',
      states: [
        { id: 'present', label: 'Present', tone: 'green' },
        { id: 'late', label: 'Late', tone: 'blue' },
        { id: 'leave', label: 'On leave', tone: 'amber' },
        { id: 'absent', label: 'Absent', tone: 'red' },
      ],
      groups: [
        { label: 'Morning shift', tiles: [tile('a1', 'Ravi K.', 'present'), tile('a2', 'Arif H.', 'absent'), tile('a3', 'Pooja V.', 'present'), tile('a4', 'Kunal D.', 'late'), tile('a5', 'Meena S.', 'present'), tile('a6', 'Deepak J.', 'leave'), tile('a7', 'Imran Q.', 'present')] },
      ],
    },
  ],
};

// ─── Society management ─────────────────────────────────────────────────
export const societyDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'society.yourresidency.in/billing',
  org: 'Your Residency',
  kpis: [
    { label: 'Collected in November', value: '₹6.8 L of ₹9.2 L', tone: 'blue' },
    { label: 'Overdue flats', value: '', count: { view: 'bills', status: ['overdue'] }, tone: 'red' },
    { label: 'Open complaints', value: '', count: { view: 'complaints', status: ['open'] }, tone: 'amber' },
    { label: 'Visitors today', value: '64' },
  ],
  views: [
    {
      kind: 'table',
      id: 'bills',
      label: 'Maintenance',
      title: 'Maintenance — November',
      hint: 'Bills go out on WhatsApp with a UPI link; receipts are instant.',
      nameKey: 'flat',
      columns: [
        { key: 'flat', label: 'Flat' },
        { key: 'owner', label: 'Member' },
        { key: 'amount', label: 'Amount', align: 'right', format: 'inr' },
      ],
      rows: [
        { id: 'b1', cells: { flat: 'A-101', owner: 'R. Gupta', amount: 4400 }, status: 'overdue' },
        { id: 'b2', cells: { flat: 'A-304', owner: 'S. Khan', amount: 4400 }, status: 'due' },
        { id: 'b3', cells: { flat: 'B-204', owner: 'N. Iyer', amount: 5200 }, status: 'paid' },
        { id: 'b4', cells: { flat: 'C-303', owner: 'P. Das', amount: 4400 }, status: 'overdue' },
        { id: 'b5', cells: { flat: 'C-401', owner: 'K. Yadav', amount: 5200 }, status: 'due' },
      ],
      statuses: { due: { label: 'Due', tone: 'amber' }, overdue: { label: 'Overdue', tone: 'red' }, reminded: { label: 'Link sent', tone: 'blue' }, paid: { label: 'Paid', tone: 'green' } },
      rowAction: { label: 'Send UPI link', when: ['due', 'overdue'], to: 'reminded', toast: 'Bill and UPI link sent to {name} on WhatsApp.' },
      bulk: { label: 'Remind all overdue', when: ['overdue'], to: 'reminded', toast: 'Reminders sent to {count} overdue flats.' },
    },
    {
      kind: 'table',
      id: 'complaints',
      label: 'Complaints',
      title: 'Complaints',
      nameKey: 'issue',
      columns: [
        { key: 'ticket', label: 'Ticket' },
        { key: 'flat', label: 'Flat' },
        { key: 'issue', label: 'Issue' },
      ],
      rows: [
        { id: 'c1', cells: { ticket: 'SC-118', flat: 'B-204', issue: 'Lift 2 stuck between floors' }, status: 'open' },
        { id: 'c2', cells: { ticket: 'SC-119', flat: 'A-101', issue: 'Water leakage in parking' }, status: 'open' },
        { id: 'c3', cells: { ticket: 'SC-116', flat: 'C-303', issue: 'Street light not working' }, status: 'assigned' },
        { id: 'c4', cells: { ticket: 'SC-112', flat: 'A-304', issue: 'Garbage not collected' }, status: 'done' },
      ],
      statuses: { open: { label: 'Open', tone: 'amber' }, assigned: { label: 'Vendor assigned', tone: 'blue' }, done: { label: 'Resolved', tone: 'green' } },
      rowAction: { label: 'Assign vendor', when: ['open'], to: 'assigned', toast: '“{name}” assigned to the vendor — the resident is updated on WhatsApp.' },
    },
    {
      kind: 'tiles',
      id: 'gate',
      label: 'Gate',
      title: 'Gate — visitors now',
      hint: 'Approved by residents on WhatsApp before entry.',
      states: [
        { id: 'expected', label: 'Expected', tone: 'blue' },
        { id: 'inside', label: 'Inside', tone: 'green' },
        { id: 'left', label: 'Left', tone: 'grey' },
      ],
      groups: [
        { label: 'Main gate', tiles: [tile('g1', 'Courier', 'inside', 'B-204'), tile('g2', 'Guest', 'expected', 'A-101'), tile('g3', 'Plumber', 'inside', 'C-303'), tile('g4', 'Cab', 'left', 'A-304'), tile('g5', 'Food delivery', 'expected', 'C-401')] },
      ],
    },
    {
      kind: 'doc',
      id: 'receipt',
      label: 'Receipt',
      title: 'Maintenance receipt',
      doc: {
        heading: 'Receipt',
        sub: 'Housing society · sample',
        meta: [
          ['Flat', 'A-101'],
          ['Member', 'R. Gupta'],
          ['Month', 'November 2026'],
          ['Paid by', 'UPI'],
        ],
        lines: [
          { label: 'Maintenance (1,200 sq ft × ₹3)', value: '₹3,600' },
          { label: 'Sinking fund', value: '₹500' },
          { label: 'Parking', value: '₹300' },
          { label: 'Total', value: '₹4,400', strong: true },
        ],
        footer: 'No GST: the monthly charge per member is below ₹7,500. Sample data.',
      },
    },
  ],
};

// ─── Coaching institute ─────────────────────────────────────────────────
export const coachingDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'erp.yourcoaching.in/fees',
  org: 'Your Coaching',
  kpis: [
    { label: 'Students', value: '640' },
    { label: 'Instalments overdue', value: '', count: { view: 'fees', status: ['overdue'] }, tone: 'red' },
    { label: 'New enquiries', value: '', count: { view: 'enquiries', status: ['new'] }, tone: 'blue' },
    { label: 'Demo classes booked', value: '', count: { view: 'enquiries', status: ['demo'] }, tone: 'green' },
  ],
  views: [
    {
      kind: 'table',
      id: 'fees',
      label: 'Instalments',
      title: 'Fee instalments — November',
      nameKey: 'student',
      columns: [
        { key: 'student', label: 'Student' },
        { key: 'batch', label: 'Batch' },
        { key: 'inst', label: 'Instalment' },
        { key: 'amount', label: 'Amount', align: 'right', format: 'inr' },
      ],
      rows: [
        { id: 'f1', cells: { student: 'Aryan S.', batch: 'JEE A', inst: '3 of 4', amount: 18000 }, status: 'overdue' },
        { id: 'f2', cells: { student: 'Riya M.', batch: 'NEET B', inst: '2 of 3', amount: 22000 }, status: 'due' },
        { id: 'f3', cells: { student: 'Kabir T.', batch: 'JEE A', inst: '3 of 4', amount: 18000 }, status: 'paid' },
        { id: 'f4', cells: { student: 'Zoya K.', batch: 'Foundation 9', inst: '2 of 4', amount: 9500 }, status: 'overdue' },
      ],
      statuses: { due: { label: 'Due', tone: 'amber' }, overdue: { label: 'Overdue', tone: 'red' }, reminded: { label: 'Reminder sent', tone: 'blue' }, paid: { label: 'Paid', tone: 'green' } },
      rowAction: { label: 'Send reminder', when: ['due', 'overdue'], to: 'reminded', toast: 'Reminder with a UPI link sent to {name}’s parents.' },
      bulk: { label: 'Remind all overdue', when: ['overdue'], to: 'reminded', toast: 'Reminders sent for {count} overdue instalments.' },
    },
    {
      kind: 'run',
      id: 'results',
      label: 'Test results',
      title: 'Test 6 — JEE batch A',
      hint: 'Marked, ranked and analysed — results reach students and parents the same day.',
      button: 'Publish Test 6 results',
      steps: ['Read answers for 48 students', 'Mark with negative marking (−1)', 'Rank the batch and compare with Test 5', 'Find each student’s weak topics', 'Send results to students and parents on WhatsApp'],
      result: {
        title: 'Test 6 · top 5 of 48',
        columns: [
          { key: 'rank', label: 'Rank' },
          { key: 'name', label: 'Student' },
          { key: 'score', label: 'Score /300', align: 'right' },
          { key: 'change', label: 'vs Test 5', align: 'right' },
          { key: 'weak', label: 'Weak topic' },
        ],
        rows: [
          { rank: '1', name: 'Kabir T.', score: '248', change: '+12', weak: 'Rotational motion' },
          { rank: '2', name: 'Aryan S.', score: '236', change: '+31', weak: 'Organic reactions' },
          { rank: '3', name: 'Meher J.', score: '229', change: '−4', weak: 'Definite integrals' },
          { rank: '4', name: 'Ishan R.', score: '221', change: '+8', weak: 'Electrostatics' },
          { rank: '5', name: 'Tanvi P.', score: '214', change: '+19', weak: 'Thermodynamics' },
        ],
      },
      toast: 'Test 6 results sent to 48 students and their parents, with weak topics.',
    },
    {
      kind: 'table',
      id: 'enquiries',
      label: 'Enquiries',
      title: 'Enquiries this week',
      nameKey: 'name',
      columns: [
        { key: 'name', label: 'Name' },
        { key: 'course', label: 'Course' },
        { key: 'source', label: 'Source' },
      ],
      rows: [
        { id: 'e1', cells: { name: 'Dev A.', course: 'JEE 2-year', source: 'Instagram' }, status: 'new' },
        { id: 'e2', cells: { name: 'Sara Q.', course: 'NEET repeater', source: 'Walk-in' }, status: 'called' },
        { id: 'e3', cells: { name: 'Vihaan P.', course: 'Foundation 9', source: 'Website' }, status: 'new' },
        { id: 'e4', cells: { name: 'Myra K.', course: 'JEE 2-year', source: 'Referral' }, status: 'enrolled' },
      ],
      statuses: { new: { label: 'New', tone: 'blue' }, called: { label: 'Called', tone: 'amber' }, demo: { label: 'Demo class booked', tone: 'brand' }, enrolled: { label: 'Enrolled', tone: 'green' } },
      rowAction: { label: 'Book demo class', when: ['new', 'called'], to: 'demo', toast: 'Demo class booked for {name} — confirmation on WhatsApp.' },
    },
  ],
};

// ─── Pathology lab ──────────────────────────────────────────────────────
export const labDemo: PipelineSkin = {
  engine: 'pipeline',
  address: 'lab.yourdiagnostics.in/samples',
  title: 'Sample tracker',
  hint: 'Every sample from collection to report, with a turnaround clock on each.',
  stages: [
    { id: 'collected', label: 'Collected' },
    { id: 'received', label: 'At the lab' },
    { id: 'processing', label: 'Processing' },
    { id: 'verified', label: 'Verified' },
    { id: 'reported', label: 'Report sent' },
  ],
  doneStage: 'reported',
  noun: ['sample', 'samples'],
  tags: [
    { label: 'Walk-in', tone: 'blue' },
    { label: 'Home collection', tone: 'green' },
    { label: 'Hospital', tone: 'amber' },
  ],
  owners: ['LT', 'PA', 'DR'],
  cards: [
    { id: 's1', title: 'S-55210 · CBC, LFT', subtitle: 'R. Mishra, 45 M · Dr A. Rao', tag: 'Walk-in', owner: 'LT', stage: 'processing', due: 2, log: ['Collected 9:10', 'Barcode scanned at the lab'] },
    { id: 's2', title: 'S-55211 · Thyroid profile', subtitle: 'N. Iyer, 32 F', tag: 'Home collection', owner: 'PA', stage: 'received', due: 5, log: ['Home collection 7:40', 'Received 9:30'] },
    { id: 's3', title: 'S-55205 · Electrolytes', subtitle: 'K. Yadav, 61 M · ward 3', tag: 'Hospital', owner: 'DR', stage: 'verified', due: -1, priority: 'High', log: ['Potassium 6.2 mmol/L — critical', 'Awaiting doctor call'] },
    { id: 's4', title: 'S-55212 · HbA1c', subtitle: 'S. Khan, 54 M', tag: 'Walk-in', owner: 'LT', stage: 'collected', due: 6, log: ['Collected 10:05'] },
    { id: 's5', title: 'S-55198 · Lipid profile', subtitle: 'P. Das, 47 F', tag: 'Home collection', owner: 'PA', stage: 'reported', due: 0, log: ['Report sent on WhatsApp 11:20'] },
  ],
  incoming: [
    { id: 'n1', title: 'S-55213 · Urine routine', subtitle: 'M. Singh, 52 M', tag: 'Walk-in' },
    { id: 'n2', title: 'S-55214 · Vitamin D, B12', subtitle: 'A. Rao, 38 F', tag: 'Home collection' },
  ],
  newLabel: 'Simulate a new sample',
  dueUnit: 'h',
  overdueLabel: 'TAT missed',
  actions: [
    { label: 'Call doctor: critical value', icon: 'phone', log: 'Critical value called to the doctor and recorded', toast: 'Critical value for {name} called to the doctor — logged.' },
    { label: 'Verify results', icon: 'check', log: 'Results verified by the pathologist', toast: '{name} verified.', toStage: 'verified' },
    { label: 'Send report', icon: 'file', log: 'Signed PDF report sent on WhatsApp and email', toast: 'Signed report for {name} sent on WhatsApp.', toStage: 'reported' },
  ],
};

// ─── Hotel management ───────────────────────────────────────────────────
export const hotelDemo: BookingSkin = {
  engine: 'booking',
  address: 'pms.yourhotel.in/room-chart',
  title: 'Room chart',
  day: 'Fri 30 Oct – Sun 8 Nov',
  unit: 'night',
  useLabel: 'Occupancy',
  resources: [
    { id: 'r101', name: '101', role: 'Deluxe' },
    { id: 'r102', name: '102', role: 'Deluxe' },
    { id: 'r103', name: '103', role: 'Deluxe' },
    { id: 'r201', name: '201', role: 'Suite' },
    { id: 'r202', name: '202', role: 'Suite' },
  ],
  slots: ['Fri 30', 'Sat 31', 'Sun 1', 'Mon 2', 'Tue 3', 'Wed 4', 'Thu 5', 'Fri 6', 'Sat 7', 'Sun 8'],
  services: [
    { id: 'n1', name: '1 night, room only', slots: 1, price: 4200 },
    { id: 'n2', name: '2 nights with breakfast', slots: 2, price: 9200 },
    { id: 'n3', name: '3 nights with breakfast', slots: 3, price: 13500 },
    { id: 'wk', name: 'Weekend package (2 nights + dinner)', slots: 2, price: 10500 },
  ],
  bookings: [
    { id: 'b1', resource: 'r101', start: 0, service: 'n2', client: 'Mehta family', status: 'arrived' },
    { id: 'b2', resource: 'r102', start: 0, service: 'wk', client: 'Ritu & Amit S.', status: 'arrived' },
    { id: 'b3', resource: 'r201', start: 1, service: 'n3', client: 'Mr Okafor', status: 'booked' },
    { id: 'b4', resource: 'r103', start: 3, service: 'n1', client: 'S. Iyer', status: 'booked' },
    { id: 'b5', resource: 'r202', start: 7, service: 'wk', client: 'Kapoor family', status: 'booked' },
  ],
  clients: ['A. Verma', 'Ms Fernandes', 'R. Bose', 'Khan family'],
  reminder: 'Your stay is confirmed — online check-in link inside. See you soon!',
  noun: ['stay', 'stays'],
};

// ─── Gym management ─────────────────────────────────────────────────────
export const gymDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'gym.yourfitness.in/members',
  org: 'Your Fitness',
  kpis: [
    { label: 'Active members', value: '860' },
    { label: 'Expiring this week', value: '', count: { view: 'members', status: ['expiring'] }, tone: 'amber' },
    { label: 'Check-ins today', value: '312', tone: 'blue' },
    { label: 'PT sessions today', value: '41', tone: 'green' },
  ],
  views: [
    {
      kind: 'table',
      id: 'members',
      label: 'Renewals',
      title: 'Memberships — renewals due',
      hint: 'Renewal links go out on WhatsApp a week before expiry.',
      nameKey: 'member',
      columns: [
        { key: 'member', label: 'Member' },
        { key: 'plan', label: 'Plan' },
        { key: 'expires', label: 'Expires' },
        { key: 'visits', label: 'Visits last 30 days', align: 'right' },
      ],
      rows: [
        { id: 'g1', cells: { member: 'Rahul D.', plan: 'Annual', expires: '3 Nov', visits: '18' }, status: 'expiring' },
        { id: 'g2', cells: { member: 'Neha G.', plan: 'Quarterly', expires: '1 Nov', visits: '4' }, status: 'expiring' },
        { id: 'g3', cells: { member: 'Imran Q.', plan: 'Monthly', expires: '26 Oct', visits: '0' }, status: 'expired' },
        { id: 'g4', cells: { member: 'Sonal P.', plan: 'Annual + PT', expires: '2 Feb', visits: '22' }, status: 'active' },
      ],
      statuses: { active: { label: 'Active', tone: 'green' }, expiring: { label: 'Expires this week', tone: 'amber' }, expired: { label: 'Expired', tone: 'red' }, reminded: { label: 'Renewal link sent', tone: 'blue' } },
      rowAction: { label: 'Send renewal link', when: ['expiring', 'expired'], to: 'reminded', toast: 'Renewal link with this month’s offer sent to {name}.' },
      bulk: { label: 'Remind all expiring', when: ['expiring'], to: 'reminded', toast: 'Renewal links sent to {count} members.' },
    },
    {
      kind: 'chart',
      id: 'visits',
      label: 'Peak hours',
      title: 'Average check-ins by hour — this week',
      categories: ['6 am', '7', '8', '9', '10', '5 pm', '6', '7', '8', '9'],
      series: [{ label: 'Check-ins', values: [38, 52, 41, 22, 14, 26, 48, 61, 44, 19] }],
      format: 'num',
      note: '7 pm is the busiest hour — a good time for an extra trainer on the floor.',
    },
    {
      kind: 'run',
      id: 'payouts',
      label: 'Trainer payouts',
      title: 'Trainer payouts — October',
      button: 'Work out payouts',
      steps: ['Count PT sessions per trainer', 'Pay ₹300 per session delivered', 'Add 10% of PT packages each trainer sold', 'Skip sessions the member missed without notice'],
      result: {
        title: 'October payouts',
        columns: [
          { key: 'trainer', label: 'Trainer' },
          { key: 'sessions', label: 'Sessions', align: 'right', format: 'num' },
          { key: 'sales', label: 'Package share', align: 'right', format: 'inr' },
          { key: 'payout', label: 'Payout', align: 'right', format: 'inr' },
        ],
        rows: [
          { trainer: 'Vikram', sessions: 96, sales: 4800, payout: 33600 },
          { trainer: 'Anjali', sessions: 82, sales: 7200, payout: 31800 },
          { trainer: 'Rohit', sessions: 64, sales: 2400, payout: 21600 },
        ],
        total: { label: 'Total payouts', value: '₹87,000' },
      },
      toast: 'October payouts ready for approval.',
    },
  ],
};

// ─── Business intelligence dashboard ────────────────────────────────────
export const biDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'insights.yourbusiness.in',
  org: 'Your Business',
  kpis: [
    { label: 'Sales, October', value: '₹2.84 Cr', tone: 'green', hint: '+9% on last October' },
    { label: 'Gross margin', value: '21.4%' },
    { label: 'Receivables > 60 days', value: '₹22 L', tone: 'red' },
    { label: 'Stock days', value: '38', tone: 'blue' },
  ],
  views: [
    {
      kind: 'chart',
      id: 'sales',
      label: 'Sales trend',
      title: 'Sales by month (₹ lakh)',
      categories: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
      series: [
        { label: 'This year', values: [212, 198, 205, 231, 247, 284] },
        { label: 'Last year', values: [196, 190, 201, 214, 226, 261] },
      ],
      note: 'Every month is ahead of last year; October’s festive lift is the largest (+9%).',
    },
    {
      kind: 'chart',
      id: 'channels',
      label: 'Channels',
      title: 'Sales by channel — October (₹ lakh)',
      categories: ['Stores', 'Distributors', 'Website', 'Marketplaces', 'B2B'],
      series: [{ label: 'October', values: [118, 86, 31, 27, 22] }],
      note: 'The website is now bigger than marketplaces — at a lower cost per order.',
    },
    {
      kind: 'table',
      id: 'numbers',
      label: 'Key numbers',
      title: 'Key numbers — refreshed at 6 am',
      hint: 'Set an alert on any number that matters to you.',
      nameKey: 'metric',
      columns: [
        { key: 'metric', label: 'Metric' },
        { key: 'value', label: 'October', align: 'right' },
        { key: 'change', label: 'vs September', align: 'right' },
      ],
      rows: [
        { id: 'k1', cells: { metric: 'Average bill (stores)', value: '₹642', change: '+4%' }, status: 'up' },
        { id: 'k2', cells: { metric: 'Website conversion', value: '2.6%', change: '+0.3 pts' }, status: 'up' },
        { id: 'k3', cells: { metric: 'Returns (marketplaces)', value: '7.8%', change: '+1.9 pts' }, status: 'down' },
        { id: 'k4', cells: { metric: 'Collection days', value: '41', change: '+5 days' }, status: 'down' },
        { id: 'k5', cells: { metric: 'Stock days', value: '38', change: 'flat' }, status: 'flat' },
      ],
      statuses: { up: { label: 'Better', tone: 'green' }, down: { label: 'Worse', tone: 'red' }, flat: { label: 'Flat', tone: 'grey' }, watched: { label: 'Alert set', tone: 'blue' } },
      rowAction: { label: 'Set alert', when: ['down'], to: 'watched', toast: 'Alert set — you’ll get a WhatsApp message if {name} worsens again.' },
    },
    {
      kind: 'run',
      id: 'refresh',
      label: 'Data sources',
      title: 'Refresh from your systems',
      button: 'Refresh now',
      steps: ['Tally: sales, receipts, outstanding', 'POS: 6 stores', 'Website orders', 'Marketplace settlement reports', 'Check: totals match Tally', 'Dashboard refreshed'],
      result: {
        title: 'Sources',
        columns: [
          { key: 'source', label: 'Source' },
          { key: 'records', label: 'Records', align: 'right', format: 'num' },
          { key: 'status', label: 'Status' },
        ],
        rows: [
          { source: 'Tally', records: 4210, status: 'OK' },
          { source: 'POS (6 stores)', records: 18440, status: 'OK' },
          { source: 'Website', records: 1265, status: 'OK' },
          { source: 'Marketplaces', records: 2310, status: 'OK' },
        ],
        total: { label: 'Totals match Tally', value: 'Yes' },
      },
      toast: 'Dashboard refreshed from 4 sources — totals match Tally.',
    },
  ],
};
