import { ArrowRight, Info } from 'lucide-react';
import { BASIS_LABEL, type SolutionResult } from '@/content/solutions';
import { cx } from '@/lib/utils';

/**
 * The headline result (D-052): the "before" is struck through, the "after" rises in.
 * Always says where the number comes from — never a claimed client result.
 */
export function ResultTicker({
  result,
  size = 'md',
  animate = false,
  className,
}: {
  result: SolutionResult;
  size?: 'md' | 'lg';
  /** Play the strike-through and rise on first paint (above the fold only) */
  animate?: boolean;
  className?: string;
}) {
  return (
    <div className={cx('result-ticker', size === 'lg' && 'result-ticker-lg', animate && 'result-animate', className)}>
      <p className="t-label text-fg-3">{result.label}</p>
      <p className="result-line">
        <span className="result-before">
          <span className="sr-only">Before: </span>
          {result.before}
        </span>
        <ArrowRight aria-hidden="true" className="result-arrow" />
        <span className="result-after">
          <span className="sr-only">With the system: </span>
          {result.after}
        </span>
      </p>
      <details className="result-how">
        <summary>
          <Info size={14} aria-hidden="true" /> {BASIS_LABEL[result.basis]} · how we measured
        </summary>
        <p>{result.how}</p>
      </details>
    </div>
  );
}
