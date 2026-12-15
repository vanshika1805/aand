/**
 * POST /api/store/confirm (D-089) — called by the browser after Razorpay Checkout succeeds.
 * Verifies the payment signature, then re-reads the order from Razorpay so the recorded email, videos and
 * amount come from the server's own `notes` (tamper-proof), and notifies the team + confirms to the buyer.
 */
import { z } from 'zod';
import { getProduct, PRICE_INR } from '@/content/store';
import { fetchRazorpayOrder, verifyPaymentSignature } from '@/lib/store/razorpay';
import { recordOrder, type OrderItem } from '@/lib/store/order';

const schema = z.object({
  razorpay_order_id: z.string().max(80),
  razorpay_payment_id: z.string().max(80),
  razorpay_signature: z.string().max(256),
});

function fail(message: string, status = 400) {
  return Response.json({ error: message }, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request: Request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') return fail('Not allowed.', 403);

  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return fail('Invalid payment confirmation.');
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = parsed.data;

  if (!verifyPaymentSignature(razorpay_order_id, razorpay_payment_id, razorpay_signature)) {
    return fail('Payment could not be verified.', 400);
  }

  const order = await fetchRazorpayOrder(razorpay_order_id);
  if (!order) return fail('Payment verified, but the order could not be read. We will reach out by email.', 502);

  const email = order.notes?.email ?? '';
  const items: OrderItem[] = (order.notes?.slugs ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((slug) => ({ slug, title: getProduct(slug)?.title ?? slug }));

  if (!email || items.length === 0) return fail('Payment verified, but order details were missing.', 502);

  const delivered = await recordOrder({
    orderId: razorpay_order_id,
    paymentId: razorpay_payment_id,
    email,
    items,
    amountInr: items.length * PRICE_INR,
  });

  // Payment is real either way; tell the buyer it worked and note if team delivery needs a manual nudge.
  return Response.json({ ok: true, delivered, count: items.length }, { headers: { 'Cache-Control': 'no-store' } });
}
