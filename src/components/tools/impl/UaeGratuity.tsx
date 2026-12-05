'use client';

import { useState } from 'react';
import { Segmented } from '@/components/prototypes/ui';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, formatDocDate, money, num, plain } from '../kit';

/**
 * UAE end-of-service gratuity calculator (D-087), Federal Decree-Law No. 33 of 2021 (Article 51): after one year of
 * continuous service, 21 days' basic wage for each of the first five years and 30 days' basic wage for each year
 * after, pro rata for part years, capped at two years' wage. Unpaid leave doesn't count. Resigning no longer reduces
 * it under the 2021 law. Private sector, mainland and most free zones (not DIFC or ADGM).
 */

const aed = (n: number) => money(n, 'AED', 2);

const DAY = 86_400_000;

/**
 * Service as completed anniversary years plus the remaining days ÷ 365, so 1 March 2019 to 1 March 2026 is exactly
 * 7 years (dividing all days by 365 would count leap days as extra service). Unpaid leave comes off the end.
 */
function service(start: string, end: string, unpaid: number) {
  const s = new Date(`${start}T00:00:00Z`);
  const e = Date.parse(`${end}T00:00:00Z`);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e) || e <= s.getTime()) return { days: 0, years: 0 };
  const anniversary = (n: number) => Date.UTC(s.getUTCFullYear() + n, s.getUTCMonth(), s.getUTCDate());
  let whole = new Date(e).getUTCFullYear() - s.getUTCFullYear();
  while (whole > 0 && anniversary(whole) > e) whole--;
  const rest = Math.round((e - anniversary(whole)) / DAY);
  const days = Math.max(0, Math.round((e - s.getTime()) / DAY) - unpaid);
  return { days, years: Math.max(0, whole + (rest - unpaid) / 365) };
}

export default function UaeGratuity() {
  const [basic, setBasic] = useState('10000');
  const [start, setStart] = useState('2019-03-01');
  const [end, setEnd] = useState('2026-03-01');
  const [unpaid, setUnpaid] = useState('0');
  const [basis, setBasis] = useState<'30' | '365'>('30');

  const { days, years } = service(start, end, Math.max(0, num(unpaid)));
  const monthly = num(basic);
  const daily = basis === '30' ? monthly / 30 : (monthly * 12) / 365;
  const eligible = years >= 1;
  const first = Math.min(years, 5) * 21 * daily;
  const after = Math.max(0, years - 5) * 30 * daily;
  const cap = monthly * 24;
  const raw = first + after;
  const gratuity = eligible ? Math.min(raw, cap) : 0;
  const whole = Math.floor(years);
  const months = Math.floor((years - whole) * 12);

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-2">
        <Panel title="Your employment">
          <div className="grid gap-3 @md:grid-cols-2">
            <Field label="Last basic monthly salary" hint="Basic only — housing, transport and other allowances are not included." className="@md:col-span-2">
              <NumberInput value={basic} onChange={setBasic} suffix="AED" />
            </Field>
            <Field label="Joining date">
              <input type="date" className="ui-input" value={start} onChange={(e) => e.target.value && setStart(e.target.value)} />
            </Field>
            <Field label="Last working day">
              <input type="date" className="ui-input" value={end} onChange={(e) => e.target.value && setEnd(e.target.value)} />
            </Field>
            <Field label="Unpaid leave days" hint="Days of unpaid leave are not counted as service.">
              <NumberInput value={unpaid} onChange={setUnpaid} suffix="days" />
            </Field>
            <div className="grid gap-1">
              <span className="text-[0.7rem] font-semibold text-fg-3">Daily wage worked out as</span>
              <Segmented
                label="Daily wage basis"
                value={basis}
                onChange={setBasis}
                options={[
                  { value: '30', label: 'Basic ÷ 30' },
                  { value: '365', label: 'Basic × 12 ÷ 365' },
                ]}
              />
            </div>
          </div>
        </Panel>
        <div className="grid content-start gap-4">
          <Panel title="End-of-service gratuity">
            <BigResult label="Gratuity" value={aed(gratuity)} sub={eligible ? `${whole} years ${months} months of service · daily wage ${aed(daily)}` : 'Less than one year of service — no gratuity is due'} tone={eligible ? undefined : 'bad'} />
            <dl className="mt-3 text-[0.85rem]">
              <ResultRow label="Service counted" value={`${plain(days, 0)} days (${plain(years, 2)} years)`} hint={`${formatDocDate(start)} – ${formatDocDate(end)}`} />
              <ResultRow label={`First ${plain(Math.min(years, 5), 2)} years × 21 days`} value={aed(eligible ? first : 0)} />
              <ResultRow label={`Next ${plain(Math.max(0, years - 5), 2)} years × 30 days`} value={aed(eligible ? after : 0)} />
              {eligible && raw > cap && <ResultRow label="Capped at two years’ basic salary" value={aed(cap)} />}
              <ResultRow label="Total gratuity" value={aed(gratuity)} strong />
            </dl>
          </Panel>
          <p className="text-[0.7rem] text-fg-3">
            Under Federal Decree-Law No. 33 of 2021, the gratuity is paid within 14 days of the contract ending, and resigning no longer reduces it. DIFC employees are covered by the DEWS savings scheme and ADGM has its own rules; UAE and GCC nationals covered by pension schemes usually follow pension rules instead. An estimate — your employer may deduct documented amounts you owe.
          </p>
        </div>
      </div>
    </ToolFrame>
  );
}
