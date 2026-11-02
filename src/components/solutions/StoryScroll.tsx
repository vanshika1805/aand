import type { CSSProperties } from 'react';
import type { Solution } from '@/content/solutions';
import { ResultTicker } from './ResultTicker';

/**
 * Problem → solution → result, told while you scroll (D-052).
 * Large screens: one sticky stage whose three panels cross-fade on a CSS scroll timeline (no JavaScript).
 * Small screens, reduced motion or no support: the same three panels, one after another.
 */
export function StoryScroll({ solution: s, style }: { solution: Solution; style?: CSSProperties }) {
  return (
    <section id="problem" className="theme-white story scroll-mt-20" style={style} aria-label="Problem, solution and result">
      <div className="story-track">
        <div className="story-sticky wrap">
          <ol className="story-progress" aria-hidden="true">
            <li>The problem</li>
            <li>The solution</li>
            <li>The result</li>
          </ol>
          <div className="story-stage">
            <article className="story-panel story-1">
              <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
                <div>
                  <p className="t-label text-fg-3">01 · The problem</p>
                  <h2 className="t-h2 mt-4">
                    What problem does it <span className="t-serif text-accent-text">solve?</span>
                  </h2>
                  <div className="mt-6 space-y-4 text-lg leading-relaxed text-fg-2">
                    {s.scenario.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </div>
                <ul className="story-notes" aria-label="What it costs">
                  {s.costs.map((c, i) => (
                    <li key={c.title} className="story-note" style={{ '--r': `${[-3, 2.5, 1.5, -2][i % 4]}deg`, '--i': i } as CSSProperties}>
                      <h3 className="text-lg font-[700] tracking-[-0.02em]">{c.title}</h3>
                      <p className="mt-1.5 text-fg-2">{c.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <article className="story-panel story-2">
              <p className="t-label text-fg-3">02 · The solution</p>
              <h2 className="t-h2 mt-4">
                How does {s.name} <span className="t-serif text-accent-text">fix it?</span>
              </h2>
              <ol className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line md:grid-cols-2">
                {s.approach.map((a, i) => (
                  <li key={a.title} className="story-step bg-surface p-6 md:p-7" style={{ '--i': i } as CSSProperties}>
                    <span className="proto-step-num">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-4 text-xl font-[700] tracking-[-0.02em]">{a.title}</h3>
                    <p className="mt-2 text-fg-2">{a.text}</p>
                  </li>
                ))}
              </ol>
            </article>

            <article className="story-panel story-3">
              <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
                <div>
                  <p className="t-label text-fg-3">03 · The result</p>
                  <h2 className="t-h2 mt-4">
                    What <span className="t-serif text-accent-text">changes?</span>
                  </h2>
                  <ResultTicker result={s.result} size="lg" className="mt-8" />
                </div>
                <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line">
                  {s.facts.map((f) => (
                    <div key={f.label} className="flex flex-col-reverse gap-2 bg-surface p-5">
                      <dt className="text-sm text-fg-2">{f.label}</dt>
                      <dd className="t-h3 font-[800]">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
