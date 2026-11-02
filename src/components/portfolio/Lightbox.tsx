'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface LightboxProps {
  open: boolean;
  onClose: () => void;
  label: string;
  /** CSS max-width of the dialog, e.g. "min(92vw, 960px)" */
  maxWidth: string;
  children: ReactNode;
}

/**
 * Native <dialog> lightbox (focus trap, Esc and backdrop click for free).
 * Its content is only mounted while open, so iframes and large images load on demand.
 */
export function Lightbox({ open, onClose, label, maxWidth, children }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="video-dialog"
      style={{ maxWidth }}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) ref.current?.close();
      }}
      aria-label={label}
    >
      <div className="relative">
        {open && children}
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label="Close"
          className="absolute -right-3 -top-3 inline-flex size-10 items-center justify-center rounded-full bg-white text-black shadow-lg"
        >
          <X size={18} />
        </button>
      </div>
    </dialog>
  );
}
