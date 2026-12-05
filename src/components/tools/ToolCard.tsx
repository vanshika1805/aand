import Link from 'next/link';
import { ArrowRight, Calculator, Clapperboard, FileText, Globe, Store, type LucideIcon } from 'lucide-react';
import { marketLabel, toolHref, type Tool, type ToolGroupSlug } from '@/content/tools';

export const groupIcon: Record<ToolGroupSlug, LucideIcon> = {
  'gst-tax-payroll': Calculator,
  'invoices-documents': FileText,
  'business-operations': Store,
  'website-marketing': Globe,
  creators: Clapperboard,
};

/** A tool in a hub grid: the whole card is one link. */
export function ToolCard({ tool }: { tool: Tool }) {
  const Icon = groupIcon[tool.group];
  return (
    <Link href={toolHref(tool.slug)} prefetch={false} className="ind-card group h-full">
      <span className="flex items-start justify-between gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-[0.7rem] bg-[color-mix(in_oklab,var(--accent)_14%,transparent)] text-accent-text">
          <Icon size={20} aria-hidden="true" />
        </span>
        <ArrowRight size={18} aria-hidden="true" className="mt-1 text-fg-3 transition-transform duration-500 group-hover:translate-x-1 group-hover:text-fg" />
      </span>
      <span className="mt-4 block text-lg font-[700] leading-snug tracking-[-0.015em]">{tool.name}</span>
      <span className="mt-2 block text-[0.95rem] leading-relaxed text-fg-2">{tool.description}</span>
      <span className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-fg-3">
        <span className="chip">Free</span>
        <span className="chip">{marketLabel[tool.market]}</span>
      </span>
    </Link>
  );
}
