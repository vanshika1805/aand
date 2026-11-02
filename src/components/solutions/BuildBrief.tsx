'use client';

import Link from 'next/link';
import { Check, Lock, Send } from 'lucide-react';
import { whatsappHref } from '@/content/site';
import type { SolutionCustomise } from '@/content/solutions';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { defaultPicks, updateBrief, useBrief, type Picks } from './brief-store';

const PLATFORMS = ['Web browser', 'Android app', 'iPhone app', 'Desktop', 'Works offline'];
const LANGUAGES = ['English', 'Hindi', 'A regional language'];
const HOSTING = ['Our cloud', 'Your cloud account', 'On your own server'];
const TEAM = ['1–10 users', '11–50 users', '51–200 users', '200+ users'];

/**
 * "Make it yours" (D-052): pick modules, integrations, platforms, languages and hosting; a build brief
 * assembles itself beside the choices and goes to the project form (or WhatsApp) in one tap.
 * Every option is a real checkbox or radio, so it works with a keyboard and a screen reader.
 */
export function BuildBrief({
  slug,
  name,
  customise,
  orderBase,
}: {
  slug: string;
  name: string;
  customise: SolutionCustomise;
  /** /order-service?service=…&solution=… (the brief is appended) */
  orderBase: string;
}) {
  const brief = useBrief();
  const picks: Picks = { ...defaultPicks, ...brief.picks[slug] };

  const set = (patch: Partial<Picks>) => updateBrief((s) => ({ picks: { ...s.picks, [slug]: { ...defaultPicks, ...s.picks[slug], ...patch } } }));
  const toggle = (key: 'addOns' | 'integrations' | 'platforms' | 'languages', value: string) =>
    set({ [key]: picks[key].includes(value) ? picks[key].filter((v) => v !== value) : [...picks[key], value] });

  const lines = [
    `${name} — custom build`,
    brief.name && `Business: ${brief.name}`,
    `Included: ${customise.core.join(', ')}`,
    picks.addOns.length > 0 && `Add: ${picks.addOns.join(', ')}`,
    picks.integrations.length > 0 && `Connect to: ${picks.integrations.join(', ')}`,
    picks.platforms.length > 0 && `Runs on: ${picks.platforms.join(', ')}`,
    `Languages: ${picks.languages.join(', ') || 'English'}`,
    `Hosting: ${picks.hosting}`,
    picks.users && `Team: ${picks.users}`,
    brief.color && `Brand colour: ${brief.color}`,
  ].filter(Boolean) as string[];
  const text = lines.join('\n');
  const orderHref = `${orderBase}&brief=${encodeURIComponent(text)}`;

  const checks = (label: string, key: 'addOns' | 'integrations' | 'platforms' | 'languages', options: string[]) => (
    <fieldset className="brief-group">
      <legend className="field-label">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="choice">
            <input type="checkbox" checked={picks[key].includes(o)} onChange={() => toggle(key, o)} />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );

  const radios = (label: string, key: 'hosting' | 'users', options: string[]) => (
    <fieldset className="brief-group">
      <legend className="field-label">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="choice">
            <input type="radio" name={`${slug}-${key}`} checked={picks[key] === o} onChange={() => set({ [key]: o })} />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-start">
      <div className="space-y-8">
        <div className="field max-w-md">
          <label htmlFor={`${slug}-biz`} className="field-label">
            Your business name
          </label>
          <input
            id={`${slug}-biz`}
            value={brief.name}
            onChange={(e) => updateBrief({ name: e.target.value.slice(0, 80) })}
            placeholder="e.g. Sharma Traders"
            className="field-input"
            autoComplete="organization"
          />
        </div>
        <fieldset className="brief-group">
          <legend className="field-label">Always included</legend>
          <ul className="mt-3 flex flex-wrap gap-2">
            {customise.core.map((c) => (
              <li key={c} className="brief-locked">
                <Lock size={13} aria-hidden="true" /> {c}
              </li>
            ))}
          </ul>
        </fieldset>
        {checks('Add modules', 'addOns', customise.addOns)}
        {checks('Connect to the tools you use', 'integrations', customise.integrations)}
        {checks('Runs on', 'platforms', PLATFORMS)}
        {checks('Languages', 'languages', LANGUAGES)}
        {radios('Hosting', 'hosting', HOSTING)}
        {radios('Team size', 'users', TEAM)}
      </div>

      <aside className="brief-card lg:sticky lg:top-28" aria-label="Your build brief">
        <p className="t-label text-fg-3">Your build brief</p>
        <h3 className="t-h3 mt-3">{brief.name ? `${name} for ${brief.name}` : name}</h3>
        <ul className="mt-5 space-y-2.5 text-[0.95rem]">
          {lines.slice(1).map((line) => (
            <li key={line} className="ui-pop flex gap-2.5">
              <Check size={17} className="mt-0.5 shrink-0 text-[var(--brand-ink)]" aria-hidden="true" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href={orderHref} className="btn btn-primary">
            Send this brief <Send size={17} aria-hidden="true" />
          </Link>
          <a href={whatsappHref(text)} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" data-track="whatsapp_click">
            <SocialIcon name="whatsapp" /> WhatsApp
          </a>
        </div>
        <p className="mt-5 text-sm text-fg-3">No commitment. We reply with questions, a plan and a timeline — and a prototype in your terms before anything is built.</p>
      </aside>
    </div>
  );
}
