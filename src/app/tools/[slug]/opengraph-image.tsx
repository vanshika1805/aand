import { getTool, getToolGroup, toolGroups, tools } from '@/content/tools';
import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Free tool by Arcade Alliance Network';
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return [...toolGroups.map((g) => ({ slug: g.slug })), ...tools.map((t) => ({ slug: t.slug }))];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const group = getToolGroup(slug);
  if (group) {
    return renderOg({ eyebrow: 'Free tools', title: group.name, footer: group.audience });
  }
  const t = getTool(slug);
  return renderOg({
    eyebrow: `Free tool · ${t ? getToolGroup(t.group)?.name : ''}`,
    title: t?.name ?? 'Free tool',
    footer: 'Free · no sign-up · runs in your browser',
  });
}
