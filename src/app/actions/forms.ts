'use server';

/**
 * Server Actions for all four forms (decision D-008).
 * Flow: bot checks → rate limit → Zod validation → Google Apps Script + email (D-060) + Discord (D-062) → /thank-you.
 * The payload keeps the old field names so existing Google Sheets keep working.
 */
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { site } from '@/content/site';
import { getService } from '@/content/services';
import { getEntry } from '@/content/solutions';
import { careerSchema, contactSchema, creatorSchema, projectSchema } from '@/lib/forms/schemas';
import { checkRateLimit } from '@/lib/forms/rate-limit';
import { emailSubmission } from '@/lib/forms/email';
import { discordSubmission } from '@/lib/forms/discord';
import type { Delivery, FormKind, FormState } from '@/lib/forms/types';

const ENDPOINT_ENV: Record<FormKind, string> = {
  contact: 'GOOGLE_SCRIPT_CONTACT_URL',
  service: 'GOOGLE_SCRIPT_SERVICE_URL',
  creator: 'GOOGLE_SCRIPT_CREATOR_URL',
  career: 'GOOGLE_SCRIPT_CAREER_URL',
};

type Raw = Record<string, string | string[]>;

function readForm(formData: FormData, arrays: string[] = []): Raw {
  const out: Raw = {};
  for (const key of arrays) out[key] = [];
  for (const [key, value] of formData.entries()) {
    if (key.startsWith('$ACTION') || typeof value !== 'string') continue;
    if (arrays.includes(key)) (out[key] as string[]).push(value);
    else out[key] = value;
  }
  return out;
}

/** Honeypot field filled, or the form was submitted faster than a human could. */
function looksLikeBot(raw: Raw): boolean {
  if (typeof raw.website_url === 'string' && raw.website_url.trim() !== '') return true;
  const started = Number(raw.started_at);
  return Number.isFinite(started) && started > 0 && Date.now() - started < 2500;
}

async function clientInfo() {
  const h = await headers();
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown';
  return { ip, referer: h.get('referer') ?? '' };
}

function firstErrors(error: z.ZodError): Record<string, string> {
  const fieldErrors = z.flattenError(error).fieldErrors as Record<string, string[] | undefined>;
  const out: Record<string, string> = {};
  for (const [key, messages] of Object.entries(fieldErrors)) {
    if (messages?.[0]) out[key] = messages[0];
  }
  return out;
}

async function toSheet(kind: FormKind, payload: Record<string, unknown>): Promise<Delivery> {
  const endpoint = process.env[ENDPOINT_ENV[kind]];
  if (!endpoint) return 'off';
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
      redirect: 'follow',
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) console.error(`[forms] ${kind} sheet delivery failed with HTTP ${res.status}`);
    return res.ok ? 'sent' : 'failed';
  } catch (err) {
    console.error(`[forms] ${kind} sheet delivery error`, err);
    return 'failed';
  }
}

/** Google Sheet, email and Discord in parallel; the lead is safe if any one of them received it. */
async function deliver(kind: FormKind, payload: Record<string, unknown>): Promise<boolean> {
  const results = await Promise.all([
    toSheet(kind, payload),
    emailSubmission(kind, payload),
    discordSubmission(kind, payload),
  ]);
  if (results.includes('sent')) return true;
  if (results.every((r) => r === 'off')) {
    if (process.env.NODE_ENV !== 'production') {
      console.info(`[forms] no delivery configured — development mode, payload:`, payload);
      return true;
    }
    console.error(
      `[forms] none of ${ENDPOINT_ENV[kind]}, RESEND_API_KEY or DISCORD_WEBHOOK_URL is set — submission could not be delivered.`,
    );
  }
  return false;
}

async function handle<S extends z.ZodType>(
  kind: FormKind,
  schema: S,
  raw: Raw,
  toPayload: (data: z.infer<S>) => Record<string, unknown>,
): Promise<FormState> {
  if (looksLikeBot(raw)) redirect(`/thank-you?type=${kind}`);

  const { ip, referer } = await clientInfo();
  if (!(await checkRateLimit(`${kind}:${ip}`))) {
    return {
      status: 'error',
      message: `Too many submissions in a short time. Please try again in a few minutes, or WhatsApp us on ${site.phone}.`,
    };
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return { status: 'error', message: 'Please check the highlighted fields.', errors: firstErrors(parsed.error) };
  }

  const delivered = await deliver(kind, {
    ...toPayload(parsed.data),
    formType: kind,
    timestamp: new Date().toISOString(),
    source: 'website',
    page: referer,
  });

  if (!delivered) {
    return {
      status: 'error',
      message: `We couldn’t send this right now. Please try again, or reach us on WhatsApp (${site.phone}) or at ${site.email}.`,
    };
  }

  redirect(`/thank-you?type=${kind}`);
}

// ─── Public actions ───────────────────────────────────────────────────────
export async function submitContact(_prev: FormState, formData: FormData): Promise<FormState> {
  return handle('contact', contactSchema, readForm(formData), (d) => ({ ...d, priority: 'normal' }));
}

export async function submitProject(_prev: FormState, formData: FormData): Promise<FormState> {
  return handle('service', projectSchema, readForm(formData), (d) => ({
    ...d,
    service: d.service === 'not-sure' ? 'Not sure yet' : (getService(d.service)?.name ?? d.service),
    serviceSlug: d.service,
    solution: d.solution ? (getEntry(d.solution)?.name ?? d.solution) : '',
  }));
}

export async function submitCreator(_prev: FormState, formData: FormData): Promise<FormState> {
  return handle('creator', creatorSchema, readForm(formData, ['secondaryPlatforms']), (d) => ({
    ...d,
    // keys the old sheet expected
    youtubeChannel: d.primaryPlatform === 'YouTube' ? d.channelUrl : '',
    website: d.channelUrl,
  }));
}

export async function submitCareer(_prev: FormState, formData: FormData): Promise<FormState> {
  return handle('career', careerSchema, readForm(formData, ['skills']), (d) => ({ ...d, references: '' }));
}
