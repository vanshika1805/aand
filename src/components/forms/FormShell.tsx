'use client';

import { createContext, startTransition, useActionState, useContext, useEffect, useRef, type ReactNode } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { initialFormState, type FormState } from '@/lib/forms/types';
import { cx } from '@/lib/utils';

const ErrorsContext = createContext<Record<string, string>>({});

export function useFieldError(name: string): string | undefined {
  return useContext(ErrorsContext)[name];
}

interface FormShellProps {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  children: ReactNode;
  submitLabel: string;
  note?: ReactNode;
  className?: string;
}

/**
 * Shared form wrapper:
 * - Server Action via useActionState; works without JavaScript too (progressive enhancement).
 * - With JS, submits through startTransition so React does not reset the fields on an error.
 * - Honeypot + start-time fields for silent bot filtering (checked on the server).
 * - Focuses the first invalid field and announces the error message.
 */
export function FormShell({ action, children, submitLabel, note, className }: FormShellProps) {
  const [state, formAction, pending] = useActionState(action, initialFormState);
  const formRef = useRef<HTMLFormElement>(null);
  const startedRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    if (state.status !== 'error') return;
    const first = state.errors ? Object.keys(state.errors)[0] : undefined;
    const target = first ? formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`) : null;
    target?.focus();
  }, [state]);

  return (
    <ErrorsContext.Provider value={state.errors ?? {}}>
      <form
        ref={formRef}
        action={formAction}
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          startTransition(() => formAction(data));
        }}
        className={cx('grid gap-7', className)}
      >
        {/* Bot traps — humans never see or fill these */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Leave this field empty
            <input type="text" name="website_url" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <input ref={startedRef} type="hidden" name="started_at" defaultValue="" />

        {children}

        {state.status === 'error' && state.message && (
          <p role="alert" className="rounded-[var(--radius-sm)] border border-[#ff6b6b]/50 bg-[#ff6b6b]/10 px-4 py-3 text-sm">
            {state.message}
          </p>
        )}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {note && <p className="text-sm text-fg-3">{note}</p>}
          <button type="submit" disabled={pending} className="btn btn-primary shrink-0 disabled:opacity-70">
            <span>{pending ? 'Sending…' : submitLabel}</span>
            <span className="btn-arrow" aria-hidden="true">
              {pending ? <Loader2 size={18} className="animate-spin" /> : <ArrowRight size={18} />}
            </span>
          </button>
        </div>
      </form>
    </ErrorsContext.Provider>
  );
}
