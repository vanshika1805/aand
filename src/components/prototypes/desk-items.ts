import { solutions, toneColors } from '@/content/solutions';
import type { DeskItem } from './ProblemDesk';

/**
 * Only the fields the Problem desk needs, so the client bundle doesn't carry every case study.
 * The desk shows the hand-built demos; engine demos need their sample data and open on their own pages.
 */
export function deskItems(): DeskItem[] {
  return solutions.flatMap(({ slug, demo, name, system, kind, audience, pain, tone, usable }) =>
    typeof demo === 'string' ? [{ slug, demo, name, system, kind, audience, pain, usable, ...toneColors(tone) }] : [],
  );
}
