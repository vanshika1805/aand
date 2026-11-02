# Benchmarks — how a "timed" result is measured (D-052)

A solution's headline `result` may say `basis: 'timed'` only after the task has been timed this way. Until then,
use a step count on the demo (`'steps'`) or a fact about how the system works (`'fact'`).

## The protocol

1. **Define one task** in a sentence, the same for both ways — e.g. "make one GST invoice with three items for a
   buyer in another state".
2. **Name the manual way** exactly as businesses do it today (a Word or Excel template, WhatsApp, a paper
   register…) and prepare it with the same sample data the demo uses.
3. **Three people × three runs each** for both ways. People who have not practised the demo for more than five
   minutes, so it isn't an expert's best time.
4. **Time the demo** with the built-in stopwatch: open the page with `?bench`
   (e.g. `/solutions/gst-billing-software?bench`). It starts on the first click inside the demo; press Stop when
   the task is done. It lists the runs and the median.
5. **Time the manual way** with any stopwatch, from the first action to the finished output.
6. **Use the median** of the nine runs for each way, rounded sensibly ("5 min", "30 s").
7. **Record it** below, then update the solution in `src/content/solutions/`:
   `result: { label, before: '5 min', after: '30 s', basis: 'timed', how: 'Median of 9 timed runs… (Mon YYYY)' }`,
   and set the calculator's `minutesWithSystem` to the same median.

## Log

| Solution | Task | Manual way | Manual median | Demo median | Date | Who |
|---|---|---|---|---|---|---|
| — | — | — | — | — | — | — |
