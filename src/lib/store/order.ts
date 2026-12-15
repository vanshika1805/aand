/**
 * Order delivery for the video store (D-089). Mirrors the forms pipeline (D-060/D-062) but self-contained:
 * once a payment is verified, the team is notified (email + Discord) AND the buyer gets a confirmation email
 * promising their video within 24–48 h. Reuses the same RESEND_API_KEY / DISCORD_WEBHOOK_URL / FORMS_EMAIL_*.
 * The team then emails the finished video by hand.
 */
import 'server-only';
import { site } from '@/content/site';
import { DELIVERY_PROMISE, formatINR } from '@/content/store';

const DEFAULT_FROM = `${site.name} Store <noreply@form.arcadealliancenetwork.com>`;
const DEFAULT_TO = 'formreply@arcadealliancenetwork.com';

export interface OrderItem {
  slug: string;
  title: string;
}

export interface OrderRecord {
  orderId: string;
  paymentId: string;
  email: string;
  items: OrderItem[];
  amountInr: number;
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function itemsHtml(items: OrderItem[]): string {
  return items
    .map(
      (it) =>
        `<tr><td style="padding:8px 16px;border-top:1px solid #ececf1">${esc(it.title)}</td><td style="padding:8px 16px;border-top:1px solid #ececf1;color:#6b6b7b;font-size:13px">${esc(it.slug)}</td></tr>`,
    )
    .join('');
}

function shell(title: string, intro: string, items: OrderItem[], footer: string, amountInr: number): string {
  return `<!doctype html><html><body style="margin:0;padding:24px;background:#f5f5f8;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#17171f;font-size:15px">
<table role="presentation" cellpadding="0" cellspacing="0" style="max-width:640px;width:100%;margin:0 auto;background:#fff;border:1px solid #e4e4ea;border-radius:12px;border-collapse:separate;overflow:hidden">
<tr><td style="padding:18px 16px;background:#17171f;color:#fff"><div style="font-size:12px;opacity:.7;letter-spacing:.06em;text-transform:uppercase">${esc(site.name)} · video store</div><div style="font-size:19px;font-weight:600;margin-top:4px">${esc(title)}</div></td></tr>
<tr><td style="padding:16px"><p style="margin:0 0 12px;line-height:1.55">${intro}</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse">${itemsHtml(items)}
<tr><td style="padding:10px 16px;border-top:2px solid #17171f;font-weight:700">Total</td><td style="padding:10px 16px;border-top:2px solid #17171f;font-weight:700">${esc(formatINR(amountInr))}</td></tr></table></td></tr>
<tr><td style="padding:14px 16px;border-top:1px solid #ececf1;font-size:12px;color:#6b6b7b">${footer}</td></tr>
</table></body></html>`;
}

async function sendEmail(to: string[], subject: string, html: string, text: string, replyTo?: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.FORMS_EMAIL_FROM || DEFAULT_FROM,
        to,
        reply_to: replyTo || undefined,
        subject,
        html,
        text,
        tags: [{ name: 'store', value: 'order' }],
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      console.error(`[store] email to ${to.join(',')} failed HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
      return false;
    }
    return true;
  } catch (err) {
    console.error('[store] email error', err);
    return false;
  }
}

async function notifyDiscord(order: OrderRecord): Promise<boolean> {
  const url = process.env.DISCORD_WEBHOOK_URL;
  if (!url) return false;
  const md = (s: string) => s.replace(/([\\*_~`|>#<[\]()-])/g, '\\$1');
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: `🛒 **New video order — ${formatINR(order.amountInr)}**`,
        embeds: [
          {
            color: 0x16a34a,
            fields: [
              { name: 'Buyer email', value: md(order.email), inline: false },
              { name: 'Videos', value: order.items.map((i) => `• ${md(i.title)} \`${i.slug}\``).join('\n').slice(0, 1024) },
              { name: 'Order', value: `\`${order.orderId}\``, inline: true },
              { name: 'Payment', value: `\`${order.paymentId}\``, inline: true },
            ],
            footer: { text: `${site.name} · video store` },
            timestamp: new Date().toISOString(),
          },
        ],
        allowed_mentions: { parse: [] },
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    });
    return res.ok;
  } catch (err) {
    console.error('[store] Discord error', err);
    return false;
  }
}

/**
 * Record a paid order: notify the team and confirm to the buyer. Returns true if the team was reached by at
 * least one channel (so the order can be fulfilled). The buyer email is best-effort and never blocks.
 */
export async function recordOrder(order: OrderRecord): Promise<boolean> {
  const teamTo = (process.env.FORMS_EMAIL_TO || DEFAULT_TO).split(',').map((s) => s.trim()).filter(Boolean);
  const itemsText = order.items.map((i) => `- ${i.title} (${i.slug})`).join('\n');

  const teamHtml = shell(
    `New order · ${order.items.length} video${order.items.length > 1 ? 's' : ''}`,
    `Paid by <strong>${esc(order.email)}</strong>. Send the finished video${order.items.length > 1 ? 's' : ''} to that address ${esc(DELIVERY_PROMISE)}.`,
    order.items,
    `Razorpay order ${esc(order.orderId)} · payment ${esc(order.paymentId)}. Reply to reach the buyer.`,
    order.amountInr,
  );
  const teamText = `New video order — ${formatINR(order.amountInr)}\n\nBuyer: ${order.email}\n\n${itemsText}\n\nOrder: ${order.orderId}\nPayment: ${order.paymentId}\nDeliver ${DELIVERY_PROMISE} to the buyer.\n`;

  const buyerHtml = shell(
    'Thank you! Your order is confirmed 🎬',
    `We’ve received your payment. Your ready-to-upload video${order.items.length > 1 ? 's' : ''} will arrive at this email <strong>${esc(DELIVERY_PROMISE)}</strong>. Just reply here if you need anything.`,
    order.items,
    `Order ${esc(order.orderId)} · ${esc(site.name)} · Need help? ${esc(site.email)}`,
    order.amountInr,
  );
  const buyerText = `Thank you! Your order is confirmed.\n\nYour video${order.items.length > 1 ? 's' : ''} will arrive at this email ${DELIVERY_PROMISE}.\n\n${itemsText}\n\nTotal: ${formatINR(order.amountInr)}\nOrder: ${order.orderId}\n\nNeed help? ${site.email}\n`;

  const [teamEmail, discord, buyerEmail] = await Promise.all([
    sendEmail(teamTo, `New video order — ${formatINR(order.amountInr)} — ${order.email}`, teamHtml, teamText, order.email),
    notifyDiscord(order),
    sendEmail([order.email], `Your ${site.name} order is confirmed 🎬`, buyerHtml, buyerText),
  ]);

  if (!teamEmail && !discord) {
    if (process.env.NODE_ENV !== 'production') {
      console.info('[store] no delivery channel configured — order (dev):', order);
      return true;
    }
    console.error('[store] order could not be delivered: set RESEND_API_KEY or DISCORD_WEBHOOK_URL');
    return false;
  }
  void buyerEmail;
  return true;
}
