import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ReactElement } from 'react';
import { creators } from '@/content/creators';
import { getChannels, type ChannelStats } from '@/lib/youtube';
import { Page } from '@/components/layout/Page';
import { BrandTicker } from '@/components/sections/BrandTicker';
import { Hero } from '@/components/sections/Hero';
import { HeroPrevious } from '@/components/sections/hero-lab/HeroPrevious';
import { HeroWall } from '@/components/sections/hero-lab/HeroWall';
import { HeroSwitch } from '@/components/sections/hero-lab/HeroSwitch';
import { HeroIndex } from '@/components/sections/hero-lab/HeroIndex';
import { HeroFlap, HeroKinetic, HeroSplit } from '@/components/sections/hero-lab/HeroSetA';
import { HeroChat, HeroMagazine, HeroPin } from '@/components/sections/hero-lab/HeroSetB';
import { HeroBuild, HeroProof, HeroReels, HeroSwiss } from '@/components/sections/hero-lab/HeroSetC';
import { HeroArcade, HeroBlueprint, HeroBrutal, HeroRiso, HeroTerminal } from '@/components/sections/hero-lab/HeroSetD';
import { HeroCinema, HeroClay, HeroDesi, HeroDesktop, HeroNoir } from '@/components/sections/hero-lab/HeroSetE';
import { HeroComic, HeroMetro, HeroNeon, HeroPostcard, HeroSheet } from '@/components/sections/hero-lab/HeroSetF';
import { HeroAurora, HeroBento, HeroChalk, HeroFestival, HeroLetter } from '@/components/sections/hero-lab/HeroSetG';
import { HeroGlitch, HeroLiquid, HeroParticles, HeroWarp } from '@/components/sections/hero-lab/HeroSetH';

/** 36 was chosen as the home hero (D-067); it lives in sections/Hero and is shown here from there. */
const HeroPromo: (props: { channels?: Record<string, ChannelStats> }) => ReactElement = () => <Hero />;

/**
 * Temporary: candidate home heroes to compare in the browser (not linked, not indexed,
 * not in the sitemap). Option 36 (Title sequence) is now the home hero (D-067); delete this
 * route once it is no longer needed for comparison.
 */
const variants = {
  '0': { name: 'Collage (previous)', Hero: HeroPrevious },
  '1': { name: 'Wall', Hero: HeroWall },
  '2': { name: 'Switchboard', Hero: HeroSwitch },
  '3': { name: 'Index', Hero: HeroIndex },
  '4': { name: 'Split', Hero: HeroSplit },
  '5': { name: 'Flapboard', Hero: HeroFlap },
  '6': { name: 'Kinetic type', Hero: HeroKinetic },
  '7': { name: 'Pinboard', Hero: HeroPin },
  '8': { name: 'Magazine', Hero: HeroMagazine },
  '9': { name: 'Chat', Hero: HeroChat },
  '10': { name: 'Build', Hero: HeroBuild },
  '11': { name: 'Proof', Hero: HeroProof },
  '12': { name: 'Reels', Hero: HeroReels },
  '13': { name: 'Swiss', Hero: HeroSwiss },
  '14': { name: 'Arcade', Hero: HeroArcade },
  '15': { name: 'Terminal', Hero: HeroTerminal },
  '16': { name: 'Brutalist', Hero: HeroBrutal },
  '17': { name: 'Blueprint', Hero: HeroBlueprint },
  '18': { name: 'Riso print', Hero: HeroRiso },
  '19': { name: 'Noir', Hero: HeroNoir },
  '20': { name: 'Retro desktop', Hero: HeroDesktop },
  '21': { name: 'Desi poster', Hero: HeroDesi },
  '22': { name: 'Clay', Hero: HeroClay },
  '23': { name: 'Cinema', Hero: HeroCinema },
  '24': { name: 'Neon sign', Hero: HeroNeon },
  '25': { name: 'Metro map', Hero: HeroMetro },
  '26': { name: 'Spreadsheet', Hero: HeroSheet },
  '27': { name: 'Postcard', Hero: HeroPostcard },
  '28': { name: 'Comic', Hero: HeroComic },
  '29': { name: 'Aurora glass', Hero: HeroAurora },
  '30': { name: 'Bento', Hero: HeroBento },
  '31': { name: 'Chalkboard', Hero: HeroChalk },
  '32': { name: 'Typewriter', Hero: HeroLetter },
  '33': { name: 'Festival', Hero: HeroFestival },
  '34': { name: 'Hyperspace', Hero: HeroWarp },
  '35': { name: 'Particle swarm', Hero: HeroParticles },
  '36': { name: 'Title sequence', Hero: HeroPromo },
  '37': { name: 'Liquid', Hero: HeroLiquid },
  '38': { name: 'Glitch', Hero: HeroGlitch },
} as const;
type Key = keyof typeof variants;

export const dynamicParams = false;
export const revalidate = 86400;

export function generateStaticParams() {
  return Object.keys(variants).map((v) => ({ v }));
}

export const metadata: Metadata = {
  title: 'Hero options',
  robots: { index: false, follow: false },
};

export default async function HeroLabPage({ params }: { params: Promise<{ v: string }> }) {
  const { v } = await params;
  if (!(v in variants)) notFound();
  const { Hero } = variants[v as Key];
  const channels = await getChannels(creators.map((c) => c.handle));

  return (
    <Page>
      <Hero channels={channels} />
      <BrandTicker />
      <nav aria-label="Hero options" className="wrap flex flex-wrap items-center gap-2 py-10 text-sm">
        <span className="mr-2 text-fg-3">Hero options:</span>
        <Link href="/" className="chip">
          Current
        </Link>
        {Object.entries(variants).map(([key, item]) => (
          <Link key={key} href={`/hero-lab/${key}`} className="chip" aria-current={key === v ? 'page' : undefined}>
            {key} · {item.name}
          </Link>
        ))}
      </nav>
    </Page>
  );
}
