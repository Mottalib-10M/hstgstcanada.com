/**
 * Trousse de rédaction (CONTRIBUTING-PAGES.md) : tout chiffre écrit dans une page vient d'ici, jamais tapé à la main.
 *   K.P params-2026.json · K.PROVS · K.prov(code, lang) · K.provIn(code, lang) · K.rate(code) · K.cur(code) {fed, prov}
 *   K.periods(code), K.periodEnd(code, i), K.at(code, iso), K.rateAt(code, i), K.system(code), K.taxName(code, lang)
 *   K.add(montant, code, article?, période?), K.remove(total, code, article?, période?) → { pre, fedTax, provTax, tax, total, fedRate, provRate, exact, rule }
 *   K.item(code, article, prixAvantTaxes) → { fed, prov, rule }
 *   K.gap(unit, qty, code), K.place(code, montant), K.small([q1..q4], seuil), K.quick({pe, supply, group, sales, expenses}), K.quickRate(pe, supply, group)
 *   K.itc({paid, prov, use, meals}), K.reporting({revenue, prior, current}), K.tier(montant), K.nhr(prix), K.fthb(prix, tps), K.housing({price, prov, first})
 *   K.tool(kind, lang, args)    lance un calculateur et rend sa carte de résultat
 *   K.fr / K.en    m (montant sans cents), c (montant au cent), p (pourcentage arrondi), r (taux officiel avec ses décimales), n (nombre), day (date)
 */
import P from '../data/params-2026.json';
import { runTool, provName, provIn, itemLabel, periodLabel } from './tool-specs';
import { formatMoney, formatNumber, formatPercent, formatRate, displayDate, type Lang } from './format';
import { PROVS, addTax, removeTax, current, rateOf, periodsOf, periodEnd, periodAt, systemOf, taxName, itemRates, roundingGap, placeOfSupply, smallSupplier, quickMethod, quickRate, itc, reporting, invoiceTier, nhr, fthb, housing, cents, type Prov } from './engine/tax';

const fmt = (l: Lang) => ({
  m: (x: number) => `${x < -0.5 ? '-' : ''}${formatMoney(Math.abs(Math.round(x)), 0, l)}`,
  c: (x: number) => `${x < 0 ? '-' : ''}${formatMoney(Math.abs(x), 2, l)}`,
  p: (x: number, d = 1) => formatPercent(x, d, l),
  n: (x: number) => formatNumber(x, 0, l),
  r: (x: number) => formatRate(x, l),
  day: (iso: string) => displayDate(iso, l === 'fr' ? 'fr-CA' : 'en-CA'),
});
export const KIT = {
  P, YEAR: P.year, PROVS,
  prov: provName, provIn, itemLabel, periodLabel,
  rate: (p: Prov) => rateOf(p), rateAt: (p: Prov, i: number) => rateOf(p, i), cur: current, periods: periodsOf, periodEnd, at: periodAt, system: systemOf, taxName,
  add: addTax, remove: removeTax, item: itemRates, gap: roundingGap, place: placeOfSupply, small: smallSupplier, quick: quickMethod, quickRate, itc, reporting, tier: invoiceTier, nhr, fthb, housing, cents,
  tool: runTool,
  fr: fmt('fr'), en: fmt('en'), fmt,
};
export type Kit = typeof KIT;
