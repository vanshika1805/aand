/**
 * Sample data for the wave-3 business-software demos (D-053, D-054). Placeholder names and brands;
 * rupee amounts and metal rates are sample data, not our prices (D-043).
 */
import type { BookingSkin, PipelineSkin, WorkspaceSkin } from '../skins';

const tile = (id: string, label: string, state: string, sub?: string) => ({ id, label, state, sub });

// ─── Textile & garment ERP ──────────────────────────────────────────────
export const garmentDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'erp.yourgarments.in/production',
  org: 'Your Garments',
  kpis: [
    { label: 'Lots in production', value: '14' },
    { label: 'With job workers', value: '', count: { view: 'jobwork', status: ['out', 'partial'] }, tone: 'amber' },
    { label: 'Overdue from job work', value: '', count: { view: 'jobwork', status: ['overdue'] }, tone: 'red' },
    { label: 'Dispatched this week', value: '6,420 pcs', tone: 'green' },
  ],
  views: [
    {
      kind: 'table',
      id: 'jobwork',
      label: 'Job work',
      title: 'Lots at job workers',
      hint: 'Every lot issued out comes back against its challan — pieces counted at both ends.',
      nameKey: 'lot',
      columns: [
        { key: 'lot', label: 'Lot' },
        { key: 'style', label: 'Style' },
        { key: 'process', label: 'Process · job worker' },
        { key: 'pieces', label: 'Issued / received' },
      ],
      rows: [
        { id: 'j1', cells: { lot: 'L-118', style: 'KT-2210 kurta', process: 'Stitching · Shabnam Tailoring', pieces: '1,000 / 640' }, status: 'partial' },
        { id: 'j2', cells: { lot: 'L-119', style: 'TS-0412 T-shirt', process: 'Printing · Print Hub', pieces: '2,400 / 0' }, status: 'out' },
        { id: 'j3', cells: { lot: 'L-114', style: 'DR-0098 dress', process: 'Embroidery · Zari Works', pieces: '500 / 0' }, status: 'overdue' },
        { id: 'j4', cells: { lot: 'L-116', style: 'KT-2208 kurta', process: 'Finishing · Unit 2', pieces: '800 / 800' }, status: 'received' },
      ],
      statuses: {
        out: { label: 'At job worker', tone: 'blue' },
        partial: { label: 'Part received', tone: 'amber' },
        overdue: { label: 'Overdue 4 days', tone: 'red' },
        received: { label: 'Received', tone: 'green' },
      },
      rowAction: { label: 'Receive pieces', when: ['out', 'partial', 'overdue'], to: 'received', toast: '{name}: pieces received and counted — challan closed and the balance cleared.' },
    },
    {
      kind: 'run',
      id: 'costing',
      label: 'Style costing',
      title: 'Actual cost — style KT-2210, lot L-118',
      hint: 'From what was really used, not the sample sheet.',
      button: 'Work out the cost',
      steps: [
        'Fabric from cutting: 2,400 m for 1,000 pieces (planned 2,200 m)',
        'Trims issued: buttons, labels, thread',
        'Job-work rate for stitching: ₹65 a piece',
        'Finishing and packing',
        'Overheads at 8%',
      ],
      result: {
        title: 'Cost per piece',
        columns: [
          { key: 'item', label: 'Item' },
          { key: 'amount', label: 'Per piece', align: 'right' },
        ],
        rows: [
          { item: 'Fabric · 2.4 m × ₹118', amount: '₹283.20' },
          { item: 'Trims', amount: '₹22.00' },
          { item: 'Cutting & stitching (job work)', amount: '₹65.00' },
          { item: 'Finishing & packing', amount: '₹14.00' },
          { item: 'Overheads 8%', amount: '₹30.74' },
        ],
        total: { label: 'Actual cost a piece', value: '₹414.94' },
      },
      toast: 'KT-2210 costs ₹414.94 a piece — fabric used was 9% over plan.',
    },
    {
      kind: 'tiles',
      id: 'stock',
      label: 'Size-colour stock',
      title: 'Finished stock — KT-2210',
      hint: 'Tap a size to change its state.',
      states: [
        { id: 'ok', label: 'In stock', tone: 'green' },
        { id: 'low', label: 'Low', tone: 'amber' },
        { id: 'out', label: 'Out', tone: 'red' },
      ],
      groups: [
        { label: 'Indigo', tiles: [tile('i-s', 'S', 'ok', '120'), tile('i-m', 'M', 'ok', '186'), tile('i-l', 'L', 'low', '24'), tile('i-xl', 'XL', 'ok', '92'), tile('i-xxl', 'XXL', 'out', '0')] },
        { label: 'Mustard', tiles: [tile('m-s', 'S', 'low', '18'), tile('m-m', 'M', 'ok', '140'), tile('m-l', 'L', 'ok', '133'), tile('m-xl', 'XL', 'ok', '61'), tile('m-xxl', 'XXL', 'low', '9')] },
        { label: 'White', tiles: [tile('w-s', 'S', 'ok', '75'), tile('w-m', 'M', 'out', '0'), tile('w-l', 'L', 'ok', '88'), tile('w-xl', 'XL', 'low', '15'), tile('w-xxl', 'XXL', 'ok', '40')] },
      ],
    },
    {
      kind: 'chart',
      id: 'fabric',
      label: 'Fabric use',
      title: 'Fabric per piece — actual vs planned (metres)',
      categories: ['KT-2210', 'KT-2208', 'TS-0412', 'DR-0101'],
      series: [
        { label: 'Actual', values: [2.4, 2.15, 1.32, 3.1] },
        { label: 'Planned', values: [2.2, 2.2, 1.3, 2.9] },
      ],
      format: 'num',
      note: 'KT-2210 used about 9% more fabric than planned — the cutting marker needs a re-check.',
    },
  ],
};

// ─── Jewellery software ─────────────────────────────────────────────────
export const jewelleryDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'pos.yourjewellers.in/billing',
  org: 'Your Jewellers',
  kpis: [
    { label: '22K rate today', value: '₹7,150/g', tone: 'blue' },
    { label: 'Gold in stock', value: '4.82 kg' },
    { label: 'On approval', value: '', count: { view: 'tags', status: ['approval'] }, tone: 'amber' },
    { label: 'With karigars', value: '', count: { view: 'karigar', status: ['pending'] }, tone: 'amber' },
  ],
  views: [
    {
      kind: 'run',
      id: 'bill',
      label: 'Bill',
      title: 'Bill — 22K necklace NK-2214, with old-gold exchange',
      hint: 'Weights from the tag, today’s rate, your making charges and the old-gold test — worked out the same way every time.',
      button: 'Make the bill',
      steps: [
        'Scan tag NK-2214: gross 24.350 g, stones 0.350 g',
        'Net gold 24.000 g × today’s 22K rate ₹7,150',
        'Making charges: 12% of the gold value',
        'GST 3% on gold, making and stones',
        'Old gold: 10.500 g, tested at 88% purity, at the 24K rate ₹7,800',
        'Net payable worked out',
      ],
      result: {
        title: 'Bill · NK-2214',
        columns: [
          { key: 'item', label: 'Item' },
          { key: 'amount', label: 'Amount', align: 'right', format: 'inr' },
        ],
        rows: [
          { item: 'Gold · 24.000 g × ₹7,150', amount: 171600 },
          { item: 'Making charges 12%', amount: 20592 },
          { item: 'Stones', amount: 1800 },
          { item: 'GST 3%', amount: 5820 },
          { item: 'Old gold · 9.240 g fine × ₹7,800', amount: -72072 },
        ],
        total: { label: 'Net payable', value: '₹1,27,740' },
      },
      toast: 'Bill ready with HUID and purity on it — old-gold test slip attached.',
    },
    {
      kind: 'table',
      id: 'tags',
      label: 'Tag stock',
      title: 'Tag stock — showroom',
      hint: 'Each piece has its own tag, weight and HUID.',
      nameKey: 'tag',
      columns: [
        { key: 'tag', label: 'Tag' },
        { key: 'item', label: 'Item' },
        { key: 'weight', label: 'Gross weight', align: 'right' },
        { key: 'huid', label: 'HUID' },
      ],
      rows: [
        { id: 't1', cells: { tag: 'NK-2214', item: '22K necklace, Kundan', weight: '24.350 g', huid: 'A7K2Q9' }, status: 'showroom' },
        { id: 't2', cells: { tag: 'RG-0871', item: '18K diamond ring', weight: '4.120 g', huid: 'B3M8T1' }, status: 'approval' },
        { id: 't3', cells: { tag: 'BG-0332', item: '22K bangles, pair', weight: '31.800 g', huid: 'C9P4L6' }, status: 'showroom' },
        { id: 't4', cells: { tag: 'ER-1190', item: '22K jhumkas', weight: '6.240 g', huid: '—' }, status: 'hallmark' },
      ],
      statuses: {
        showroom: { label: 'In showroom', tone: 'green' },
        approval: { label: 'On approval', tone: 'amber' },
        hallmark: { label: 'At hallmarking', tone: 'blue' },
        sold: { label: 'Sold', tone: 'grey' },
      },
      rowAction: { label: 'Mark sold', when: ['showroom', 'approval'], to: 'sold', toast: '{name} sold — stock and today’s gold weight updated.' },
    },
    {
      kind: 'table',
      id: 'karigar',
      label: 'Karigars',
      title: 'Gold with karigars',
      hint: 'Issued by weight, received by weight — wastage checked against what you allow.',
      nameKey: 'karigar',
      columns: [
        { key: 'karigar', label: 'Karigar' },
        { key: 'order', label: 'Order' },
        { key: 'issued', label: 'Issued', align: 'right' },
        { key: 'received', label: 'Received', align: 'right' },
      ],
      rows: [
        { id: 'k1', cells: { karigar: 'Ramesh K.', order: 'KO-221 · bangles', issued: '52.000 g', received: '—' }, status: 'pending' },
        { id: 'k2', cells: { karigar: 'Salim A.', order: 'KO-219 · chain', issued: '38.000 g', received: '37.120 g' }, status: 'received' },
        { id: 'k3', cells: { karigar: 'Bapi D.', order: 'KO-220 · earrings', issued: '12.000 g', received: '11.310 g' }, status: 'over' },
      ],
      statuses: { pending: { label: 'With karigar', tone: 'amber' }, received: { label: 'Received · 2.3% wastage', tone: 'green' }, over: { label: 'Wastage 5.75% — above 3%', tone: 'red' } },
      rowAction: { label: 'Receive ornament', when: ['pending'], to: 'received', toast: '{name}: ornament received, weighed and tagged — within the allowed wastage.' },
    },
    {
      kind: 'doc',
      id: 'rates',
      label: 'Rates',
      title: 'Today’s rates',
      doc: {
        heading: 'Rates today',
        sub: 'Shown on every bill and the shop display',
        meta: [
          ['Date', '30 Oct 2026'],
          ['Updated', '10:05 am'],
        ],
        lines: [
          { label: 'Gold 24K (999)', value: '₹7,800 / g' },
          { label: 'Gold 22K (916)', value: '₹7,150 / g', strong: true },
          { label: 'Gold 18K (750)', value: '₹5,850 / g' },
          { label: 'Silver (999)', value: '₹96 / g' },
        ],
        footer: 'Sample rates. A built system takes them from your rate source each morning.',
      },
    },
  ],
};

// ─── Project management & timesheets ────────────────────────────────────
export const projectsDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'pm.youragency.in/projects',
  org: 'Your Agency',
  kpis: [
    { label: 'Active projects', value: '18' },
    { label: 'At risk or over', value: '', count: { view: 'projects', status: ['risk', 'over'] }, tone: 'red' },
    { label: 'Timesheets to approve', value: '', count: { view: 'timesheets', status: ['submitted'] }, tone: 'amber' },
    { label: 'Billable this month', value: '82%', tone: 'green' },
  ],
  views: [
    {
      kind: 'table',
      id: 'projects',
      label: 'Projects',
      title: 'Projects — hours against budget',
      hint: 'Spent hours come from timesheets, so this is today’s picture.',
      nameKey: 'project',
      columns: [
        { key: 'project', label: 'Project' },
        { key: 'client', label: 'Client' },
        { key: 'hours', label: 'Hours used', align: 'right' },
        { key: 'done', label: 'Work done', align: 'right' },
      ],
      rows: [
        { id: 'p1', cells: { project: 'Website redesign', client: 'Green Foods', hours: '296 of 320', done: '85%' }, status: 'risk' },
        { id: 'p2', cells: { project: 'Mobile app v2', client: 'Metro Logistics', hours: '610 of 900', done: '70%' }, status: 'ok' },
        { id: 'p3', cells: { project: 'SEO retainer — October', client: 'City Clinic', hours: '71 of 60', done: '100%' }, status: 'over' },
        { id: 'p4', cells: { project: 'ERP phase 1', client: 'Sample Infotech', hours: '540 of 1,200', done: '48%' }, status: 'ok' },
      ],
      statuses: {
        ok: { label: 'On track', tone: 'green' },
        risk: { label: 'At risk', tone: 'amber' },
        over: { label: 'Over budget', tone: 'red' },
        raised: { label: 'Change request sent', tone: 'blue' },
      },
      rowAction: { label: 'Raise change request', when: ['risk', 'over'], to: 'raised', toast: '{name}: change request drafted for the client, with hours used and the work left.' },
    },
    {
      kind: 'table',
      id: 'timesheets',
      label: 'Timesheets',
      title: 'Timesheets — this week',
      nameKey: 'person',
      columns: [
        { key: 'person', label: 'Person' },
        { key: 'project', label: 'Main project' },
        { key: 'hours', label: 'Hours', align: 'right', format: 'num' },
      ],
      rows: [
        { id: 's1', cells: { person: 'Aditi R.', project: 'Website redesign', hours: 42 }, status: 'submitted' },
        { id: 's2', cells: { person: 'Kunal M.', project: 'Mobile app v2', hours: 40 }, status: 'submitted' },
        { id: 's3', cells: { person: 'Sana Q.', project: 'SEO retainer', hours: 31 }, status: 'query' },
        { id: 's4', cells: { person: 'Vikram P.', project: 'ERP phase 1', hours: 44 }, status: 'approved' },
      ],
      statuses: { submitted: { label: 'Submitted', tone: 'amber' }, query: { label: '9 h not logged', tone: 'red' }, approved: { label: 'Approved', tone: 'green' } },
      rowAction: { label: 'Approve', when: ['submitted', 'query'], to: 'approved', toast: '{name}’s timesheet approved — hours added to the project budgets.' },
      bulk: { label: 'Approve all submitted', when: ['submitted'], to: 'approved', toast: '{count} timesheets approved.' },
    },
    {
      kind: 'chart',
      id: 'budget',
      label: 'Budget',
      title: 'Hours used vs budget',
      categories: ['Website', 'Mobile app', 'SEO Oct', 'ERP ph. 1'],
      series: [
        { label: 'Used', values: [296, 610, 71, 540] },
        { label: 'Budget', values: [320, 900, 60, 1200] },
      ],
      format: 'num',
      note: 'The website has 8% of its hours left with 15% of the work to do — time to talk to the client.',
    },
    {
      kind: 'run',
      id: 'report',
      label: 'Client report',
      title: 'Monthly report — Green Foods',
      button: 'Prepare the report',
      steps: ['Hours by task from timesheets', 'Milestones done and due', 'Budget used: 296 of 320 hours', 'Risks and next steps', 'PDF ready to send'],
      result: {
        title: 'Hours by task',
        columns: [
          { key: 'task', label: 'Task' },
          { key: 'hours', label: 'Hours', align: 'right', format: 'num' },
        ],
        rows: [
          { task: 'Design', hours: 84 },
          { task: 'Front-end', hours: 128 },
          { task: 'Back-end & CMS', hours: 62 },
          { task: 'Project management & QA', hours: 22 },
        ],
        total: { label: 'Used', value: '296 of 320 hours (93%)' },
      },
      toast: 'Report ready — sent to Green Foods with the change request attached.',
    },
  ],
};

// ─── Asset management ───────────────────────────────────────────────────
export const assetsDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'assets.yourcompany.in/register',
  org: 'Your Company',
  kpis: [
    { label: 'Assets', value: '1,284' },
    { label: 'In repair', value: '', count: { view: 'register', status: ['repair'] }, tone: 'amber' },
    { label: 'Warranties ending soon', value: '', count: { view: 'warranty', status: ['soon', 'expired'] }, tone: 'red' },
    { label: 'Last audit match', value: '98%', tone: 'green' },
  ],
  views: [
    {
      kind: 'table',
      id: 'register',
      label: 'Register',
      title: 'Asset register',
      hint: 'Every asset has a QR tag; scan it to see its history.',
      nameKey: 'tag',
      columns: [
        { key: 'tag', label: 'Tag' },
        { key: 'asset', label: 'Asset' },
        { key: 'holder', label: 'With' },
        { key: 'place', label: 'Location' },
      ],
      rows: [
        { id: 'a1', cells: { tag: 'LT-0412', asset: 'Laptop · 14", i5, 16 GB', holder: 'Aditi R.', place: 'Floor 3' }, status: 'assigned' },
        { id: 'a2', cells: { tag: 'LT-0388', asset: 'Laptop · 15", i7, 32 GB', holder: '—', place: 'IT store' }, status: 'store' },
        { id: 'a3', cells: { tag: 'PR-0031', asset: 'Printer · A3 colour', holder: 'Admin', place: 'Floor 2' }, status: 'repair' },
        { id: 'a4', cells: { tag: 'MN-0907', asset: 'Monitor · 27"', holder: 'Kunal M.', place: 'Floor 3' }, status: 'assigned' },
        { id: 'a5', cells: { tag: 'LT-0291', asset: 'Laptop · 14", i5, 8 GB', holder: 'Vikram P.', place: 'Not found' }, status: 'missing' },
      ],
      statuses: {
        assigned: { label: 'Assigned', tone: 'green' },
        store: { label: 'In store', tone: 'blue' },
        repair: { label: 'In repair', tone: 'amber' },
        missing: { label: 'Not found in audit', tone: 'red' },
      },
      rowAction: { label: 'Check in to store', when: ['assigned', 'missing'], to: 'store', toast: '{name} checked in to the IT store — condition and photo recorded.' },
    },
    {
      kind: 'run',
      id: 'audit',
      label: 'QR audit',
      title: 'Audit — floor 3',
      hint: 'A walk round the floor with a phone, instead of a spreadsheet.',
      button: 'Run the audit',
      steps: ['Scan 48 tags with the phone camera', '45 found where expected', '2 found on another floor — locations updated', '1 not found — flagged to IT', 'Audit report signed by the floor admin'],
      result: {
        title: 'Floor 3 audit',
        columns: [
          { key: 'line', label: 'Result' },
          { key: 'count', label: 'Assets', align: 'right', format: 'num' },
        ],
        rows: [
          { line: 'Expected on the floor', count: 48 },
          { line: 'Found in place', count: 45 },
          { line: 'Found elsewhere — moved', count: 2 },
          { line: 'Not found', count: 1 },
        ],
        total: { label: 'Matched', value: '47 of 48 (98%)' },
      },
      toast: 'Audit saved — LT-0291 flagged as not found and its holder asked to confirm.',
    },
    {
      kind: 'table',
      id: 'warranty',
      label: 'Warranty & AMC',
      title: 'Warranties and AMCs',
      hint: 'Reminders 30 days before anything ends.',
      nameKey: 'asset',
      columns: [
        { key: 'asset', label: 'Asset' },
        { key: 'cover', label: 'Cover' },
        { key: 'ends', label: 'Ends' },
      ],
      rows: [
        { id: 'w1', cells: { asset: 'Server rack SRV-02', cover: 'Onsite warranty', ends: '18 Nov 2026' }, status: 'soon' },
        { id: 'w2', cells: { asset: 'UPS 10 kVA', cover: 'AMC · Sample Power', ends: '25 Oct 2026' }, status: 'expired' },
        { id: 'w3', cells: { asset: 'Laptops batch Apr-24 (40)', cover: '3-year warranty', ends: '31 Mar 2027' }, status: 'ok' },
      ],
      statuses: { ok: { label: 'Covered', tone: 'green' }, soon: { label: 'Ends in 19 days', tone: 'amber' }, expired: { label: 'Expired', tone: 'red' }, renewed: { label: 'Renewal raised', tone: 'blue' } },
      rowAction: { label: 'Raise renewal', when: ['soon', 'expired'], to: 'renewed', toast: 'Renewal request for {name} sent to purchase with the vendor’s last quote.' },
    },
    {
      kind: 'doc',
      id: 'depreciation',
      label: 'Depreciation',
      title: 'Depreciation — LT-0412',
      doc: {
        heading: 'Depreciation',
        sub: 'Written-down value, income-tax rate for computers',
        meta: [
          ['Asset', 'LT-0412 laptop'],
          ['Put to use', '1 Apr 2024'],
        ],
        lines: [
          { label: 'Cost', value: '₹80,000' },
          { label: 'FY 2024-25 · 40%', value: '₹32,000' },
          { label: 'WDV 31 Mar 2025', value: '₹48,000' },
          { label: 'FY 2025-26 · 40%', value: '₹19,200' },
          { label: 'WDV 31 Mar 2026', value: '₹28,800', strong: true },
        ],
        footer: 'Sample figures. Companies Act and income-tax schedules can be shown side by side.',
      },
    },
  ],
};

// ─── Visitor management ─────────────────────────────────────────────────
export const visitorDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'visitors.yourcompany.in/reception',
  org: 'Your Company',
  kpis: [
    { label: 'Visitors today', value: '38' },
    { label: 'Expected', value: '', count: { view: 'expected', status: ['expected'] }, tone: 'blue' },
    { label: 'Inside now', value: '', count: { view: 'expected', status: ['inside'] }, tone: 'green' },
    { label: 'Pass expired, still inside', value: '', count: { view: 'log', status: ['overstay'] }, tone: 'red' },
  ],
  views: [
    {
      kind: 'run',
      id: 'walkin',
      label: 'Walk-in',
      title: 'Walk-in — Anil Mehta, Sample Vendors Pvt Ltd',
      hint: 'What happens at the reception tablet, in under a minute.',
      button: 'Check in',
      steps: [
        'Phone number checked by OTP',
        'Photo taken at the tablet',
        'ID: driving licence — number masked',
        'Host Priya S. approved on WhatsApp in 40 seconds',
        'Badge printed with a QR code, valid till 6 pm',
        'Safety rules shown for the plant floor',
      ],
      result: {
        title: 'Pass',
        columns: [
          { key: 'field', label: 'Field' },
          { key: 'value', label: 'Value' },
        ],
        rows: [
          { field: 'Visitor', value: 'Anil Mehta · Sample Vendors' },
          { field: 'Host', value: 'Priya S. · Purchase' },
          { field: 'Areas', value: 'Reception, meeting room 2' },
          { field: 'Valid', value: '11:20 am – 6:00 pm' },
        ],
      },
      toast: 'Anil Mehta checked in — Priya S. has been told he is at reception.',
    },
    {
      kind: 'table',
      id: 'expected',
      label: 'Expected',
      title: 'Expected today',
      hint: 'Hosts pre-register visitors, who get a QR pass on WhatsApp.',
      nameKey: 'visitor',
      columns: [
        { key: 'visitor', label: 'Visitor' },
        { key: 'host', label: 'Host' },
        { key: 'time', label: 'Time' },
        { key: 'purpose', label: 'Purpose' },
      ],
      rows: [
        { id: 'e1', cells: { visitor: 'Ritu Sharma', host: 'HR · Neha G.', time: '11:30', purpose: 'Interview' }, status: 'expected' },
        { id: 'e2', cells: { visitor: 'Sample Couriers', host: 'Stores', time: '12:00', purpose: 'Delivery' }, status: 'expected' },
        { id: 'e3', cells: { visitor: 'Dr S. Rao (auditor)', host: 'Quality · Amit V.', time: '10:00', purpose: 'Audit' }, status: 'inside' },
        { id: 'e4', cells: { visitor: 'Kapoor Electricals', host: 'Maintenance', time: '09:30', purpose: 'Vendor work' }, status: 'inside' },
      ],
      statuses: { expected: { label: 'Expected', tone: 'blue' }, inside: { label: 'Inside', tone: 'green' }, left: { label: 'Left', tone: 'grey' } },
      rowAction: { label: 'Check in by QR', when: ['expected'], to: 'inside', toast: '{name} checked in with their QR pass — host notified.' },
    },
    {
      kind: 'tiles',
      id: 'zones',
      label: 'Inside now',
      title: 'Who is where',
      hint: 'In an emergency, this is the list for the roll-call.',
      states: [
        { id: 'escort', label: 'With escort', tone: 'blue' },
        { id: 'alone', label: 'Unescorted', tone: 'amber' },
        { id: 'left', label: 'Left', tone: 'grey' },
      ],
      groups: [
        { label: 'Office', tiles: [tile('z1', 'Dr S. Rao', 'escort', 'Quality'), tile('z2', 'A. Mehta', 'escort', 'Purchase')] },
        { label: 'Plant floor (PPE)', tiles: [tile('z3', 'Kapoor Elec. ×2', 'alone', 'Maintenance'), tile('z4', 'Sample Lifts', 'escort', 'Admin')] },
      ],
    },
    {
      kind: 'table',
      id: 'log',
      label: 'Log',
      title: 'Visitor log — this week',
      hint: 'Searchable, with photo and times — instead of a register.',
      nameKey: 'visitor',
      columns: [
        { key: 'visitor', label: 'Visitor' },
        { key: 'in', label: 'In' },
        { key: 'out', label: 'Out' },
      ],
      rows: [
        { id: 'g1', cells: { visitor: 'Sample Lifts (2)', in: 'Wed 09:10', out: '—' }, status: 'overstay' },
        { id: 'g2', cells: { visitor: 'Ritu Iyer', in: 'Wed 15:00', out: 'Wed 16:05' }, status: 'left' },
        { id: 'g3', cells: { visitor: 'Metro Packaging', in: 'Tue 11:40', out: 'Tue 12:10' }, status: 'left' },
      ],
      statuses: { left: { label: 'Left', tone: 'grey' }, overstay: { label: 'Pass expired — still inside', tone: 'red' } },
      rowAction: { label: 'Mark exit', when: ['overstay'], to: 'left', toast: '{name} marked out by security — host told.' },
    },
  ],
};

// ─── Maintenance management (CMMS) ──────────────────────────────────────
export const cmmsDemo: PipelineSkin = {
  engine: 'pipeline',
  address: 'cmms.yourplant.in/work-orders',
  title: 'Work orders',
  hint: 'Breakdowns and scheduled maintenance in one queue. Red cards have missed their downtime target.',
  stages: [
    { id: 'reported', label: 'Reported' },
    { id: 'assigned', label: 'Assigned' },
    { id: 'progress', label: 'In progress' },
    { id: 'spares', label: 'Waiting for spares' },
    { id: 'closed', label: 'Closed' },
  ],
  doneStage: 'closed',
  noun: ['work order', 'work orders'],
  tags: [
    { label: 'Breakdown', tone: 'red' },
    { label: 'Preventive', tone: 'green' },
    { label: 'Inspection', tone: 'blue' },
  ],
  owners: ['RK', 'SV', 'AM'],
  cards: [
    { id: 'w1', title: 'WO-5512 · CNC-03 spindle overheating', subtitle: 'Machine shop · line 1', tag: 'Breakdown', owner: 'RK', stage: 'assigned', due: -1, priority: 'High', log: ['Reported by the operator from the QR on the machine', 'Assigned to Ravi K.'] },
    { id: 'w2', title: 'WO-5513 · Compressor C-1 monthly PM', subtitle: 'Utilities · checklist of 14 points', tag: 'Preventive', owner: 'SV', stage: 'reported', due: 6, priority: 'Medium', log: ['Created by the schedule'] },
    { id: 'w3', title: 'WO-5507 · DG set 500 kVA, 250-hour service', subtitle: 'Utilities', tag: 'Preventive', owner: 'AM', stage: 'spares', due: 20, priority: 'Medium', log: ['Filter kit not in stock', 'PO raised — arrives tomorrow'] },
    { id: 'w4', title: 'WO-5514 · Conveyor 4 belt slipping', subtitle: 'Packing hall', tag: 'Breakdown', owner: 'SV', stage: 'progress', due: 2, priority: 'High', log: ['Lock-out done', 'Belt tension being adjusted'] },
    { id: 'w5', title: 'WO-5509 · Fire pump weekly test', subtitle: 'Safety', tag: 'Inspection', owner: 'AM', stage: 'reported', due: 30, priority: 'Low', log: ['Created by the schedule'] },
    { id: 'w6', title: 'WO-5501 · Moulding M-7 hydraulic leak', subtitle: 'Moulding shop', tag: 'Breakdown', owner: 'RK', stage: 'closed', due: 0, log: ['Seal replaced', 'Root cause: worn seal — added to the 6-monthly PM'] },
  ],
  incoming: [
    { id: 'n1', title: 'WO-5515 · Chiller CH-2 low-pressure alarm', subtitle: 'Utilities', tag: 'Breakdown', priority: 'High' },
    { id: 'n2', title: 'WO-5516 · Boiler B-2 safety valve check', subtitle: 'Boiler house', tag: 'Inspection', priority: 'Medium' },
  ],
  newLabel: 'Simulate a breakdown',
  dueUnit: 'h',
  overdueLabel: 'Downtime target missed',
  actions: [
    { label: 'Start with checklist', icon: 'check', log: 'Technician opened the checklist; lock-out done', toast: '{name} started — checklist open on the technician’s phone.', toStage: 'progress' },
    { label: 'Request a spare', icon: 'file', log: 'Spare requested from the store', toast: 'Spare requested for {name} — the store has been told.', toStage: 'spares' },
    { label: 'Close with root cause', icon: 'check', log: 'Closed with root cause, parts used and downtime', toast: '{name} closed — root cause and downtime recorded.', toStage: 'closed' },
  ],
};

// ─── Hostel & PG management ─────────────────────────────────────────────
export const pgDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'pg.yourstay.in/beds',
  org: 'Your Stay PG',
  kpis: [
    { label: 'Beds filled', value: '41 of 46', tone: 'green' },
    { label: 'Rent due', value: '', count: { view: 'rent', status: ['due', 'overdue'] }, tone: 'amber' },
    { label: 'On notice', value: '3', tone: 'blue' },
    { label: 'Complaints open', value: '', count: { view: 'complaints', status: ['open'] }, tone: 'red' },
  ],
  views: [
    {
      kind: 'tiles',
      id: 'beds',
      label: 'Bed chart',
      title: 'Bed chart — tap a bed to change it',
      states: [
        { id: 'occupied', label: 'Occupied', tone: 'green' },
        { id: 'notice', label: 'On notice', tone: 'amber' },
        { id: 'vacant', label: 'Vacant', tone: 'blue' },
        { id: 'booked', label: 'Booked', tone: 'brand' },
      ],
      groups: [
        { label: 'Room 101 · 3-sharing', tiles: [tile('b1', 'Bed A', 'occupied', 'Ankit'), tile('b2', 'Bed B', 'occupied', 'Rahul'), tile('b3', 'Bed C', 'vacant')] },
        { label: 'Room 102 · 2-sharing', tiles: [tile('b4', 'Bed A', 'notice', 'Saurabh'), tile('b5', 'Bed B', 'occupied', 'Imran')] },
        { label: 'Room 201 · single', tiles: [tile('b6', 'Bed A', 'booked', 'From 1 Nov')] },
        { label: 'Room 202 · 3-sharing', tiles: [tile('b7', 'Bed A', 'occupied', 'Vivek'), tile('b8', 'Bed B', 'occupied', 'Karan'), tile('b9', 'Bed C', 'occupied', 'Manish')] },
      ],
    },
    {
      kind: 'table',
      id: 'rent',
      label: 'Rent',
      title: 'Rent — November',
      hint: 'Rent links go out on WhatsApp on the 1st; receipts are instant.',
      nameKey: 'tenant',
      columns: [
        { key: 'tenant', label: 'Tenant' },
        { key: 'room', label: 'Room' },
        { key: 'amount', label: 'Rent + electricity', align: 'right', format: 'inr' },
      ],
      rows: [
        { id: 'r1', cells: { tenant: 'Ankit S.', room: '101-A', amount: 9095 }, status: 'due' },
        { id: 'r2', cells: { tenant: 'Saurabh T.', room: '102-A', amount: 10400 }, status: 'overdue' },
        { id: 'r3', cells: { tenant: 'Imran Q.', room: '102-B', amount: 10400 }, status: 'paid' },
        { id: 'r4', cells: { tenant: 'Vivek M.', room: '202-A', amount: 8795 }, status: 'overdue' },
      ],
      statuses: { due: { label: 'Due', tone: 'amber' }, overdue: { label: 'Overdue', tone: 'red' }, reminded: { label: 'Link sent', tone: 'blue' }, paid: { label: 'Paid', tone: 'green' } },
      rowAction: { label: 'Send UPI link', when: ['due', 'overdue'], to: 'reminded', toast: 'Rent and UPI link sent to {name} on WhatsApp.' },
      bulk: { label: 'Remind all overdue', when: ['overdue'], to: 'reminded', toast: 'Reminders sent to {count} tenants.' },
    },
    {
      kind: 'run',
      id: 'power',
      label: 'Electricity split',
      title: 'Electricity split — Room 202, October',
      hint: 'From the room’s sub-meter, shared by the days each tenant stayed.',
      button: 'Split the bill',
      steps: ['Meter 4,812 → 4,998: 186 units', '186 units × ₹8 = ₹1,488', 'Days stayed: Vivek 30, Karan 30, Manish 15', 'Each share added to next month’s rent'],
      result: {
        title: 'Room 202 shares',
        columns: [
          { key: 'tenant', label: 'Tenant' },
          { key: 'days', label: 'Days', align: 'right' },
          { key: 'share', label: 'Share', align: 'right' },
        ],
        rows: [
          { tenant: 'Vivek M.', days: '30', share: '₹595.20' },
          { tenant: 'Karan B.', days: '30', share: '₹595.20' },
          { tenant: 'Manish R.', days: '15', share: '₹297.60' },
        ],
        total: { label: 'Total', value: '₹1,488' },
      },
      toast: 'Electricity shares added to Room 202’s November bills.',
    },
    {
      kind: 'table',
      id: 'complaints',
      label: 'Complaints',
      title: 'Complaints',
      nameKey: 'issue',
      columns: [
        { key: 'room', label: 'Room' },
        { key: 'issue', label: 'Issue' },
        { key: 'raised', label: 'Raised' },
      ],
      rows: [
        { id: 'c1', cells: { room: '202', issue: 'Geyser not working', raised: 'Today 7:40' }, status: 'open' },
        { id: 'c2', cells: { room: '101', issue: 'Wi-Fi slow after 10 pm', raised: 'Yesterday' }, status: 'open' },
        { id: 'c3', cells: { room: '102', issue: 'Tap leaking', raised: 'Mon' }, status: 'done' },
      ],
      statuses: { open: { label: 'Open', tone: 'amber' }, assigned: { label: 'Caretaker on it', tone: 'blue' }, done: { label: 'Fixed', tone: 'green' } },
      rowAction: { label: 'Assign to caretaker', when: ['open'], to: 'assigned', toast: '“{name}” sent to the caretaker — the tenant is updated on WhatsApp.' },
    },
  ],
};

// ─── Garage & workshop ──────────────────────────────────────────────────
export const garageDemo: PipelineSkin = {
  engine: 'pipeline',
  address: 'workshop.yourgarage.in/job-cards',
  title: 'Job cards',
  hint: 'Every vehicle from check-in to delivery. Customers get each update on WhatsApp.',
  stages: [
    { id: 'in', label: 'Checked in' },
    { id: 'estimate', label: 'Estimate sent' },
    { id: 'work', label: 'In work' },
    { id: 'parts', label: 'Waiting for parts' },
    { id: 'ready', label: 'Ready' },
  ],
  doneStage: 'ready',
  noun: ['job card', 'job cards'],
  tags: [
    { label: 'Service', tone: 'green' },
    { label: 'Repair', tone: 'amber' },
    { label: 'Insurance', tone: 'blue' },
  ],
  owners: ['MS', 'JK', 'TP'],
  cards: [
    { id: 'g1', title: 'JC-3310 · Swift Dzire · 40,000 km service', subtitle: 'UP32 •• 6631 · Mr Verma', value: 4850, tag: 'Service', owner: 'MS', stage: 'work', due: 3, log: ['Checked in 9:10 with photos', 'Estimate approved on WhatsApp'] },
    { id: 'g2', title: 'JC-3311 · Creta · front bumper', subtitle: 'UP32 •• 1904 · insurance claim', value: 18400, tag: 'Insurance', owner: 'JK', stage: 'estimate', due: 24, log: ['Surveyor visit booked', 'Estimate shared with the insurer'] },
    { id: 'g3', title: 'JC-3312 · Nexon · AC not cooling', subtitle: 'UP78 •• 2210 · Ms Iyer', value: 6200, tag: 'Repair', owner: 'TP', stage: 'parts', due: -2, log: ['Compressor valve faulty', 'Part ordered — arrives tomorrow'] },
    { id: 'g4', title: 'JC-3307 · Activa · brake shoes & oil', subtitle: 'UP32 •• 0918 · Rohan', value: 1350, tag: 'Service', owner: 'MS', stage: 'in', due: 5, log: ['Checked in'] },
    { id: 'g5', title: 'JC-3305 · i20 · clutch overhaul', subtitle: 'UP32 •• 4477 · Mr Khan', value: 12900, tag: 'Repair', owner: 'JK', stage: 'ready', due: 0, log: ['Road-tested', 'Bill sent — pick-up at 6 pm'] },
  ],
  incoming: [
    { id: 'n1', title: 'JC-3313 · Baleno · noise from front wheel', subtitle: 'UP32 •• 5120', value: 2500, tag: 'Repair' },
    { id: 'n2', title: 'JC-3314 · Pulsar 150 · general service', subtitle: 'UP32 •• 7781', value: 1100, tag: 'Service' },
  ],
  newLabel: 'Simulate a vehicle check-in',
  value: { label: 'Open job value', format: 'inr' },
  dueUnit: 'h',
  overdueLabel: 'Promised time passed',
  actions: [
    { label: 'Send estimate on WhatsApp', icon: 'message', log: 'Estimate with photos sent for approval', toast: 'Estimate for {name} sent on WhatsApp for approval.', toStage: 'estimate' },
    { label: 'Customer approved', icon: 'check', log: 'Customer approved the estimate on WhatsApp', toast: '{name} approved — moved to work.', toStage: 'work' },
    { label: 'Ready — send the bill', icon: 'file', log: 'Bill and pick-up time sent; next service reminder set', toast: '{name} ready — bill and pick-up time sent on WhatsApp.', toStage: 'ready' },
  ],
};

// ─── Rental management ──────────────────────────────────────────────────
export const rentalDemo: BookingSkin = {
  engine: 'booking',
  address: 'rentals.yourhire.in/calendar',
  title: 'Hire calendar',
  day: 'Fri 30 Oct – Sun 8 Nov',
  unit: 'day',
  useLabel: 'Utilisation',
  resources: [
    { id: 'g62', name: 'Generator', role: '62.5 kVA' },
    { id: 'g125', name: 'Generator', role: '125 kVA' },
    { id: 'lift', name: 'Scissor lift', role: '8 m' },
    { id: 'boom', name: 'Boom lift', role: '16 m' },
    { id: 'cam', name: 'Camera kit', role: 'Cinema · 2 lenses' },
  ],
  slots: ['Fri 30', 'Sat 31', 'Sun 1', 'Mon 2', 'Tue 3', 'Wed 4', 'Thu 5', 'Fri 6', 'Sat 7', 'Sun 8'],
  services: [
    { id: 'd1', name: '1-day hire', slots: 1, price: 4500 },
    { id: 'wk', name: 'Weekend hire', slots: 2, price: 8000 },
    { id: 'd3', name: '3-day hire', slots: 3, price: 12000 },
    { id: 'd7', name: 'Weekly hire', slots: 7, price: 24000 },
  ],
  bookings: [
    { id: 'b1', resource: 'g62', start: 0, service: 'd3', client: 'Shubh Events', status: 'arrived' },
    { id: 'b2', resource: 'lift', start: 1, service: 'wk', client: 'Metro Builders', status: 'booked' },
    { id: 'b3', resource: 'cam', start: 0, service: 'd1', client: 'Sample Films', status: 'done' },
    { id: 'b4', resource: 'boom', start: 3, service: 'd7', client: 'City Infra', status: 'booked' },
    { id: 'b5', resource: 'g125', start: 6, service: 'd3', client: 'Royal Tent House', status: 'booked' },
  ],
  clients: ['Green Valley Society', 'A. Verma', 'Sharma Caterers', 'Nova Studios'],
  reminder: 'Your hire starts tomorrow — bring ID; the ₹20,000 refundable deposit and agreement are on the link.',
  noun: ['hire', 'hires'],
};

// ─── Multi-tenant SaaS platform ─────────────────────────────────────────
export const saasDemo: WorkspaceSkin = {
  engine: 'workspace',
  address: 'admin.yourapp.in/tenants',
  org: 'Your App',
  kpis: [
    { label: 'Tenants', value: '146' },
    { label: 'Monthly recurring revenue', value: '₹5.3 L', tone: 'green' },
    { label: 'On trial', value: '', count: { view: 'tenants', status: ['trial'] }, tone: 'blue' },
    { label: 'At a plan limit', value: '', count: { view: 'tenants', status: ['limit'] }, tone: 'amber' },
  ],
  views: [
    {
      kind: 'table',
      id: 'tenants',
      label: 'Tenants',
      title: 'Tenants',
      hint: 'Each customer is a workspace with its own data, users and plan.',
      nameKey: 'tenant',
      columns: [
        { key: 'tenant', label: 'Workspace' },
        { key: 'plan', label: 'Plan' },
        { key: 'users', label: 'Users', align: 'right' },
      ],
      rows: [
        { id: 't1', cells: { tenant: 'sunrise-clinics', plan: 'Growth', users: '25 of 25' }, status: 'limit' },
        { id: 't2', cells: { tenant: 'metro-logistics', plan: 'Enterprise', users: '182' }, status: 'active' },
        { id: 't3', cells: { tenant: 'green-foods', plan: 'Starter', users: '4 of 5' }, status: 'trial' },
        { id: 't4', cells: { tenant: 'kapoor-traders', plan: 'Growth', users: '11 of 25' }, status: 'overdue' },
      ],
      statuses: {
        active: { label: 'Active', tone: 'green' },
        trial: { label: 'Trial · 9 days left', tone: 'blue' },
        limit: { label: 'At user limit', tone: 'amber' },
        overdue: { label: 'Payment failed', tone: 'red' },
        offered: { label: 'Upgrade offer sent', tone: 'brand' },
      },
      rowAction: { label: 'Send upgrade offer', when: ['trial', 'limit'], to: 'offered', toast: '{name}: in-app and email offer sent for the next plan.' },
    },
    {
      kind: 'run',
      id: 'provision',
      label: 'New tenant',
      title: 'New sign-up — Sunrise Diagnostics',
      hint: 'What happens between “Sign up” and the first login.',
      button: 'Create the workspace',
      steps: [
        'Workspace sunrise-diagnostics.yourapp.in created',
        'Data kept separate from every other tenant',
        'Plan: Growth — 25 users, 10 GB',
        'Admin invited by email',
        'Sample data and an onboarding checklist added',
        '14-day trial started',
      ],
      result: {
        title: 'Workspace ready',
        columns: [
          { key: 'field', label: 'Setting' },
          { key: 'value', label: 'Value' },
        ],
        rows: [
          { field: 'Address', value: 'sunrise-diagnostics.yourapp.in' },
          { field: 'Plan', value: 'Growth (trial)' },
          { field: 'Limits', value: '25 users · 10 GB · API on' },
          { field: 'Admin', value: 'Invited · s.rao@…' },
        ],
      },
      toast: 'Sunrise Diagnostics is live — the admin’s invite is on its way.',
    },
    {
      kind: 'tiles',
      id: 'plans',
      label: 'Plans & features',
      title: 'Features by plan — tap to switch one on or off',
      states: [
        { id: 'on', label: 'Included', tone: 'green' },
        { id: 'off', label: 'Not included', tone: 'grey' },
      ],
      groups: [
        { label: 'Starter', tiles: [tile('s1', 'Reports', 'on'), tile('s2', 'API', 'off'), tile('s3', 'Audit log', 'off'), tile('s4', 'Single sign-on', 'off')] },
        { label: 'Growth', tiles: [tile('g1', 'Reports', 'on'), tile('g2', 'API', 'on'), tile('g3', 'Audit log', 'on'), tile('g4', 'Single sign-on', 'off')] },
        { label: 'Enterprise', tiles: [tile('e1', 'Reports', 'on'), tile('e2', 'API', 'on'), tile('e3', 'Audit log', 'on'), tile('e4', 'Single sign-on', 'on'), tile('e5', 'Custom domain', 'on')] },
      ],
    },
    {
      kind: 'chart',
      id: 'mrr',
      label: 'Revenue',
      title: 'Monthly recurring revenue (₹ lakh)',
      categories: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
      series: [{ label: 'MRR', values: [3.1, 3.4, 3.9, 4.2, 4.8, 5.3] }],
      format: 'num',
      note: 'Up 71% since May; six tenants upgraded in October.',
    },
  ],
};
