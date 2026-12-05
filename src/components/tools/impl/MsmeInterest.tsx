'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, addDays, formatDocDate, inr, inr0, num, todayIso } from '../kit';

/**
 * MSME delayed payment interest calculator (D-086): under sections 15 and 16 of the MSMED Act, 2006 a buyer must pay a
 * micro or small supplier within the agreed period — never more than 45 days from acceptance (15 days when there is
 * no written agreement) — or owe compound interest with monthly rests at three times the RBI bank rate.
 * Bank rate 5.75% since the RBI's 7 October 2026 policy (MSF rate and bank rate moved with the repo hike to 5.50%).
 */

const BANK_RATE = '5.75';

function daysBetween(a: string, b: string) {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);
}

export default function MsmeInterest() {
  const today = todayIso();
  const [amount, setAmount] = useState('250000');
  const [accepted, setAccepted] = useState(addDays(today, -120));
  const [agreement, setAgreement] = useState(true);
  const [agreed, setAgreed] = useState('45');
  const [paid, setPaid] = useState(today);
  const [bank, setBank] = useState(BANK_RATE);

  const allowed = agreement ? Math.min(45, Math.max(0, Math.round(num(agreed)) || 0)) : 15;
  const dueDate = addDays(accepted, allowed);
  const late = Math.max(0, daysBetween(dueDate, paid));
  const rate = (num(bank) * 3) / 100;
  const months = Math.floor(late / (365 / 12));
  const rest = late - Math.round(months * (365 / 12));
  const P = num(amount);
  // Compound interest with monthly rests: whole months compounded, the remaining days as simple interest on top.
  const interest = late > 0 ? P * ((1 + rate / 12) ** months * (1 + (rate * Math.max(0, rest)) / 365) - 1) : 0;
  const simple = (P * rate * late) / 365;

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-2">
        <Panel title="The unpaid invoice">
          <div className="grid gap-3 @md:grid-cols-2">
            <Field label="Amount due" className="@md:col-span-2">
              <NumberInput value={amount} onChange={setAmount} prefix="₹" />
            </Field>
            <Field label="Date the buyer accepted the goods or services" hint="Or the delivery date, if no objection was raised within 15 days.">
              <input type="date" className="ui-input" value={accepted} onChange={(e) => e.target.value && setAccepted(e.target.value)} />
            </Field>
            <Field label="Date paid (or today)">
              <input type="date" className="ui-input" value={paid} onChange={(e) => e.target.value && setPaid(e.target.value)} />
            </Field>
            <label className="flex items-center gap-2 text-[0.78rem] text-fg-2 @md:col-span-2">
              <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={agreement} onChange={(e) => setAgreement(e.target.checked)} />
              There is a written agreement on payment terms
            </label>
            {agreement && (
              <Field label="Credit days agreed" hint="Anything over 45 days is not allowed — 45 is used.">
                <NumberInput value={agreed} onChange={setAgreed} suffix="days" />
              </Field>
            )}
            <Field label="RBI bank rate" hint="5.75% since 7 October 2026. Change it if the RBI moves it.">
              <NumberInput value={bank} onChange={setBank} suffix="%" />
            </Field>
          </div>
        </Panel>
        <div className="grid content-start gap-4">
          <Panel title="Interest the buyer owes">
            <BigResult label="Interest to date" value={inr0(interest)} sub={late > 0 ? `${late} days late · total due ${inr0(P + interest)}` : 'Not overdue yet'} tone={late > 0 ? 'bad' : 'ok'} />
            <dl className="mt-3 text-[0.85rem]">
              <ResultRow label="Payment due by" value={formatDocDate(dueDate)} hint={agreement ? `${allowed} days after acceptance` : '15 days after acceptance (no written agreement)'} />
              <ResultRow label="Days late" value={late} />
              <ResultRow label="Interest rate (3 × bank rate)" value={`${(rate * 100).toFixed(2)}% a year`} />
              <ResultRow label="Compounded monthly" value={inr(interest)} strong />
              <ResultRow label={<span className="text-fg-3">Simple interest, for comparison</span>} value={<span className="text-fg-3">{inr(simple)}</span>} />
            </dl>
          </Panel>
          <Panel title="What you can do">
            <ul className="space-y-1.5 text-[0.8rem] text-fg-2">
              <li>Send a reminder that cites the 45-day rule — our payment reminder letter has an MSME option.</li>
              <li>Unpaid? File a case with the Micro and Small Enterprises Facilitation Council through the MSME Samadhaan portal.</li>
              <li>The buyer cannot deduct this interest as an expense for income tax.</li>
            </ul>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link className="ui-btn" href="/tools/payment-reminder-letter" prefetch={false}>
                Write a reminder letter
              </Link>
              <a className="ui-btn ui-btn-ghost" href="https://samadhaan.msme.gov.in/" target="_blank" rel="noopener noreferrer">
                MSME Samadhaan
              </a>
            </div>
            <p className="mt-3 text-[0.68rem] text-fg-3">Applies to suppliers registered as micro or small enterprises on Udyam (medium enterprises are not covered). An estimate, not legal advice.</p>
          </Panel>
        </div>
      </div>
    </ToolFrame>
  );
}
