import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cx } from '@/lib/utils';
import { SectionHeading } from '@/components/ui/Section';
import { PhoneMock } from './frames';
import { MotionToggle } from './MotionToggle';
import { BastaaApp, DabbaApp, HisaabApp, KasratApp, SehatApp } from './apps';
import { showcaseFonts } from './fonts';

/** App development hero: three sample apps side by side, each running its own short story. */
export function AppHero() {
  return (
    <div className={cx('ah mk-live', showcaseFonts)} data-loop="" data-motion-scope="">
      <PhoneMock label="Sample expense app: a payment lands and the month’s total goes up" live={false} className="ah-p ah-p1">
        <HisaabApp />
      </PhoneMock>
      <PhoneMock label="Sample gym app: a set is logged and the rest timer starts" dark live={false} className="ah-p ah-p3">
        <KasratApp />
      </PhoneMock>
      <PhoneMock label="Sample food delivery app: the rider moves along the route to the customer" live={false} className="ah-p ah-p2">
        <DabbaApp />
      </PhoneMock>
      <div className="ah-note" aria-hidden="true">
        <span className="ah-note-icon">
          <svg viewBox="0 0 20 20">
            <path d="M5 9h10a5 5 0 0 1-10 0Zm2.5-3c.8-1.3-.8-2.2 0-3.5M11 6c.8-1.3-.8-2.2 0-3.5" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </span>
        <span>
          <b>
            Dabba <small>now</small>
          </b>
          Rohit is 2 minutes away. Keep OTP 4821 ready.
        </span>
      </div>
      <div className="ah-chip" aria-hidden="true">
        <i>
          <svg viewBox="0 0 16 16">
            <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </i>
        <span>
          <b>Version 2.4 approved</b>
          <small>App Store and Google Play</small>
        </span>
      </div>
      <MotionToggle compact className="ah-toggle" />
    </div>
  );
}

interface AppSample {
  brand: string;
  kind: string;
  name: string;
  brief: string;
  label: string;
  palette: string[];
  dark?: boolean;
  demo: string;
  app: ReactNode;
}

const APPS: AppSample[] = [
  {
    brand: 'dabba',
    kind: 'Food delivery',
    name: 'Dabba',
    brief: 'Live tracking — the screen customers open most after they order.',
    label: 'Sample food delivery app: live order tracking with the rider moving on a map',
    palette: ['#e2412b', '#fff8ef', '#23140e', '#2f7d4f'],
    demo: '/solutions/food-delivery-app-development',
    app: <DabbaApp />,
  },
  {
    brand: 'hisaab',
    kind: 'Expense tracker',
    name: 'Hisaab',
    brief: 'Every UPI payment sorted into a budget the moment it lands.',
    label: 'Sample expense tracker: monthly spend by category and a new payment arriving',
    palette: ['#141821', '#2b46ff', '#ff8e66', '#f2c14e', '#5cc49c'],
    demo: '/solutions/expense-tracker-app',
    app: <HisaabApp />,
  },
  {
    brand: 'kasrat',
    kind: 'Gym & fitness',
    name: 'Kasrat',
    brief: 'Built for the gym floor: big numbers, one-thumb logging, a rest timer.',
    label: 'Sample gym app: a live workout with heart rate, a set being logged and a rest timer',
    palette: ['#0c0c0f', '#ff5a36', '#ffb53d', '#7fd8a9'],
    dark: true,
    demo: '/solutions/fitness-gym-app',
    app: <KasratApp />,
  },
  {
    brand: 'sehat',
    kind: 'Doctor consults',
    name: 'Sehat',
    brief: 'A video consult booked in three taps, with the reason noted for the doctor.',
    label: 'Sample doctor booking app: a day and time are picked and the consult is confirmed',
    palette: ['#13265c', '#0f9d8a', '#f2f5fa', '#d5eee8'],
    demo: '/solutions/telemedicine-app-development',
    app: <SehatApp />,
  },
  {
    brand: 'bastaa',
    kind: 'School app',
    name: 'Bastaa',
    brief: 'Attendance, homework and fees in one place, instead of five WhatsApp groups.',
    label: 'Sample school app for parents: attendance, homework ticked off and a school bus alert',
    palette: ['#1f6b4f', '#f2a516', '#fbf7ee', '#e8664a', '#4b9fe0'],
    demo: '/solutions/school-parent-app',
    app: <BastaaApp />,
  },
];

/** Five sample apps, each designed for a different kind of business (D-064). */
export function AppSamples() {
  return (
    <section className={cx('theme-ink section-y overflow-clip', showcaseFonts)} data-motion-scope="">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            label="Sample apps"
            title="Five apps, *each built for one job.*"
            intro="Made-up brands, real design decisions. Every screen tells the moment its user cares about most — then the live demos let you tap through the whole flow."
          />
          <MotionToggle className="reveal shrink-0 self-start md:self-end" />
        </div>
        <ul className="ap-rail">
          {APPS.map((a, i) => (
            <li key={a.brand} className="ap-item reveal" style={{ ['--d' as string]: `${i * 90}ms` }}>
              <PhoneMock label={a.label} dark={a.dark}>
                {a.app}
              </PhoneMock>
              <div className="ap-cap">
                <p className="ap-kind">
                  {String(i + 1).padStart(2, '0')} · {a.kind}
                </p>
                <h3 className="ap-name" data-brand={a.brand}>
                  {a.name}
                </h3>
                <p className="ap-brief">{a.brief}</p>
                <span className="ap-sw" aria-hidden="true">
                  {a.palette.map((c) => (
                    <i key={c} style={{ background: c }} />
                  ))}
                </span>
                <Link href={a.demo} className="ap-link">
                  Try the live demo <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
