import { site } from '@/content/site';
import { BASIS_LABEL, questionFor, solutions } from '@/content/solutions';
import { getIndustry, industries } from '@/content/industries';
import { countries, countryHref, gapTo, india, placeHref, places } from '@/content/locations';
import { getAllPosts } from '@/lib/blog';
import { absoluteUrl } from '@/lib/utils';

/**
 * /llms-full.txt — the full text of every live solution and industry page, for AI assistants and
 * answer engines that read plain text (D-024, docs/04-SEO.md §GEO). /llms.txt links here.
 */
export const dynamic = 'force-static';

export function GET() {
  const lines: string[] = [
    `# ${site.name} — solutions in full`,
    '',
    `> ${site.description}`,
    '',
    `Every solution is built to order around the client's workflow. Live demos use sample data; results are in-house benchmarks, step counts or facts about how the system works — never client claims. Index: ${absoluteUrl('/llms.txt')}`,
    '',
  ];

  for (const s of solutions) {
    lines.push(`## ${s.name}`, '', `URL: ${absoluteUrl(`/solutions/${s.slug}`)}`, `For: ${s.audience}`);
    const names = s.industries.map((i) => getIndustry(i)?.name).filter(Boolean);
    if (names.length) lines.push(`Industries: ${names.join(', ')}`);
    lines.push('', `${questionFor(s)} ${s.answer}`, '', `The problem: “${s.pain}” ${s.scenario.join(' ')}`, '');
    lines.push('How it solves it:');
    for (const a of s.approach) lines.push(`- ${a.title}: ${a.text}`);
    lines.push('', `Result — ${s.result.label}: ${s.result.before} → ${s.result.after} (${BASIS_LABEL[s.result.basis]}: ${s.result.how})`, '');
    lines.push(`Modules: ${s.modules.join(', ')}`, `Add-ons: ${s.customise.addOns.join(', ')}`, `Integrations: ${s.customise.integrations.join(', ')}`);
    lines.push(`Often customised: ${s.customise.typical.join('; ')}`, '', 'FAQ:');
    for (const f of s.faqs) lines.push(`- Q: ${f.q}`, `  A: ${f.a}`);
    lines.push('');
  }

  lines.push('# Industries', '');
  for (const i of industries) {
    lines.push(`## ${i.name}`, '', `URL: ${absoluteUrl(`/industries/${i.slug}`)}`, '', i.answer, '', 'Rules and integrations a build takes care of:');
    for (const r of i.rules) lines.push(`- ${r.title}: ${r.text}`);
    lines.push('', 'FAQ:');
    for (const f of i.faqs) lines.push(`- Q: ${f.q}`, `  A: ${f.a}`);
    lines.push('');
  }

  // Locations: one studio in Lucknow; every other market is served remotely (no local offices)
  lines.push('# Locations', '', `Based in ${site.address.locality}, ${site.address.region}, India. Businesses elsewhere in India and abroad are served remotely — there are no other offices.`, '');
  lines.push('## India', '', `URL: ${absoluteUrl('/locations/india')}`, '', india.answer, '', 'Across India, every build takes care of:');
  for (const r of india.rules) lines.push(`- ${r.title}: ${r.text}`);
  lines.push('');
  for (const p of places) {
    lines.push(`## ${p.name}${p.kind === 'state' ? '' : `, ${p.state}`}`, '', `URL: ${absoluteUrl(placeHref(p))}`, '', p.answer, '', 'Local trades:');
    for (const c of p.clusters) lines.push(`- ${c.name}: ${c.text}`);
    if (p.districts) lines.push('', `ODOP products: ${p.districts.map((d) => `${d.district} — ${d.product}`).join('; ')}`);
    lines.push('', 'Local details:');
    for (const n of p.notes) lines.push(`- ${n.title}: ${n.text}`);
    lines.push('', 'FAQ:');
    for (const f of p.faqs) lines.push(`- Q: ${f.q}`, `  A: ${f.a}`);
    lines.push('');
  }
  for (const c of countries) {
    lines.push(`## ${c.name}`, '', `URL: ${absoluteUrl(countryHref(c))}`, `Time difference: India is ${gapTo(c.zone.offset, c.zone.city)}.`, '', c.answer, '');
    lines.push('Rules a build takes care of (summary, not legal advice):');
    for (const r of c.rules) lines.push(`- ${r.title}: ${r.text}`);
    lines.push('', 'FAQ:');
    for (const f of c.faqs) lines.push(`- Q: ${f.q}`, `  A: ${f.a}`);
    lines.push('');
  }

  // Guides: what each covers and where — the full text is on the page
  lines.push('# Guides', '');
  for (const p of getAllPosts()) lines.push(`- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}) (updated ${p.updated}): ${p.description}`);
  lines.push('');

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
