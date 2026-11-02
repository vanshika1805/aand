import { site } from '@/content/site';
import { categories, priceLabel, servicesIn } from '@/content/services';
import { caseStudies } from '@/content/work';
import { catalogue, isLive, solutionCategories, solutions } from '@/content/solutions';
import { industries } from '@/content/industries';
import { countries, countryHref, gapTo, india, placeHref, places } from '@/content/locations';
import { creatorCount } from '@/content/creators';
import { getAllPosts } from '@/lib/blog';
import { absoluteUrl } from '@/lib/utils';

/** /llms.txt — a plain-text map of the site for AI assistants and answer engines (D-024). */
export const dynamic = 'force-static';

export function GET() {
  const lines: string[] = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `- Location: ${site.address.locality}, ${site.address.region}, ${site.address.country} (${site.legalNote}); founded ${site.foundingYear}.`,
    `- Serves clients across India and worldwide, remotely from Lucknow (no other offices): ${absoluteUrl('/locations')}`,
    `- Creator network: ${creatorCount} Indian YouTube creators (gaming, tech, food, comedy, lifestyle).`,
    `- Contact: ${site.email} · ${site.phone} (WhatsApp) · ${absoluteUrl('/contact')}`,
    '',
  ];

  for (const cat of categories) {
    lines.push(`## ${cat.name}`, '', `${cat.summary} ${absoluteUrl(`/services/${cat.slug}`)}`, '');
    for (const s of servicesIn(cat.slug)) {
      const price = priceLabel(s);
      lines.push(`- [${s.name}](${absoluteUrl(`/services/${s.slug}`)}): ${s.tagline}${price ? ` ${price};` : ''} typical timeline ${s.timeline}.`);
    }
    lines.push('');
  }

  lines.push('## Case studies', '');
  for (const c of caseStudies) lines.push(`- [${c.title}](${absoluteUrl(`/portfolio/${c.slug}`)}): ${c.summary}`);
  lines.push('', '## Solutions (built to order; live demos use sample data)', '');
  lines.push(`- [All solutions](${absoluteUrl('/solutions')}): ${catalogue.length} products we build to order — ${solutions.length} with a live demo. Full text: ${absoluteUrl('/llms-full.txt')}`);
  for (const cat of solutionCategories) {
    lines.push('', `### ${cat.name}`, '');
    for (const e of catalogue.filter((x) => x.category === cat.slug)) {
      lines.push(
        isLive(e)
          ? `- [${e.name}](${absoluteUrl(`/solutions/${e.slug}`)}) (live demo${e.usable ? ', free to use' : ''}): ${e.answer}`
          : `- ${e.name} (on request, ${absoluteUrl(`/solutions#${e.slug}`)}): ${e.summary}`,
      );
    }
  }
  lines.push('', '## Industries', '');
  for (const i of industries) lines.push(`- [${i.name}](${absoluteUrl(`/industries/${i.slug}`)}): ${i.answer}`);
  lines.push('', '## Locations', '');
  lines.push(`- [India, state by state](${absoluteUrl('/locations/india')}): ${india.answer}`);
  for (const p of places) lines.push(`- [${p.name}](${absoluteUrl(placeHref(p))}): ${p.answer}`);
  for (const c of countries) lines.push(`- [${c.name}](${absoluteUrl(countryHref(c))}) (India is ${gapTo(c.zone.offset, c.zone.city)}): ${c.answer}`);
  lines.push('', '## Guides', '');
  for (const p of getAllPosts()) lines.push(`- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.description}`);
  lines.push('', '## Company', '');
  lines.push(`- [About](${absoluteUrl('/about')})`, `- [Creators](${absoluteUrl('/creators')})`, `- [FAQ](${absoluteUrl('/faq')})`, `- [Start a project](${absoluteUrl('/order-service')})`);

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
