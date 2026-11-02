'use client';

import dynamic from 'next/dynamic';
import type { CSSProperties, ReactNode } from 'react';
import type { EngineDemo, EngineKey } from '@/content/solutions/skins';
import { cx } from '@/lib/utils';

const loading = () => (
  <div className="demo-loading flex items-center justify-center rounded-[var(--radius-md)] border border-line bg-surface-2 text-sm text-fg-3">
    Loading the demo…
  </div>
);

// One chunk per engine: a page downloads only the engine it shows (D-053).
const Workspace = dynamic(() => import('./engines/WorkspaceEngine'), { loading });
const Pipeline = dynamic(() => import('./engines/PipelineEngine'), { loading });
const Booking = dynamic(() => import('./engines/BookingEngine'), { loading });
const Pos = dynamic(() => import('./engines/PosEngine'), { loading });
const Chat = dynamic(() => import('./engines/ChatEngine'), { loading });
const Voice = dynamic(() => import('./engines/VoiceEngine'), { loading });
const Extract = dynamic(() => import('./engines/ExtractEngine'), { loading });
const AskData = dynamic(() => import('./engines/AskDataEngine'), { loading });
const Site = dynamic(() => import('./engines/SiteEngine'), { loading });
const App = dynamic(() => import('./engines/AppEngine'), { loading });
const Generate = dynamic(() => import('./engines/GenerateEngine'), { loading });
const Vision = dynamic(() => import('./engines/VisionEngine'), { loading });
const Forecast = dynamic(() => import('./engines/ForecastEngine'), { loading });
const Studio = dynamic(() => import('./engines/StudioEngine'), { loading });

function render(skin: EngineDemo, slug: string): ReactNode {
  switch (skin.engine) {
    case 'workspace':
      return <Workspace skin={skin} slug={slug} />;
    case 'pipeline':
      return <Pipeline skin={skin} slug={slug} />;
    case 'booking':
      return <Booking skin={skin} slug={slug} />;
    case 'pos':
      return <Pos skin={skin} slug={slug} />;
    case 'chat':
      return <Chat skin={skin} slug={slug} />;
    case 'voice':
      return <Voice skin={skin} slug={slug} />;
    case 'extract':
      return <Extract skin={skin} slug={slug} />;
    case 'askdata':
      return <AskData skin={skin} slug={slug} />;
    case 'site':
      return <Site skin={skin} slug={slug} />;
    case 'app':
      return <App skin={skin} slug={slug} />;
    case 'generate':
      return <Generate skin={skin} slug={slug} />;
    case 'vision':
      return <Vision skin={skin} slug={slug} />;
    case 'forecast':
      return <Forecast skin={skin} slug={slug} />;
    case 'studio':
      return <Studio skin={skin} slug={slug} />;
  }
}

/** Space reserved while an engine loads, so nothing jumps when it appears. */
const reserve: Record<EngineKey, string> = {
  workspace: 'min-h-[40rem]',
  pipeline: 'min-h-[40rem]',
  booking: 'min-h-[40rem]',
  pos: 'min-h-[40rem]',
  chat: 'min-h-[38rem]',
  voice: 'min-h-[38rem]',
  extract: 'min-h-[40rem]',
  askdata: 'min-h-[40rem]',
  site: 'min-h-[40rem]',
  app: 'min-h-[38rem]',
  generate: 'min-h-[40rem]',
  vision: 'min-h-[40rem]',
  forecast: 'min-h-[40rem]',
  studio: 'min-h-[40rem]',
};

/** An engine demo (D-053), coloured by the surrounding --brand / --brand-ink. */
export function SolutionDemo({ skin, slug, accent, accentInk, className }: { skin: EngineDemo; slug: string; accent: string; accentInk: string; className?: string }) {
  return (
    <div className={cx('demo-root', reserve[skin.engine], className)} style={{ '--brand': accent, '--brand-ink': accentInk } as CSSProperties}>
      {render(skin, slug)}
    </div>
  );
}
