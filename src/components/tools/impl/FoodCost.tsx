'use client';

import { useEffect, useRef, useState } from 'react';
import { Plus, Trash } from 'lucide-react';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, guessLocale, money, num, pct, round2 } from '../kit';

/**
 * Food cost calculator (D-082): recipe costing from purchase prices with unit conversion and yield (trim loss),
 * cost per portion, the menu price for a target food-cost %, and the food-cost % of a price you already charge.
 */

const CURRENCIES = ['USD', 'GBP', 'EUR', 'CAD', 'AUD', 'AED', 'SGD', 'INR'];
const UNITS = ['kg', 'g', 'lb', 'oz', 'L', 'ml', 'fl oz', 'gal', 'pc', 'dozen'] as const;
type Unit = (typeof UNITS)[number];

/** Base units: grams, millilitres, pieces. */
const TO_BASE: Record<Unit, { base: 'g' | 'ml' | 'pc'; f: number }> = {
  kg: { base: 'g', f: 1000 },
  g: { base: 'g', f: 1 },
  lb: { base: 'g', f: 453.59237 },
  oz: { base: 'g', f: 28.349523 },
  L: { base: 'ml', f: 1000 },
  ml: { base: 'ml', f: 1 },
  'fl oz': { base: 'ml', f: 29.573530 },
  gal: { base: 'ml', f: 3785.411784 },
  pc: { base: 'pc', f: 1 },
  dozen: { base: 'pc', f: 12 },
};

interface Row {
  id: number;
  name: string;
  price: string;
  packQty: string;
  packUnit: Unit;
  used: string;
  usedUnit: Unit;
  yieldPct: string;
}

const r = (id: number, name: string, price: string, packQty: string, packUnit: Unit, used: string, usedUnit: Unit, yieldPct = '100'): Row => ({ id, name, price, packQty, packUnit, used, usedUnit, yieldPct });

function rowCost(row: Row): number | null {
  const a = TO_BASE[row.packUnit];
  const b = TO_BASE[row.usedUnit];
  if (a.base !== b.base) return null;
  const pack = num(row.packQty) * a.f;
  const used = num(row.used) * b.f;
  const y = Math.min(100, Math.max(1, num(row.yieldPct) || 100)) / 100;
  if (pack <= 0) return 0;
  return (num(row.price) / pack) * (used / y);
}

/** Sample recipes: US-style on the server (what search engines see); Indian prices for visitors in India. */
const SAMPLES = {
  USD: {
    recipe: 'Margherita pizza (12-inch)',
    portions: '4',
    extras: '0.75',
    menuPrice: '14',
    rows: (): Row[] => [
      r(1, 'Pizza flour', '18', '25', 'lb', '1.25', 'lb'),
      r(2, 'Mozzarella', '22', '5', 'lb', '1.5', 'lb'),
      r(3, 'Tomato sauce', '6', '106', 'oz', '16', 'oz'),
      r(4, 'Olive oil', '25', '101', 'fl oz', '2', 'fl oz'),
      r(5, 'Fresh basil', '3', '1', 'oz', '0.5', 'oz', '90'),
      r(6, 'Yeast, salt and gas', '1', '1', 'pc', '1', 'pc'),
    ],
  },
  INR: {
    recipe: 'Paneer butter masala',
    portions: '4',
    extras: '12',
    menuPrice: '320',
    rows: (): Row[] => [
      r(1, 'Paneer', '420', '1', 'kg', '500', 'g'),
      r(2, 'Butter', '280', '500', 'g', '50', 'g'),
      r(3, 'Tomatoes', '40', '1', 'kg', '400', 'g', '90'),
      r(4, 'Onions', '35', '1', 'kg', '200', 'g', '90'),
      r(5, 'Fresh cream', '70', '200', 'ml', '100', 'ml'),
      r(6, 'Cashews', '1000', '1', 'kg', '30', 'g'),
      r(7, 'Spices, oil and gas', '25', '1', 'pc', '1', 'pc'),
    ],
  },
};

export default function FoodCost() {
  const [currency, setCurrencyRaw] = useState('USD');
  const [recipe, setRecipe] = useState(SAMPLES.USD.recipe);
  const [portions, setPortions] = useState(SAMPLES.USD.portions);
  const [extras, setExtras] = useState(SAMPLES.USD.extras);
  const [target, setTarget] = useState('30');
  const [menuPrice, setMenuPrice] = useState(SAMPLES.USD.menuPrice);
  const [rows, setRows] = useState<Row[]>(SAMPLES.USD.rows);
  const touched = useRef(false);
  const setCurrency = (c: string) => {
    touched.current = true;
    setCurrencyRaw(c);
  };
  // After loading: switch to the visitor's currency, and to the Indian sample recipe for visitors in India.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (touched.current) return;
      const local = guessLocale().currency;
      if (local === 'INR') {
        const sIn = SAMPLES.INR;
        setRecipe(sIn.recipe);
        setPortions(sIn.portions);
        setExtras(sIn.extras);
        setMenuPrice(sIn.menuPrice);
        setRows(sIn.rows());
      }
      if (CURRENCIES.includes(local)) setCurrencyRaw(local);
    });
    return () => cancelAnimationFrame(id);
  }, []);
  const [nextId, setNextId] = useState(20);
  const fmt = (n: number) => money(n, currency);
  const set = (id: number, p: Partial<Row>) => setRows((rs) => rs.map((x) => (x.id === id ? { ...x, ...p } : x)));

  const costs = rows.map(rowCost);
  const total = round2(costs.reduce<number>((s, c) => s + (c ?? 0), 0));
  const n = Math.max(1, num(portions));
  const perPortion = round2(total / n + num(extras));
  const t = Math.min(95, Math.max(1, num(target) || 30));
  const suggested = perPortion / (t / 100);
  const price = num(menuPrice);
  const actualPct = price > 0 ? (perPortion / price) * 100 : 0;

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Panel title="Recipe">
          <div className="grid gap-3 @md:grid-cols-3">
            <Field label="Dish" className="@md:col-span-2">
              <input className="ui-input" value={recipe} onChange={(e) => setRecipe(e.target.value)} />
            </Field>
            <Field label="Currency">
              <select className="ui-input" value={currency} onChange={(e) => setCurrency(e.target.value)}>
                {CURRENCIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
            <Field label="Portions the recipe makes">
              <NumberInput value={portions} onChange={setPortions} />
            </Field>
            <Field label="Packaging / extras per portion" hint="Box, napkin, garnish…">
              <NumberInput value={extras} onChange={setExtras} />
            </Field>
          </div>
          <ul className="mt-4 space-y-2">
            {rows.map((row, i) => {
              const c = costs[i];
              return (
                <li key={row.id} className="rounded-[0.7rem] border border-line bg-bg p-3">
                  <div className="flex items-end gap-2">
                    <Field label={`Ingredient ${i + 1}`} className="flex-1">
                      <input className="ui-input" value={row.name} onChange={(e) => set(row.id, { name: e.target.value })} />
                    </Field>
                    <p className="pb-2 text-right text-[0.8rem] font-[750] tabular-nums">{c === null ? <span className="ui-bad text-[0.7rem]">Units don’t match</span> : fmt(round2(c))}</p>
                    <button type="button" className="ui-icon-btn" onClick={() => setRows((rs) => rs.filter((x) => x.id !== row.id))} aria-label={`Remove ${row.name || 'ingredient'}`}>
                      <Trash size={15} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2 @md:grid-cols-6">
                    <Field label="You pay">
                      <NumberInput value={row.price} onChange={(v) => set(row.id, { price: v })} />
                    </Field>
                    <Field label="For">
                      <NumberInput value={row.packQty} onChange={(v) => set(row.id, { packQty: v })} />
                    </Field>
                    <Field label="Unit">
                      <select className="ui-input" value={row.packUnit} onChange={(e) => set(row.id, { packUnit: e.target.value as Unit })}>
                        {UNITS.map((u) => (
                          <option key={u}>{u}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Recipe uses">
                      <NumberInput value={row.used} onChange={(v) => set(row.id, { used: v })} />
                    </Field>
                    <Field label="Unit">
                      <select className="ui-input" value={row.usedUnit} onChange={(e) => set(row.id, { usedUnit: e.target.value as Unit })}>
                        {UNITS.map((u) => (
                          <option key={u}>{u}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Yield %">
                      <NumberInput value={row.yieldPct} onChange={(v) => set(row.id, { yieldPct: v })} suffix="%" />
                    </Field>
                  </div>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            className="ui-btn mt-3"
            onClick={() => {
              setRows((rs) => [...rs, r(nextId, '', '', '1', 'kg', '', 'g')]);
              setNextId((x) => x + 1);
            }}
          >
            <Plus size={14} aria-hidden="true" /> Add ingredient
          </button>
          <p className="mt-2 text-[0.68rem] text-fg-3">Yield is the usable share after peeling and trimming — 90% means 10% is thrown away, so you buy more than the recipe uses.</p>
        </Panel>
        <div className="grid content-start gap-4">
          <Panel title="Cost">
            <BigResult label="Cost per portion" value={fmt(perPortion)} sub={`${recipe || 'Recipe'} · ${fmt(total)} for ${n} portion${n === 1 ? '' : 's'}`} />
            <dl className="mt-3 text-[0.85rem]">
              <ResultRow label="Ingredients per portion" value={fmt(round2(total / n))} />
              <ResultRow label="Packaging / extras" value={fmt(num(extras))} />
            </dl>
          </Panel>
          <Panel title="Menu price">
            <Field label="Target food cost">
              <NumberInput value={target} onChange={setTarget} suffix="%" />
            </Field>
            <dl className="mt-3 text-[0.85rem]">
              <ResultRow label={`Price at ${pct(t)} food cost`} value={fmt(round2(suggested))} strong />
              <ResultRow label="Rounded up" value={fmt(Math.ceil(suggested / 5) * 5)} />
            </dl>
            <div className="mt-4 border-t border-line pt-3">
              <Field label="Or check a price you charge (before tax)">
                <NumberInput value={menuPrice} onChange={setMenuPrice} />
              </Field>
              <dl className="mt-3 text-[0.85rem]">
                <ResultRow label="Food cost %" value={<span className={actualPct > 35 ? 'ui-bad' : 'ui-ok'}>{price > 0 ? pct(actualPct) : '—'}</span>} />
                <ResultRow label="Gross profit per portion" value={price > 0 ? fmt(round2(price - perPortion)) : '—'} />
              </dl>
            </div>
            <p className="mt-3 text-[0.7rem] text-fg-3">Most restaurants aim for 28–35% food cost. In India, restaurant food usually carries 5% GST on top of the menu price.</p>
          </Panel>
        </div>
      </div>
    </ToolFrame>
  );
}
