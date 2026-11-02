'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Play, RotateCcw, Square, Timer } from 'lucide-react';

/**
 * Benchmark stopwatch for the team (docs/BENCHMARKS.md), shown only with ?bench in the URL.
 * Starts on the first click inside the demo (or with Start), stops with Stop; runs are listed so the
 * median can be written into the solution's `result` as a `timed` benchmark.
 */
export function BenchTimer({ target }: { target: string }) {
  const on = useSyncExternalStore(noop, () => new URLSearchParams(window.location.search).has('bench'), () => false);
  const [start, setStart] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [runs, setRuns] = useState<number[]>([]);
  const running = useRef(false);

  useEffect(() => {
    if (!on) return;
    const el = document.getElementById(target);
    const begin = () => {
      if (running.current) return;
      running.current = true;
      setStart(performance.now());
    };
    el?.addEventListener('pointerdown', begin, { capture: true });
    return () => el?.removeEventListener('pointerdown', begin, { capture: true });
  }, [on, target]);

  useEffect(() => {
    if (start === null) return;
    let raf = 0;
    const tick = () => {
      setNow(performance.now());
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start]);

  if (!on) return null;
  const elapsed = start === null ? 0 : (now - start) / 1000;

  const stop = () => {
    if (start === null) return;
    setRuns((r) => [...r, (performance.now() - start) / 1000]);
    setStart(null);
    running.current = false;
  };

  return (
    <div className="bench" role="region" aria-label="Benchmark stopwatch">
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em]">
        <Timer size={14} aria-hidden="true" /> Benchmark
      </p>
      <p className="mt-1 text-2xl font-[800] tabular-nums">{elapsed.toFixed(1)} s</p>
      <div className="mt-2 flex gap-2">
        {start === null ? (
          <button
            type="button"
            className="ui-btn"
            onClick={() => {
              running.current = true;
              setStart(performance.now());
            }}
          >
            <Play size={13} aria-hidden="true" /> Start
          </button>
        ) : (
          <button type="button" className="ui-btn" onClick={stop}>
            <Square size={13} aria-hidden="true" /> Stop
          </button>
        )}
        <button type="button" className="ui-btn ui-btn-ghost" onClick={() => setRuns([])} aria-label="Clear runs">
          <RotateCcw size={13} aria-hidden="true" />
        </button>
      </div>
      {runs.length > 0 && (
        <ol className="mt-2 space-y-0.5 text-xs tabular-nums">
          {runs.map((r, i) => (
            <li key={i}>
              Run {i + 1}: {r.toFixed(1)} s
            </li>
          ))}
          <li className="font-bold">Median: {median(runs).toFixed(1)} s</li>
        </ol>
      )}
    </div>
  );
}

const noop = () => () => {};

function median(values: number[]): number {
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid]! : (s[mid - 1]! + s[mid]!) / 2;
}
