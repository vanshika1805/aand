import type { ReactNode } from 'react';
import './showcase.css';
import { AppHero, AppSamples } from './AppShowcase';
import { DesignGallery } from './DesignGallery';
import { RealSites, WebHero, WebSamples } from './WebShowcase';

/**
 * Service pages with designed samples (D-064): a hero visual that replaces the line illustration,
 * and sections placed right after the hero. Other services keep the standard template.
 */
export function serviceShowcase(slug: string): { hero: ReactNode; sections: ReactNode } | null {
  if (slug === 'web-development')
    return {
      hero: <WebHero />,
      sections: (
        <>
          <WebSamples />
          <DesignGallery />
          <RealSites />
        </>
      ),
    };
  if (slug === 'app-development') return { hero: <AppHero />, sections: <AppSamples /> };
  return null;
}
