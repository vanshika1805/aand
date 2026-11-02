import { DrawOnScroll } from '@/components/motion/DrawOnScroll';
import { Motif } from '@/components/motion/Motif';
import { SectionHeading, type SectionTheme } from '@/components/ui/Section';
import { cx } from '@/lib/utils';

export const defaultProcess = [
  { title: 'Discover', text: 'A free call to understand your goals, audience and constraints. No sales script.' },
  { title: 'Plan', text: 'A written proposal with scope, timeline and milestones — no surprises.' },
  { title: 'Build', text: 'Weekly demos and review links. You see progress while it is still easy to change.' },
  { title: 'Grow', text: 'Launch, measure and optimise — with creators, content and data behind it.' },
];

/** Numbered steps joined by a line that draws itself as you scroll. */
export function ProcessSteps({
  steps = defaultProcess,
  title = 'How we *work.*',
  label = 'Process',
  intro,
  theme = 'light',
}: {
  steps?: { title: string; text: string }[];
  title?: string;
  label?: string;
  intro?: string;
  theme?: SectionTheme;
}) {
  return (
    <section className={cx(`theme-${theme}`, 'section-y relative overflow-clip')}>
      <Motif kind="orbit" className="right-[clamp(1rem,4vw,3rem)] top-[clamp(3rem,8vw,7rem)] hidden size-40 md:block" />
      <div className="wrap">
        <SectionHeading label={label} title={title} intro={intro} doodle="circle" />
        <div className="relative mt-16">
          <DrawOnScroll
            d="M0 30 C 125 0, 125 60, 250 30 S 375 0, 500 30 S 625 60, 750 30 S 875 0, 1000 30"
            viewBox="0 0 1000 60"
            className="absolute inset-x-0 top-2 hidden h-14 w-full lg:block"
          />
          <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, i) => (
              <li key={step.title} className="reveal" style={{ ['--d' as string]: `${i * 120}ms` }}>
                <span className="relative z-10 inline-flex size-16 items-center justify-center rounded-full border border-[var(--line-strong)] bg-bg text-lg font-bold [font-stretch:110%]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="t-h3 mt-6">{step.title}</h3>
                <p className="mt-3 text-fg-2">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
