import Link from 'next/link';
import { ViewTransition } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { priceLabel, type Service } from '@/content/services';
import { Illustration } from '@/components/illustrations/Illustration';
import { cx } from '@/lib/utils';

/**
 * Card linking to a service page. The title is a shared element: it morphs into the
 * service page heading during navigation (D-026). Show each service once per page.
 */
export function ServiceCard({ service, className, index = 0 }: { service: Service; className?: string; index?: number }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cx(
        'spotlight card reveal group flex h-full flex-col overflow-hidden p-6 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-[var(--line-strong)] md:p-7',
        className,
      )}
      style={{ ['--d' as string]: `${(index % 3) * 90}ms` }}
    >
      <div className="relative -mx-2 mb-6 aspect-[4/3] overflow-hidden rounded-[var(--radius-sm)] bg-bg/40">
        <Illustration
          name={service.illustration}
          className="absolute inset-0 m-auto h-[88%] w-[88%] text-fg transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
        />
        {service.popular && (
          <span className="t-label absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[0.65rem] text-[#001018]">
            Popular
          </span>
        )}
      </div>
      <ViewTransition name={`svc-${service.slug}`} share="morph" default="none">
        <h3 className="t-h3 stretch-hover">{service.name}</h3>
      </ViewTransition>
      <p className="mt-3 flex-1 text-fg-2">{service.tagline}</p>
      <div className="mt-6 flex items-center justify-between border-t border-line pt-5 text-sm">
        <span className="font-semibold text-fg">{priceLabel(service)}</span>
        <span className="inline-flex items-center gap-1 text-fg-2 transition-colors group-hover:text-accent-text">
          Explore <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
