'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { submitProject } from '@/app/actions/forms';
import { budgets, timelines } from '@/lib/forms/options';
import { site } from '@/content/site';
import { FormShell } from './FormShell';
import { Checkbox, ChoiceGroup, Field, SelectField, TextArea } from './Fields';

interface Props {
  groups: { label: string; options: { value: string; label: string }[] }[];
}

/**
 * "Start a project" form. Service pages link here with ?service=<slug> to preselect it; solution pages add
 * ?solution=<slug> and ?brief=<text> (the "Make it yours" build brief, D-052), which prefill the form.
 */
export function ProjectForm({ groups }: Props) {
  const selectRef = useRef<HTMLSelectElement>(null);
  const solutionRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('service');
    const select = selectRef.current;
    if (slug && select && Array.from(select.options).some((o) => o.value === slug)) select.value = slug;
    const params = new URLSearchParams(window.location.search);
    const solution = params.get('solution');
    if (solution && solutionRef.current) solutionRef.current.value = solution.slice(0, 100);
    const brief = params.get('brief');
    const description = document.getElementById('f-description') as HTMLTextAreaElement | null;
    if (brief && description && !description.value) description.value = brief.slice(0, 3000);
  }, []);

  return (
    <FormShell action={submitProject} submitLabel="Send project brief" note={`Free consultation · reply ${site.responseTime}`}>
      <input ref={solutionRef} type="hidden" name="solution" defaultValue="" />
      <SelectField
        ref={selectRef}
        name="service"
        label="What do you need?"
        groups={groups}
        options={[{ value: 'not-sure', label: 'Not sure yet — help me choose' }]}
        required
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="fullName" label="Your name" required autoComplete="name" placeholder="Full name" />
        <Field name="email" label="Email" type="email" required autoComplete="email" placeholder="you@company.com" />
        <Field name="phone" label="Phone / WhatsApp" type="tel" required autoComplete="tel" placeholder="+91 98765 43210" />
        <Field name="company" label="Company" autoComplete="organization" placeholder="Optional" />
      </div>
      <ChoiceGroup
        name="budget"
        label="Budget range (USD)"
        options={[...budgets]}
        required
        hint="A rough budget range helps us suggest the right scope."
      />
      <ChoiceGroup name="timeline" label="When do you want to start?" options={[...timelines]} required />
      <TextArea
        name="description"
        label="About your project"
        required
        rows={6}
        placeholder="What are you building or promoting? Who is it for? What does success look like?"
      />
      <TextArea name="additionalRequirements" label="Links or references" rows={3} placeholder="Optional — current website, competitors, examples you like…" />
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
