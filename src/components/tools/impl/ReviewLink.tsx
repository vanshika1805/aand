'use client';

import { useRef, useState } from 'react';
import { ExternalLink, Printer, Star } from 'lucide-react';
import { CopyButton, Field, Panel, ToolFrame, printNode } from '../kit';
import { QrBlock, useQrSvg } from '../QrBlock';

/**
 * Google review link (D-081). Accepts a Place ID (from Google's Place ID Finder) or a review/share link copied from
 * the Business Profile, and builds the direct "write a review" link plus a printable card.
 */

const PLACE_ID = /^[A-Za-z0-9_-]{20,}$/;

function reviewLink(input: string): { link: string; kind: 'place' | 'url' } | null {
  const v = input.trim();
  if (!v) return null;
  if (PLACE_ID.test(v)) return { link: `https://search.google.com/local/writereview?placeid=${v}`, kind: 'place' };
  const fromUrl = v.match(/[?&]placeid=([A-Za-z0-9_-]{20,})/i);
  if (fromUrl) return { link: `https://search.google.com/local/writereview?placeid=${fromUrl[1]}`, kind: 'place' };
  // A g.page/r/…/review or maps.app.goo.gl link copied from the profile works as it is.
  if (/^https:\/\/(g\.page|maps\.app\.goo\.gl|www\.google\.com\/maps|maps\.google\.com|search\.google\.com|goo\.gl)\//i.test(v)) return { link: v, kind: 'url' };
  return null;
}

export default function ReviewLink() {
  // Google's own documentation example (its Sydney office), so the sample link opens a real place.
  const [input, setInput] = useState('ChIJN1t_tDeuEmsRUsoyG83frY4');
  const [business, setBusiness] = useState('Your Business Name');
  const [ask, setAsk] = useState('Enjoyed your visit? Tell others on Google — it takes 30 seconds.');
  const cardRef = useRef<HTMLDivElement>(null);

  const result = reviewLink(input);
  const link = result?.link ?? '';
  const cardSvg = useQrSvg(link);

  return (
    <ToolFrame>
      <div className="grid gap-4 @3xl:grid-cols-[minmax(0,1fr)_auto]">
        <Panel title="Your Google Business Profile">
          <div className="grid gap-3">
            <Field
              label="Place ID or review link"
              hint={
                <>
                  Find your Place ID with{' '}
                  <a className="ui-link" href="https://developers.google.com/maps/documentation/places/web-service/place-id" target="_blank" rel="noopener noreferrer">
                    Google’s Place ID Finder
                  </a>
                  , or paste the review link from your Business Profile (Ask for reviews → Share).
                </>
              }
            >
              <input className="ui-input font-mono" value={input} onChange={(e) => setInput(e.target.value)} spellCheck={false} aria-invalid={(Boolean(input) && !result) || undefined} />
            </Field>
            {input && !result && <p className="text-[0.75rem] ui-bad">That isn’t a Place ID or a Google review link. Place IDs usually start with “ChIJ”.</p>}
            <Field label="Business name (for the printed card)">
              <input className="ui-input" value={business} onChange={(e) => setBusiness(e.target.value)} />
            </Field>
            <Field label="Message on the card">
              <input className="ui-input" value={ask} onChange={(e) => setAsk(e.target.value)} />
            </Field>
            {link && (
              <div className="rounded-[0.7rem] border border-line bg-bg p-3">
                <p className="text-[0.7rem] font-semibold text-fg-3">Direct review link</p>
                <p className="mt-1 break-all font-mono text-[0.75rem]">{link}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <CopyButton text={link} label="Copy link" />
                  <a className="ui-btn ui-btn-ghost" href={link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={14} aria-hidden="true" /> Test it
                  </a>
                  <button type="button" className="ui-btn ui-btn-ghost" disabled={!cardSvg} onClick={() => printNode(cardRef.current, 'sheet')}>
                    <Printer size={14} aria-hidden="true" /> Print review card
                  </button>
                </div>
              </div>
            )}
            <p className="text-[0.7rem] text-fg-3">The sample is the Place ID from Google’s documentation — replace it with your own and test the link before printing.</p>
          </div>
        </Panel>
        <Panel className="flex items-center justify-center">
          <QrBlock value={link} filename="google-review-qr" caption={link ? `Review ${business || 'us'} on Google` : undefined} />
        </Panel>
      </div>

      <div className="hidden">
        <div ref={cardRef} className="tool-print-sheet mx-auto flex w-[120mm] flex-col items-center gap-[4mm] rounded-[5mm] border border-[#d4d4d8] bg-white p-[9mm] text-center text-[#0e0e12]">
          <p className="flex gap-[1.5mm] text-[#f59e0b]" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={22} fill="currentColor" strokeWidth={0} />
            ))}
          </p>
          <p className="text-[7mm] font-[800] leading-tight">{business || 'Review us on Google'}</p>
          <p className="text-[4.2mm] text-[#4a4a52]">{ask}</p>
          <div className="size-[60mm] [&>svg]:size-full" dangerouslySetInnerHTML={{ __html: cardSvg ?? '' }} />
          <p className="text-[3.6mm] font-semibold text-[#4a4a52]">Scan with your phone camera to leave a Google review</p>
        </div>
      </div>
    </ToolFrame>
  );
}
