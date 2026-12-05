'use client';

import { useState } from 'react';
import { cx } from '@/lib/utils';
import { BigResult, Field, NumberInput, Panel, ToolFrame, num, plain } from '../kit';

/** MSME limits notified 21 Mar 2025 (S.O. 1364(E)), in force from 1 Apr 2025. Amounts in ₹ crore. */
const TIERS = [
  { name: 'Micro', investment: 2.5, turnover: 10 },
  { name: 'Small', investment: 25, turnover: 100 },
  { name: 'Medium', investment: 125, turnover: 500 },
];

const cr = (n: number) => `₹${plain(n, 2, 'en-IN')} crore`;

export default function MsmeChecker() {
  const [investment, setInvestment] = useState('1.8');
  const [turnover, setTurnover] = useState('14');
  const [exports, setExports] = useState('3');

  const inv = num(investment);
  const turn = Math.max(0, num(turnover) - num(exports));
  const tier = TIERS.find((t) => inv <= t.investment && turn <= t.turnover);
  const index = tier ? TIERS.indexOf(tier) : -1;

  return (
    <ToolFrame>
      <div className="grid gap-4 @3xl:grid-cols-2">
        <Panel title="Your enterprise (₹ crore)">
          <div className="grid gap-3">
            <Field label="Investment in plant, machinery or equipment" hint="Written-down value; land and buildings are not counted.">
              <NumberInput value={investment} onChange={setInvestment} suffix="crore" />
            </Field>
            <Field label="Total turnover">
              <NumberInput value={turnover} onChange={setTurnover} suffix="crore" />
            </Field>
            <Field label="Of which, exports" hint="Export turnover is left out of the limit.">
              <NumberInput value={exports} onChange={setExports} suffix="crore" placeholder="0" />
            </Field>
          </div>
        </Panel>
        <Panel title="Classification">
          <BigResult
            label="Your category from 1 April 2025"
            value={tier ? `${tier.name} enterprise` : 'Not an MSME'}
            tone={tier ? 'ok' : 'bad'}
            sub={`Investment ${cr(inv)} · turnover counted ${cr(turn)}`}
          />
          <ul className="mt-3 grid gap-2">
            {TIERS.map((t, i) => (
              <li key={t.name} className={cx('rounded-[0.7rem] border px-3 py-2 text-[0.78rem]', i === index ? 'border-[var(--brand-ink)] bg-[color-mix(in_oklab,var(--brand)_8%,#fff)]' : 'border-line bg-bg')}>
                <p className="flex justify-between gap-2 font-semibold">
                  <span>{t.name}</span>
                  {i === index && <span className="ui-chip ui-brand">You</span>}
                </p>
                <p className="text-fg-2">
                  Investment up to {cr(t.investment)} and turnover up to {cr(t.turnover)}
                </p>
                {i === index && i < TIERS.length - 1 && (
                  <p className="mt-1 text-fg-3">
                    Room before {TIERS[i + 1]!.name.toLowerCase()}: {cr(Math.max(0, t.investment - inv))} investment, {cr(Math.max(0, t.turnover - turn))} turnover.
                  </p>
                )}
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </ToolFrame>
  );
}
