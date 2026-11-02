import type { CSSProperties } from 'react';
import { products } from '@/content/services';
import { SectionHeading } from '@/components/ui/Section';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { Button } from '@/components/ui/Button';

const tilts = [-2.2, 1.6, -1.4, 2.4];
const tints = ['tint-cyan', 'tint-sand', 'tint-white', 'tint-cyan'];

/** Productised AI offerings (D-019) — tilted, tinted cards that straighten on hover (D-046). */
export function ProductsSection() {
  return (
    <section className="theme-white section-y relative">
      <div className="wrap">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            label="Products · AI & automation"
            title="AI that works while *you sleep.*"
            doodle="underline"
            intro="Ready-to-deploy AI products: agents that answer customers, automations that remove busywork, custom models and full AI-powered apps."
          />
          <Button href="/services/ai-solutions" variant="secondary" className="reveal shrink-0">
            All AI services
          </Button>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((p, i) => (
            <div key={p.slug} className={`tilt-card ${tints[i % tints.length]}`} style={{ '--tilt': `${tilts[i % tilts.length]}deg` } as CSSProperties}>
              <ServiceCard service={p} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
