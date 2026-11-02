import type { CSSProperties } from 'react';
import { cx } from '@/lib/utils';
import { Building, Ceramic, Steam, type BuildingKind, type CeramicKind, type Glaze } from './art';

/**
 * Sample websites for the web development page (D-064). Placeholder brands, each with its own
 * type, colour and layout, drawn at an 80em-wide design size inside BrowserMock / PhoneMock.
 * Headings are <p> on purpose: these are pictures of pages, not part of this page's outline.
 */

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="mk-i">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Cursor({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 20 22" className={cx('mk-cursor', className)}>
      <path d="M2 1.5v16.2l4.3-4 2.9 6.6 2.7-1.2-2.8-6.4h6.1Z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

const ico = {
  search: 'M9 3.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Zm4 9.5 3.5 3.5',
  user: 'M10 10a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Zm-6 6.5c.6-3 3-4.6 6-4.6s5.4 1.6 6 4.6',
  bag: 'M4.5 7h11l-.8 9.5H5.3Zm3-0V5.5a2.5 2.5 0 0 1 5 0V7',
  heart: 'M10 16.5S3.5 12.7 3.5 8.3A3.3 3.3 0 0 1 10 6.6a3.3 3.3 0 0 1 6.5 1.7c0 4.4-6.5 8.2-6.5 8.2Z',
  pin: 'M10 17.5s5.5-5 5.5-9.3a5.5 5.5 0 0 0-11 0c0 4.3 5.5 9.3 5.5 9.3Zm0-7.3a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  chev: 'M5 8l5 5 5-5',
  back: 'M12.5 4.5 7 10l5.5 5.5',
};

function I({ d, className }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={cx('mk-i', className)}>
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="mk-i">
      <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════════════
   Mitti & Co. — a ceramics studio's online store (e-commerce)
   ══════════════════════════════════════════════════════════════════ */

const MITTI_PRODUCTS: { name: string; meta: string; price: string; kind: CeramicKind; glaze: Glaze; tint: string; tag?: string; swatches: string[] }[] = [
  { name: 'Neel mug', meta: '350 ml · 3 glazes', price: '₹649', kind: 'mug', glaze: 'neel', tint: '#dce3ea', tag: 'Bestseller', swatches: ['#2f5384', '#d69b2f', '#ece4d6'] },
  { name: 'Haldi serving bowl', meta: '22 cm · hand-painted rim', price: '₹1,250', kind: 'bowl', glaze: 'haldi', tint: '#f1e1c4', tag: 'New glaze', swatches: ['#d69b2f', '#8d9e79'] },
  { name: 'Sage planter + saucer', meta: '15 cm · drainage hole', price: '₹890', kind: 'planter', glaze: 'sage', tint: '#dfe5d4', swatches: ['#8d9e79', '#3b3733', '#ece4d6'] },
  { name: 'Kohl dinner plates', meta: 'Set of 4 · 27 cm', price: '₹2,400', kind: 'plates', glaze: 'kohl', tint: '#e8ddd1', tag: 'Only 3 left', swatches: ['#3b3733', '#ece4d6'] },
];

function MittiLogo() {
  return (
    <span className="mt-logo">
      mitti <b>&amp;</b> co.
    </span>
  );
}

export function MittiSite({ uid, edit = false }: { uid: string; edit?: boolean }) {
  return (
    <div className={cx('mk-site mt', edit && 'mt-edit')}>
      <div className="mk-scroll mt-scroll">
        <div className="mt-hero">
          <div>
            <p className="mt-eyebrow">
              <i />
              New: the Monsoon glaze
            </p>
            {edit ? (
              <p className="mt-h1 mt-swap">
                <span className="mt-h1-old">
                  Handmade ceramics from <em>Jaipur.</em>
                </span>
                <span className="mt-h1-new">
                  Slow-made for <em>fast</em> mornings.
                </span>
              </p>
            ) : (
              <p className="mt-h1">
                Slow-made for <em>fast</em> mornings.
              </p>
            )}
            <p className="mt-lead">
              Hand-thrown mugs, bowls and planters from our studio in Jaipur. Lead-free glazes, fired twice, packed to survive any courier.
            </p>
            <div className="mt-ctas">
              <span className="mt-btn">
                Shop the collection <Arrow />
              </span>
              <span className="mt-link">Visit the studio</span>
            </div>
            <ul className="mt-meta">
              <li>
                <Check /> Ships in 48 hours
              </li>
              <li>
                <Check /> Cash on delivery
              </li>
              <li>
                <Check /> 7-day returns
              </li>
            </ul>
          </div>
          <div className="mt-art">
            <svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMax slice" className="mt-still">
              <rect width="360" height="300" fill="#e2caae" />
              <path d="M78 300V140A102 102 0 0 1 282 140V300Z" fill="#ecdcc6" />
              <path d="M226 0h64L172 300h-64Z" fill="#fff" opacity="0.1" />
              <rect x="44" y="224" width="272" height="76" fill="#cdb293" />
              <rect x="44" y="218" width="272" height="8" fill="#dac3a6" />
              <rect x="200" y="180" width="104" height="40" fill="#c3a584" />
              <rect x="200" y="175" width="104" height="7" fill="#d4ba99" />
              <g fill="none" stroke="#6c7a55" strokeWidth="1.6" strokeLinecap="round">
                <path d="M112 80C108 54 98 38 84 26" />
                <path d="M114 80C118 50 130 36 146 30" />
                <path d="M110 80C104 64 92 58 78 58" />
              </g>
              <g fill="#7f8e64">
                <ellipse cx="84" cy="26" rx="7" ry="3.2" transform="rotate(-40 84 26)" />
                <ellipse cx="94" cy="40" rx="6.5" ry="3" transform="rotate(30 94 40)" />
                <ellipse cx="146" cy="30" rx="7" ry="3.2" transform="rotate(20 146 30)" />
                <ellipse cx="132" cy="42" rx="6.5" ry="3" transform="rotate(-30 132 42)" />
                <ellipse cx="78" cy="58" rx="6.5" ry="3" transform="rotate(10 78 58)" />
                <ellipse cx="92" cy="62" rx="6" ry="2.8" transform="rotate(-25 92 62)" />
              </g>
              <Ceramic kind="vase" glaze="sage" id={`${uid}-v`} x={40} y={69} scale={1.2} />
              <Ceramic kind="bowl" glaze="haldi" id={`${uid}-b`} x={213} y={86} scale={0.72} />
              <Ceramic kind="mug" glaze="neel" id={`${uid}-m`} x={134} y={106} scale={0.92} />
              <Steam x={170} y={136} />
            </svg>
            <svg viewBox="0 0 100 100" className="mt-badge">
              <defs>
                <path id={`${uid}-circ`} d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" />
              </defs>
              <circle cx="50" cy="50" r="49" fill="#f4ede3" />
              <text>
                <textPath href={`#${uid}-circ`}>HAND THROWN · JAIPUR · SINCE 2016 ·</textPath>
              </text>
              <path d="M50 38c2 6 6 10 12 12-6 2-10 6-12 12-2-6-6-10-12-12 6-2 10-6 12-12Z" fill="#b4532a" />
            </svg>
            <div className="mt-float">
              <svg viewBox="0 0 120 130">
                <Ceramic kind="mug" glaze="neel" id={`${uid}-fm`} shadow={false} />
              </svg>
              <span>
                <b>Neel mug</b>
                <small>₹649 · in stock</small>
              </span>
            </div>
          </div>
        </div>
        <ul className="mt-usp">
          {['Lead-free glazes', 'Microwave and dishwasher safe', 'Thrown by hand in Jaipur', 'Packed to survive any courier'].map((t) => (
            <li key={t}>
              <svg viewBox="0 0 20 20" className="mk-i">
                <path d="M10 2c1 4.4 3.6 7 8 8-4.4 1-7 3.6-8 8-1-4.4-3.6-7-8-8 4.4-1 7-3.6 8-8Z" fill="currentColor" />
              </svg>
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-shop">
          <div className="mt-shop-head">
            <div>
              <p className="mt-h2">This week at the studio</p>
              <div className="mt-filters">
                <span data-on="">All</span>
                <span>Mugs</span>
                <span>Bowls</span>
                <span>Planters</span>
                <span>Plates</span>
              </div>
            </div>
            <span className="mt-link">View all 64 pieces</span>
          </div>
          <div className="mt-grid">
            {MITTI_PRODUCTS.map((p, i) => (
              <div key={p.name} className="mt-card">
                <div className="mt-tile" style={{ background: p.tint }}>
                  {p.tag && <span className="mt-tag">{p.tag}</span>}
                  <I d={ico.heart} className="mt-heart" />
                  <svg viewBox="0 0 120 130" className="mt-prod">
                    <Ceramic kind={p.kind} glaze={p.glaze} id={`${uid}-p${i}`} />
                  </svg>
                  {i === 0 && (
                    <>
                      <span className="mt-add">
                        <span className="mt-add-a">Add to cart</span>
                        <span className="mt-add-b">
                          <Check /> Added
                        </span>
                      </span>
                      <Cursor className="mt-cursor" />
                    </>
                  )}
                </div>
                <div className="mt-card-row">
                  <span className="mt-name">{p.name}</span>
                  <span className="mt-price">{p.price}</span>
                </div>
                <p className="mt-cmeta">{p.meta}</p>
                <span className="mt-swatches">
                  {p.swatches.map((c) => (
                    <i key={c} style={{ background: c }} />
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-foot">
          <div>
            <p className="mt-h2">Get first dibs on kiln drops.</p>
            <p className="mt-foot-sub">One email when a firing comes out. Usually twice a month.</p>
          </div>
          <div className="mt-news">
            <span>you@example.com</span>
            <b>Join</b>
          </div>
        </div>
      </div>
      <div className="mt-top">
        <p className="mt-ann">
          <span>
            Free shipping over <b>₹1,499</b>
          </span>
          <span>Cash on delivery across India</span>
          <span>Gift wrapping on request</span>
        </p>
        <div className="mt-nav">
          <MittiLogo />
          <span className="mt-links">
            <span>Shop</span>
            <span>Collections</span>
            <span>Studio</span>
            <span>Journal</span>
          </span>
          <span className="mt-icons">
            <I d={ico.search} />
            <I d={ico.user} />
            <span className="mt-cart">
              <I d={ico.bag} />
              <span className="mt-count">
                <span className="mt-count-a">2</span>
                <span className="mt-count-b">3</span>
              </span>
            </span>
          </span>
        </div>
      </div>
      {!edit && (
        <div className="mt-toast">
          <svg viewBox="0 0 120 130">
            <Ceramic kind="mug" glaze="neel" id={`${uid}-tm`} shadow={false} />
          </svg>
          <span>
            <b>Added to cart</b>
            <small>Neel mug, 350 ml · ₹649</small>
          </span>
          <span className="mt-toast-btn">View cart (3)</span>
        </div>
      )}
    </div>
  );
}

/** The same store's product page on a phone: the glaze picker re-colours the mug. */
export function MittiMobile({ uid }: { uid: string }) {
  return (
    <div className="mt mtm">
      <div className="mtm-top">
        <I d={ico.back} />
        <MittiLogo />
        <span className="mt-cart">
          <I d={ico.bag} />
          <span className="mt-count">
            <span>2</span>
          </span>
        </span>
      </div>
      <div className="mtm-photo">
        <svg viewBox="0 0 120 130" className="mtm-mug-a">
          <Ceramic kind="mug" glaze="neel" id={`${uid}-a`} />
        </svg>
        <svg viewBox="0 0 120 130" className="mtm-mug-b">
          <Ceramic kind="mug" glaze="haldi" id={`${uid}-b`} />
        </svg>
        <span className="mtm-dots">
          <i data-on="" />
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="mtm-body">
        <p className="mtm-crumb">Mugs · Handmade</p>
        <p className="mtm-title">
          <span className="mtm-t-a">Neel mug</span>
          <span className="mtm-t-b">Haldi mug</span>
        </p>
        <p className="mtm-price">
          ₹649 <small>incl. GST</small>
        </p>
        <p className="mtm-label">Glaze</p>
        <span className="mtm-swatches">
          <i style={{ background: '#2f5384' }} />
          <i style={{ background: '#d69b2f' }} />
          <i style={{ background: '#8d9e79' }} />
          <i style={{ background: '#ece4d6' }} />
          <b className="mtm-ring" />
        </span>
        <p className="mtm-desc">Holds a proper cup of chai. Every piece is thrown by hand, so yours will be a little different.</p>
      </div>
      <div className="mtm-bar">
        <span className="mtm-qty">
          − <b>1</b> +
        </span>
        <span className="mtm-buy">Add to cart</span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   Nivaas — a property portal for Lucknow (real estate listings)
   ══════════════════════════════════════════════════════════════════ */

const NIVAAS: { kind: BuildingKind; price: string; rate: string; title: string; meta: string[]; badge: string; pin: [number, number] }[] = [
  {
    kind: 'tower',
    price: '₹1.08 Cr',
    rate: '₹6,585 / sq ft',
    title: '3 BHK apartment, Vibhuti Khand',
    meta: ['1,640 sq ft', '3 baths', 'East facing', '9th of 14 floors'],
    badge: 'Visited 2 days ago',
    pin: [57, 36],
  },
  {
    kind: 'villa',
    price: '₹1.18 Cr',
    rate: '₹6,050 / sq ft',
    title: '3 BHK independent house, Sector 4',
    meta: ['1,950 sq ft', '1,200 sq ft plot', 'North facing', 'Parking for 2'],
    badge: 'Owner listed',
    pin: [27, 62],
  },
  {
    kind: 'floors',
    price: '₹86 L',
    rate: '₹6,370 / sq ft',
    title: '3 BHK builder floor, Vijayant Khand',
    meta: ['1,350 sq ft', '2 baths', '2nd floor', 'Ready to move'],
    badge: 'Price dropped ₹4 L',
    pin: [74, 70],
  },
];

const NIVAAS_MORE: [string, number, number][] = [
  ['₹97 L', 42, 18],
  ['₹1.12 Cr', 84, 30],
  ['₹89 L', 46, 84],
  ['₹1.02 Cr', 14, 34],
];

function CityMap() {
  const blocks = [];
  for (let x = -40; x < 440; x += 46) for (let y = -40; y < 480; y += 40) blocks.push([x, y]);
  return (
    <svg viewBox="0 0 400 440" preserveAspectRatio="xMidYMid slice" className="nv-mapart">
      <rect width="400" height="440" fill="#eaede3" />
      <g transform="rotate(-9 200 220)" fill="#e0e5d8">
        {blocks.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x! + 5} y={y! + 5} width="36" height="30" rx="3" />
        ))}
      </g>
      <path d="M-20 92C70 130 130 40 220 64S340 150 420 96" fill="none" stroke="#bad3dc" strokeWidth="34" />
      <path d="M-20 92C70 130 130 40 220 64S340 150 420 96" fill="none" stroke="#a9c8d3" strokeWidth="1" strokeDasharray="2 6" />
      <rect x="236" y="300" width="120" height="72" rx="10" fill="#cfe0bd" />
      <rect x="38" y="168" width="66" height="44" rx="8" fill="#d6e5c5" />
      <g fill="none" strokeLinecap="round">
        <g stroke="#d3d8cb" strokeWidth="13">
          <path d="M-10 368L420 250" />
          <path d="M150 -10C170 120 190 300 168 460" />
          <path d="M-10 236H420" />
        </g>
        <g stroke="#fff" strokeWidth="9">
          <path d="M-10 368L420 250" />
          <path d="M150 -10C170 120 190 300 168 460" />
          <path d="M-10 236H420" />
        </g>
        <path d="M-10 368L420 250" stroke="#f1d79c" strokeWidth="3.5" />
      </g>
      <g className="nv-maplabel">
        <text x="250" y="76" transform="rotate(-8 250 76)">GOMTI RIVER</text>
        <text x="246" y="342">JANESHWAR MISHRA PARK</text>
        <text x="40" y="358" transform="rotate(-15 40 358)">SHAHEED PATH</text>
        <text x="200" y="228">VIBHUTI KHAND</text>
        <text x="24" y="290">GOMTI NAGAR EXTN.</text>
      </g>
    </svg>
  );
}

export function NivaasSite({ uid }: { uid: string }) {
  return (
    <div className="mk-site nv">
      <div className="mk-scroll nv-scroll">
        <div className="nv-hero">
          <svg viewBox="0 0 300 200" className="nv-gate" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 199H298M0 199V132H72M300 199V132H228" />
              <path d="M92 199V80Q150 22 208 80V199" />
              <path d="M118 199V114Q150 72 182 114V199" />
              <path d="M98 88H202M104 80H196" />
              <path d="M134 48Q150 26 166 48ZM132 48H168M138 48V60M162 48V60M150 26V16" />
              <path d="M72 199V68H86V199M70 68Q79 50 88 68M79 50V44M214 199V68H228V199M212 68Q221 50 230 68M221 50V44" />
              <path d="M12 199V170Q20 156 28 170V199M38 199V170Q46 156 54 170V199M246 199V170Q254 156 262 170V199M272 199V170Q280 156 288 170V199" />
              <path d="M0 146H72M228 146H300" />
            </g>
          </svg>
          <div className="nv-hero-copy">
            <p className="nv-tabs">
              <span data-on="">Buy</span>
              <span>Rent</span>
              <span>New projects</span>
              <span>Plots</span>
            </p>
            <p className="nv-h1">
              Homes in Lucknow, <span>visited</span> before they’re listed.
            </p>
            <p className="nv-sub">Our team checks every property in person — photos, carpet area and paperwork — before it goes live.</p>
          </div>
          <div className="nv-search">
            <span className="nv-field">
              <small>Location</small>
              <b>
                <I d={ico.pin} /> Gomti Nagar Extension
              </b>
            </span>
            <span className="nv-field">
              <small>Property</small>
              <b>3 BHK, apartment or house</b>
            </span>
            <span className="nv-field">
              <small>Budget</small>
              <b>₹80 L – ₹1.2 Cr</b>
            </span>
            <span className="nv-go">
              <I d={ico.search} /> Search 214 homes
            </span>
          </div>
        </div>
        <div className="nv-results">
          <div className="nv-list">
            <p className="nv-list-head">
              <span>
                <b>214 homes</b> in Gomti Nagar Extension
              </span>
              <span className="nv-sort">
                Newest first <I d={ico.chev} />
              </span>
            </p>
            <p className="nv-chips">
              <span>3 BHK ✕</span>
              <span>₹80 L – 1.2 Cr ✕</span>
              <span>Verified only ✕</span>
              <span className="nv-chip-add">+ More filters</span>
            </p>
            {NIVAAS.map((l, i) => (
              <div key={l.title} className="nv-card" style={v({ '--i': i })}>
                <div className="nv-photo">
                  <Building kind={l.kind} id={`${uid}-b${i}`} />
                  <span className="nv-count">1 / {12 + i * 3}</span>
                </div>
                <div className="nv-info">
                  <p className="nv-price">
                    <b>{l.price}</b>
                    <span>{l.rate}</span>
                    <I d={ico.heart} className="nv-heart" />
                  </p>
                  <p className="nv-title">{l.title}</p>
                  <p className="nv-meta">
                    {l.meta.map((m) => (
                      <span key={m}>{m}</span>
                    ))}
                  </p>
                  <p className="nv-foot">
                    <span className="nv-badge">
                      <Check /> RERA registered
                    </span>
                    <span className="nv-note">{l.badge}</span>
                    <span className="nv-cta">Book a visit</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="nv-map">
            <CityMap />
            {NIVAAS_MORE.map(([p, x, y]) => (
              <span key={p} className="nv-pin nv-pin-sm" style={v({ left: `${x}%`, top: `${y}%` })}>
                {p}
              </span>
            ))}
            {NIVAAS.map((l, i) => (
              <span key={l.title} className="nv-pin" style={v({ left: `${l.pin[0]}%`, top: `${l.pin[1]}%`, '--i': i })}>
                {l.price}
                <b>{l.price}</b>
              </span>
            ))}
            <span className="nv-map-ctl">
              <b>+</b>
              <b>−</b>
            </span>
            <span className="nv-map-toggle">
              <span data-on="">Map</span>
              <span>Satellite</span>
            </span>
          </div>
        </div>
      </div>
      <div className="nv-top">
        <span className="nv-logo">
          <svg viewBox="0 0 24 24">
            <path d="M3 11.5 12 4l9 7.5M6 10v9.5h12V10" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="10" y="13.5" width="4" height="6" rx="1" fill="#c59a4a" />
          </svg>
          nivaas
        </span>
        <span className="nv-links">
          <span data-on="">Buy</span>
          <span>Rent</span>
          <span>New projects</span>
          <span>Home loans</span>
          <span>Price trends</span>
        </span>
        <span className="nv-right">
          <span className="nv-post">
            Post property <small>Free</small>
          </span>
          <span className="nv-avatar">RS</span>
        </span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   Ashoka Precision — a sheet-metal manufacturer (B2B corporate site)
   ══════════════════════════════════════════════════════════════════ */

const ASHOKA_CAPS = [
  {
    title: 'Fibre laser cutting',
    specs: ['6 kW · 3 × 1.5 m bed', 'MS to 20 mm · SS to 12 mm'],
    icon: 'M6 4h12v5H6Zm6 5v5m-2 0h4l-2 3Zm-8 6h20',
  },
  {
    title: 'CNC press brake',
    specs: ['8-axis · 160 T · 3.1 m', 'Bend angle ±0.5°'],
    icon: 'M4 4h16v4H4Zm8 4v5m-5 6 5-6 5 6Zm-5 1h10',
  },
  {
    title: 'MIG · TIG · spot welding',
    specs: ['Robotic cell for repeat jobs', 'Fixtures made in-house'],
    icon: 'M5 19 15 9m0 0 3-3 2 2-3 3m-2-2 2 2M5 19l-1 1m4-8 1.5 1.5M6 15l1.5 1.5',
  },
  {
    title: 'Powder coating',
    specs: ['7-tank pre-treatment', 'Any RAL · 500 hr salt spray'],
    icon: 'M4 9h9v6H4Zm9 2h3l4-3v8l-4-3h-3M7 15v5h3v-5',
  },
];

export function AshokaSite({ uid }: { uid: string }) {
  return (
    <div className="mk-site as">
      <div className="mk-scroll as-scroll">
        <div className="as-hero">
          <div className="as-copy">
            <p className="as-kicker">{'// Sheet metal — laser · bend · weld · coat'}</p>
            <p className="as-h1">
              Parts made to drawing. <span>Delivered on schedule.</span>
            </p>
            <p className="as-lead">
              Laser-cut, bent and powder-coated parts for electrical panels, auto components and furniture makers — from one prototype to 50,000
              a month.
            </p>
            <div className="as-ctas">
              <span className="as-btn">
                Upload a drawing <small>DXF · STEP · PDF</small>
              </span>
              <span className="as-btn2">Capabilities PDF</span>
            </div>
            <p className="as-certs">
              <span>ISO 9001:2015</span>
              <span>IATF 16949</span>
              <span>ZED certified</span>
            </p>
          </div>
          <div className="as-sheet">
            <svg viewBox="0 0 420 300" className="as-draw">
              <defs>
                <pattern id={`${uid}-g`} width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M10 0H0V10" fill="none" stroke="#17293a" strokeWidth="0.6" />
                </pattern>
                <pattern id={`${uid}-G`} width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M50 0H0V50" fill="none" stroke="#1f3851" strokeWidth="0.9" />
                </pattern>
                <marker id={`${uid}-a`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M0 1 8 4 0 7Z" fill="#6f9cc0" />
                </marker>
              </defs>
              <rect width="420" height="300" fill="#0f1b26" />
              <rect width="420" height="300" fill={`url(#${uid}-g)`} />
              <rect width="420" height="300" fill={`url(#${uid}-G)`} />
              <g className="as-lines" fill="none" stroke="#9fd0f2" strokeWidth="1.5">
                <rect x="40" y="62" width="160" height="110" rx="6" pathLength="1" />
                <circle cx="62" cy="84" r="6" pathLength="1" />
                <circle cx="178" cy="84" r="6" pathLength="1" />
                <circle cx="62" cy="150" r="6" pathLength="1" />
                <circle cx="178" cy="150" r="6" pathLength="1" />
                <rect x="94" y="111" width="52" height="12" rx="6" pathLength="1" />
                <path d="M268 62V166Q268 172 274 172H344V166H276Q274 166 274 164V62Z" pathLength="1" />
              </g>
              <g className="as-dims" stroke="#6f9cc0" strokeWidth="0.8" fill="none">
                <path d="M40 54V40M200 54V40M262 62H250M262 172H250M274 180V194M344 180V194" />
                <path d="M44 46H196" markerStart={`url(#${uid}-a)`} markerEnd={`url(#${uid}-a)`} />
                <path d="M256 66V168" markerStart={`url(#${uid}-a)`} markerEnd={`url(#${uid}-a)`} />
                <path d="M278 188H340" markerStart={`url(#${uid}-a)`} markerEnd={`url(#${uid}-a)`} />
                <path d="M182 80 222 34H272" />
                <path d="M120 105V129M90 117H150M62 76V92M54 84H70M178 76V92M170 84H186" strokeDasharray="6 2 1 2" />
              </g>
              <g className="as-dims as-text">
                <text x="120" y="42" textAnchor="middle">160</text>
                <text x="246" y="122" textAnchor="middle" transform="rotate(-90 246 122)">
                  110
                </text>
                <text x="309" y="184" textAnchor="middle">70</text>
                <text x="226" y="30">4× Ø8.5 THRU</text>
                <text x="282" y="160">R2</text>
                <text x="40" y="196">FRONT</text>
                <text x="268" y="214">SIDE · t 2.0</text>
              </g>
              <g className="as-title">
                <rect x="236" y="226" width="172" height="62" fill="#0f1b26" stroke="#6f9cc0" strokeWidth="0.8" />
                <path d="M236 246H408M236 266H408M322 246V288" stroke="#6f9cc0" strokeWidth="0.6" />
                <text x="244" y="240" className="as-tb-strong">
                  ASHOKA PRECISION
                </text>
                <text x="244" y="260">PART BRKT-2041</text>
                <text x="330" y="260">REV C</text>
                <text x="244" y="280">CRCA 2.0 mm</text>
                <text x="330" y="280">RAL 7016</text>
              </g>
            </svg>
            <span className="as-stamp">Quote in 24 h</span>
          </div>
        </div>
        <div className="as-stats">
          {[
            ['26 yrs', 'in production'],
            ['40+', 'machines on our floor'],
            ['±0.1 mm', 'laser tolerance'],
            ['72 hr', 'sample turnaround'],
          ].map(([n, l]) => (
            <span key={n}>
              <b>{n}</b>
              <small>{l}</small>
            </span>
          ))}
        </div>
        <div className="as-caps">
          <p className="as-h2">
            Capabilities <span>{'// under one roof'}</span>
          </p>
          <div className="as-cap-grid">
            {ASHOKA_CAPS.map((c, i) => (
              <div key={c.title} className="as-cap">
                <span className="as-cap-n">0{i + 1}</span>
                <svg viewBox="0 0 24 24" className="as-cap-i">
                  <path d={c.icon} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
                </svg>
                <p className="as-cap-t">{c.title}</p>
                {c.specs.map((s) => (
                  <p key={s} className="as-cap-s">
                    {s}
                  </p>
                ))}
              </div>
            ))}
          </div>
          <div className="as-rfq">
            <p>Send a drawing today. Get a quote by 6 PM tomorrow.</p>
            <span>Upload drawing →</span>
          </div>
        </div>
      </div>
      <div className="as-top">
        <span className="as-logo">
          <b>ASHOKA</b> PRECISION
          <small>EST. 1998 · NOIDA</small>
        </span>
        <span className="as-links">
          <span>Capabilities</span>
          <span>Industries</span>
          <span>Quality</span>
          <span>Careers</span>
        </span>
        <span className="as-quote">Request a quote</span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   Haveli Ananta — a heritage hotel that wants direct bookings
   ══════════════════════════════════════════════════════════════════ */

function Chhatri({ cx: x, base, s = 1 }: { cx: number; base: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      <rect x="-26" y="-4" width="52" height="4" />
      <rect x="-21" y="-20" width="3" height="16" />
      <rect x="-8" y="-20" width="3" height="16" />
      <rect x="5" y="-20" width="3" height="16" />
      <rect x="18" y="-20" width="3" height="16" />
      <rect x="-25" y="-23" width="50" height="4" />
      <path d="M-22-23Q-22-46 0-50Q22-46 22-23Z" />
      <rect x="-1" y="-60" width="2" height="11" />
      <circle cy="-61" r="2.2" />
    </g>
  );
}

const HV_WINDOWS: [number, number, boolean][] = [];
for (const [row, y] of [
  [0, 270],
  [1, 314],
] as const)
  for (let i = 0; i < 12; i++) {
    const x = 446 + i * 26 + (row ? 13 : 0);
    if (x > 740) continue;
    HV_WINDOWS.push([x, y, (i * 5 + row * 3) % 7 < 4]);
  }

function arch(x: number, y: number, w = 12, h = 24) {
  return `M${x} ${y + h}V${y + 6}Q${x + w / 2} ${y - 4} ${x + w} ${y + 6}V${y + h}Z`;
}

function HaveliScene({ uid }: { uid: string }) {
  const building = (
    <g fill="#231b37">
      <rect x="426" y="252" width="338" height="116" />
      <rect x="538" y="206" width="116" height="48" />
      {Array.from({ length: 21 }, (_, i) => (
        <rect key={i} x={428 + i * 16} y="246" width="8" height="7" />
      ))}
      <Chhatri cx={470} base={248} />
      <Chhatri cx={596} base={206} s={1.2} />
      <Chhatri cx={722} base={248} />
      <path d="M560 252h72v-6q-36-14-72 0Z" />
    </g>
  );
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="hv-scene">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#11163a" />
          <stop offset="0.36" stopColor="#2c2a58" />
          <stop offset="0.6" stopColor="#8a4d6c" />
          <stop offset="0.72" stopColor="#df8a5b" />
          <stop offset="0.76" stopColor="#f2b467" />
        </linearGradient>
        <linearGradient id={`${uid}-lake`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3a3463" />
          <stop offset="1" stopColor="#0f1229" />
        </linearGradient>
        <radialGradient id={`${uid}-sun`}>
          <stop offset="0" stopColor="#ffd9a0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffb867" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${uid}-water`}>
          <rect y="366" width="800" height="134" />
        </clipPath>
      </defs>
      <rect width="800" height="500" fill={`url(#${uid}-sky)`} />
      <g fill="#fff">
        {[
          [60, 40], [130, 90], [210, 30], [300, 70], [380, 24], [470, 60], [540, 30], [620, 84], [700, 40], [760, 110], [90, 140], [350, 130],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 ? 1.1 : 1.6} className="hv-star" style={v({ '--d': `${(i % 5) * -0.7}s` })} />
        ))}
      </g>
      <circle cx="250" cy="346" r="130" fill={`url(#${uid}-sun)`} />
      <circle cx="250" cy="352" r="24" fill="#ffe4b6" />
      <g className="hv-birds" fill="none" stroke="#2b2347" strokeWidth="1.6" strokeLinecap="round">
        <path d="M120 200q5-5 10 0q5-5 10 0" />
        <path d="M146 188q4-4 8 0q4-4 8 0" />
        <path d="M100 214q4-4 8 0q4-4 8 0" />
      </g>
      <path d="M0 330C80 304 140 314 210 300S330 304 400 290 560 304 640 296 760 306 800 298V380H0Z" fill="#3a2e58" />
      <path d="M0 352C90 338 170 350 250 340S420 346 520 336 700 348 800 342V380H0Z" fill="#2a2347" />
      {building}
      {HV_WINDOWS.map(([x, y, lit], i) => (
        <path key={i} d={arch(x, y)} fill={lit ? '#ffc56e' : '#3b3058'} className={lit ? 'hv-win' : undefined} style={lit ? v({ '--d': `${(i % 6) * -0.9}s` }) : undefined} />
      ))}
      <path d={arch(584, 214, 24, 28)} fill="#ffc56e" className="hv-win" />
      <rect x="410" y="364" width="370" height="4" fill="#2e2545" />
      <rect y="366" width="800" height="134" fill={`url(#${uid}-lake)`} />
      <g clipPath={`url(#${uid}-water)`} opacity="0.3" transform="translate(0 734) scale(1 -1)">
        {building}
        {HV_WINDOWS.filter((w) => w[2]).map(([x, y], i) => (
          <path key={i} d={arch(x, y)} fill="#ffc56e" />
        ))}
      </g>
      <g className="hv-shimmer" fill="#f7b86a">
        <rect x="200" y="372" width="100" height="2.5" rx="1.2" opacity="0.55" />
        <rect x="214" y="384" width="72" height="2.5" rx="1.2" opacity="0.45" />
        <rect x="226" y="398" width="50" height="2" rx="1" opacity="0.35" />
        <rect x="236" y="414" width="30" height="2" rx="1" opacity="0.25" />
        <rect x="240" y="432" width="20" height="1.6" rx="0.8" opacity="0.18" />
      </g>
      <g fill="#fff" opacity="0.08">
        <rect x="40" y="420" width="120" height="1.5" />
        <rect x="420" y="440" width="180" height="1.5" />
        <rect x="560" y="400" width="140" height="1.5" />
      </g>
      <g transform="translate(40 -34)">
        <g className="hv-boat">
          <path d="M100 430q34 10 70 0l-6 7q-29 9-58 0Z" fill="#100c22" />
          <path d="M118 428v-12h30v12" fill="none" stroke="#100c22" strokeWidth="2" />
          <path d="M114 418q19-10 38 0Z" fill="#100c22" />
          <circle cx="152" cy="422" r="2" fill="#ffc56e" />
        </g>
      </g>
    </svg>
  );
}

function Room({ wall, accent, id }: { wall: string; accent: string; id: string }) {
  return (
    <svg viewBox="0 0 160 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-w`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f2b56f" />
          <stop offset="0.62" stopColor="#d98c6a" />
          <stop offset="0.63" stopColor="#4d5d86" />
          <stop offset="1" stopColor="#2c3460" />
        </linearGradient>
        <pattern id={`${id}-p`} width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill={accent} />
          <circle cx="4" cy="4" r="1.6" fill="#f6e7cf" />
          <circle cx="0" cy="0" r="0.9" fill="#f6e7cf" />
          <circle cx="8" cy="8" r="0.9" fill="#f6e7cf" />
        </pattern>
      </defs>
      <rect width="160" height="110" fill={wall} />
      <rect y="84" width="160" height="26" fill="#c79f78" />
      <path d="M56 80V38Q80 12 104 38V80Z" fill={`url(#${id}-w)`} />
      <path d="M56 80V38Q80 12 104 38V80Z" fill="none" stroke="#f6eadb" strokeWidth="2.4" />
      <path d="M80 26V80M56 56h48" stroke="#f6eadb" strokeWidth="1" opacity="0.7" />
      <path d="M36 70V58Q80 40 124 58V70Z" fill="#6a3e2c" />
      <rect x="30" y="68" width="100" height="10" rx="2" fill="#fbf6ee" />
      <ellipse cx="56" cy="67" rx="12" ry="4" fill="#fbf6ee" />
      <ellipse cx="104" cy="67" rx="12" ry="4" fill="#fbf6ee" />
      <rect x="30" y="74" width="100" height="14" rx="2" fill={`url(#${id}-p)`} />
      <rect x="12" y="66" width="12" height="18" fill="#6a3e2c" />
      <path d="M12 56h12l-3-9h-6Z" fill="#f3d39b" />
      <circle cx="18" cy="56" r="10" fill="#ffd38b" opacity="0.18" />
      <ellipse cx="80" cy="100" rx="56" ry="6" fill={accent} opacity="0.35" />
    </svg>
  );
}

export function HaveliSite({ uid }: { uid: string }) {
  return (
    <div className="mk-site hv">
      <div className="mk-scroll hv-scroll">
        <div className="hv-hero">
          <HaveliScene uid={uid} />
          <div className="hv-copy">
            <p className="hv-kicker">Udaipur · on Lake Pichola · 18 rooms</p>
            <p className="hv-h1">A lakeside haveli, restored for slow stays.</p>
          </div>
          <div className="hv-book">
            <span className="hv-field hv-f1">
              <small>Check-in</small>
              <b>Fri, 13 Nov</b>
            </span>
            <span className="hv-field hv-f2">
              <small>Check-out</small>
              <b>Sun, 15 Nov</b>
            </span>
            <span className="hv-field">
              <small>Guests</small>
              <b>2 adults · 1 room</b>
            </span>
            <span className="hv-go">Check availability</span>
            <span className="hv-ring" />
          </div>
          <p className="hv-avail">
            <Check /> 3 rooms free on your dates · from <b>₹12,400</b> a night · 10% less than booking sites
          </p>
        </div>
        <div className="hv-rooms">
          <div className="hv-rooms-head">
            <p className="hv-h2">Rooms &amp; suites</p>
            <p>Eighteen rooms, no two alike. Every one restored by the craftspeople who built the city’s palaces.</p>
          </div>
          <div className="hv-room-grid">
            {[
              { name: 'Jharokha Room', meta: 'Lake view · 28 m² · king bed', price: '₹12,400', wall: '#e5b8a1', accent: '#a8452f' },
              { name: 'Neel Mahal Suite', meta: 'Private terrace · 46 m²', price: '₹21,800', wall: '#33406e', accent: '#c8963e' },
              { name: 'Bagh Room', meta: 'Garden courtyard · 30 m²', price: '₹10,900', wall: '#93a68f', accent: '#5c3f6e' },
            ].map((r, i) => (
              <div key={r.name} className="hv-room">
                <Room wall={r.wall} accent={r.accent} id={`${uid}-r${i}`} />
                <p className="hv-room-n">{r.name}</p>
                <p className="hv-room-m">{r.meta}</p>
                <p className="hv-room-p">
                  from <b>{r.price}</b> / night
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="hv-top">
        <span className="hv-logo">Haveli Ananta</span>
        <span className="hv-links">
          <span>Rooms</span>
          <span>Dining</span>
          <span>Experiences</span>
          <span>Weddings</span>
          <span>Gallery</span>
        </span>
        <span className="hv-booknow">Book direct</span>
      </div>
    </div>
  );
}
