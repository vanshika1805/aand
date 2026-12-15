/**
 * POST /api/store/checkout (D-089) — creates a Razorpay order for the chosen videos.
 * The price is computed on the server from the slugs (never trusted from the client), and the buyer's email
 * and slugs are stored in the order's `notes` so the confirm step can trust them. Returns what the browser
 * needs to open Razorpay Checkout. Cross-site calls are refused.
 */
import { z } from 'zod';
import { site } from '@/content/site';
import { getProduct, MAX_CART, PRICE_PAISE } from '@/content/store';
import { createRazorpayOrder, paymentsConfigured } from '@/lib/store/razorpay';
import { checkRateLimit } from '@/lib/forms/rate-limit';
import { clientIp } from '@/lib/tool-rate-limit';

const schema = z.object({
  email: z.string().trim().email().max(254),
  slugs: z.array(z.string().max(80)).min(1).max(MAX_CART),
  // DPDP consent + 18+ confirmation, also enforced in the browser (Storefront).
  consent: z.literal(true),
});

function fail(message: string, status = 400) {
  return Response.json({ error: message }, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request: Request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') return fail('Not allowed.', 403);
  if (!paymentsConfigured()) return fail('Online payment is not available right now. Please email us to order.', 503);

  if (!(await checkRateLimit(`store:${clientIp(request)}`))) {
    return fail('Too many attempts. Please wait a few minutes and try again.', 429);
  }

  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return fail('Please enter a valid email and pick at least one video.');

  // De-duplicate and keep only real products, so the price always matches the catalogue.
  const slugs = [...new Set(parsed.data.slugs)].filter((s) => getProduct(s));
  if (slugs.length === 0) return fail('Those videos could not be found. Please refresh and try again.');

  const amountPaise = slugs.length * PRICE_PAISE;
  const order = await createRazorpayOrder({
    amountPaise,
    receipt: `store_${Date.now()}`,
    notes: { email: parsed.data.email, slugs: slugs.join(','), count: String(slugs.length) },
  });
  if (!order) return fail('Could not start the payment. Please try again in a moment.', 502);

  return Response.json(
    {
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: order.keyId,
      name: site.name,
      description: `${slugs.length} ready-to-upload video${slugs.length > 1 ? 's' : ''}`,
      email: parsed.data.email,
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
