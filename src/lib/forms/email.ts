/**
 * Emails every form submission to the team through Resend (decision D-060).
 * Active when RESEND_API_KEY is set; sender and inbox can be changed with
 * FORMS_EMAIL_FROM and FORMS_EMAIL_TO. Reply-To is the visitor, so "Reply" answers them.
 */
import 'server-only';
import { site } from '@/content/site';
import { LONG, isUrl, rows, subject, text, whatsApp, type Payload } from './format';
import type { Delivery, FormKind } from './types';

const DEFAULT_FROM = `${site.name} Forms <noreply@form.arcadealliancenetwork.com>`;
const DEFAULT_TO = 'formreply@arcadealliancenetwork.com';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function linkFor(key: string, value: string): string | null {
  if (key === 'email') return `mailto:${value}`;
  if (key === 'phone') {
    const digits = value.replace(/[^\d+]/g, '');
    return digits ? `tel:${digits}` : null;
  }
  return isUrl(value) ? value : null;
}

const A = (href: string, label: string) =>
  `<a href="${esc(href)}" style="color:#4338ca;word-break:break-all">${esc(label)}</a>`;

function html(kind: FormKind, p: Payload): string {
  const body = rows(p)
    .map(({ key, label, value }) => {
      const href = linkFor(key, value);
      const wa = key === 'phone' ? whatsApp(value) : null;
      const shown = (href ? A(href, value) : esc(value)) + (wa ? ` &nbsp;·&nbsp; ${A(wa, 'WhatsApp')}` : '');
      const cell = LONG.has(key)
        ? `<td colspan="2" style="padding:12px 16px;border-top:1px solid #ececf1"><div style="font-size:12px;color:#6b6b7b;margin-bottom:6px">${esc(label)}</div><div style="white-space:pre-wrap;line-height:1.55">${shown}</div></td>`
        : `<td style="padding:10px 16px;border-top:1px solid #ececf1;color:#6b6b7b;font-size:13px;width:34%;vertical-align:top">${esc(label)}</td><td style="padding:10px 16px;border-top:1px solid #ececf1;vertical-align:top">${shown}</td>`;
      return `<tr>${cell}</tr>`;
    })
    .join('');
  const replyTo = text(p.email);
  return `<!doctype html><html><body style="margin:0;padding:24px;background:#f5f5f8;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#17171f;font-size:15px">
<table role="presentation" cellpadding="0" cellspacing="0" style="max-width:640px;width:100%;margin:0 auto;background:#fff;border:1px solid #e4e4ea;border-radius:12px;border-collapse:separate;overflow:hidden">
<tr><td colspan="2" style="padding:18px 16px;background:#17171f;color:#fff"><div style="font-size:12px;opacity:.7;letter-spacing:.06em;text-transform:uppercase">${esc(site.name)} · website</div><div style="font-size:19px;font-weight:600;margin-top:4px">${esc(subject(kind, p))}</div></td></tr>
${body}
<tr><td colspan="2" style="padding:14px 16px;border-top:1px solid #ececf1;font-size:12px;color:#6b6b7b">Reply to this email to answer ${esc(replyTo || 'the sender')} directly.</td></tr>
</table></body></html>`;
}

function plain(kind: FormKind, p: Payload): string {
  const lines = rows(p).map(({ key, label, value }) => (LONG.has(key) ? `\n${label}:\n${value}\n` : `${label}: ${value}`));
  const all = `${subject(kind, p)}\n\n${lines.join('\n')}\n\nReply to this email to answer the sender directly.\n`;
  return all.replace(/\n{3,}/g, '\n\n');
}

/** 'off' when Resend is not configured, so the caller can fall back to the other channels. */
export async function emailSubmission(kind: FormKind, payload: Payload): Promise<Delivery> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return 'off';
  const replyTo = text(payload.email);
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.FORMS_EMAIL_FROM || DEFAULT_FROM,
        to: (process.env.FORMS_EMAIL_TO || DEFAULT_TO).split(',').map((s) => s.trim()).filter(Boolean),
        reply_to: replyTo || undefined,
        subject: subject(kind, payload),
        html: html(kind, payload),
        text: plain(kind, payload),
        tags: [{ name: 'form', value: kind }],
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      console.error(`[forms] ${kind} email failed with HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
      return 'failed';
    }
    return 'sent';
  } catch (err) {
    console.error(`[forms] ${kind} email error`, err);
    return 'failed';
  }
}
