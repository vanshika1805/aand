'use client';

import type { CSSProperties } from 'react';
import { Palette, RotateCcw } from 'lucide-react';
import type { DemoKey } from '@/content/solutions';
import type { EngineDemo } from '@/content/solutions/skins';
import { LiveDemo } from '@/components/prototypes/LiveDemo';
import { inkFor, isHex } from '@/lib/color';
import { updateBrief, useBrief } from './brief-store';
import { SolutionDemo } from './SolutionDemo';

const SWATCHES = ['#00AEEF', '#10B981', '#8B5CF6', '#F43F5E', '#F59E0B', '#0E0E12'];

/**
 * The live demo with a "your colours" bar (D-052): pick a brand colour and the demo re-skins itself,
 * the first proof that everything is built around the client. The choice is shared with the build brief.
 */
export function DemoStage({
  demo,
  slug,
  accent,
  accentInk,
  className,
}: {
  demo: DemoKey | EngineDemo;
  slug: string;
  accent: string;
  accentInk: string;
  className?: string;
}) {
  const brief = useBrief();
  const custom = isHex(brief.color) ? brief.color : '';
  const fill = custom || accent;
  const ink = custom ? inkFor(custom) : accentInk;

  return (
    <div className={className} style={{ '--brand': fill, '--brand-ink': ink } as CSSProperties}>
      <div className="demo-brandbar">
        <span className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold">
          <span className="flex items-center gap-2">
            <Palette size={16} aria-hidden="true" /> {typeof demo === 'string' ? 'Try it in your brand colour' : 'Make it yours'}
          </span>
          {typeof demo !== 'string' && (
            <label className="flex items-center gap-2 font-normal">
              <span className="sr-only">Your business name</span>
              <input
                value={brief.name}
                onChange={(e) => updateBrief({ name: e.target.value.slice(0, 40) })}
                placeholder="Your business name"
                className="ui-input !min-h-8 w-44 !rounded-full !text-[0.82rem]"
                autoComplete="organization"
              />
            </label>
          )}
        </span>
        <div role="group" aria-label="Brand colour" className="flex flex-wrap items-center gap-2">
          {SWATCHES.map((hex) => (
            <button
              key={hex}
              type="button"
              aria-pressed={fill.toUpperCase() === hex}
              aria-label={`Use colour ${hex}`}
              onClick={() => updateBrief({ color: hex })}
              className="demo-swatch"
              style={{ background: hex }}
            />
          ))}
          <label className="demo-swatch demo-swatch-custom" title="Pick any colour">
            <span className="sr-only">Pick any colour</span>
            <input type="color" value={fill.length === 7 ? fill : '#00aeef'} onChange={(e) => updateBrief({ color: e.target.value.toUpperCase() })} />
          </label>
          {custom && (
            <button type="button" onClick={() => updateBrief({ color: '' })} className="inline-flex items-center gap-1 text-sm text-fg-2 hover:text-fg">
              <RotateCcw size={14} aria-hidden="true" /> Reset
            </button>
          )}
        </div>
      </div>
      {typeof demo === 'string' ? (
        <LiveDemo demo={demo} accent={fill} accentInk={ink} className="mt-4" />
      ) : (
        <SolutionDemo skin={demo} slug={slug} accent={fill} accentInk={ink} className="mt-4" />
      )}
    </div>
  );
}
