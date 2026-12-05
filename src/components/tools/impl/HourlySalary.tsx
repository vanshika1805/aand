'use client';

import { useState } from 'react';
import { Segmented } from '@/components/prototypes/ui';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, money, num, plain, useLocalCurrency } from '../kit';

const CURRENCIES = ['USD', 'GBP', 'EUR', 'CAD', 'AUD', 'AED', 'INR'];

export default function HourlySalary() {
  const [currency, setCurrency] = useLocalCurrency('USD', CURRENCIES);
  const [from, setFrom] = useState<'hourly' | 'yearly'>('hourly');
  const [hourly, setHourly] = useState('30');
  const [yearly, setYearly] = useState('60000');
  const [hours, setHours] = useState('40');
  const [weeks, setWeeks] = useState('52');
  const [billable, setBillable] = useState('60');
  const [target, setTarget] = useState('90000');
  const fmt = (n: number) => money(n, currency, 0);
  const fmt2 = (n: number) => money(n, currency);

  const h = Math.max(0, num(hours));
  const w = Math.min(52, Math.max(0, num(weeks)));
  const yearHours = h * w;
  const rate = from === 'hourly' ? num(hourly) : yearHours > 0 ? num(yearly) / yearHours : 0;
  const year = rate * yearHours;
  const billableHours = yearHours * (Math.min(100, num(billable)) / 100);
  const freelanceRate = billableHours > 0 ? num(target) / billableHours : 0;

  return (
    <ToolFrame>
      <div className="grid gap-4 @3xl:grid-cols-2">
        <Panel title="Your pay">
          <div className="grid gap-3">
            <Segmented
              label="Convert from"
              value={from}
              onChange={setFrom}
              options={[
                { value: 'hourly', label: 'Hourly → salary' },
                { value: 'yearly', label: 'Salary → hourly' },
              ]}
            />
            <div className="grid gap-3 @md:grid-cols-2">
              {from === 'hourly' ? (
                <Field label="Hourly rate">
                  <NumberInput value={hourly} onChange={setHourly} />
                </Field>
              ) : (
                <Field label="Yearly salary">
                  <NumberInput value={yearly} onChange={setYearly} />
                </Field>
              )}
              <Field label="Currency">
                <select className="ui-input" value={currency} onChange={(e) => setCurrency(e.target.value)}>
                  {CURRENCIES.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </Field>
              <Field label="Hours per week">
                <NumberInput value={hours} onChange={setHours} suffix="hrs" />
              </Field>
              <Field label="Weeks worked per year" hint="52 if paid holidays; 50 with two weeks unpaid.">
                <NumberInput value={weeks} onChange={setWeeks} suffix="wks" />
              </Field>
            </div>
          </div>
        </Panel>
        <Panel title="Before-tax pay">
          <BigResult label={from === 'hourly' ? 'Yearly salary' : 'Hourly rate'} value={from === 'hourly' ? fmt(year) : fmt2(rate)} sub={`${plain(yearHours, 0)} working hours a year`} />
          <dl className="mt-3 text-[0.85rem]">
            <ResultRow label="Hourly" value={fmt2(rate)} />
            <ResultRow label={`Daily (${plain(h / 5, 1)} hrs)`} value={fmt2(rate * (h / 5))} />
            <ResultRow label="Weekly" value={fmt2(rate * h)} />
            <ResultRow label="Every two weeks" value={fmt2(rate * h * 2)} />
            <ResultRow label="Monthly (yearly ÷ 12)" value={fmt2(year / 12)} />
            <ResultRow label="Yearly" value={fmt(year)} strong />
          </dl>
        </Panel>
      </div>
      <Panel title="Freelancer? Find the rate you need" className="mt-4">
        <div className="grid gap-3 @md:grid-cols-[1fr_1fr_1.4fr] @md:items-end">
          <Field label="Target yearly income">
            <NumberInput value={target} onChange={setTarget} />
          </Field>
          <Field label="Share of hours you can bill" hint="60–70% is common once admin and sales are counted.">
            <NumberInput value={billable} onChange={setBillable} suffix="%" />
          </Field>
          <p className="text-[0.85rem]">
            Charge at least <strong className="text-[1.1rem]">{fmt2(freelanceRate)}</strong> an hour — {plain(billableHours, 0)} billable hours a year at {plain(h, 0)} hours a week for {plain(w, 0)} weeks.
          </p>
        </div>
      </Panel>
    </ToolFrame>
  );
}
