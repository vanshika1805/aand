'use client';

import Link from 'next/link';
import { submitCreator } from '@/app/actions/forms';
import { contentTypes, followerRanges, platforms } from '@/lib/forms/options';
import { site } from '@/content/site';
import { FormShell } from './FormShell';
import { Checkbox, ChoiceGroup, Field, SelectField, TextArea } from './Fields';

export function CreatorForm() {
  return (
    <FormShell action={submitCreator} submitLabel="Apply to join" note="We review every application and reply if there is a fit.">
      <p className="t-label text-fg-3">About you</p>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="fullName" label="Your name" required autoComplete="name" />
        <Field name="email" label="Email" type="email" required autoComplete="email" />
        <Field name="phone" label="Phone / WhatsApp" type="tel" required autoComplete="tel" />
        <Field name="location" label="City, country" required autoComplete="address-level2" placeholder="Lucknow, India" />
      </div>

      <p className="t-label mt-4 text-fg-3">Your channel</p>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="creatorName" label="Channel / creator name" required />
        <SelectField name="primaryPlatform" label="Main platform" options={[...platforms]} required />
        <Field name="channelUrl" label="Link to your channel" type="url" required placeholder="https://youtube.com/@yourchannel" className="sm:col-span-2" />
        <SelectField name="contentType" label="Content type" options={[...contentTypes]} required />
        <Field name="monthlyViews" label="Monthly views" placeholder="e.g. 500K" />
      </div>
      <ChoiceGroup name="followersRange" label="Audience size" options={[...followerRanges]} required />
      <ChoiceGroup name="secondaryPlatforms" label="Also active on" options={[...platforms]} multiple />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="instagramHandle" label="Instagram handle" placeholder="@yourhandle" />
        <Field name="portfolioUrl" label="Media kit / portfolio link" type="url" placeholder="https://…" />
      </div>
      <TextArea name="bio" label="Tell us about your channel" required placeholder="Your content, audience and highlights so far…" />
      <TextArea name="collaborationInterest" label="Brands or collaborations you'd love" rows={3} placeholder="Optional" />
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
