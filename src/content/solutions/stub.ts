import type { SolutionCategory, SolutionStub } from './types';

/** Shorthand for "on request" catalogue entries: `const stub = onRequest('web')`, then `stub({ … })`. */
export function onRequest(category: SolutionCategory) {
  return (entry: Omit<SolutionStub, 'status' | 'category'>): SolutionStub => ({ ...entry, category, status: 'on-request' });
}
