'use client';

import { useEffect, useRef, useState } from 'react';
import JsBarcode from 'jsbarcode';
import { Download, Printer } from 'lucide-react';
import { Field, NumberInput, Panel, ToolFrame, downloadDataUrl, downloadText, num, printNode, svgToPng } from '../kit';

/** Barcodes (D-081): drawn in the browser with JsBarcode. EAN/UPC check digits are computed here and shown. */

const FORMATS = [
  { value: 'EAN13', label: 'EAN-13 (retail, worldwide)', digits: 12, sample: '890123456789' },
  { value: 'UPC', label: 'UPC-A (retail, US & Canada)', digits: 11, sample: '03600029145' },
  { value: 'EAN8', label: 'EAN-8 (small packs)', digits: 7, sample: '9638507' },
  { value: 'CODE128', label: 'Code 128 (stock, shelves, shipping)', digits: 0, sample: 'SKU-AAN-0042' },
  { value: 'CODE39', label: 'Code 39 (older scanners)', digits: 0, sample: 'BIN-A12' },
] as const;
type Format = (typeof FORMATS)[number]['value'];

/** GS1 check digit: weights 3 and 1 from the right, (10 − sum mod 10) mod 10. */
export function gs1Check(body: string): number {
  let sum = 0;
  for (let i = 0; i < body.length; i++) {
    const d = Number(body[body.length - 1 - i]);
    sum += d * (i % 2 === 0 ? 3 : 1);
  }
  return (10 - (sum % 10)) % 10;
}

function normalise(format: Format, raw: string): { value: string; note?: string; error?: string } {
  const v = raw.trim();
  const f = FORMATS.find((x) => x.value === format)!;
  if (f.digits) {
    const d = v.replace(/\s/g, '');
    if (!new RegExp(`^\\d{${f.digits},${f.digits + 1}}$`).test(d)) return { value: '', error: `Enter ${f.digits} digits (the check digit is added for you).` };
    const body = d.slice(0, f.digits);
    const check = gs1Check(body);
    const full = `${body}${check}`;
    if (d.length === f.digits + 1 && d !== full) return { value: full, note: `Check digit corrected from ${d.at(-1)} to ${check}.` };
    return { value: full, note: d.length === f.digits ? `Check digit ${check} added.` : undefined };
  }
  if (format === 'CODE39') {
    const u = v.toUpperCase();
    if (!/^[0-9A-Z \-.$/+%]{1,43}$/.test(u)) return { value: '', error: 'Code 39 allows A–Z, 0–9, space and - . $ / + % (up to 43).' };
    return { value: u };
  }
  if (!/^[\x20-\x7E]{1,80}$/.test(v)) return { value: '', error: 'Use 1–80 letters, numbers or symbols (no accents).' };
  return { value: v };
}

export default function BarcodeGenerator() {
  const [format, setFormat] = useState<Format>('EAN13');
  const [input, setInput] = useState<string>(FORMATS[0].sample);
  const [height, setHeight] = useState('80');
  const [width, setWidth] = useState('2');
  const [showText, setShowText] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

  const n = normalise(format, input);

  useEffect(() => {
    if (!svgRef.current || !n.value) return;
    try {
      JsBarcode(svgRef.current, n.value, {
        format,
        height: Math.min(200, Math.max(20, num(height))),
        width: Math.min(4, Math.max(1, num(width))),
        displayValue: showText,
        margin: 12,
        fontSize: 18,
        background: '#ffffff',
        lineColor: '#000000',
      });
    } catch {
      /* invalid input is caught by normalise(); nothing to draw */
    }
  }, [n.value, format, height, width, showText]);

  const fileBase = `barcode-${format.toLowerCase()}-${n.value.replace(/[^\w-]/g, '')}`;
  const svgText = () => (svgRef.current ? new XMLSerializer().serializeToString(svgRef.current) : '');

  const printSheet = () => {
    if (!svgRef.current) return;
    const sheet = document.createElement('div');
    sheet.className = 'tool-label-sheet';
    for (let i = 0; i < 40; i++) {
      const cell = document.createElement('div');
      cell.appendChild(svgRef.current.cloneNode(true));
      sheet.appendChild(cell);
    }
    printNode(sheet, 'sheet');
  };

  return (
    <ToolFrame>
      <div className="grid gap-4 @3xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Panel title="Barcode">
          <div className="grid gap-3">
            <Field label="Type">
              <select
                className="ui-input"
                value={format}
                onChange={(e) => {
                  const f = e.target.value as Format;
                  setFormat(f);
                  setInput(FORMATS.find((x) => x.value === f)!.sample);
                }}
              >
                {FORMATS.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Number or text" hint={n.error ?? n.note}>
              <input className="ui-input font-mono" value={input} onChange={(e) => setInput(e.target.value)} aria-invalid={Boolean(n.error) || undefined} spellCheck={false} />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Bar height">
                <NumberInput value={height} onChange={setHeight} suffix="px" />
              </Field>
              <Field label="Bar width">
                <NumberInput value={width} onChange={setWidth} suffix="× " />
              </Field>
            </div>
            <label className="flex items-center gap-2 text-[0.78rem] text-fg-2">
              <input type="checkbox" checked={showText} onChange={(e) => setShowText(e.target.checked)} className="size-4 accent-[var(--brand-ink)]" />
              Show the number under the bars
            </label>
            {(format === 'EAN13' || format === 'UPC' || format === 'EAN8') && (
              <p className="rounded-[0.6rem] bg-bg p-2.5 text-[0.7rem] text-fg-2">Selling through shops or marketplaces? EAN and UPC numbers must be licensed from GS1. For your own stock labels, use Code 128.</p>
            )}
          </div>
        </Panel>
        <Panel title="Preview">
          <div className="grid min-h-[12rem] place-items-center overflow-x-auto rounded-[0.7rem] bg-white p-4 ring-1 ring-line">
            {n.value ? <svg ref={svgRef} role="img" aria-label={`${format} barcode ${n.value}`} /> : <p className="text-[0.8rem] ui-bad">{n.error}</p>}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className="ui-btn" disabled={!n.value} onClick={async () => svgRef.current && downloadDataUrl(`${fileBase}.png`, await svgToPng(svgRef.current, 4))}>
              <Download size={14} aria-hidden="true" /> PNG
            </button>
            <button type="button" className="ui-btn ui-btn-ghost" disabled={!n.value} onClick={() => downloadText(`${fileBase}.svg`, svgText(), 'image/svg+xml')}>
              <Download size={14} aria-hidden="true" /> SVG
            </button>
            <button type="button" className="ui-btn ui-btn-ghost" disabled={!n.value} onClick={printSheet}>
              <Printer size={14} aria-hidden="true" /> Print A4 sheet (40 labels)
            </button>
          </div>
          <p className="mt-3 text-[0.7rem] text-fg-3">Test a printed barcode with a scanner or phone before printing many. Keep a blank margin on both sides.</p>
        </Panel>
      </div>
    </ToolFrame>
  );
}
