/**
 * Razorpay integration for the video store (D-089). Server-only: the key secret never reaches the browser.
 * Flow: checkout route creates an order → Razorpay Checkout collects payment in the browser → confirm route
 * verifies the signature and reads the order's `notes` (set here at creation, so the buyer can't tamper with
 * which videos or price were paid for).
 *
 * Get keys from Razorpay Dashboard → Settings → API Keys. Live payments need completed KYC; use test keys
 * (rzp_test_…) until then. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET (see .env.example).
 */
import 'server-only';
import crypto from 'node:crypto';

const API = 'https://api.razorpay.com/v1';

function creds() {
  const id = process.env.RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!id || !secret) return null;
  return { id, secret, basic: Buffer.from(`${id}:${secret}`).toString('base64') };
}

/** True when both keys are set, so the page can show the pay button instead of the email-order fallback. */
export function paymentsConfigured(): boolean {
  return Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
}

export interface CreatedOrder {
  id: string;
  amount: number;
  currency: string;
  /** The public key id, safe to send to the browser for Checkout. */
  keyId: string;
}

export async function createRazorpayOrder(input: {
  amountPaise: number;
  receipt: string;
  notes: Record<string, string>;
}): Promise<CreatedOrder | null> {
  const c = creds();
  if (!c) return null;
  try {
    const res = await fetch(`${API}/orders`, {
      method: 'POST',
      headers: { Authorization: `Basic ${c.basic}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: input.amountPaise,
        currency: 'INR',
        receipt: input.receipt,
        notes: input.notes,
        payment_capture: 1,
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) {
      console.error(`[store] Razorpay order create failed HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
      return null;
    }
    const data = (await res.json()) as { id: string; amount: number; currency: string };
    return { id: data.id, amount: data.amount, currency: data.currency, keyId: c.id };
  } catch (err) {
    console.error('[store] Razorpay order create error', err);
    return null;
  }
}

export interface FetchedOrder {
  id: string;
  amount: number;
  status: string;
  notes: Record<string, string>;
}

/** Read the order back from Razorpay so the confirm route trusts the server's own `notes`, not the client. */
export async function fetchRazorpayOrder(orderId: string): Promise<FetchedOrder | null> {
  const c = creds();
  if (!c) return null;
  try {
    const res = await fetch(`${API}/orders/${encodeURIComponent(orderId)}`, {
      headers: { Authorization: `Basic ${c.basic}` },
      cache: 'no-store',
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) return null;
    return (await res.json()) as FetchedOrder;
  } catch (err) {
    console.error('[store] Razorpay order fetch error', err);
    return null;
  }
}

/** Verify the HMAC-SHA256 signature Checkout returns, proving the payment is genuine. */
export function verifyPaymentSignature(orderId: string, paymentId: string, signature: string): boolean {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret || !orderId || !paymentId || !signature) return false;
  const expected = crypto.createHmac('sha256', secret).update(`${orderId}|${paymentId}`).digest('hex');
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
