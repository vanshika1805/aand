'use client';

import { useState } from 'react';
import { Check, ExternalLink, TriangleAlert } from 'lucide-react';
import { checkGstin, gstinCheckChar, stateName } from '@/components/prototypes/demos/gst';
import { cx } from '@/lib/utils';
import { CopyButton, Panel, ToolFrame } from '../kit';

/** PAN 4th character → holder type (Income Tax Department). */
const HOLDER: Record<string, string> = {
  P: 'Individual',
  C: 'Company',
  H: 'Hindu Undivided Family (HUF)',
  F: 'Firm / LLP',
  A: 'Association of Persons (AOP)',
  T: 'Trust',
  B: 'Body of Individuals (BOI)',
  L: 'Local authority',
  J: 'Artificial juridical person',
  G: 'Government',
};

const SAMPLE = [`09ABCDE1234F1Z${gstinCheckChar('09ABCDE1234F1Z')}`, `27PQRSX5678K1Z${gstinCheckChar('27PQRSX5678K1Z')}`, '07AAACB1234C1Z9'].join('\n');

export default function GstinValidator() {
  const [text, setText] = useState(SAMPLE);
  const items = text
    .split(/[\n,;]+/)
    .map((s) => s.trim().toUpperCase().replace(/\s+/g, ''))
    .filter(Boolean)
    .slice(0, 500);

  const results = items.map((g) => {
    const check = checkGstin(g);
    const fix = g.length === 15 && check.status === 'invalid' && /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z/.test(g) ? `${g.slice(0, 14)}${gstinCheckChar(g.slice(0, 14))}` : null;
    return { g, check, fix };
  });
  const validCount = results.filter((r) => r.check.status === 'valid').length;
  const csv = ['GSTIN,Status,State,PAN,Holder type,Entity number', ...results.map(({ g, check }) => (check.status === 'valid' ? `${g},Valid,${stateName(check.state)},${g.slice(2, 12)},${HOLDER[g[5]!] ?? 'Other'},${g[12]}` : `${g},Invalid,,,,`))].join('\n');

  return (
    <ToolFrame>
      <div className="grid gap-4 @3xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <Panel title="GSTINs to check">
          <textarea className="ui-input !min-h-[12rem] resize-y font-mono uppercase" value={text} onChange={(e) => setText(e.target.value)} aria-label="GSTINs, one per line" spellCheck={false} />
          <p className="mt-2 text-[0.7rem] text-fg-3">One per line (up to 500). Checked in your browser — nothing is uploaded.</p>
        </Panel>
        <Panel title={`Results · ${validCount} of ${results.length} valid`} actions={results.length > 0 ? <CopyButton text={csv} label="Copy as CSV" ghost /> : undefined}>
          <ul className="grid gap-2.5">
            {results.map(({ g, check, fix }, i) => (
              <li key={`${g}-${i}`} className={cx('rounded-[0.7rem] border p-3', check.status === 'valid' ? 'border-[#bbf7d0] bg-[#f0fdf4]' : 'border-line bg-bg')}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[0.85rem] font-semibold tracking-wide">{g}</span>
                  {check.status === 'valid' ? (
                    <span className="ui-ok flex items-center gap-1 text-[0.75rem] font-semibold">
                      <Check size={14} aria-hidden="true" /> Valid format
                    </span>
                  ) : (
                    <span className="ui-bad flex items-center gap-1 text-[0.75rem] font-semibold">
                      <TriangleAlert size={14} aria-hidden="true" /> {check.status === 'typing' ? check.message : check.status === 'invalid' ? check.message : ''}
                    </span>
                  )}
                </div>
                {check.status === 'valid' && (
                  <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-[0.75rem] @md:grid-cols-4">
                    <div>
                      <dt className="text-fg-3">State</dt>
                      <dd className="font-semibold">
                        {stateName(check.state)} ({check.state})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-fg-3">PAN</dt>
                      <dd className="font-mono font-semibold">{g.slice(2, 12)}</dd>
                    </div>
                    <div>
                      <dt className="text-fg-3">Holder type</dt>
                      <dd className="font-semibold">{HOLDER[g[5]!] ?? 'Other'}</dd>
                    </div>
                    <div>
                      <dt className="text-fg-3">Registration no. for this PAN</dt>
                      <dd className="font-semibold">{g[12]}</dd>
                    </div>
                  </dl>
                )}
                {fix && <p className="mt-1.5 text-[0.72rem] text-fg-2">If the first 14 characters are right, the last one should be “{fix[14]}”: <span className="font-mono">{fix}</span></p>}
              </li>
            ))}
          </ul>
          {results.length === 0 && <p className="py-6 text-center text-fg-3">Paste a GSTIN to check it.</p>}
          <a className="ui-link mt-3 inline-flex items-center gap-1 text-[0.75rem]" href="https://services.gst.gov.in/services/searchtp" target="_blank" rel="noopener noreferrer">
            Confirm the legal name and status on the GST portal <ExternalLink size={12} aria-hidden="true" />
          </a>
        </Panel>
      </div>
    </ToolFrame>
  );
}
