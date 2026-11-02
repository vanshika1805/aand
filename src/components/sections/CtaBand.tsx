import { site, whatsappHref } from '@/content/site';
import { ScrollZoom } from '@/components/motion/ScrollZoom';
import { Motif } from '@/components/motion/Motif';
import { SplitWords } from '@/components/motion/SplitWords';
import { Magnetic } from '@/components/motion/Magnetic';
import { Button } from '@/components/ui/Button';
import { SocialIcon } from '@/components/ui/SocialIcon';

interface CtaBandProps {
  title?: string;
  text?: string;
  primaryLabel?: string;
  primaryHref?: string;
  whatsappMessage?: string;
}

/** Closing call-to-action: giant headline that zooms in with scroll. */
export function CtaBand({
  title = 'Let’s make it *loud.*',
  text = 'Tell us what you are building. You get a reply within 24 hours and a free, no-pressure strategy call.',
  primaryLabel = 'Start a project',
  primaryHref = '/order-service',
  whatsappMessage,
}: CtaBandProps) {
  return (
    <section className="theme-accent relative isolate overflow-clip">
      <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-50" />
      <div
        aria-hidden="true"
        className="glow absolute bottom-[-24rem] left-1/2 -z-10 h-[46rem] w-[min(84rem,160vw)] -translate-x-1/2 [--glow-rgb:255_255_255] [--glow:0.45]"
      />
      <Motif kind="orbit" className="left-1/2 top-1/2 -z-10 size-[min(52rem,120vw)] -translate-x-1/2 -translate-y-1/2 opacity-30" />
      <ScrollZoom mode="enter" className="wrap section-y text-center">
        <h2 className="t-hero">
          <SplitWords text={title} doodle="star" />
        </h2>
        <p className="t-lead reveal mx-auto mt-8 max-w-2xl text-fg-2">{text}</p>
        <div className="reveal mt-10 flex flex-wrap justify-center gap-3">
          <Magnetic>
            <Button href={primaryHref}>{primaryLabel}</Button>
          </Magnetic>
          <a
            href={whatsappHref(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            data-track="whatsapp_click"
          >
            <SocialIcon name="whatsapp" /> WhatsApp us
          </a>
        </div>
        <p className="reveal mt-8 text-sm text-fg-3">
          or email{' '}
          <a href={`mailto:${site.email}`} className="link-underline text-fg-2 hover:text-fg" data-track="email_click">
            {site.email}
          </a>
        </p>
      </ScrollZoom>
    </section>
  );
}
