'use client';

import { useRef } from 'react';
import { Plus, Trash } from 'lucide-react';
import { cx } from '@/lib/utils';
import { Field, NumberInput, formatDocDate, num, plain, printNode, round2, todayIso, useStoredState } from '../kit';
import { DocShell, Letterhead, OrgEditor, Paper, Section, useOrg } from '../doc';

/**
 * Report card maker (D-082): marks per subject with automatic percentage, grade (CBSE-style 8-point scale or a
 * simple letter scale), pass/fail at 33% per subject, attendance, remarks and signatures. One A4 page.
 */

type Scale = 'cbse' | 'letter' | 'none';

interface Subject {
  id: number;
  name: string;
  max: string;
  marks: string;
}

interface Draft {
  v: 1;
  exam: string;
  session: string;
  student: Record<'name' | 'father' | 'mother' | 'cls' | 'roll' | 'admission' | 'dob', string>;
  subjects: Subject[];
  scale: Scale;
  passPct: string;
  present: string;
  workingDays: string;
  rank: string;
  remarks: string;
  promoted: string;
  resultDate: string;
  nextId: number;
}

const SCALES: Record<Exclude<Scale, 'none'>, { min: number; grade: string }[]> = {
  cbse: [
    { min: 91, grade: 'A1' },
    { min: 81, grade: 'A2' },
    { min: 71, grade: 'B1' },
    { min: 61, grade: 'B2' },
    { min: 51, grade: 'C1' },
    { min: 41, grade: 'C2' },
    { min: 33, grade: 'D' },
    { min: 0, grade: 'E' },
  ],
  letter: [
    { min: 90, grade: 'A+' },
    { min: 75, grade: 'A' },
    { min: 60, grade: 'B' },
    { min: 45, grade: 'C' },
    { min: 33, grade: 'D' },
    { min: 0, grade: 'E' },
  ],
};

function gradeFor(pct: number, scale: Scale): string {
  if (scale === 'none') return '';
  return SCALES[scale].find((g) => pct >= g.min)?.grade ?? '';
}

function legend(scale: Scale): string {
  if (scale === 'none') return '';
  const s = SCALES[scale];
  return s.map((g, i) => `${g.grade} ${i === 0 ? `${g.min}–100` : `${g.min}–${s[i - 1]!.min - 1}`}`).join(' · ');
}

function sample(): Draft {
  const y = Number(todayIso().slice(0, 4));
  const m = Number(todayIso().slice(5, 7));
  const start = m >= 4 ? y : y - 1;
  return {
    v: 1,
    exam: 'Half-Yearly Examination',
    session: `${start}-${String((start + 1) % 100).padStart(2, '0')}`,
    student: { name: 'Aarav Mishra', father: 'Mr. Rakesh Mishra', mother: 'Mrs. Sunita Mishra', cls: 'Class 8 – A', roll: '17', admission: 'ADM/2021/0342', dob: '2013-03-12' },
    subjects: [
      { id: 1, name: 'English', max: '100', marks: '84' },
      { id: 2, name: 'Hindi', max: '100', marks: '78' },
      { id: 3, name: 'Mathematics', max: '100', marks: '92' },
      { id: 4, name: 'Science', max: '100', marks: '88' },
      { id: 5, name: 'Social Science', max: '100', marks: '74' },
      { id: 6, name: 'Computer Science', max: '50', marks: '46' },
    ],
    scale: 'cbse',
    passPct: '33',
    present: '96',
    workingDays: '104',
    rank: '',
    remarks: 'Aarav is attentive in class and shows real strength in Mathematics and Science. More reading practice will help in Social Science.',
    promoted: '',
    resultDate: todayIso(),
    nextId: 10,
  };
}

const isDraft = (v: unknown) => Boolean(v && (v as Draft).v === 1 && Array.isArray((v as Draft).subjects) && (v as Draft).student);

export default function ReportCard() {
  const [org, setOrg] = useOrg();
  const [d, setD] = useStoredState<Draft>('aan-tools-report-card', sample, isDraft);
  const paperRef = useRef<HTMLDivElement>(null);
  const patch = (p: Partial<Draft>) => setD((x) => ({ ...x, ...p }));
  const setStudent = (k: keyof Draft['student'], v: string) => setD((x) => ({ ...x, student: { ...x.student, [k]: v } }));
  const setSubject = (id: number, p: Partial<Subject>) => setD((x) => ({ ...x, subjects: x.subjects.map((s) => (s.id === id ? { ...s, ...p } : s)) }));

  const pass = num(d.passPct) || 33;
  const rows = d.subjects
    .filter((s) => s.name.trim())
    .map((s) => {
      const max = num(s.max);
      const marks = Math.min(num(s.marks), max || Infinity);
      const pct = max > 0 ? (marks / max) * 100 : 0;
      return { ...s, maxN: max, marksN: marks, pct, grade: gradeFor(pct, d.scale), fail: max > 0 && pct < pass };
    });
  const totalMax = rows.reduce((s, r) => s + r.maxN, 0);
  const total = rows.reduce((s, r) => s + r.marksN, 0);
  const overall = totalMax ? round2((total / totalMax) * 100) : 0;
  const failed = rows.filter((r) => r.fail);
  const result = rows.length === 0 ? '—' : failed.length ? `Needs improvement in ${failed.map((r) => r.name).join(', ')}` : d.promoted ? `Passed — promoted to ${d.promoted}` : 'Passed';
  const attendance = num(d.workingDays) > 0 ? round2((num(d.present) / num(d.workingDays)) * 100) : null;
  const cell = 'border border-[rgb(14_14_18/0.16)] px-[0.7em] py-[0.38em]';

  const editor = (
    <>
      <OrgEditor org={org} setOrg={setOrg} title="School" regLabel="Affiliation no. (optional)" showSign={false} />
      <Section title="Exam and student" aside={d.student.name}>
        <div className="grid gap-3 @md:grid-cols-2">
          <Field label="Exam / term">
            <input className="ui-input" value={d.exam} onChange={(e) => patch({ exam: e.target.value })} />
          </Field>
          <Field label="Session">
            <input className="ui-input" value={d.session} onChange={(e) => patch({ session: e.target.value })} />
          </Field>
          <Field label="Student name">
            <input className="ui-input" value={d.student.name} onChange={(e) => setStudent('name', e.target.value)} />
          </Field>
          <Field label="Class & section">
            <input className="ui-input" value={d.student.cls} onChange={(e) => setStudent('cls', e.target.value)} />
          </Field>
          <Field label="Father’s / guardian’s name">
            <input className="ui-input" value={d.student.father} onChange={(e) => setStudent('father', e.target.value)} />
          </Field>
          <Field label="Mother’s name">
            <input className="ui-input" value={d.student.mother} onChange={(e) => setStudent('mother', e.target.value)} />
          </Field>
          <Field label="Roll no.">
            <input className="ui-input" value={d.student.roll} onChange={(e) => setStudent('roll', e.target.value)} />
          </Field>
          <Field label="Admission no.">
            <input className="ui-input" value={d.student.admission} onChange={(e) => setStudent('admission', e.target.value)} />
          </Field>
          <Field label="Date of birth">
            <input type="date" className="ui-input" value={d.student.dob} onChange={(e) => setStudent('dob', e.target.value)} />
          </Field>
        </div>
      </Section>
      <Section title="Marks" aside={`${plain(overall, 2)}%`}>
        <ul className="space-y-2">
          {d.subjects.map((s, i) => (
            <li key={s.id} className="flex items-end gap-2">
              <Field label={i === 0 ? 'Subject' : <span className="sr-only">Subject</span>} className="flex-1">
                <input className="ui-input" value={s.name} onChange={(e) => setSubject(s.id, { name: e.target.value })} />
              </Field>
              <Field label={i === 0 ? 'Marks' : <span className="sr-only">Marks</span>} className="w-20">
                <NumberInput value={s.marks} onChange={(v) => setSubject(s.id, { marks: v })} />
              </Field>
              <Field label={i === 0 ? 'Out of' : <span className="sr-only">Out of</span>} className="w-20">
                <NumberInput value={s.max} onChange={(v) => setSubject(s.id, { max: v })} />
              </Field>
              <button type="button" className="ui-icon-btn" onClick={() => setD((x) => ({ ...x, subjects: x.subjects.filter((y) => y.id !== s.id) }))} aria-label={`Remove ${s.name || 'subject'}`}>
                <Trash size={15} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="ui-btn ui-btn-ghost mt-3" onClick={() => setD((x) => ({ ...x, nextId: x.nextId + 1, subjects: [...x.subjects, { id: x.nextId, name: '', max: '100', marks: '' }] }))}>
          <Plus size={14} aria-hidden="true" /> Add subject
        </button>
        <div className="mt-4 grid gap-3 border-t border-line pt-3 @md:grid-cols-2">
          <Field label="Grading">
            <select className="ui-input" value={d.scale} onChange={(e) => patch({ scale: e.target.value as Scale })}>
              <option value="cbse">CBSE-style 8-point (A1 – E)</option>
              <option value="letter">Letter grades (A+ – E)</option>
              <option value="none">Marks only, no grades</option>
            </select>
          </Field>
          <Field label="Pass mark per subject">
            <NumberInput value={d.passPct} onChange={(v) => patch({ passPct: v })} suffix="%" />
          </Field>
        </div>
      </Section>
      <Section title="Attendance, remarks and result">
        <div className="grid gap-3 @md:grid-cols-2">
          <Field label="Days present">
            <NumberInput value={d.present} onChange={(v) => patch({ present: v })} />
          </Field>
          <Field label="Working days">
            <NumberInput value={d.workingDays} onChange={(v) => patch({ workingDays: v })} />
          </Field>
          <Field label="Rank in class (optional)">
            <input className="ui-input" value={d.rank} onChange={(e) => patch({ rank: e.target.value })} />
          </Field>
          <Field label="Promoted to (final exam only)">
            <input className="ui-input" value={d.promoted} onChange={(e) => patch({ promoted: e.target.value })} placeholder="e.g. Class 9" />
          </Field>
          <Field label="Teacher’s remarks" className="@md:col-span-2">
            <textarea className="ui-input !min-h-[4.5rem] resize-y" value={d.remarks} onChange={(e) => patch({ remarks: e.target.value })} />
          </Field>
          <Field label="Result date">
            <input type="date" className="ui-input" value={d.resultDate} onChange={(e) => patch({ resultDate: e.target.value })} />
          </Field>
        </div>
      </Section>
    </>
  );

  const info: [string, string][] = [
    ['Student', d.student.name],
    ['Class', d.student.cls],
    ['Roll no.', d.student.roll],
    ['Admission no.', d.student.admission],
    ['Father / guardian', d.student.father],
    ['Mother', d.student.mother],
    ['Date of birth', d.student.dob ? formatDocDate(d.student.dob) : ''],
    ['Session', d.session],
  ];

  const paper = (
    <Paper paperRef={paperRef} a4>
      <Letterhead org={org} />
      <div className="mt-[1.2em] text-center">
        <p className="text-[1.25em] font-[800] tracking-[0.12em]">REPORT CARD</p>
        <p className="text-[0.95em] text-[#4a4a52]">
          {d.exam}
          {d.session ? ` · Session ${d.session}` : ''}
        </p>
      </div>
      <dl className="mt-[1em] grid grid-cols-2 gap-x-[1.6em] text-[0.95em]">
        {info
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k} className="flex justify-between gap-[1em] border-b border-dotted border-[rgb(14_14_18/0.15)] py-[0.25em]">
              <dt className="text-[#63636b]">{k}</dt>
              <dd className="text-right font-[650]">{v}</dd>
            </div>
          ))}
      </dl>
      <table className="mt-[1.2em] w-full border-collapse text-[0.95em] tabular-nums">
        <thead>
          <tr style={{ background: `${org.color}16` }}>
            <th className={cx(cell, 'w-[2.6em] text-left font-[700]')}>#</th>
            <th className={cx(cell, 'text-left font-[700]')}>Subject</th>
            <th className={cx(cell, 'text-right font-[700]')}>Max</th>
            <th className={cx(cell, 'text-right font-[700]')}>Obtained</th>
            <th className={cx(cell, 'text-right font-[700]')}>%</th>
            {d.scale !== 'none' && <th className={cx(cell, 'text-center font-[700]')}>Grade</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.id}>
              <td className={cell}>{i + 1}</td>
              <td className={cell}>{r.name}</td>
              <td className={cx(cell, 'text-right')}>{plain(r.maxN, 1)}</td>
              <td className={cx(cell, 'text-right font-[650]', r.fail && 'text-[#b91c1c]')}>{plain(r.marksN, 1)}</td>
              <td className={cx(cell, 'text-right')}>{plain(r.pct, 1)}</td>
              {d.scale !== 'none' && <td className={cx(cell, 'text-center font-[700]')}>{r.grade}</td>}
            </tr>
          ))}
          <tr className="font-[800]">
            <td className={cell} />
            <td className={cell}>Total</td>
            <td className={cx(cell, 'text-right')}>{plain(totalMax, 1)}</td>
            <td className={cx(cell, 'text-right')}>{plain(total, 1)}</td>
            <td className={cx(cell, 'text-right')}>{plain(overall, 2)}</td>
            {d.scale !== 'none' && <td className={cx(cell, 'text-center')}>{gradeFor(overall, d.scale)}</td>}
          </tr>
        </tbody>
      </table>
      <div className="mt-[1em] grid grid-cols-2 gap-[0.6em] text-[0.95em] @lg:grid-cols-4">
        {[
          ['Percentage', `${plain(overall, 2)}%`],
          ['Overall grade', d.scale === 'none' ? '—' : gradeFor(overall, d.scale)],
          ['Attendance', attendance === null ? '—' : `${plain(num(d.present), 0)}/${plain(num(d.workingDays), 0)} (${plain(attendance, 1)}%)`],
          ['Rank', d.rank || '—'],
        ].map(([k, v]) => (
          <div key={k} className="rounded-[0.45em] px-[0.8em] py-[0.5em]" style={{ background: `${org.color}10` }}>
            <p className="text-[0.78em] font-[700] uppercase tracking-[0.08em] text-[#63636b]">{k}</p>
            <p className="font-[800]">{v}</p>
          </div>
        ))}
      </div>
      <p className="mt-[0.9em]">
        <span className="font-[700]">Result: </span>
        <span className={cx('font-[650]', failed.length > 0 && 'text-[#b91c1c]')}>{result}</span>
      </p>
      {d.remarks && (
        <div className="mt-[0.7em]">
          <p className="font-[700]">Teacher’s remarks</p>
          <p className="text-[#3f3f46]">{d.remarks}</p>
        </div>
      )}
      <div className="mt-auto pt-[2.4em]">
        <div className="grid grid-cols-3 gap-[1.5em] text-center text-[0.9em] text-[#63636b]">
          {['Class teacher', 'Principal', 'Parent / guardian'].map((s) => (
            <p key={s} className="border-t border-[rgb(14_14_18/0.35)] pt-[0.3em]">
              {s}
            </p>
          ))}
        </div>
        <div className="mt-[1em] flex flex-wrap justify-between gap-[1em] text-[0.78em] text-[#63636b]">
          <p>{legend(d.scale) && `Grades: ${legend(d.scale)}`}</p>
          <p>Date: {formatDocDate(d.resultDate)}</p>
        </div>
      </div>
    </Paper>
  );

  return <DocShell editor={editor} preview={paper} onSample={() => setD(sample())} onPrint={() => printNode(paperRef.current)} />;
}
