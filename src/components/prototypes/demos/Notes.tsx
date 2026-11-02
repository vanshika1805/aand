import { cx } from '@/lib/utils';

/**
 * "Why it works" notes beside a phone prototype: the note for the current screen lights up,
 * so visitors see the business reason behind each step.
 */
export function Notes({ notes, title = 'Why each screen works' }: { notes: { title: string; text: string; active: boolean }[]; title?: string }) {
  return (
    <div className="w-full max-w-[20rem] text-[0.92rem] @2xl:pt-6">
      <p className="t-label text-fg-3">{title}</p>
      <ol className="mt-4 space-y-2.5">
        {notes.map((n, i) => (
          <li key={n.title} aria-current={n.active ? 'step' : undefined} className={cx('ui-note', n.active && 'is-active')}>
            <span className="ui-note-num" aria-hidden="true">
              {i + 1}
            </span>
            <span>
              <span className="block font-[750]">{n.title}</span>
              <span className="mt-0.5 block text-[0.84rem] text-fg-2">{n.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
