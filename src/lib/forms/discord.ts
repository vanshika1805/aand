/**
 * Posts a copy of every form submission to the team's Discord channel (decision D-062).
 * Active when DISCORD_WEBHOOK_URL is set. Mentions are switched off and visitor text is Markdown-escaped,
 * so nothing typed into a form can ping the channel, add links or change the formatting.
 */
import 'server-only';
import { site } from '@/content/site';
import { LONG, isUrl, rows, subject, whatsApp, type Payload } from './format';
import type { Delivery, FormKind } from './types';

/** Embed stripe colour per form. */
const COLOUR: Record<FormKind, number> = { contact: 0x4338ca, service: 0x00aeef, creator: 0xe1306c, career: 0x16a34a };

/** Discord limits: description 4,096, field value 1,024, 25 fields, 6,000 characters per embed. */
const EMBED_BUDGET = 5800;
const cut = (s: string, max: number) => (s.length > max ? `${s.slice(0, Math.max(0, max - 1))}…` : s);
const md = (s: string) => s.replace(/([\\*_~`|>#<[\]()-])/g, '\\$1');

function fieldValue(key: string, value: string): string {
  if (key === 'phone') {
    const wa = whatsApp(value);
    return wa ? `${md(value)} · [WhatsApp](${wa})` : md(value);
  }
  return isUrl(value) ? value : md(value);
}

function embed(kind: FormKind, p: Payload) {
  const all = rows(p);
  const footer = `${site.name} · website form`;
  const fields = all
    .filter((r) => !LONG.has(r.key) && r.key !== 'timestamp')
    .slice(0, 25)
    .map((r) => ({
      name: r.label,
      value: cut(fieldValue(r.key, r.value), 1024),
      inline: r.value.length <= 40 && !isUrl(r.value),
    }));

  // Long answers go in the description, sharing whatever room the fields leave.
  const used = footer.length + fields.reduce((n, f) => n + f.name.length + f.value.length, 0);
  const long = all.filter((r) => LONG.has(r.key));
  const share = Math.floor(Math.min(4000, EMBED_BUDGET - used) / Math.max(1, long.length)) - 12;
  const description = long.map((r) => `**${r.label}**\n${cut(md(r.value), Math.max(80, share - r.label.length))}`).join('\n\n');

  const received = new Date(String(p.timestamp));
  return {
    color: COLOUR[kind],
    description: description || undefined,
    fields,
    footer: { text: footer },
    timestamp: Number.isNaN(received.getTime()) ? undefined : received.toISOString(),
  };
}

/** 'off' when no webhook is configured, so the caller can rely on the other channels. */
export async function discordSubmission(kind: FormKind, payload: Payload): Promise<Delivery> {
  const url = process.env.DISCORD_WEBHOOK_URL;
  if (!url) return 'off';
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: `**${md(subject(kind, payload))}**`,
        embeds: [embed(kind, payload)],
        allowed_mentions: { parse: [] },
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      console.error(`[forms] ${kind} Discord post failed with HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
      return 'failed';
    }
    return 'sent';
  } catch (err) {
    console.error(`[forms] ${kind} Discord post error`, err);
    return 'failed';
  }
}
