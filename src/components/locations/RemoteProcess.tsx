import type { CSSProperties } from 'react';
import { SectionHeading, type SectionTheme } from '@/components/ui/Section';

/** How a project runs remotely — the same promises the FAQ makes (calls in your hours, NDA, you own the code). */
export function RemoteProcess({ where, theme = 'light', india = false }: { where: string; theme?: SectionTheme; india?: boolean }) {
  const steps = [
    {
      title: 'A call in your hours',
      text: india
        ? 'A call or WhatsApp chat in Hindi or English, at a time that suits you.'
        : 'A video call at a time that suits you — under NDA if you like.',
    },
    {
      title: 'A prototype first',
      text: 'A clickable prototype with your own terms and data shapes, before anything is built.',
    },
    {
      title: 'Built in short cycles',
      text: 'Written updates, a shared project board and regular demos you can test.',
    },
    {
      title: 'Handover',
      text: 'Code, designs, accounts and documentation handed over — yours once it’s paid for.',
    },
  ];
  return (
    <section className={`theme-${theme} section-y`}>
      <div className="wrap">
        <SectionHeading
          label="How it works"
          title={`Working with us *from ${where}.*`}
          intro="One studio in Lucknow, working remotely with every client outside it. This is how a project runs."
        />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="card reveal p-6" style={{ '--d': `${i * 80}ms` } as CSSProperties}>
              <span className="proto-step-num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-6 text-xl font-[700] tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-2 text-fg-2">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
