'use client';

import { useEffect, useState } from 'react';
import { Segmented } from '@/components/prototypes/ui';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, guessLocale, money, num, plain } from '../kit';

/**
 * Fuel cost calculator (D-082): trip and monthly fuel cost for petrol, diesel, CNG and electric vehicles, in km or
 * miles, with km/l, L/100 km, mpg (US and UK) or kWh/100 km, round trips and cost per person.
 */

type Fuel = 'liquid' | 'cng' | 'ev';
type Eff = 'kmpl' | 'l100' | 'mpgus' | 'mpguk';

const CURRENCIES = ['USD', 'GBP', 'EUR', 'CAD', 'AUD', 'AED', 'SGD', 'INR'];
const KM_PER_MILE = 1.609344;
const L_PER_USGAL = 3.785411784;
const L_PER_UKGAL = 4.54609;

type Preset = { currency: string; unit: 'km' | 'mi'; distance: string; eff: Eff; economy: string; price: string; priceUnit: 'l' | 'usgal' | 'ukgal'; evPrice: string; daily: string };

/** Starting values by country (typical, editable). The server renders the US set — what search engines see. */
const PRESETS: Record<string, Preset> = {
  US: { currency: 'USD', unit: 'mi', distance: '300', eff: 'mpgus', economy: '28', price: '3.50', priceUnit: 'usgal', evPrice: '0.17', daily: '30' },
  GB: { currency: 'GBP', unit: 'mi', distance: '200', eff: 'mpguk', economy: '45', price: '1.40', priceUnit: 'l', evPrice: '0.25', daily: '20' },
  IN: { currency: 'INR', unit: 'km', distance: '520', eff: 'kmpl', economy: '16', price: '94.7', priceUnit: 'l', evPrice: '8', daily: '30' },
  CA: { currency: 'CAD', unit: 'km', distance: '400', eff: 'l100', economy: '8', price: '1.55', priceUnit: 'l', evPrice: '0.14', daily: '40' },
  AU: { currency: 'AUD', unit: 'km', distance: '400', eff: 'l100', economy: '8', price: '1.95', priceUnit: 'l', evPrice: '0.30', daily: '40' },
  AE: { currency: 'AED', unit: 'km', distance: '150', eff: 'l100', economy: '9', price: '2.80', priceUnit: 'l', evPrice: '0.29', daily: '40' },
  EU: { currency: 'EUR', unit: 'km', distance: '400', eff: 'l100', economy: '6.5', price: '1.75', priceUnit: 'l', evPrice: '0.30', daily: '30' },
  SG: { currency: 'SGD', unit: 'km', distance: '100', eff: 'l100', economy: '7', price: '2.80', priceUnit: 'l', evPrice: '0.30', daily: '30' },
};

export default function FuelCost() {
  const us = PRESETS.US!;
  const [currency, setCurrency] = useState(us.currency);
  const [fuel, setFuel] = useState<Fuel>('liquid');
  const [unit, setUnit] = useState<'km' | 'mi'>(us.unit);
  const [distance, setDistance] = useState(us.distance);
  const [eff, setEff] = useState<Eff>(us.eff);
  const [economy, setEconomy] = useState(us.economy);
  const [price, setPrice] = useState(us.price);
  const [priceUnit, setPriceUnit] = useState<'l' | 'usgal' | 'ukgal'>(us.priceUnit);
  const [cngKm, setCngKm] = useState('25');
  const [cngPrice, setCngPrice] = useState('84');
  const [evUse, setEvUse] = useState('15');
  const [evPrice, setEvPrice] = useState(us.evPrice);
  const [round, setRound] = useState(true);
  const [people, setPeople] = useState('2');
  const [tolls, setTolls] = useState('0');
  const [daily, setDaily] = useState(us.daily);
  // After loading: units, currency and typical prices for the visitor's country.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const p = PRESETS[guessLocale().country];
      if (!p || p === PRESETS.US) return;
      setCurrency(p.currency);
      setUnit(p.unit);
      setDistance(p.distance);
      setEff(p.eff);
      setEconomy(p.economy);
      setPrice(p.price);
      setPriceUnit(p.priceUnit);
      setEvPrice(p.evPrice);
      setDaily(p.daily);
    });
    return () => cancelAnimationFrame(id);
  }, []);
  const [workDays, setWorkDays] = useState('22');
  const fmt = (n: number) => money(n, currency);

  const km = (num(distance) * (unit === 'mi' ? KM_PER_MILE : 1)) * (round ? 2 : 1);
  // Cost per km for the chosen fuel.
  let perKm = 0;
  let used = '';
  if (fuel === 'liquid') {
    const e = num(economy);
    const litresPerKm = e <= 0 ? 0 : eff === 'kmpl' ? 1 / e : eff === 'l100' ? e / 100 : eff === 'mpgus' ? L_PER_USGAL / (e * KM_PER_MILE) : L_PER_UKGAL / (e * KM_PER_MILE);
    const pricePerL = num(price) / (priceUnit === 'l' ? 1 : priceUnit === 'usgal' ? L_PER_USGAL : L_PER_UKGAL);
    perKm = litresPerKm * pricePerL;
    const litres = litresPerKm * km;
    used = priceUnit === 'l' ? `${plain(litres, 1)} litres` : `${plain(litres / (priceUnit === 'usgal' ? L_PER_USGAL : L_PER_UKGAL), 1)} gallons`;
  } else if (fuel === 'cng') {
    const e = num(cngKm);
    perKm = e > 0 ? num(cngPrice) / e : 0;
    used = e > 0 ? `${plain(km / e, 1)} kg of CNG` : '';
  } else {
    const kwhPerKm = num(evUse) / 100;
    perKm = kwhPerKm * num(evPrice);
    used = `${plain(kwhPerKm * km, 1)} kWh`;
  }
  const trip = perKm * km + num(tolls);
  const share = trip / Math.max(1, Math.round(num(people)) || 1);
  const monthKm = num(daily) * (unit === 'mi' ? KM_PER_MILE : 1) * num(workDays);
  const monthly = perKm * monthKm;
  const distLabel = unit === 'km' ? 'km' : 'miles';
  const perDist = unit === 'km' ? perKm : perKm * KM_PER_MILE;

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-2">
        <Panel title="Trip and vehicle">
          <div className="grid gap-3">
            <Segmented
              label="Fuel"
              value={fuel}
              onChange={setFuel}
              options={[
                { value: 'liquid', label: 'Petrol / diesel' },
                { value: 'cng', label: 'CNG' },
                { value: 'ev', label: 'Electric' },
              ]}
            />
            <div className="grid gap-3 @md:grid-cols-2">
              <Field label={`Distance (one way)`}>
                <NumberInput value={distance} onChange={setDistance} suffix={distLabel} />
              </Field>
              <Field label="Units">
                <select className="ui-input" value={unit} onChange={(e) => setUnit(e.target.value as 'km' | 'mi')}>
                  <option value="km">Kilometres</option>
                  <option value="mi">Miles</option>
                </select>
              </Field>
              {fuel === 'liquid' && (
                <>
                  <Field label="Fuel economy">
                    <NumberInput value={economy} onChange={setEconomy} />
                  </Field>
                  <Field label="Measured as">
                    <select className="ui-input" value={eff} onChange={(e) => setEff(e.target.value as Eff)}>
                      <option value="kmpl">km per litre</option>
                      <option value="l100">litres per 100 km</option>
                      <option value="mpgus">miles per gallon (US)</option>
                      <option value="mpguk">miles per gallon (UK)</option>
                    </select>
                  </Field>
                  <Field label="Fuel price">
                    <NumberInput value={price} onChange={setPrice} />
                  </Field>
                  <Field label="Price per">
                    <select className="ui-input" value={priceUnit} onChange={(e) => setPriceUnit(e.target.value as 'l' | 'usgal' | 'ukgal')}>
                      <option value="l">litre</option>
                      <option value="usgal">US gallon</option>
                      <option value="ukgal">UK gallon</option>
                    </select>
                  </Field>
                </>
              )}
              {fuel === 'cng' && (
                <>
                  <Field label="Mileage (km per kg)">
                    <NumberInput value={cngKm} onChange={setCngKm} />
                  </Field>
                  <Field label="CNG price per kg">
                    <NumberInput value={cngPrice} onChange={setCngPrice} />
                  </Field>
                </>
              )}
              {fuel === 'ev' && (
                <>
                  <Field label="Energy use (kWh per 100 km)" hint="Cars 13–20, two-wheelers 2–4.">
                    <NumberInput value={evUse} onChange={setEvUse} />
                  </Field>
                  <Field label="Electricity price per kWh" hint="Home tariff or charger price.">
                    <NumberInput value={evPrice} onChange={setEvPrice} />
                  </Field>
                </>
              )}
              <Field label="Tolls and parking">
                <NumberInput value={tolls} onChange={setTolls} />
              </Field>
              <Field label="People sharing the cost">
                <NumberInput value={people} onChange={setPeople} />
              </Field>
              <Field label="Currency">
                <select className="ui-input" value={currency} onChange={(e) => setCurrency(e.target.value)}>
                  {CURRENCIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <label className="flex items-end gap-2 pb-2 text-[0.78rem] text-fg-2">
                <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={round} onChange={(e) => setRound(e.target.checked)} />
                Round trip (there and back)
              </label>
            </div>
          </div>
        </Panel>
        <div className="grid content-start gap-4">
          <Panel title="Trip cost">
            <BigResult label={round ? 'Round trip' : 'One way'} value={fmt(trip)} sub={`${plain(unit === 'km' ? km : km / KM_PER_MILE, 0)} ${distLabel}${used ? ` · ${used}` : ''}`} />
            <dl className="mt-3 text-[0.85rem]">
              <ResultRow label={`Cost per ${unit === 'km' ? 'km' : 'mile'}`} value={money(perDist, currency, 2)} />
              <ResultRow label={`Each of ${Math.max(1, Math.round(num(people)) || 1)} people pays`} value={fmt(share)} strong />
            </dl>
          </Panel>
          <Panel title="Daily commute">
            <div className="grid gap-3 @md:grid-cols-2">
              <Field label={`Distance a day (${distLabel})`}>
                <NumberInput value={daily} onChange={setDaily} />
              </Field>
              <Field label="Days a month">
                <NumberInput value={workDays} onChange={setWorkDays} />
              </Field>
            </div>
            <dl className="mt-3 text-[0.85rem]">
              <ResultRow label="Fuel a month" value={fmt(monthly)} strong />
              <ResultRow label="Fuel a year" value={fmt(monthly * 12)} />
            </dl>
          </Panel>
        </div>
      </div>
    </ToolFrame>
  );
}
