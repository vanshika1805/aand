'use client';

import Link from 'next/link';
import { submitContact } from '@/app/actions/forms';
import { inquiryTypes } from '@/lib/forms/options';
import { site } from '@/content/site';
import { FormShell } from './FormShell';
import { Checkbox, ChoiceGroup, Field, TextArea } from './Fields';

export function ContactForm() {
  return (
    <FormShell action={submitContact} submitLabel="Send message" note={`We reply ${site.responseTime}.`}>
      <ChoiceGroup name="inquiryType" label="What is this about?" options={[...inquiryTypes]} defaultValue="project" required />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="name" label="Your name" required autoComplete="name" placeholder="Full name" />
        <Field name="email" label="Email" type="email" required autoComplete="email" placeholder="you@company.com" />
      </div>
      <Field name="company" label="Company or channel" autoComplete="organization" placeholder="Optional" />
      <TextArea name="message" label="Message" required placeholder="Tell us what you need, your goals and any deadlines…" rows={6} />
      <Checkbox name="consent" required>
        I agree that {site.name} may use the details I provide to respond to my enquiry, as described in the{' '}
        <Link prefetch={false} href="/privacy" className="font-medium text-fg underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </Checkbox>
    </FormShell>
  );
}
