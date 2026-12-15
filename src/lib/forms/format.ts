/**
 * Field labels and formatting shared by the form notifications — email (D-060) and Discord (D-062) —
 * so both always show the same fields, in the same order, with the same wording.
 */
import 'server-only';
import { inquiryTypes } from './options';
import type { FormKind } from './types';

export type Payload = Record<string, unknown>;

/** Field labels in the order they are shown. Fields not listed here are left out. */
const LABELS: Record<string, string> = {
  name: 'Name',
  fullName: 'Name',
  email: 'Email',
  phone: 'Phone / WhatsApp',
  company: 'Company',
  location: 'Location',
  inquiryType: 'About',
  service: 'Service',
  solution: 'Came from solution',
  budget: 'Budget',
  timeline: 'Timeline',
  creatorName: 'Creator name',
  primaryPlatform: 'Main platform',
  channelUrl: 'Channel',
  followersRange: 'Audience size',
  monthlyViews: 'Monthly views',
  contentType: 'Content type',
  secondaryPlatforms: 'Other platforms',
  instagramHandle: 'Instagram',
  title: 'Role',
  skills: 'Skills',
  experience: 'Experience',
  availability: 'Availability',
  hourlyRate: 'Hourly rate',
  portfolio: 'Portfolio',
  portfolioUrl: 'Portfolio',
  linkedIn: 'LinkedIn',
  github: 'GitHub',
  resume: 'Résumé',
  message: 'Message',
  description: 'Project description',
  additionalRequirements: 'Additional requirements',
  bio: 'About the channel',
  collaborationInterest: 'Collaboration interest',
  coverLetter: 'Cover letter',
  ageConfirm: 'Age confirmed',
  consent: 'Consent',
  page: 'Sent from',
  timestamp: 'Received',
};

/** Free-text fields, shown as paragraphs rather than label/value rows. */
export const LONG = new Set(['message', 'description', 'additionalRequirements', 'bio', 'collaborationInterest', 'coverLetter']);

const KIND_LABEL: Record<FormKind, string> = {
  contact: 'Contact message',
  service: 'Project enquiry',
  creator: 'Creator application',
  career: 'Career application',
};

export const text = (v: unknown) => (Array.isArray(v) ? v.join(', ') : typeof v === 'string' ? v : v == null ? '' : String(v));
const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim();
export const isUrl = (v: string) => /^https?:\/\//i.test(v);

function displayValue(key: string, raw: unknown): string {
  const v = text(raw).trim();
  if (key === 'consent') return raw === true || v === 'true' ? 'Agreed to privacy policy' : '';
  if (key === 'ageConfirm') return raw === true || v === 'true' ? '18 or older' : '';
  if (key === 'inquiryType') return inquiryTypes.find((i) => i.value === v)?.label ?? v;
  if (key === 'timestamp') {
    const d = new Date(v);
    if (Number.isNaN(d.getTime())) return v;
    return `${d.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })} IST`;
  }
  return v;
}

/** The filled-in fields, labelled and in display order. */
export function rows(payload: Payload) {
  return Object.keys(LABELS)
    .filter((key) => key in payload)
    .map((key) => ({ key, label: LABELS[key]!, value: displayValue(key, payload[key]) }))
    .filter((r) => r.value !== '');
}

/** One line naming the form, the person and what they want, e.g. "Project enquiry: Asha — Mobile Apps". */
export function subject(kind: FormKind, p: Payload): string {
  const who = oneLine(text(p.fullName ?? p.name));
  const what =
    kind === 'contact'
      ? displayValue('inquiryType', p.inquiryType)
      : kind === 'service'
        ? text(p.service)
        : kind === 'creator'
          ? `${text(p.creatorName)} · ${text(p.primaryPlatform)}`
          : text(p.title);
  return oneLine(`${KIND_LABEL[kind]}: ${who}${what ? ` — ${what}` : ''}`).slice(0, 150);
}

/** wa.me needs the country code; a 10-digit number without one is taken as Indian. */
export function whatsApp(value: string): string | null {
  const digits = value.replace(/\D/g, '');
  const full = value.trim().startsWith('+') ? digits : digits.length === 10 ? `91${digits}` : digits;
  return full.length >= 10 ? `https://wa.me/${full}` : null;
}
