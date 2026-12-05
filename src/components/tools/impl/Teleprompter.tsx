'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Maximize, Pause, Play, RotateCcw } from 'lucide-react';
import { cx } from '@/lib/utils';
import { Field, Panel, ToolFrame, useStoredState } from '../kit';

/** Online teleprompter (D-081): requestAnimationFrame scrolling, mirror mode, countdown, keyboard control. */

const SAMPLE = `Hi, I'm Asha — and in the next five minutes I'll show you how to film a clean talking-head video with just your phone.

First, light. Face a window. Soft daylight on your face beats any cheap ring light.

Second, sound. Put the phone close and record in a room with curtains or a carpet. Echo is the first thing viewers notice.

Third, framing. Eyes on the top third line, a little space above your head, and the lens at eye level.

That's it. Light, sound, framing. Try it today and tell me in the comments how it went.`;

interface Settings {
  v: 1;
  script: string;
  speed: number;
  size: number;
  width: number;
  mirror: boolean;
}

export default function Teleprompter() {
  const [s, setS] = useStoredState<Settings>('aan-tools-teleprompter', () => ({ v: 1, script: SAMPLE, speed: 40, size: 44, width: 70, mirror: false }), (v) => Boolean(v && (v as Settings).v === 1));
  const [running, setRunning] = useState(false);
  const [count, setCount] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const speedRef = useRef(s.speed);

  useEffect(() => {
    speedRef.current = s.speed;
  }, [s.speed]);

  // Smooth scroll while running: pixels per second = speed.
  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last = performance.now();
    let carry = 0;
    const tick = (now: number) => {
      const el = scrollRef.current;
      if (!el) return;
      carry += ((now - last) / 1000) * speedRef.current;
      last = now;
      if (carry >= 1) {
        const whole = Math.floor(carry);
        el.scrollTop += whole;
        carry -= whole;
      }
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 1) {
        setRunning(false);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);

  // Countdown before starting.
  useEffect(() => {
    if (count === null) return;
    const id = window.setTimeout(() => {
      if (count <= 1) {
        setCount(null);
        setRunning(true);
      } else setCount(count - 1);
    }, 800);
    return () => window.clearTimeout(id);
  }, [count]);

  const start = () => {
    if (running) setRunning(false);
    else setCount(3);
  };
  const reset = () => {
    setRunning(false);
    setCount(null);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  };
  const fullscreen = () => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void el.requestFullscreen?.().catch(() => undefined);
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === ' ') {
      e.preventDefault();
      start();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setS((p) => ({ ...p, speed: Math.min(300, p.speed + 5) }));
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setS((p) => ({ ...p, speed: Math.max(5, p.speed - 5) }));
    } else if (e.key.toLowerCase() === 'r') reset();
  };

  const range = (label: string, key: 'speed' | 'size' | 'width', min: number, max: number, unit: string) => (
    <Field label={`${label}: ${s[key]}${unit}`}>
      <input type="range" min={min} max={max} value={s[key]} onChange={(e) => setS((p) => ({ ...p, [key]: Number(e.target.value) }))} className="accent-[var(--brand-ink)]" />
    </Field>
  );

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <Panel title="Script and settings">
          <div className="grid gap-3">
            <Field label="Script">
              <textarea className="ui-input !min-h-[12rem] resize-y" value={s.script} onChange={(e) => setS((p) => ({ ...p, script: e.target.value }))} />
            </Field>
            {range('Speed', 'speed', 5, 300, ' px/s')}
            {range('Text size', 'size', 20, 96, ' px')}
            {range('Line width', 'width', 40, 100, '%')}
            <label className="flex items-center gap-2 text-[0.78rem] text-fg-2">
              <input type="checkbox" checked={s.mirror} onChange={(e) => setS((p) => ({ ...p, mirror: e.target.checked }))} className="size-4 accent-[var(--brand-ink)]" />
              Mirror (for a teleprompter glass)
            </label>
            <p className="text-[0.7rem] text-fg-3">Keys (click the prompter first): Space start/pause · ↑ ↓ speed · R restart.</p>
          </div>
        </Panel>
        <div ref={stageRef} className="tele-stage relative overflow-hidden rounded-[0.85rem] bg-[#0b0b0d] text-white" onKeyDown={onKey} tabIndex={0} aria-label="Teleprompter — press Space to start or pause">
          <div className="pointer-events-none absolute inset-x-0 top-[38%] z-10 h-[3.2em] border-y border-white/15 bg-white/[0.04]" aria-hidden="true" />
          <div ref={scrollRef} className="tele-scroll h-[28rem] overflow-y-auto [scrollbar-width:none]" style={{ transform: s.mirror ? 'scaleX(-1)' : undefined }}>
            <div className="mx-auto whitespace-pre-wrap pb-[22rem] pt-[10.5rem] font-[600] leading-[1.45]" style={{ width: `${s.width}%`, fontSize: s.size }}>
              {s.script || 'Paste your script on the left.'}
            </div>
          </div>
          {count !== null && (
            <div className="absolute inset-0 z-20 grid place-items-center bg-black/60 text-[6rem] font-[800]" aria-live="assertive">
              {count}
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 z-20 flex flex-wrap items-center justify-center gap-2 bg-gradient-to-t from-black/80 to-transparent p-3">
            <button type="button" className={cx('ui-btn', running && 'ui-btn-ghost')} onClick={start}>
              {running ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />} {running ? 'Pause' : 'Start'}
            </button>
            <button type="button" className="ui-btn ui-btn-ghost" onClick={reset}>
              <RotateCcw size={14} aria-hidden="true" /> Restart
            </button>
            <button type="button" className="ui-btn ui-btn-ghost" onClick={() => setS((p) => ({ ...p, speed: Math.max(5, p.speed - 5) }))} aria-label="Slower">
              −
            </button>
            <span className="min-w-[4.5rem] text-center text-[0.75rem] tabular-nums text-white/80">{s.speed} px/s</span>
            <button type="button" className="ui-btn ui-btn-ghost" onClick={() => setS((p) => ({ ...p, speed: Math.min(300, p.speed + 5) }))} aria-label="Faster">
              +
            </button>
            <button type="button" className="ui-btn ui-btn-ghost" onClick={fullscreen}>
              <Maximize size={14} aria-hidden="true" /> Full screen
            </button>
          </div>
        </div>
      </div>
    </ToolFrame>
  );
}
