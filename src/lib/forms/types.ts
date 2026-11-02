export type FormKind = 'contact' | 'service' | 'creator' | 'career';

/** Result of one delivery channel: sent, not configured, or tried and failed. */
export type Delivery = 'sent' | 'off' | 'failed';

export interface FormState {
  status: 'idle' | 'error';
  message?: string;
  /** First error message per field name */
  errors?: Record<string, string>;
}

export const initialFormState: FormState = { status: 'idle' };
