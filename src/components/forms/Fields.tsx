'use client';

import { forwardRef, type ReactNode } from 'react';
import { useFieldError } from './FormShell';
import { cx } from '@/lib/utils';

type Option = string | { value: string; label: string };
const norm = (o: Option) => (typeof o === 'string' ? { value: o, label: o } : o);

function Label({ htmlFor, children, required }: { htmlFor?: string; children: ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="field-label">
      {children}
      {required && (
        <span className="text-accent-text" aria-hidden="true">
          {' '}
          *
        </span>
      )}
    </label>
  );
}

function Help({ id, error, hint }: { id: string; error?: string; hint?: ReactNode }) {
  if (error)
    return (
      <p id={`${id}-err`} className="field-error">
        {error}
      </p>
    );
  if (hint)
    return (
      <p id={`${id}-hint`} className="text-sm text-fg-3">
        {hint}
      </p>
    );
  return null;
}

interface FieldProps {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'url';
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  hint?: ReactNode;
  className?: string;
}

export function Field({ name, label, type = 'text', required, placeholder, autoComplete, hint, className }: FieldProps) {
  const error = useFieldError(name);
  const id = `f-${name}`;
  return (
    <div className={cx('field', className)}>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={type === 'tel' ? 'tel' : type === 'email' ? 'email' : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
        className="field-input"
      />
      <Help id={id} error={error} hint={hint} />
    </div>
  );
}

export function TextArea({
  name,
  label,
  required,
  placeholder,
  hint,
  rows = 5,
  className,
}: Omit<FieldProps, 'type' | 'autoComplete'> & { rows?: number }) {
  const error = useFieldError(name);
  const id = `f-${name}`;
  return (
    <div className={cx('field', className)}>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        required={required}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
        className="field-input"
      />
      <Help id={id} error={error} hint={hint} />
    </div>
  );
}

export const SelectField = forwardRef<
  HTMLSelectElement,
  {
    name: string;
    label: string;
    options: Option[];
    groups?: { label: string; options: Option[] }[];
    required?: boolean;
    placeholder?: string;
    hint?: ReactNode;
    className?: string;
  }
>(function SelectField({ name, label, options, groups, required, placeholder = 'Choose one', hint, className }, ref) {
  const error = useFieldError(name);
  const id = `f-${name}`;
  return (
    <div className={cx('field', className)}>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <select
        ref={ref}
        id={id}
        name={name}
        required={required}
        defaultValue=""
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
        className="field-input"
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {groups
          ? groups.map((g) => (
              <optgroup key={g.label} label={g.label}>
                {g.options.map(norm).map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </optgroup>
            ))
          : null}
        {options.map(norm).map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <Help id={id} error={error} hint={hint} />
    </div>
  );
});

/**
 * A single required tick-box, used for the privacy-policy consent and the 18+ confirmation (DPDP/GDPR).
 * An unchecked box is left out of the submission, so the server-side schema reports the error, which is
 * shown here and focused like any other field.
 */
export function Checkbox({
  name,
  required,
  children,
  className,
}: {
  name: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  const error = useFieldError(name);
  const id = `f-${name}`;
  return (
    <div className={cx('field', className)}>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-fg-2">
        <input
          id={id}
          name={name}
          type="checkbox"
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-err` : undefined}
          className="mt-0.5 size-4 shrink-0"
        />
        <span>
          {children}
          {required && (
            <span className="text-accent-text" aria-hidden="true">
              {' '}
              *
            </span>
          )}
        </span>
      </label>
      {error && (
        <p id={`${id}-err`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

/** Radio (single) or checkbox (multiple) choices rendered as selectable chips. */
export function ChoiceGroup({
  name,
  label,
  options,
  multiple = false,
  required,
  defaultValue,
  hint,
  className,
}: {
  name: string;
  label: string;
  options: Option[];
  multiple?: boolean;
  required?: boolean;
  defaultValue?: string;
  hint?: ReactNode;
  className?: string;
}) {
  const error = useFieldError(name);
  const id = `f-${name}`;
  return (
    <fieldset
      className={cx('field', className)}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
    >
      <legend className="field-label mb-3">
        {label}
        {required && (
          <span className="text-accent-text" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map(norm).map((o) => (
          <label key={o.value} className="choice">
            <input type={multiple ? 'checkbox' : 'radio'} name={name} value={o.value} defaultChecked={defaultValue === o.value} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
      <Help id={id} error={error} hint={hint} />
    </fieldset>
  );
}
