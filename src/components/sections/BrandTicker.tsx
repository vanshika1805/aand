import { brands } from '@/content/brands';
import { Marquee } from '@/components/motion/Marquee';

/** Typographic brand wordmarks (D-011) in a marquee that reacts to scroll speed. */
export function BrandTicker() {
  return (
    <section className="theme-white border-y border-line py-10" aria-label="Brands featured in our work">
      <p className="wrap t-label mb-7 text-fg-3">Brands featured in our campaigns &amp; projects</p>
      <Marquee duration={48} boost className="marquee-eager">
        {brands.map((b) => (
          <span key={b.name} className="flex items-center">
            <span className="px-7 text-3xl font-[750] leading-none tracking-[-0.045em] text-fg/75 transition-colors [font-stretch:118%] hover:text-fg md:px-10 md:text-5xl">
              {b.name}
            </span>
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
