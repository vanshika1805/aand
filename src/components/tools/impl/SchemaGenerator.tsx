'use client';

import { useState, type ReactNode } from 'react';
import { CircleCheck, ExternalLink, Plus, Trash, TriangleAlert } from 'lucide-react';
import { cx } from '@/lib/utils';
import { CopyButton, Field, Panel, ToolFrame, downloadText } from '../kit';

/**
 * Schema markup generator (D-082): JSON-LD for local businesses, organisations, products, FAQs, articles, events,
 * people, breadcrumbs and videos, with Google's required-field checks and links to the official testers.
 */

type TypeKey = 'LocalBusiness' | 'Organization' | 'Product' | 'FAQPage' | 'Article' | 'Event' | 'Person' | 'BreadcrumbList' | 'VideoObject';

interface FieldDef {
  key: string;
  label: string;
  type?: 'text' | 'textarea' | 'select' | 'date' | 'datetime-local' | 'number' | 'time';
  options?: string[];
  hint?: string;
  wide?: boolean;
}

const LABELS: Record<TypeKey, string> = {
  LocalBusiness: 'Local business',
  Organization: 'Organisation',
  Product: 'Product',
  FAQPage: 'FAQ',
  Article: 'Article / blog',
  Event: 'Event',
  Person: 'Person',
  BreadcrumbList: 'Breadcrumbs',
  VideoObject: 'Video',
};

const BUSINESS_TYPES = ['LocalBusiness', 'Restaurant', 'CafeOrCoffeeShop', 'Store', 'ClothingStore', 'ElectronicsStore', 'GroceryStore', 'ProfessionalService', 'LegalService', 'AccountingService', 'RealEstateAgent', 'MedicalClinic', 'Dentist', 'Physician', 'BeautySalon', 'HairSalon', 'HealthClub', 'AutoRepair', 'HomeAndConstructionBusiness', 'Plumber', 'Electrician', 'Hotel', 'TravelAgency', 'EducationalOrganization'];
const ADDRESS: FieldDef[] = [
  { key: 'street', label: 'Street address', wide: true },
  { key: 'city', label: 'City' },
  { key: 'region', label: 'State / region' },
  { key: 'postal', label: 'PIN / postal code' },
  { key: 'country', label: 'Country code', hint: 'Two letters: IN, US, AE, GB…' },
];

const FIELDS: Record<TypeKey, FieldDef[]> = {
  LocalBusiness: [
    { key: 'subtype', label: 'Business type', type: 'select', options: BUSINESS_TYPES, wide: true },
    { key: 'name', label: 'Business name', wide: true },
    { key: 'url', label: 'Website URL' },
    { key: 'telephone', label: 'Phone (with country code)' },
    { key: 'image', label: 'Photo or logo URL', wide: true },
    ...ADDRESS,
    { key: 'lat', label: 'Latitude (optional)' },
    { key: 'lng', label: 'Longitude (optional)' },
    { key: 'priceRange', label: 'Price range (optional)', hint: 'e.g. ₹₹ or ₹300–₹800' },
    { key: 'map', label: 'Google Maps link (optional)' },
    { key: 'sameAs', label: 'Profiles (one URL per line)', type: 'textarea', wide: true, hint: 'Facebook, Instagram, LinkedIn, YouTube…' },
  ],
  Organization: [
    { key: 'name', label: 'Name', wide: true },
    { key: 'legalName', label: 'Legal name (optional)' },
    { key: 'url', label: 'Website URL' },
    { key: 'logo', label: 'Logo URL (at least 112 × 112 px)', wide: true },
    { key: 'description', label: 'Description', type: 'textarea', wide: true },
    { key: 'email', label: 'Email' },
    { key: 'telephone', label: 'Phone' },
    { key: 'foundingDate', label: 'Founded (year or date)' },
    ...ADDRESS,
    { key: 'sameAs', label: 'Profiles (one URL per line)', type: 'textarea', wide: true },
  ],
  Product: [
    { key: 'name', label: 'Product name', wide: true },
    { key: 'image', label: 'Image URL', wide: true },
    { key: 'description', label: 'Description', type: 'textarea', wide: true },
    { key: 'brand', label: 'Brand' },
    { key: 'sku', label: 'SKU' },
    { key: 'gtin', label: 'GTIN / EAN / UPC (optional)' },
    { key: 'url', label: 'Product page URL' },
    { key: 'price', label: 'Price', type: 'number' },
    { key: 'currency', label: 'Currency', type: 'select', options: ['INR', 'USD', 'GBP', 'EUR', 'AED', 'CAD', 'AUD', 'SGD'] },
    { key: 'availability', label: 'Availability', type: 'select', options: ['InStock', 'OutOfStock', 'PreOrder', 'BackOrder', 'LimitedAvailability'] },
    { key: 'condition', label: 'Condition', type: 'select', options: ['NewCondition', 'RefurbishedCondition', 'UsedCondition'] },
    { key: 'rating', label: 'Average rating (optional)', type: 'number', hint: 'Only real reviews shown on the page.' },
    { key: 'reviews', label: 'Number of reviews', type: 'number' },
  ],
  FAQPage: [],
  Article: [
    { key: 'subtype', label: 'Type', type: 'select', options: ['BlogPosting', 'Article', 'NewsArticle'] },
    { key: 'headline', label: 'Headline', wide: true },
    { key: 'url', label: 'Article URL', wide: true },
    { key: 'image', label: 'Image URL (16:9, at least 1200 px wide)', wide: true },
    { key: 'author', label: 'Author name' },
    { key: 'authorUrl', label: 'Author page URL' },
    { key: 'published', label: 'Published', type: 'date' },
    { key: 'modified', label: 'Last updated', type: 'date' },
    { key: 'publisher', label: 'Publisher (site) name' },
    { key: 'publisherLogo', label: 'Publisher logo URL' },
  ],
  Event: [
    { key: 'name', label: 'Event name', wide: true },
    { key: 'description', label: 'Description', type: 'textarea', wide: true },
    { key: 'start', label: 'Starts', type: 'datetime-local' },
    { key: 'end', label: 'Ends', type: 'datetime-local' },
    { key: 'mode', label: 'Where', type: 'select', options: ['In person', 'Online', 'Both'] },
    { key: 'status', label: 'Status', type: 'select', options: ['EventScheduled', 'EventPostponed', 'EventRescheduled', 'EventCancelled', 'EventMovedOnline'] },
    { key: 'venue', label: 'Venue name' },
    { key: 'onlineUrl', label: 'Online event URL' },
    ...ADDRESS,
    { key: 'image', label: 'Image URL', wide: true },
    { key: 'organizer', label: 'Organiser name' },
    { key: 'organizerUrl', label: 'Organiser URL' },
    { key: 'price', label: 'Ticket price (0 = free)', type: 'number' },
    { key: 'currency', label: 'Currency', type: 'select', options: ['INR', 'USD', 'GBP', 'EUR', 'AED', 'CAD', 'AUD', 'SGD'] },
    { key: 'ticketUrl', label: 'Ticket URL', wide: true },
  ],
  Person: [
    { key: 'name', label: 'Name', wide: true },
    { key: 'jobTitle', label: 'Job title' },
    { key: 'worksFor', label: 'Works for (organisation)' },
    { key: 'url', label: 'Website / profile page' },
    { key: 'image', label: 'Photo URL' },
    { key: 'description', label: 'Short bio', type: 'textarea', wide: true },
    { key: 'sameAs', label: 'Profiles (one URL per line)', type: 'textarea', wide: true, hint: 'LinkedIn, X, Instagram, YouTube, Wikipedia…' },
  ],
  BreadcrumbList: [],
  VideoObject: [
    { key: 'name', label: 'Video title', wide: true },
    { key: 'description', label: 'Description', type: 'textarea', wide: true },
    { key: 'thumbnail', label: 'Thumbnail URL', wide: true },
    { key: 'uploadDate', label: 'Upload date', type: 'date' },
    { key: 'minutes', label: 'Length — minutes', type: 'number' },
    { key: 'seconds', label: 'Length — seconds', type: 'number' },
    { key: 'embedUrl', label: 'Embed URL (e.g. youtube.com/embed/…)', wide: true },
    { key: 'contentUrl', label: 'Video file URL (optional)', wide: true },
  ],
};

const SAMPLE: Record<TypeKey, Record<string, string>> = {
  LocalBusiness: { subtype: 'Restaurant', name: 'The Spice Room', url: 'https://www.example.com', telephone: '+91-98765-43210', image: 'https://www.example.com/images/restaurant.jpg', street: '14 Hazratganj Market', city: 'Lucknow', region: 'Uttar Pradesh', postal: '226001', country: 'IN', lat: '26.8506', lng: '80.9462', priceRange: '₹₹', map: '', sameAs: 'https://www.instagram.com/example\nhttps://www.facebook.com/example' },
  Organization: { name: 'Example Technologies', legalName: 'Example Technologies Pvt. Ltd.', url: 'https://www.example.com', logo: 'https://www.example.com/logo.png', description: 'We build billing and inventory software for small businesses.', email: 'hello@example.com', telephone: '+91-98765-43210', foundingDate: '2019', street: '', city: 'Lucknow', region: 'Uttar Pradesh', postal: '', country: 'IN', sameAs: 'https://www.linkedin.com/company/example' },
  Product: { name: 'Cotton Kurta — Indigo', image: 'https://www.example.com/images/kurta.jpg', description: 'Hand-block printed cotton kurta, regular fit.', brand: 'Example Wear', sku: 'KUR-IND-M', gtin: '', url: 'https://www.example.com/kurta-indigo', price: '1299', currency: 'INR', availability: 'InStock', condition: 'NewCondition', rating: '4.6', reviews: '128' },
  FAQPage: {},
  Article: { subtype: 'BlogPosting', headline: 'How to file GST returns on time every month', url: 'https://www.example.com/blog/gst-returns', image: 'https://www.example.com/images/gst-returns.jpg', author: 'Priya Sharma', authorUrl: 'https://www.example.com/team/priya', published: '2026-11-10', modified: '2026-11-15', publisher: 'Example Technologies', publisherLogo: 'https://www.example.com/logo.png' },
  Event: { name: 'Small Business Digital Summit 2026', description: 'A one-day conference on selling online, GST and payments.', start: '2026-12-12T10:00', end: '2026-12-12T17:00', mode: 'In person', status: 'EventScheduled', venue: 'Indira Gandhi Pratishthan', onlineUrl: '', street: 'Vibhuti Khand, Gomti Nagar', city: 'Lucknow', region: 'Uttar Pradesh', postal: '226010', country: 'IN', image: 'https://www.example.com/images/summit.jpg', organizer: 'Example Technologies', organizerUrl: 'https://www.example.com', price: '499', currency: 'INR', ticketUrl: 'https://www.example.com/summit/tickets' },
  Person: { name: 'Priya Sharma', jobTitle: 'Founder', worksFor: 'Example Technologies', url: 'https://www.example.com/about', image: 'https://www.example.com/images/priya.jpg', description: 'Priya builds software for small businesses in India.', sameAs: 'https://www.linkedin.com/in/example' },
  BreadcrumbList: {},
  VideoObject: { name: 'How to make a GST invoice in 2 minutes', description: 'A step-by-step walk-through of a GST-compliant invoice.', thumbnail: 'https://i.ytimg.com/vi/VIDEO_ID/maxresdefault.jpg', uploadDate: '2026-11-01', minutes: '2', seconds: '45', embedUrl: 'https://www.youtube.com/embed/VIDEO_ID', contentUrl: '' },
};

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

interface Hours {
  id: number;
  days: string[];
  opens: string;
  closes: string;
}

const lines = (s?: string) =>
  (s ?? '')
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean);

/** Drops empty strings, empty arrays and objects that hold nothing but @type. */
function clean(v: unknown): unknown {
  if (Array.isArray(v)) {
    const a = v.map(clean).filter((x) => x !== undefined);
    return a.length ? a : undefined;
  }
  if (v && typeof v === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) {
      const c = clean(x);
      if (c !== undefined) out[k] = c;
    }
    const keys = Object.keys(out).filter((k) => k !== '@type' && k !== '@context');
    return keys.length ? out : undefined;
  }
  if (typeof v === 'string') return v.trim() ? v.trim() : undefined;
  return v ?? undefined;
}

const address = (v: Record<string, string>) => ({ '@type': 'PostalAddress', streetAddress: v.street, addressLocality: v.city, addressRegion: v.region, postalCode: v.postal, addressCountry: v.country?.toUpperCase() });

export default function SchemaGenerator() {
  const [type, setType] = useState<TypeKey>('LocalBusiness');
  const [vals, setVals] = useState(SAMPLE);
  const [faq, setFaq] = useState([
    { id: 1, q: 'Do you deliver?', a: 'Yes, we deliver within 8 km of Hazratganj between 11 am and 11 pm.' },
    { id: 2, q: 'Do you take table bookings?', a: 'Yes. Call us or book on WhatsApp at least two hours ahead.' },
  ]);
  const [crumbs, setCrumbs] = useState([
    { id: 1, name: 'Home', url: 'https://www.example.com/' },
    { id: 2, name: 'Blog', url: 'https://www.example.com/blog' },
    { id: 3, name: 'GST returns guide', url: 'https://www.example.com/blog/gst-returns' },
  ]);
  const [hours, setHours] = useState<Hours[]>([
    { id: 1, days: DAYS.slice(0, 6), opens: '11:00', closes: '23:00' },
    { id: 2, days: ['Sunday'], opens: '12:00', closes: '22:00' },
  ]);
  const [nextId, setNextId] = useState(10);
  const v = vals[type];
  const setV = (k: string, x: string) => setVals((p) => ({ ...p, [type]: { ...p[type], [k]: x } }));

  let data: Record<string, unknown> = {};
  const warnings: string[] = [];
  const need = (cond: boolean, msg: string) => !cond && warnings.push(msg);
  switch (type) {
    case 'LocalBusiness':
      data = {
        '@type': v.subtype || 'LocalBusiness',
        name: v.name,
        image: v.image,
        url: v.url,
        telephone: v.telephone,
        priceRange: v.priceRange,
        address: address(v),
        geo: v.lat && v.lng ? { '@type': 'GeoCoordinates', latitude: Number(v.lat), longitude: Number(v.lng) } : undefined,
        openingHoursSpecification: hours.filter((h) => h.days.length && h.opens && h.closes).map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
        hasMap: v.map,
        sameAs: lines(v.sameAs),
      };
      need(Boolean(v.name), 'Name is required.');
      need(Boolean(v.street || v.city), 'Google needs the address (street and city).');
      need(Boolean(v.image), 'Add an image — Google recommends one for local businesses.');
      break;
    case 'Organization':
      data = { '@type': 'Organization', name: v.name, legalName: v.legalName, url: v.url, logo: v.logo, description: v.description, email: v.email, telephone: v.telephone, foundingDate: v.foundingDate, address: address(v), sameAs: lines(v.sameAs) };
      need(Boolean(v.name), 'Name is required.');
      need(Boolean(v.logo), 'Add a logo URL so Google can show your logo.');
      need(Boolean(v.url), 'Add your website URL.');
      break;
    case 'Product': {
      const hasPrice = Boolean(v.price);
      const hasRating = Boolean(v.rating && v.reviews);
      data = {
        '@type': 'Product',
        name: v.name,
        image: v.image,
        description: v.description,
        brand: v.brand ? { '@type': 'Brand', name: v.brand } : undefined,
        sku: v.sku,
        gtin: v.gtin,
        offers: hasPrice ? { '@type': 'Offer', url: v.url, price: v.price, priceCurrency: v.currency, availability: `https://schema.org/${v.availability}`, itemCondition: `https://schema.org/${v.condition}` } : undefined,
        aggregateRating: hasRating ? { '@type': 'AggregateRating', ratingValue: v.rating, reviewCount: v.reviews } : undefined,
      };
      need(Boolean(v.name), 'Name is required.');
      need(hasPrice || hasRating, 'Google needs a price (offer) or a rating for product rich results.');
      need(Boolean(v.image), 'Add a product image.');
      break;
    }
    case 'FAQPage':
      data = { '@type': 'FAQPage', mainEntity: faq.filter((f) => f.q && f.a).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
      need(faq.some((f) => f.q && f.a), 'Add at least one question with an answer.');
      break;
    case 'Article':
      data = {
        '@type': v.subtype || 'Article',
        headline: v.headline,
        url: v.url,
        image: v.image,
        datePublished: v.published,
        dateModified: v.modified,
        author: v.author ? { '@type': 'Person', name: v.author, url: v.authorUrl } : undefined,
        publisher: v.publisher ? { '@type': 'Organization', name: v.publisher, logo: v.publisherLogo ? { '@type': 'ImageObject', url: v.publisherLogo } : undefined } : undefined,
      };
      need(Boolean(v.headline), 'Headline is required.');
      need(Boolean(v.image), 'Google recommends an image.');
      need(Boolean(v.published), 'Add the published date.');
      need(Boolean(v.author), 'Add the author.');
      break;
    case 'Event': {
      const online = v.mode === 'Online';
      const both = v.mode === 'Both';
      const place = { '@type': 'Place', name: v.venue, address: address(v) };
      const virtual = { '@type': 'VirtualLocation', url: v.onlineUrl };
      data = {
        '@type': 'Event',
        name: v.name,
        description: v.description,
        startDate: v.start,
        endDate: v.end,
        eventStatus: `https://schema.org/${v.status}`,
        eventAttendanceMode: `https://schema.org/${online ? 'OnlineEventAttendanceMode' : both ? 'MixedEventAttendanceMode' : 'OfflineEventAttendanceMode'}`,
        location: online ? virtual : both ? [place, virtual] : place,
        image: v.image,
        organizer: v.organizer ? { '@type': 'Organization', name: v.organizer, url: v.organizerUrl } : undefined,
        offers: v.price !== '' ? { '@type': 'Offer', price: v.price, priceCurrency: v.currency, url: v.ticketUrl, availability: 'https://schema.org/InStock' } : undefined,
      };
      need(Boolean(v.name), 'Name is required.');
      need(Boolean(v.start), 'Start date and time is required.');
      need(online ? Boolean(v.onlineUrl) : Boolean(v.venue || v.city), online ? 'Add the online event URL.' : 'Add the venue and its address.');
      break;
    }
    case 'Person':
      data = { '@type': 'Person', name: v.name, jobTitle: v.jobTitle, worksFor: v.worksFor ? { '@type': 'Organization', name: v.worksFor } : undefined, url: v.url, image: v.image, description: v.description, sameAs: lines(v.sameAs) };
      need(Boolean(v.name), 'Name is required.');
      break;
    case 'BreadcrumbList':
      data = { '@type': 'BreadcrumbList', itemListElement: crumbs.filter((c) => c.name).map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })) };
      need(crumbs.filter((c) => c.name).length >= 2, 'Add at least two levels.');
      break;
    case 'VideoObject': {
      const m = Number.parseInt(v.minutes || '0', 10) || 0;
      const s = Number.parseInt(v.seconds || '0', 10) || 0;
      data = { '@type': 'VideoObject', name: v.name, description: v.description, thumbnailUrl: v.thumbnail, uploadDate: v.uploadDate, duration: m || s ? `PT${m ? `${m}M` : ''}${s ? `${s}S` : ''}` : undefined, embedUrl: v.embedUrl, contentUrl: v.contentUrl };
      need(Boolean(v.name), 'Title is required.');
      need(Boolean(v.thumbnail), 'Thumbnail URL is required.');
      need(Boolean(v.uploadDate), 'Upload date is required.');
      break;
    }
  }
  const json = JSON.stringify({ '@context': 'https://schema.org', ...((clean(data) as object | undefined) ?? {}) }, null, 2);
  const script = `<script type="application/ld+json">\n${json}\n</script>`;

  const renderField = (f: FieldDef): ReactNode => (
    <Field key={f.key} label={f.label} hint={f.hint} className={f.wide || f.type === 'textarea' ? '@md:col-span-2' : undefined}>
      {f.type === 'select' ? (
        <select className="ui-input" value={v[f.key] ?? ''} onChange={(e) => setV(f.key, e.target.value)}>
          {f.options!.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : f.type === 'textarea' ? (
        <textarea className="ui-input !min-h-[3.6rem] resize-y" value={v[f.key] ?? ''} onChange={(e) => setV(f.key, e.target.value)} />
      ) : (
        <input className="ui-input" type={f.type === 'number' ? 'text' : (f.type ?? 'text')} inputMode={f.type === 'number' ? 'decimal' : undefined} value={v[f.key] ?? ''} onChange={(e) => setV(f.key, e.target.value)} spellCheck={false} />
      )}
    </Field>
  );

  return (
    <ToolFrame>
      <div className="mb-4 flex flex-wrap gap-1.5" role="group" aria-label="Schema type">
        {(Object.keys(LABELS) as TypeKey[]).map((k) => (
          <button key={k} type="button" className="ui-chip" aria-pressed={type === k} onClick={() => setType(k)}>
            {LABELS[k]}
          </button>
        ))}
      </div>
      <div className="grid gap-4 @4xl:grid-cols-2">
        <Panel title={`${LABELS[type]} details`}>
          <div className="grid gap-3 @md:grid-cols-2">{FIELDS[type].map(renderField)}</div>
          {type === 'LocalBusiness' && (
            <div className="mt-4 border-t border-line pt-3">
              <p className="mb-2 text-[0.7rem] font-semibold text-fg-3">Opening hours</p>
              <ul className="space-y-2">
                {hours.map((h) => (
                  <li key={h.id} className="rounded-[0.6rem] bg-bg p-2">
                    <div className="flex flex-wrap gap-1" role="group" aria-label="Days">
                      {DAYS.map((day) => (
                        <button key={day} type="button" className="ui-chip !px-2 !py-0.5 text-[0.68rem]" aria-pressed={h.days.includes(day)} onClick={() => setHours((hs) => hs.map((x) => (x.id === h.id ? { ...x, days: x.days.includes(day) ? x.days.filter((y) => y !== day) : DAYS.filter((y) => y === day || x.days.includes(y)) } : x)))}>
                          {day.slice(0, 3)}
                        </button>
                      ))}
                    </div>
                    <div className="mt-2 flex items-end gap-2">
                      <Field label="Opens" className="w-28">
                        <input type="time" className="ui-input" value={h.opens} onChange={(e) => setHours((hs) => hs.map((x) => (x.id === h.id ? { ...x, opens: e.target.value } : x)))} />
                      </Field>
                      <Field label="Closes" className="w-28">
                        <input type="time" className="ui-input" value={h.closes} onChange={(e) => setHours((hs) => hs.map((x) => (x.id === h.id ? { ...x, closes: e.target.value } : x)))} />
                      </Field>
                      <button type="button" className="ui-icon-btn mb-0.5" onClick={() => setHours((hs) => hs.filter((x) => x.id !== h.id))} aria-label="Remove these hours">
                        <Trash size={15} aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="ui-btn ui-btn-ghost mt-2"
                onClick={() => {
                  setHours((hs) => [...hs, { id: nextId, days: [], opens: '09:00', closes: '18:00' }]);
                  setNextId((x) => x + 1);
                }}
              >
                <Plus size={14} aria-hidden="true" /> Add hours
              </button>
            </div>
          )}
          {type === 'FAQPage' && (
            <div className="grid gap-3">
              {faq.map((f, i) => (
                <div key={f.id} className="rounded-[0.6rem] bg-bg p-3">
                  <div className="flex items-end gap-2">
                    <Field label={`Question ${i + 1}`} className="flex-1">
                      <input className="ui-input" value={f.q} onChange={(e) => setFaq((fs) => fs.map((x) => (x.id === f.id ? { ...x, q: e.target.value } : x)))} />
                    </Field>
                    <button type="button" className="ui-icon-btn" onClick={() => setFaq((fs) => fs.filter((x) => x.id !== f.id))} aria-label={`Remove question ${i + 1}`}>
                      <Trash size={15} aria-hidden="true" />
                    </button>
                  </div>
                  <Field label="Answer" className="mt-2">
                    <textarea className="ui-input !min-h-[3.6rem] resize-y" value={f.a} onChange={(e) => setFaq((fs) => fs.map((x) => (x.id === f.id ? { ...x, a: e.target.value } : x)))} />
                  </Field>
                </div>
              ))}
              <button
                type="button"
                className="ui-btn ui-btn-ghost justify-self-start"
                onClick={() => {
                  setFaq((fs) => [...fs, { id: nextId, q: '', a: '' }]);
                  setNextId((x) => x + 1);
                }}
              >
                <Plus size={14} aria-hidden="true" /> Add question
              </button>
              <p className="text-[0.68rem] text-fg-3">Google shows FAQ rich results only for well-known government and health websites (since 2023), but the markup still helps search engines and AI assistants understand the page.</p>
            </div>
          )}
          {type === 'BreadcrumbList' && (
            <div className="grid gap-2">
              {crumbs.map((c, i) => (
                <div key={c.id} className="flex items-end gap-2">
                  <Field label={`Level ${i + 1} name`} className="w-36">
                    <input className="ui-input" value={c.name} onChange={(e) => setCrumbs((cs) => cs.map((x) => (x.id === c.id ? { ...x, name: e.target.value } : x)))} />
                  </Field>
                  <Field label="URL" className="flex-1">
                    <input className="ui-input" value={c.url} onChange={(e) => setCrumbs((cs) => cs.map((x) => (x.id === c.id ? { ...x, url: e.target.value } : x)))} spellCheck={false} />
                  </Field>
                  <button type="button" className="ui-icon-btn mb-0.5" onClick={() => setCrumbs((cs) => cs.filter((x) => x.id !== c.id))} aria-label={`Remove level ${i + 1}`}>
                    <Trash size={15} aria-hidden="true" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="ui-btn ui-btn-ghost justify-self-start"
                onClick={() => {
                  setCrumbs((cs) => [...cs, { id: nextId, name: '', url: '' }]);
                  setNextId((x) => x + 1);
                }}
              >
                <Plus size={14} aria-hidden="true" /> Add level
              </button>
            </div>
          )}
        </Panel>
        <div className="grid content-start gap-4">
          <Panel title="Your JSON-LD" actions={<CopyButton text={script} label="Copy code" />}>
            <pre className="max-h-[30rem] overflow-auto whitespace-pre rounded-[0.6rem] bg-[#0e0e12] p-3 text-[0.7rem] leading-relaxed text-[#e4e4e7]">{script}</pre>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" className="ui-btn ui-btn-ghost" onClick={() => downloadText(`schema-${type.toLowerCase()}.json`, json, 'application/ld+json')}>
                Download .json
              </button>
              <a className="ui-btn ui-btn-ghost" href="https://search.google.com/test/rich-results" target="_blank" rel="noopener noreferrer">
                <ExternalLink size={14} aria-hidden="true" /> Google Rich Results Test
              </a>
              <a className="ui-btn ui-btn-ghost" href="https://validator.schema.org/" target="_blank" rel="noopener noreferrer">
                <ExternalLink size={14} aria-hidden="true" /> Schema validator
              </a>
            </div>
          </Panel>
          <Panel title="Checks">
            {warnings.length ? (
              <ul className="space-y-1.5 text-[0.78rem]">
                {warnings.map((w) => (
                  <li key={w} className="flex gap-2 text-[#92400e]">
                    <TriangleAlert size={14} className="mt-0.5 shrink-0" aria-hidden="true" /> {w}
                  </li>
                ))}
              </ul>
            ) : (
              <p className={cx('ui-ok flex items-center gap-2 text-[0.8rem] font-semibold')}>
                <CircleCheck size={15} aria-hidden="true" /> Required fields for this type are filled in.
              </p>
            )}
            <p className="mt-3 text-[0.7rem] text-fg-3">Paste the code into the page it describes (in the head or body). The markup must match what visitors can see on that page.</p>
          </Panel>
        </div>
      </div>
    </ToolFrame>
  );
}
