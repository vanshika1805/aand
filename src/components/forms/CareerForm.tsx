'use client';

import Link from 'next/link';
import { submitCareer } from '@/app/actions/forms';
import { availabilityOptions, experienceLevels, hourlyRates, skills } from '@/lib/forms/options';
import { site } from '@/content/site';
import { FormShell } from './FormShell';
import { Checkbox, ChoiceGroup, Field, SelectField, TextArea } from './Fields';

export function CareerForm() {
  return (
    <FormShell action={submitCareer} submitLabel="Submit application" note="We read every application.">
      <p className="t-label text-fg-3">About you</p>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="fullName" label="Your name" required autoComplete="name" />
        <Field name="email" label="Email" type="email" required autoComplete="email" />
        <Field name="phone" label="Phone / WhatsApp" type="tel" required autoComplete="tel" />
        <Field name="location" label="City, country" required autoComplete="address-level2" />
        <Field name="title" label="Your role" required placeholder="e.g. Video Editor, Next.js Developer" className="sm:col-span-2" />
      </div>
      <ChoiceGroup name="skills" label="Skills" options={[...skills]} multiple required />
      <div className="grid gap-6 sm:grid-cols-3">
        <SelectField name="experience" label="Experience" options={[...experienceLevels]} required />
        <SelectField name="availability" label="Availability" options={[...availabilityOptions]} required />
        <SelectField name="hourlyRate" label="Rate" options={[...hourlyRates]} required />
      </div>
      <p className="t-label mt-4 text-fg-3">Your work</p>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="portfolio" label="Portfolio / work samples" type="url" required placeholder="https://…" />
        <Field name="resume" label="Resume link" type="url" placeholder="Optional" />
        <Field name="linkedIn" label="LinkedIn" type="url" placeholder="Optional" />
        <Field name="github" label="GitHub / Behance / Dribbble" type="url" placeholder="Optional" />
      </div>
      <TextArea name="coverLetter" label="Why you?" required rows={6} placeholder="Your experience, best projects and what you'd like to work on…" />
      <Checkbox name="ageConfirm" required>
        I confirm I am 18 years of age or older.
      </Checkbox>
      <Checkbox name="consent" required>
        I agree that {site.name} may use the details I provide to review and respond to my application, as described
        in the{' '}
        <Link prefetch={false} href="/privacy" className="font-medium text-fg underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </Checkbox>
    </FormShell>
  );
}
