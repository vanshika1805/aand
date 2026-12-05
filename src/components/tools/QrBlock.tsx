'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download } from 'lucide-react';
import { cx } from '@/lib/utils';
import { downloadDataUrl, downloadText } from './kit';

/** QR as an SVG string for `value`; null while drawing or when `value` is empty. Never shows a stale code. */
export function useQrSvg(value: string, margin = 1): string | null {
  const [qr, setQr] = useState<{ value: string; svg: string } | null>(null);
  useEffect(() => {
    if (!value) return;
    let alive = true;
    QRCode.toString(value, { type: 'svg', margin, errorCorrectionLevel: 'M', color: { dark: '#0e0e12', light: '#ffffff' } })
      .then((svg) => alive && setQr({ value, svg }))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [value, margin]);
  return qr && qr.value === value ? qr.svg : null;
}

/** A QR code drawn in the browser (the `qrcode` library), with PNG and SVG downloads. */
export function QrBlock({
  value,
  filename,
  className,
  size = 220,
  caption,
}: {
  value: string;
  filename: string;
  className?: string;
  size?: number;
  caption?: string;
}) {
  const svg = useQrSvg(value);

  const png = async () => {
    const url = await QRCode.toDataURL(value, { margin: 2, width: 1024, errorCorrectionLevel: 'M' });
    downloadDataUrl(`${filename}.png`, url);
  };

  return (
    <figure className={cx('flex flex-col items-center gap-3', className)}>
      <div className="grid place-items-center rounded-[0.85rem] bg-white p-3 ring-1 ring-line" style={{ width: size, height: size }}>
        {svg ? (
          <div className="size-full [&>svg]:size-full" role="img" aria-label={caption ?? 'QR code'} dangerouslySetInnerHTML={{ __html: svg }} />
        ) : (
          <span className="text-center text-[0.75rem] text-fg-3">{value ? 'Drawing…' : 'Fill in the details to make the QR code'}</span>
        )}
      </div>
      {caption && <figcaption className="max-w-[16rem] text-center text-[0.72rem] text-fg-3">{caption}</figcaption>}
      <div className="flex flex-wrap justify-center gap-2">
        <button type="button" className="ui-btn" disabled={!svg} onClick={png}>
          <Download size={14} aria-hidden="true" /> PNG
        </button>
        <button type="button" className="ui-btn ui-btn-ghost" disabled={!svg} onClick={() => svg && downloadText(`${filename}.svg`, svg, 'image/svg+xml')}>
          <Download size={14} aria-hidden="true" /> SVG
        </button>
      </div>
    </figure>
  );
}
