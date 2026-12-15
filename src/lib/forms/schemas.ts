import { z } from 'zod';
import { services } from '@/content/services';
import {
  availabilityOptions,
  budgets,
  contentTypes,
  experienceLevels,
  followerRanges,
  hourlyRates,
  inquiryTypes,
  platforms,
  skills,
  timelines,
} from './options';

// ─── Building blocks ──────────────────────────────────────────────────────
const name = z
  .string()
  .trim()
  .min(2, 'Please enter your name')
  .max(100, 'That name is too long')
  // Any alphabet (Hindi, Tamil, Arabic…), spaces, dots, apostrophes and hyphens.
  .regex(/^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u, 'Please use letters only');

const email = z.string().trim().max(255).pipe(z.email('Please enter a valid email address'));

const phone = z
  .string()
  .trim()
  .min(7, 'Please enter a phone or WhatsApp number')
  .max(20, 'That number is too long')
  .regex(/^[+()\-\s.\d]+$/, 'Please enter a valid phone number');

const optionalText = (max: number) => z.string().trim().max(max, `Please keep this under ${max} characters`).default('');

const url = (message = 'Please enter a full link starting with https://') =>
  z
    .string()
    .trim()
    .max(500)
    .refine((v) => /^https?:\/\/\S+\.\S+/i.test(v), message);

const optionalUrl = z
  .string()
  .trim()
  .max(500)
  .refine((v) => v === '' || /^https?:\/\/\S+\.\S+/i.test(v), 'Please enter a full link starting with https://')
  .default('');

const oneOf = <T extends readonly [string, ...string[]]>(values: T, message: string) => z.enum(values, message);

/**
 * A required tick-box, for DPDP/GDPR consent and the 18+ confirmation. An unchecked box is simply absent
 * from the submitted FormData, so `undefined` must fail; a checked box arrives as the string "on". The
 * parsed value is normalised to `true` so the submission payload carries a clear record that it was given.
 */
const agreement = (message: string) =>
  z
    .unknown()
    .refine((v) => v === 'on' || v === true || v === 'true', message)
    .transform(() => true as const);

const serviceSlugs = [...services.map((s) => s.slug), 'not-sure'] as unknown as [string, ...string[]];

// ─── Schemas (field names match the old Google Sheets columns) ────────────
export const contactSchema = z.object({
  name,
  email,
  company: optionalText(100),
  inquiryType: oneOf(
    inquiryTypes.map((i) => i.value) as unknown as [string, ...string[]],
    'Please choose what this is about',
  ),
  message: z.string().trim().min(10, 'Please tell us a little more (10+ characters)').max(3000, 'Please keep it under 3,000 characters'),
  consent: agreement('Please agree to the privacy policy so we can reply'),
});

export const projectSchema = z.object({
  fullName: name,
  email,
  phone,
  company: optionalText(100),
  service: oneOf(serviceSlugs, 'Please choose a service'),
  budget: oneOf(budgets, 'Please choose a budget range'),
  timeline: oneOf(timelines, 'Please choose a timeline'),
  description: z
    .string()
    .trim()
    .min(10, 'Please describe your project (10+ characters)')
    .max(3000, 'Please keep it under 3,000 characters'),
  additionalRequirements: optionalText(1500),
  /** Solution page the visitor came from (D-052), if any */
  solution: optionalText(100),
  consent: agreement('Please agree to the privacy policy so we can reply'),
});

export const creatorSchema = z.object({
  fullName: name,
  email,
  phone,
  location: z.string().trim().min(2, 'Please enter your city and country').max(100),
  creatorName: z.string().trim().min(2, 'Please enter your channel or creator name').max(100),
  primaryPlatform: oneOf(platforms, 'Please choose your main platform'),
  channelUrl: url('Please paste the full link to your channel or profile'),
  followersRange: oneOf(followerRanges, 'Please choose your audience size'),
  contentType: oneOf(contentTypes, 'Please choose your content type'),
  secondaryPlatforms: z.array(z.enum(platforms)).default([]),
  instagramHandle: optionalText(100),
  monthlyViews: optionalText(50),
  portfolioUrl: optionalUrl,
  bio: z.string().trim().min(20, 'Tell us a bit about your channel (20+ characters)').max(1500),
  collaborationInterest: optionalText(800),
  ageConfirm: agreement('You must be 18 or older to apply'),
  consent: agreement('Please agree to the privacy policy so we can review your application'),
});

export const careerSchema = z.object({
  fullName: name,
  email,
  phone,
  location: z.string().trim().min(2, 'Please enter your city and country').max(100),
  title: z.string().trim().min(2, 'Please enter your role, e.g. Video Editor').max(100),
  skills: z.array(z.enum(skills)).min(1, 'Please pick at least one skill'),
  experience: oneOf(experienceLevels, 'Please choose your experience level'),
  availability: oneOf(availabilityOptions, 'Please choose your availability'),
  hourlyRate: oneOf(hourlyRates, 'Please choose a rate range'),
  portfolio: url('Please share a link to your portfolio or work samples'),
  linkedIn: optionalUrl,
  github: optionalUrl,
  resume: optionalUrl,
  coverLetter: z
    .string()
    .trim()
    .min(30, 'Please tell us a little about yourself (30+ characters)')
    .max(2500, 'Please keep it under 2,500 characters'),
  ageConfirm: agreement('You must be 18 or older to apply'),
  consent: agreement('Please agree to the privacy policy so we can review your application'),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type CreatorInput = z.infer<typeof creatorSchema>;
export type CareerInput = z.infer<typeof careerSchema>;
