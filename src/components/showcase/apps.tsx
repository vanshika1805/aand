import type { CSSProperties } from 'react';
import { cx } from '@/lib/utils';

/**
 * Sample app screens for the app development page (D-064). Placeholder brands drawn at a 26em-wide
 * (390 px) design size inside PhoneMock. Each screen tells one short story on a loop: an order
 * arriving, a payment landing, a set logged, a consult booked, a child reaching school.
 */

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

function I({ d, className, w = 1.6 }: { d: string; className?: string; w?: number }) {
  return (
    <svg viewBox="0 0 20 20" className={cx('mk-i', className)}>
      <path d={d} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const ico = {
  back: 'M12.5 4.5 7 10l5.5 5.5',
  help: 'M10 17.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Zm-2.2-9.6a2.3 2.3 0 0 1 4.4.9c0 1.6-2.2 1.9-2.2 3.3m0 2.4v.1',
  phone: 'M6.2 3.5 8 7.2 6.6 8.6a9.6 9.6 0 0 0 4.8 4.8l1.4-1.4 3.7 1.8-.6 2.4c-.2.6-.8 1-1.4.9C8.6 16.5 3.5 11.4 2.9 5.5c-.1-.6.3-1.2.9-1.4Z',
  chat: 'M4 5.5h12v8H9l-3.5 3v-3H4Z',
  bell: 'M10 3.5a4.5 4.5 0 0 1 4.5 4.5v3.5l1.5 2.5H4l1.5-2.5V8A4.5 4.5 0 0 1 10 3.5Zm-1.8 13h3.6',
  chev: 'M8 5l5 5-5 5',
  down: 'M5 8l5 5 5-5',
  check: 'm4.5 10.5 3.5 3.5 7.5-8',
  home: 'M3.5 9.5 10 4l6.5 5.5V16a.5.5 0 0 1-.5.5h-4v-4.5H8v4.5H4a.5.5 0 0 1-.5-.5Z',
  chart: 'M4 16V9m4 7V5m4 11v-5m4 5V7',
  wallet: 'M3.5 6.5h13v9h-13Zm0 0 9-3 1 3m-1 5.5h2',
  user: 'M10 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-5.5 6.5c.5-2.8 2.7-4.3 5.5-4.3s5 1.5 5.5 4.3',
  plus: 'M10 4v12M4 10h12',
  cal: 'M4 5.5h12v11H4Zm0 4h12M7.5 3.5v3m5-3v3',
  video: 'M3.5 6h9v8h-9Zm9 2.5 4-2.5v8l-4-2.5',
  bus: 'M5 4h10v10H5Zm0 6h10M7 16v1.5m6-1.5v1.5M7.5 12.5h.1m4.9 0h.1',
  book: 'M4 4.5h5a2 2 0 0 1 2 2V16a1.5 1.5 0 0 0-1.5-1.5H4Zm12 0h-5a2 2 0 0 0-2 2V16a1.5 1.5 0 0 1 1.5-1.5H16Z',
  fee: 'M6 4.5h8M6 8h8M6 4.5c3.5 0 4.5 3.5 0 3.5l6 7.5',
  dumbbell: 'M2.5 10h15M5 6.5v7m-2-5.5v4m12-5.5v7m2-5.5v4',
  flame: 'M10 17c3 0 5-2 5-5 0-3.5-3-5-3.5-8.5C9 5 8.5 7 8.5 8.5 7.5 8 7 7 7 6 5.5 7.5 5 9.5 5 12c0 3 2 5 5 5Z',
  heart: 'M10 16.5S3.5 12.7 3.5 8.3A3.3 3.3 0 0 1 10 6.6a3.3 3.3 0 0 1 6.5 1.7c0 4.4-6.5 8.2-6.5 8.2Z',
};

/* ══════ Dabba — food delivery, live order tracking ═══════════════ */

export function DabbaApp() {
  const blocks = [];
  for (let x = 0; x < 400; x += 70) for (let y = 0; y < 480; y += 70) blocks.push([x, y]);
  return (
    <div className="db">
      <svg viewBox="0 0 390 470" className="db-map" preserveAspectRatio="xMidYMid slice">
        <rect width="390" height="470" fill="#f3ebdf" />
        <g fill="#eadfcf">
          {blocks.map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x! + 8} y={y! + 8} width="54" height="54" rx="5" />
          ))}
        </g>
        <path d="M-20 178C110 214 250 140 410 196" fill="none" stroke="#c4dbe1" strokeWidth="38" />
        <rect x="248" y="296" width="114" height="72" rx="10" fill="#d6e3c3" />
        <rect x="18" y="20" width="96" height="40" rx="8" fill="#d6e3c3" />
        <g fill="none" stroke="#fff" strokeWidth="7">
          <path d="M70-10V480M140-10V480M290-10V480M350-10V480M-10 60H400M-10 120H400M-10 330H400M-10 400H400" />
        </g>
        <g fill="none" strokeLinecap="round">
          <path d="M-10 250H400M210-10V480" stroke="#e3d5c0" strokeWidth="15" />
          <path d="M-10 250H400M210-10V480" stroke="#fff" strokeWidth="11" />
        </g>
        <text x="254" y="340" className="db-maplabel">
          AMBEDKAR PARK
        </text>
        <text x="30" y="192" className="db-maplabel" transform="rotate(8 30 192)">
          GOMTI
        </text>
        <path d="M70 400V330H210V120H290" fill="none" stroke="#e2412b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d="M70 400V330H210V120H290"
          fill="none"
          stroke="#c9bba8"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1"
          className="db-done"
        />
        <g transform="translate(70 400)">
          <circle r="15" fill="#fff" stroke="#e2412b" strokeWidth="2.5" />
          <path d="M-7-1h14a7 7 0 0 1-14 0Zm3-4c1-2-1-3 0-5m4 5c1-2-1-3 0-5" fill="none" stroke="#e2412b" strokeWidth="1.8" strokeLinecap="round" />
        </g>
        <g transform="translate(290 120)">
          <circle r="22" fill="#23140e" opacity="0.12" className="db-pulse" />
          <circle r="13" fill="#23140e" />
          <path d="M-5.5 1 0-4l5.5 5V6h-11Z" fill="#fff" />
        </g>
        <g className="db-rider">
          <circle r="15" fill="#fff" />
          <circle r="15" fill="none" stroke="#23140e" strokeOpacity="0.1" strokeWidth="5" />
          <g fill="none" stroke="#e2412b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="-5.5" cy="4" r="3" />
            <circle cx="6" cy="4" r="3" />
            <path d="M-2.5 4h5l-2-7H3l3 7M-7-2h4" />
          </g>
        </g>
      </svg>
      <div className="db-bar">
        <span className="db-round">
          <I d={ico.back} />
        </span>
        <span className="db-order">Order #DB-4821</span>
        <span className="db-round">
          <I d={ico.help} />
        </span>
      </div>
      <div className="db-sheet">
        <span className="db-grab" />
        <div className="db-eta">
          <div>
            <p className="db-small">
              <span className="db-st-a">Rohit picked up your order</span>
              <span className="db-st-b">Rohit is at your door</span>
            </p>
            <p className="db-big">
              <span className="db-e1">14 min</span>
              <span className="db-e2">9 min</span>
              <span className="db-e3">4 min</span>
              <span className="db-e4">Arriving</span>
            </p>
          </div>
          <span className="db-otp">
            <small>OTP</small>4821
          </span>
        </div>
        <div className="db-steps">
          {['Placed', 'Cooking', 'On the way', 'At your door'].map((s, i) => (
            <span key={s} className={cx('db-step', i < 2 && 'db-step-done', i === 2 && 'db-step-now', i === 3 && 'db-step-last')}>
              <i />
              {s}
            </span>
          ))}
        </div>
        <div className="db-rider-card">
          <span className="db-ava">RS</span>
          <span className="db-who">
            <b>Rohit Saini</b>
            <small>UP32 DK 4471 · e-scooter</small>
          </span>
          <span className="db-act">
            <I d={ico.chat} />
          </span>
          <span className="db-act db-act-hot">
            <I d={ico.phone} />
          </span>
        </div>
        <div className="db-order-card">
          <svg viewBox="0 0 60 60" className="db-dish">
            <circle cx="30" cy="30" r="29" fill="#fff" stroke="#eadfcf" />
            <circle cx="30" cy="30" r="22" fill="#f6f1e8" />
            <path d="M30 8a22 22 0 0 0 0 44Z" fill="#fbf8f1" />
            <path d="M30 8a22 22 0 0 1 0 44Z" fill="#8f2f1f" />
            {[
              [36, 18], [42, 26], [37, 33], [44, 37], [35, 44], [40, 46], [38, 24],
            ].map(([x, y], i) => (
              <ellipse key={i} cx={x} cy={y} rx="2.6" ry="1.6" fill="#5e1a10" transform={`rotate(${i * 40} ${x} ${y})`} />
            ))}
            {[
              [22, 16], [18, 26], [24, 34], [16, 38], [24, 44],
            ].map(([x, y], i) => (
              <ellipse key={i} cx={x} cy={y} rx="2" ry="0.8" fill="#e9e1cf" transform={`rotate(${i * 50} ${x} ${y})`} />
            ))}
            <circle cx="31" cy="22" r="1.8" fill="#4f8a3a" />
            <circle cx="33" cy="38" r="1.6" fill="#4f8a3a" />
          </svg>
          <span className="db-items">
            <b>Chowk Kitchen</b>
            <small>2 × Rajma chawal bowl · 1 × Paneer kathi roll</small>
          </span>
          <span className="db-paid">
            ₹486
            <small>Paid · UPI</small>
          </span>
        </div>
        <div className="db-tip">
          <span>
            <b>Tip Rohit</b>
            <small>All of it goes to him</small>
          </span>
          <span className="db-chips">
            <i>₹20</i>
            <i data-on="">₹30</i>
            <i>₹50</i>
          </span>
        </div>
      </div>
    </div>
  );
}

/* ══════ Hisaab — personal expense tracker ════════════════════════ */

const HS_CATS = [
  { name: 'Rent', amt: '₹15,000', pct: 39, color: '#2b46ff' },
  { name: 'Food', amt: '₹13,060', pct: 34, color: '#ff8e66' },
  { name: 'Shopping', amt: '₹5,220', pct: 14, color: '#5cc49c' },
  { name: 'Travel', amt: '₹5,140', pct: 13, color: '#f2c14e' },
];
/** Where each donut segment starts, in % of the ring */
const HS_START = HS_CATS.map((_, i) => HS_CATS.slice(0, i).reduce((n, c) => n + c.pct, 0));

export function HisaabApp() {
  return (
    <div className="hs">
      <div className="hs-head">
        <span className="hs-ava">PS</span>
        <span className="hs-month">
          <small>Hi Priya</small>
          <b>
            October <I d={ico.down} />
          </b>
        </span>
        <span className="hs-bell">
          <I d={ico.bell} />
        </span>
      </div>
      <div className="hs-total">
        <p className="hs-tl">
          Spent this month <span className="hs-trend">▲ 6% vs Sep</span>
        </p>
        <p className="hs-amt">
          <span className="hs-amt-a">₹38,420</span>
          <span className="hs-amt-b">₹38,709</span>
        </p>
        <span className="hs-budget">
          <i />
        </span>
        <p className="hs-tl2">of ₹45,000 budget · 9 days left</p>
      </div>
      <div className="hs-split">
        <svg viewBox="0 0 42 42" className="hs-donut">
          <circle cx="21" cy="21" r="15.9" fill="none" stroke="#eceae3" strokeWidth="6" />
          {HS_CATS.map((c, i) => (
              <circle
                key={c.name}
                cx="21"
                cy="21"
                r="15.9"
                fill="none"
                stroke={c.color}
                strokeWidth="6"
                pathLength="100"
                strokeDasharray={`${c.pct - 1.2} ${101.2 - c.pct}`}
                strokeDashoffset={-HS_START[i]!}
                className="hs-seg"
                style={v({ '--len': `${c.pct - 1.2}` })}
                transform="rotate(-90 21 21)"
              />
          ))}
          <text x="21" y="20" textAnchor="middle" className="hs-donut-n">
            4
          </text>
          <text x="21" y="25.5" textAnchor="middle" className="hs-donut-l">
            categories
          </text>
        </svg>
        <ul className="hs-legend">
          {HS_CATS.map((c) => (
            <li key={c.name}>
              <i style={{ background: c.color }} />
              <span>{c.name}</span>
              <b>{c.amt}</b>
            </li>
          ))}
        </ul>
      </div>
      <p className="hs-list-h">
        Today <span>See all</span>
      </p>
      <div className="hs-clip">
        <ul className="hs-list">
          {[
            { m: 'Lazeez Kitchen', c: 'Food · 8:42 PM', a: '−₹289', col: '#ff8e66', g: 'M6 9h8a4 4 0 0 1-8 0Zm2-2.5c.6-1-.6-1.8 0-3m4 3c.6-1-.6-1.8 0-3', fresh: true },
            { m: 'Metro card top-up', c: 'Travel · 6:10 PM', a: '−₹300', col: '#f2c14e', g: 'M6 4.5h8v8H6Zm0 5h8M7.5 15l1-2.5m4 2.5-1-2.5' },
            { m: 'Kapda Bazaar', c: 'Shopping · 1:15 PM', a: '−₹1,640', col: '#5cc49c', g: 'M5.5 7.5h9l-.8 8h-7.4Zm2-.5V6a2.5 2.5 0 0 1 5 0v1' },
            { m: 'Salary credited', c: 'Income · 9:00 AM', a: '+₹82,000', col: '#2b46ff', g: 'M10 4.5v11m-4-4 4 4 4-4', income: true },
          ].map((t) => (
            <li key={t.m} className={cx(t.fresh && 'hs-new')}>
              <span className="hs-cat" style={{ background: `${t.col}26`, color: t.col }}>
                <I d={t.g} />
              </span>
              <span className="hs-tx">
                <b>{t.m}</b>
                <small>{t.c}</small>
              </span>
              <span className={cx('hs-a', t.income && 'hs-in')}>{t.a}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="hs-tabs">
        <I d={ico.home} />
        <I d={ico.chart} />
        <span className="hs-add">
          <I d={ico.plus} w={2.2} />
        </span>
        <I d={ico.wallet} />
        <I d={ico.user} />
      </div>
    </div>
  );
}

/* ══════ Kasrat — gym workout logger ══════════════════════════════ */

export function KasratApp() {
  return (
    <div className="ks">
      <div className="ks-head">
        <span>
          <b>Push day</b>
          <small>Week 6 · session 3 of 4</small>
        </span>
        <span className="ks-live">
          <i /> Live
        </span>
      </div>
      <p className="ks-timer">
        24:1
        <span className="ks-roll">
          <span>
            8<br />9<br />0<br />1<br />2<br />3<br />4<br />5<br />6<br />7<br />8
          </span>
        </span>
      </p>
      <div className="ks-stats">
        <span>
          <small>
            <I d={ico.heart} /> Heart
          </small>
          <b>
            142 <em>bpm</em>
          </b>
          <svg viewBox="0 0 120 24" className="ks-ecg" preserveAspectRatio="none">
            <path d="M0 14h14l3-6 3 12 4-18 4 14 3-2h29l3-6 3 12 4-18 4 14 3-2h29l3-6 3 12 4-18 4 14 3-2h12" fill="none" stroke="#ff5a36" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
        </span>
        <span>
          <small>
            <I d={ico.dumbbell} /> Volume
          </small>
          <b>
            6,240 <em>kg</em>
          </b>
        </span>
        <span>
          <small>
            <I d={ico.flame} /> Burned
          </small>
          <b>
            318 <em>kcal</em>
          </b>
        </span>
      </div>
      <div className="ks-card">
        <p className="ks-ex-n">Exercise 3 of 6</p>
        <p className="ks-ex">Incline dumbbell press</p>
        <span className="ks-sets">
          <i data-done="" />
          <i data-done="" />
          <i className="ks-cur" />
          <i />
        </span>
        <div className="ks-inputs">
          <span>
            <small>Weight</small>
            <span className="ks-step">
              <i>−</i>
              <b>
                22.5<em>kg</em>
              </b>
              <i>+</i>
            </span>
          </span>
          <span>
            <small>Reps</small>
            <span className="ks-step">
              <i>−</i>
              <b>10</b>
              <i>+</i>
            </span>
          </span>
        </div>
        <p className="ks-last">Last week: 20 kg × 10 — you’re up 2.5 kg</p>
      </div>
      <div className="ks-rest">
        <svg viewBox="0 0 44 44" className="ks-ring">
          <circle cx="22" cy="22" r="19" fill="none" stroke="#26262c" strokeWidth="4" />
          <circle cx="22" cy="22" r="19" fill="none" stroke="#ffb53d" strokeWidth="4" pathLength="100" strokeDasharray="100" strokeLinecap="round" transform="rotate(-90 22 22)" className="ks-ring-p" />
        </svg>
        <span>
          <small>Rest</small>
          <b>1:30</b>
        </span>
        <span className="ks-next">
          <small>Up next</small>
          <b>Cable fly · 3 × 12</b>
        </span>
      </div>
      <ul className="ks-plan">
        {[
          ['Barbell bench press', '4 × 8', 'done'],
          ['Overhead press', '3 × 10', 'done'],
          ['Incline dumbbell press', '2 of 4', 'now'],
          ['Cable fly', '3 × 12', ''],
          ['Lateral raise', '3 × 15', ''],
        ].map(([n, s, st], i) => (
          <li key={n} data-st={st}>
            <i>{st === 'done' ? '✓' : i + 1}</i>
            <span>{n}</span>
            <small>{s}</small>
          </li>
        ))}
      </ul>
      <span className="ks-log">
        <span className="ks-log-a">Log set 3</span>
        <span className="ks-log-b">
          <I d={ico.check} w={2.2} /> Set 3 logged
        </span>
      </span>
    </div>
  );
}

/* ══════ Sehat — book a doctor's video consult ════════════════════ */

export function SehatApp() {
  return (
    <div className="sh">
      <div className="sh-head">
        <I d={ico.back} />
        <b>Book a consultation</b>
        <I d={ico.help} />
      </div>
      <div className="sh-doc">
        <span className="sh-ava">AR</span>
        <span>
          <b>Dr. Ananya Rao</b>
          <small>General physician · MBBS, MD</small>
          <small>11 years · speaks Hindi, English</small>
        </span>
      </div>
      <p className="sh-mode">
        <span data-on="">
          <I d={ico.video} /> Video call
        </span>
        <span>Clinic visit</span>
      </p>
      <p className="sh-label">
        November <span>Doctor’s time, IST</span>
      </p>
      <div className="sh-days">
        {[
          ['Mon', '9'],
          ['Tue', '10'],
          ['Wed', '11'],
          ['Thu', '12'],
          ['Fri', '13'],
          ['Sat', '14'],
        ].map(([d, n]) => (
          <span key={n}>
            <small>{d}</small>
            <b>{n}</b>
          </span>
        ))}
        <i className="sh-day-sel" />
      </div>
      <p className="sh-label">Evening slots</p>
      <div className="sh-slots">
        {['5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM'].map((s, i) => (
          <span key={s} className={cx(i === 1 && 'sh-taken', i === 2 && 'sh-pick')}>
            {s}
          </span>
        ))}
      </div>
      <p className="sh-label">Reason for visit</p>
      <p className="sh-reason">
        <span data-on="">Fever</span>
        <span>Cough</span>
        <span>Follow-up</span>
        <span>Skin</span>
        <span>Other</span>
      </p>
      <p className="sh-note">Fever since Monday, 101°F at night. Taking paracetamol.</p>
      <div className="sh-fee">
        <span>
          <b>Consultation fee</b>
          <small>Pay after the call · prescription on the app</small>
        </span>
        <b>₹400</b>
      </div>
      <span className="sh-btn">
        <span className="sh-btn-a">Book Wed, 6:30 PM</span>
        <span className="sh-btn-b">
          <I d={ico.check} w={2.2} /> Booked
        </span>
      </span>
      <div className="mk-notif sh-notif">
        <span className="mk-notif-icon" style={{ background: '#0f9d8a' }}>
          <svg viewBox="0 0 20 20">
            <path d="M8 4h4v4h4v4h-4v4H8v-4H4V8h4Z" fill="#fff" />
          </svg>
        </span>
        <span>
          <b>
            Sehat <small>now</small>
          </b>
          Consult confirmed for Wed, 6:30 PM. We’ll remind you 15 minutes before.
        </span>
      </div>
    </div>
  );
}

/* ══════ Bastaa — school app for parents ══════════════════════════ */

export function BastaaApp() {
  return (
    <div className="bs">
      <div className="bs-head">
        <span className="bs-kid">
          <i>A</i>
          <span>
            <b>Aarav</b>
            <small>Class 4-B</small>
          </span>
          <I d={ico.down} />
        </span>
        <span className="bs-bell">
          <I d={ico.bell} />
          <i />
        </span>
      </div>
      <div className="bs-today">
        <p className="bs-date">Today · Wed, 11 Nov</p>
        <p className="bs-in">
          <I d={ico.bus} /> Reached school at 8:02 AM
        </p>
        <div className="bs-week">
          {[
            ['M', 'p'],
            ['T', 'p'],
            ['W', 'p'],
            ['T', ''],
            ['F', ''],
          ].map(([d, s], i) => (
            <span key={i} data-s={s}>
              <small>{d}</small>
              <i />
            </span>
          ))}
          <span className="bs-pct">
            <b>96%</b>
            <small>this term</small>
          </span>
        </div>
      </div>
      <p className="bs-h">
        Homework <span>3 due this week</span>
      </p>
      <ul className="bs-hw">
        {[
          { s: 'Maths', t: 'Exercise 6.2, questions 1–10', d: 'Thu', c: '#4b9fe0' },
          { s: 'English', t: 'Read chapter 7, write five lines', d: 'Fri', c: '#e8664a' },
          { s: 'EVS', t: 'Bring five different leaves', d: 'Mon', c: '#1f6b4f' },
        ].map((h, i) => (
          <li key={h.s} className={cx(i === 0 && 'bs-hw-done')}>
            <span className="bs-box">
              <I d={ico.check} w={2.4} />
            </span>
            <span className="bs-hw-t">
              <small style={{ color: h.c }}>{h.s}</small>
              <b>{h.t}</b>
            </span>
            <span className="bs-due">{h.d}</span>
          </li>
        ))}
      </ul>
      <div className="bs-fee">
        <span>
          <small>Term 2 fee · due 10 Dec</small>
          <b>₹18,500</b>
        </span>
        <span className="bs-pay">Pay with UPI</span>
      </div>
      <p className="bs-h">
        Notices <span>From the class teacher</span>
      </p>
      <ul className="bs-notes">
        <li>
          <b>14</b>
          <span>
            Parent–teacher meeting
            <small>Saturday, 9–11 AM · Room 12</small>
          </span>
        </li>
        <li>
          <b>21</b>
          <span>
            Annual day rehearsal
            <small>Send a white kurta in a labelled bag</small>
          </span>
        </li>
      </ul>
      <div className="bs-tabs">
        <span data-on="">
          <I d={ico.home} />
          Home
        </span>
        <span>
          <I d={ico.book} />
          Homework
        </span>
        <span>
          <I d={ico.cal} />
          Calendar
        </span>
        <span>
          <I d={ico.fee} />
          Fees
        </span>
      </div>
      <div className="mk-notif bs-notif">
        <span className="mk-notif-icon" style={{ background: '#1f6b4f' }}>
          <svg viewBox="0 0 20 20">
            <path d="M5 4h10v10H5Zm0 6h10M7 16v1.5m6-1.5v1.5" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </span>
        <span>
          <b>
            Bastaa <small>2 min ago</small>
          </b>
          School bus 7 will reach your stop in about 5 minutes.
        </span>
      </div>
    </div>
  );
}
