/**
 * Moteur des taxes de vente canadiennes. Fonctions pures, tout en dollars arrondis au cent, chaque taux lu
 * dans params-2026.json : un changement (budget fédéral du 5 novembre 2026, budget provincial) se fait en
 * ajoutant une période datée dans le fichier, sans toucher au code ni aux pages.
 */
import P from '../../data/params-2026.json';

export const PROVS = ['AB', 'BC', 'MB', 'NB', 'NL', 'NT', 'NS', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'] as const;
export type Prov = (typeof PROVS)[number];
export type System = 'gst' | 'hst' | 'pst' | 'qst';
export type Item = 'standard' | 'grocery' | 'book' | 'kids' | 'meal';
export interface Period { from: string; fed: number; prov: number }
interface ProvData { system: System; periods: Period[]; provLabel?: { en: string; fr: string } }
const D = P.provinces as unknown as Record<Prov, ProvData>;
const I = P.items as unknown as Record<string, { fedZero?: boolean; provZero?: string[]; hstRebate?: string[]; provZeroUpTo?: Record<string, number>; hstRebateUpTo?: Record<string, number> }>;

/** Arrondi au cent, demi-cent vers le haut (RC4022). Le petit décalage absorbe l'erreur des flottants (10,10 × 5 % = 0,505). */
export const cents = (x: number) => Math.round((x + (x >= 0 ? 1e-9 : -1e-9)) * 100) / 100;
export const systemOf = (p: Prov) => D[p].system;
export const periodsOf = (p: Prov): Period[] => D[p].periods;
export const currentIndex = (p: Prov) => D[p].periods.length - 1;
export const current = (p: Prov): Period => D[p].periods[currentIndex(p)];
export const rateOf = (p: Prov, i = currentIndex(p)) => { const x = D[p].periods[Math.min(i, currentIndex(p))]; return x.fed + x.prov; };
/** Dernier jour d'une période ; null pour celle en vigueur. */
export function periodEnd(p: Prov, i: number): string | null {
  const next = D[p].periods[i + 1];
  if (!next) return null;
  const d = new Date(`${next.from}T12:00:00Z`); d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}
/** Période en vigueur à une date ISO, null avant le 1er avril 2013 (début du tableau officiel de l'ARC). */
export function periodAt(p: Prov, iso: string): number | null {
  const ps = D[p].periods;
  if (iso < ps[0].from) return null;
  let k = 0;
  for (let i = 0; i < ps.length; i++) if (iso >= ps[i].from) k = i;
  return k;
}
/** Nom de la taxe provinciale ; pour le système harmonisé, la part provinciale de la TVH. */
export function provLabel(p: Prov, l: 'en' | 'fr'): string {
  const d = D[p];
  if (d.system === 'hst') return l === 'fr' ? 'TVH, part provinciale' : 'HST, provincial part';
  return d.provLabel?.[l] ?? '';
}
export const fedLabel = (p: Prov, l: 'en' | 'fr') => (D[p].system === 'hst' ? (l === 'fr' ? 'TVH, part fédérale' : 'HST, federal part') : (l === 'fr' ? 'TPS' : 'GST'));
export const taxName = (p: Prov, l: 'en' | 'fr') => {
  const s = D[p].system;
  if (s === 'hst') return l === 'fr' ? 'TVH' : 'HST';
  if (s === 'gst') return l === 'fr' ? 'TPS' : 'GST';
  return `${l === 'fr' ? 'TPS' : 'GST'} + ${D[p].provLabel?.[l]}`;
};

/** Taux effectifs d'un article, en vigueur aujourd'hui. `pre` : prix avant taxes, pour les règles à seuil. */
export function itemRates(p: Prov, item: Item, pre: number): { fed: number; prov: number; rule: string } {
  const c = current(p);
  if (item === 'standard') return { fed: c.fed, prov: c.prov, rule: '' };
  const r = I[item];
  const fed = r.fedZero ? 0 : c.fed;
  if (r.provZero?.includes(p)) return { fed, prov: 0, rule: D[p].system === 'hst' || D[p].system === 'gst' ? (fed === 0 ? 'zero' : '') : (fed === 0 ? 'zero' : 'provExempt') };
  if (r.hstRebate?.includes(p)) return { fed, prov: 0, rule: 'rebate' };
  const upTo = r.provZeroUpTo?.[p];
  if (upTo !== undefined) return pre <= upTo ? { fed, prov: 0, rule: 'provExempt' } : { fed, prov: c.prov, rule: 'overLimit' };
  const reb = r.hstRebateUpTo?.[p];
  if (reb !== undefined) return pre <= reb ? { fed, prov: 0, rule: 'rebate' } : { fed, prov: c.prov, rule: 'overLimit' };
  return { fed, prov: c.prov, rule: '' };
}

export interface Breakdown { pre: number; fedRate: number; provRate: number; fedTax: number; provTax: number; tax: number; total: number; rule: string; exact: boolean }

/** Ajoute la taxe à un prix. TVH : une seule taxe, arrondie une fois ; ailleurs, deux taxes arrondies chacune, sur le prix hors taxes. */
function build(p: Prov, pre: number, fedRate: number, provRate: number, rule: string): Breakdown {
  let fedTax: number, provTax: number;
  if (D[p].system === 'hst') {
    const hst = cents(pre * (fedRate + provRate));
    fedTax = Math.min(hst, cents(pre * fedRate));
    provTax = cents(hst - fedTax);
  } else {
    fedTax = cents(pre * fedRate);
    provTax = cents(pre * provRate);
  }
  const tax = cents(fedTax + provTax);
  return { pre: cents(pre), fedRate, provRate, fedTax, provTax, tax, total: cents(pre + tax), rule, exact: true };
}
const ratesFor = (p: Prov, item: Item, pre: number, period?: number) => {
  const i = period ?? currentIndex(p);
  if (i !== currentIndex(p)) { const x = D[p].periods[i]; return { fed: x.fed, prov: x.prov, rule: 'past' }; }
  return itemRates(p, item, pre);
};
export function addTax(amount: number, p: Prov, item: Item = 'standard', period?: number): Breakdown {
  const pre = Math.max(0, amount);
  const r = ratesFor(p, item, pre, period);
  return build(p, pre, r.fed, r.prov, r.rule);
}
/**
 * Retire la taxe d'un total. Le prix hors taxes est cherché au cent près pour que prix + taxes retombe
 * exactement sur le total ; si aucun prix n'y arrive (le total peut sauter de deux cents, à tout taux), exact = false et le
 * prix le plus proche est rendu : l'écart est d'un cent.
 */
export function removeTax(total: number, p: Prov, item: Item = 'standard', period?: number): Breakdown {
  const t = Math.max(0, total);
  const guess = (rate: number) => cents(t / (1 + rate));
  const tryAt = (pre: number) => { const r = ratesFor(p, item, pre, period); return build(p, pre, r.fed, r.prov, r.rule); };
  // Deux passes : la règle à seuil (4 $, 150 $) dépend du prix, donc du taux supposé.
  const candidates: number[] = [];
  const seed = ratesFor(p, item, t, period);
  const low = ratesFor(p, item, guess(seed.fed + seed.prov), period);
  for (const g of [guess(low.fed + low.prov), guess(seed.fed + seed.prov)]) for (const d of [0, -0.01, 0.01, -0.02, 0.02]) candidates.push(cents(g + d));
  let best: Breakdown | null = null;
  for (const c of candidates) {
    if (c < 0) continue;
    const b = tryAt(c);
    // Cohérence : la règle appliquée doit être celle du prix trouvé.
    if (b.total === cents(t)) return b;
    if (!best || Math.abs(b.total - t) < Math.abs(best.total - t)) best = b;
  }
  return { ...(best as Breakdown), exact: false };
}

/* ---------- arrondi : ligne par ligne ou sur le total ---------- */
export function roundingGap(unit: number, qty: number, p: Prov) {
  const c = current(p);
  const line = addTax(unit, p);
  const byLine = cents(line.tax * qty);
  const all = addTax(cents(unit * qty), p);
  return { taxByLine: byLine, taxOnTotal: all.tax, gap: cents(byLine - all.tax), rate: c.fed + c.prov };
}

/* ---------- lieu de fourniture ---------- */
export type SupplyType = 'goods' | 'service' | 'property' | 'person';
/** Le taux suit la province de destination, jamais celle du vendeur. */
export function placeOfSupply(to: Prov, amount: number) {
  const c = current(to);
  const hst = D[to].system === 'hst';
  const charge = hst ? c.fed + c.prov : c.fed;
  return { rate: charge, tax: cents(amount * charge), hst, provRate: hst ? 0 : c.prov, provTaxIfRegistered: hst ? 0 : cents(amount * c.prov) };
}

/* ---------- petit fournisseur ---------- */
/**
 * quarters : du plus ancien au plus récent, quatre trimestres civils. Un trimestre au-dessus du seuil : on
 * cesse de l'être à la fourniture qui fait dépasser. Quatre trimestres au-dessus sans trimestre au-dessus :
 * on cesse à la fin du mois qui suit le trimestre.
 */
export function smallSupplier(quarters: number[], threshold: number) {
  const sum = quarters.reduce((a, b) => a + b, 0);
  const lastOver = (quarters[quarters.length - 1] ?? 0) > threshold;
  const anyOver = quarters.some((q) => q > threshold);
  const status: 'small' | 'single' | 'four' = lastOver || anyOver ? 'single' : sum > threshold ? 'four' : 'small';
  return { sum, threshold, status, room: Math.max(0, threshold - sum), over: Math.max(0, sum - threshold) };
}

/* ---------- méthode rapide ---------- */
const Q = P.quick as unknown as { maxRevenue: number; creditRate: number; creditBase: number; goodsShare: number; qst: { maxRevenue: number; creditBase: number; goods: number; services: number }; columns: Record<Prov, number>; goods: Record<string, Record<string, number>>; goodsCredit: Record<string, number>; services: Record<string, Record<string, number>> };
export const supplyRateKey = (p: Prov) => Math.round(rateOf(p) * 100) >= 13 && D[p].system === 'hst' ? String(Math.round(rateOf(p) * 100)) : '5';
export type QuickGroup = 'goods' | 'services';
export function quickRate(pe: Prov, supply: Prov, group: QuickGroup) {
  const col = String(Q.columns[pe]), key = supplyRateKey(supply);
  return { rate: Q[group][col][key], credit: group === 'goods' && key === '5' ? Q.goodsCredit[col] : 0 };
}
/** Revenu annuel hors taxes, taxables, tout au même lieu de fourniture ; dépenses taxables hors taxes de l'année. */
export function quickMethod(o: { pe: Prov; supply: Prov; group: QuickGroup; sales: number; expenses: number; capitalItc?: number }) {
  const c = current(o.supply);
  const hst = D[o.supply].system === 'hst';
  const gstHstRate = hst ? c.fed + c.prov : c.fed;
  const incl = o.sales * (1 + gstHstRate);
  const collected = cents(o.sales * gstHstRate);
  const { rate, credit } = quickRate(o.pe, o.supply, o.group);
  const gross = cents(incl * rate - incl * credit);
  const onePct = cents(Math.min(incl, Q.creditBase) * Q.creditRate);
  const remit = cents(gross - onePct);
  const buyRate = (() => { const b = current(o.pe); return D[o.pe].system === 'hst' ? b.fed + b.prov : b.fed; })();
  const itc = cents(o.expenses * buyRate);
  const regular = cents(collected - itc);
  // TVQ : seulement pour un établissement au Québec qui vend au Québec.
  const qc = o.pe === 'QC' && o.supply === 'QC';
  let qstRemit = 0, qstRegular = 0, qstCollected = 0;
  if (qc) {
    const q = current('QC').prov;
    const inclQ = o.sales * (1 + q);
    qstCollected = cents(o.sales * q);
    qstRemit = cents(inclQ * Q.qst[o.group] - Math.min(inclQ, Q.qst.creditBase) * Q.creditRate);
    qstRegular = cents(qstCollected - o.expenses * q);
  }
  const eligible = incl <= Q.maxRevenue && (!qc || o.sales * (1 + current('QC').prov) <= Q.qst.maxRevenue);
  return { incl: cents(incl), collected, rate, credit, onePct, remit, itc, regular, gain: cents(regular - remit), kept: cents(collected - remit), eligible, qc, qstRemit, qstRegular, qstCollected, qstGain: cents(qstRegular - qstRemit), totalGain: cents(regular - remit + qstRegular - qstRemit) };
}

/* ---------- crédits de taxe sur les intrants ---------- */
/** paid : total payé, taxes comprises. PST, RST : jamais récupérables par un CTI. */
export function itc(o: { paid: number; prov: Prov; use: number; meals: boolean }) {
  const b = removeTax(o.paid, o.prov);
  const share = Math.min(1, Math.max(0, o.use)) * (o.meals ? P.itc.mealsShare : 1);
  const sys = D[o.prov].system;
  const recoverableFed = sys === 'hst' ? b.tax : b.fedTax;
  const itcAmount = cents(recoverableFed * share);
  const itr = sys === 'qst' ? cents(b.provTax * share) : 0;
  const lost = sys === 'pst' ? b.provTax : 0;
  return { pre: b.pre, tax: b.tax, recoverableFed, itc: itcAmount, itr, lost, share };
}

/* ---------- période de déclaration ---------- */
export function reporting(o: { revenue: number; prior: number; current: number }) {
  const R = P.reporting;
  const assigned: 'annual' | 'quarterly' | 'monthly' = o.revenue <= R.annualMax ? 'annual' : o.revenue <= R.quarterlyMax ? 'quarterly' : 'monthly';
  const instalments = assigned === 'annual' && o.prior >= R.instalmentMin && o.current >= R.instalmentMin;
  return { assigned, instalments, instalment: instalments ? cents(o.prior / 4) : 0 };
}

/* ---------- facture ---------- */
export const invoiceTier = (amount: number): 1 | 2 | 3 => (amount < P.invoice.tier2 ? 1 : amount < P.invoice.tier3 ? 2 : 3);

/* ---------- habitation neuve ---------- */
const H = P.housing;
/** Remboursement fédéral sur un logement neuf acheté d'un constructeur. price : contrepartie, hors taxes. */
export function nhr(price: number) {
  const gst = price * current('ON').fed;
  const base = Math.min(gst * H.nhrShare, H.nhrMax);
  if (price <= H.nhrFullUpTo) return cents(base);
  if (price >= H.nhrNoneFrom) return 0;
  return cents(base * (H.nhrNoneFrom - price) / (H.nhrNoneFrom - H.nhrFullUpTo));
}
export function fthb(price: number, gst: number) {
  const a = Math.min(H.fthbMax, gst);
  if (price >= H.fthbNoneFrom) return 0;
  if (price <= H.fthbFullUpTo) return cents(a - nhr(price));
  return cents(a * (H.fthbNoneFrom - price) / (H.fthbNoneFrom - H.fthbFullUpTo));
}
export function housing(o: { price: number; prov: Prov; first: boolean }) {
  const c = current(o.prov);
  const gst = cents(o.price * c.fed);
  const provPart = D[o.prov].system === 'hst' ? cents(o.price * c.prov) : 0;
  const n = nhr(o.price);
  const f = o.first ? fthb(o.price, gst) : 0;
  const rebate = cents(n + f);
  return { gst, provPart, nhr: n, fthb: f, rebate, net: cents(gst - rebate) };
}
