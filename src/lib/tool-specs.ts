/**
 * Les calculateurs du site, dans les deux langues. Chaque chiffre vient du moteur (lib/engine/tax.ts), qui lit
 * params-2026.json. Une spec liste ses champs et une fonction pure `run` qui rend la carte de résultat.
 */
import P from '../data/params-2026.json';
import type { ToolSpec, V, Input, Opt } from './tool-types';
import { resolve } from './tool-types';
import { formatMoney, formatPercent, formatRate, displayDate, type Lang } from './format';
import { PROVS, type Prov, type Item, type QuickGroup, addTax, removeTax, current, currentIndex, periodsOf, periodEnd, rateOf, systemOf, taxName, fedLabel, provLabel, roundingGap, placeOfSupply, smallSupplier, quickMethod, itc, reporting, invoiceTier, housing } from './engine/tax';

export type Args = Record<string, number | string>;
const T = (l: Lang, fr: string, en: string) => (l === 'fr' ? fr : en);
/** Montant au cent : c'est ce qui figure sur une facture. */
export const money = (x: number, l: Lang) => `${x < 0 ? '-' : ''}${formatMoney(Math.abs(x), 2, l)}`;
export const whole = (x: number, l: Lang) => `${x < -0.5 ? '-' : ''}${formatMoney(Math.abs(Math.round(x)), 0, l)}`;
const rate = (x: number, l: Lang) => formatRate(x, l);
const n = (v: V, k: string) => Number(v[k]) || 0;
const s = (v: V, k: string) => String(v[k]);
const PN = P.provinceNames as Record<Prov, { fr: string; en: string; frIn: string; enIn: string }>;
export const provName = (p: Prov, l: Lang) => PN[p][l];
export const provIn = (p: Prov, l: Lang = 'fr') => (l === 'fr' ? PN[p].frIn : PN[p].enIn);
const day = (iso: string, l: Lang) => displayDate(iso, l === 'fr' ? 'fr-CA' : 'en-CA');
const LT = (l: Lang) => (l === 'fr' ? 'fr' : 'en');

const provOpts = (l: Lang): Opt[] => PROVS.map((p) => ({ value: p, label: provName(p, l) })).sort((a, b) => a.label.localeCompare(b.label, l));
const provField = (l: Lang, def = 'ON', id = 'pr', label?: string, help?: string): Input => ({ kind: 'select', id, label: label ?? T(l, 'Province ou territoire', 'Province or territory'), def, options: provOpts(l), help });
const amountField = (l: Lang, def: number, id = 'mt', label?: string, help?: string, max = 10000000): Input => ({ id, label: label ?? T(l, 'Montant', 'Amount'), def, unit: '$', max, decimals: 2, help });
const yesNo = (l: Lang, id: string, label: string, def = 'non'): Input => ({ kind: 'choice', id, label, def, options: [{ value: 'non', label: T(l, 'Non', 'No') }, { value: 'oui', label: T(l, 'Oui', 'Yes') }] });

export const ITEMS: Item[] = ['standard', 'grocery', 'book', 'kids', 'meal'];
export const itemLabel = (i: Item, l: Lang) => ({
  standard: T(l, 'Article ou service courant, réparation comprise', 'Regular good or service, repairs included'),
  grocery: T(l, 'Épicerie de base (lait, pain, légumes)', 'Basic groceries (milk, bread, vegetables)'),
  book: T(l, 'Livre imprimé', 'Printed book'),
  kids: T(l, 'Vêtements et chaussures d’enfants', 'Children’s clothing and footwear'),
  meal: T(l, 'Repas au restaurant', 'Restaurant meal'),
}[i]);
const itemOpts = (l: Lang): Opt[] => ITEMS.map((i) => ({ value: i, label: itemLabel(i, l) }));

/** « Depuis le 1er avril 2025 : 14 % » ; une période passée donne ses deux dates. */
export function periodLabel(p: Prov, i: number, l: Lang) {
  const ps = periodsOf(p), x = ps[i], end = periodEnd(p, i), r = rate(x.fed + x.prov, l);
  if (!end && i === 0) return T(l, `Aujourd’hui : ${r}`, `Today: ${r}`);
  if (!end) return T(l, `Aujourd’hui (depuis le ${day(x.from, l)}) : ${r}`, `Today (since ${day(x.from, l)}): ${r}`);
  return T(l, `Du ${day(x.from, l)} au ${day(end, l)} : ${r}`, `${day(x.from, l)} to ${day(end, l)}: ${r}`);
}
const periodOpts = (l: Lang) => (v: V): Opt[] => { const p = s(v, 'pr') as Prov; return periodsOf(p).map((_, i) => ({ value: String(i), label: periodLabel(p, i, l) })).reverse(); };

function ruleNote(rule: string, item: Item, p: Prov, l: Lang, exact: boolean): string | undefined {
  const parts: string[] = [];
  const name = provName(p, l);
  if (rule === 'past') parts.push(T(l, 'Taux d’une période passée : le choix de l’article ne s’applique qu’au taux d’aujourd’hui, le taux général est donc utilisé.', 'A past period’s rate: the item choice only applies to today’s rate, so the general rate is used.'));
  if (rule === 'rebate') parts.push(T(l, `${name} rembourse sa part de la TVH au point de vente : seule la part fédérale reste. Le commerçant peut aussi facturer le plein taux, le remboursement se demande alors à l’ARC.`, `${name} rebates its part of the HST at the till: only the federal part remains. If a store charges the full rate, the rebate can be claimed from the CRA.`));
  if (rule === 'provExempt') parts.push(T(l, `Cet article est exempté de la taxe provinciale ${provIn(p, l)}.`, `This item is exempt from provincial tax ${provIn(p, l)}.`));
  if (rule === 'zero') parts.push(T(l, 'Détaxé : aucune taxe. Boissons gazeuses, friandises et croustilles restent taxables à la TPS ou à la TVH.', 'Zero-rated: no tax. Soft drinks, candy and chips still carry GST or HST.'));
  if (rule === 'overLimit' && item === 'meal') parts.push(T(l, `Au-dessus de ${whole(P.items.meal.hstRebateUpTo.ON, l)} avant taxes, le remboursement de l’Ontario ne s’applique pas.`, `Above ${whole(P.items.meal.hstRebateUpTo.ON, l)} before tax, the Ontario rebate does not apply.`));
  if (rule === 'overLimit' && item === 'kids') parts.push(T(l, `Au-dessus de ${whole(P.items.kids.provZeroUpTo.MB, l)} par article, l’exemption du Manitoba ne s’applique pas.`, `Above ${whole(P.items.kids.provZeroUpTo.MB, l)} per item, the Manitoba exemption does not apply.`));
  if (!exact) parts.push(T(l, 'Aucun prix au cent près ne donne exactement ce total : l’écart d’un cent vient de l’arrondi au cent. Vérifiez le total sur la facture.', 'No price to the cent gives exactly this total: the one-cent gap comes from rounding to the cent. Check the total on the invoice.'));
  return parts.length ? parts.join(' ') : undefined;
}

export const SPECS: Record<string, (l: Lang, arg?: Args) => ToolSpec> = {
  /* Le calculateur principal : ajouter ou enlever la taxe. */
  taxe: (l, arg) => ({
    inputs: [
      { kind: 'choice', id: 'mo', label: T(l, 'Que voulez-vous faire ?', 'What do you need?'), def: 'add', options: [{ value: 'add', label: T(l, 'Ajouter les taxes', 'Add the tax') }, { value: 'remove', label: T(l, 'Retrouver les taxes', 'Find the tax') }] },
      { ...amountField(l, 100), labelDe: (v) => (v.mo === 'remove' ? T(l, 'Total payé, taxes comprises', 'Total paid, tax included') : T(l, 'Prix avant taxes', 'Price before tax')) } as Input,
      { ...provField(l, 'ON'), choisir: T(l, 'Choisissez la province', 'Choose the province'), rapides: ['ON', 'QC', 'BC', 'AB', 'NS', 'MB'] } as Input,
      { kind: 'select', id: 'ar', label: T(l, 'Ce que vous achetez', 'What you bought'), def: 'standard', options: itemOpts(l) },
      { kind: 'select', id: 'pe', label: T(l, 'Date du reçu ou de la facture', 'Date on the receipt or invoice'), def: '', options: periodOpts(l), wide: true },
    ],
    run: (v) => {
      const p = s(v, 'pr') as Prov, item = s(v, 'ar') as Item, mode = s(v, 'mo'), i = Number(v.pe);
      const period = Number.isFinite(i) ? i : currentIndex(p);
      const b = mode === 'remove' ? removeTax(n(v, 'mt'), p, item, period) : addTax(n(v, 'mt'), p, item, period);
      const r = b.fedRate + b.provRate, hst = systemOf(p) === 'hst' && b.provRate > 0;
      const rows: Array<[string, string, number?]> = [[T(l, 'Prix avant taxes', 'Price before tax'), money(b.pre, l)]];
      if (hst) {
        rows.push([`${T(l, 'TVH', 'HST')} ${rate(r, l)}`, money(b.tax, l), b.tax]);
        rows.push([T(l, `dont part fédérale, ${rate(b.fedRate, l)}`, `of which federal, ${rate(b.fedRate, l)}`), money(b.fedTax, l)]);
        rows.push([T(l, `dont part provinciale, ${rate(b.provRate, l)}`, `of which provincial, ${rate(b.provRate, l)}`), money(b.provTax, l)]);
      } else {
        rows.push([`${T(l, 'TPS', 'GST')} ${rate(b.fedRate, l)}`, money(b.fedTax, l), b.fedTax]);
        if (b.provRate > 0) rows.push([`${provLabel(p, LT(l))} ${rate(b.provRate, l)}`, money(b.provTax, l), b.provTax]);
      }
      if (!hst && b.provRate > 0) rows.push([T(l, 'Total des taxes', 'Total tax'), money(b.tax, l)]);
      rows.push([mode === 'remove' ? T(l, 'Total payé', 'Total paid') : T(l, 'Total à payer', 'Total to pay'), money(b.total, l)]);
      const out = {
        label: mode === 'remove' ? T(l, 'Taxes comprises dans ce total', 'Tax included in this total') : T(l, 'Total avec taxes', 'Total with tax'),
        value: money(mode === 'remove' ? b.tax : b.total, l),
        sub: (mode === 'remove' ? T(l, `Prix avant taxes\u00a0: ${money(b.pre, l)}. `, `Price before tax: ${money(b.pre, l)}. `) : '') + (r === 0 ? T(l, `Aucune taxe ${provIn(p, l)}`, `No tax ${provIn(p, l)}`) : `${rate(r, l)} ${T(l, 'de taxes', 'tax')} ${provIn(p, l)} · ${taxName(p, LT(l))}`),
        rows,
        note: ruleNote(b.rule, item, p, l, b.exact),
        next: mode === 'remove' ? T(l, 'Votre reçu doit montrer ces montants, à un cent près. Écart plus grand ? Vérifiez la date, ou si certains articles, comme l’épicerie, n’étaient pas taxés.', 'Your receipt should show these amounts, give or take one cent. Bigger gap? Check the date, or whether some items, such as groceries, were not taxed.') : T(l, 'Si le reçu montre autre chose, vérifiez la date et le type d’article.', 'If the receipt shows something else, check the date and the type of item.'),
      } as ReturnType<ToolSpec['run']>;
      if (arg?.tb) {
        out.table = {
          caption: T(l, `Le même montant partout, ${itemLabel(item, l).toLowerCase()}, aux taux d’aujourd’hui.`, `The same amount everywhere, ${itemLabel(item, l).toLowerCase()}, at today’s rates.`),
          headers: [T(l, 'Province ou territoire', 'Province or territory'), T(l, 'Taxe', 'Tax'), T(l, 'Taux', 'Rate'), T(l, 'Taxes', 'Tax amount'), mode === 'remove' ? T(l, 'Avant taxes', 'Before tax') : T(l, 'Total', 'Total')],
          align: ['l', 'l', 'r', 'r', 'r'],
          rows: PROVS.map((q) => { const x = mode === 'remove' ? removeTax(n(v, 'mt'), q, item) : addTax(n(v, 'mt'), q, item); return [provName(q, l), taxName(q, LT(l)), rate(x.fedRate + x.provRate, l), money(x.tax, l), money(mode === 'remove' ? x.pre : x.total, l)]; }),
        };
      }
      return out;
    },
  }),

  /* Quel taux facturer à un client d'une autre province. */
  lieu: (l) => ({
    inputs: [
      provField(l, 'AB', 'de', T(l, 'Votre entreprise est', 'Your business is in')),
      provField(l, 'ON', 'pr', T(l, 'Le client, la livraison ou le lieu est', 'Customer, delivery or location is in')),
      { kind: 'select', id: 'ty', label: T(l, 'Vous vendez', 'You are selling'), def: 'goods', options: [
        { value: 'goods', label: T(l, 'Un bien livré ou expédié', 'Goods delivered or shipped') },
        { value: 'service', label: T(l, 'Un service, adresse du client connue', 'A service, customer address known') },
        { value: 'person', label: T(l, 'Un service en personne', 'An in-person service') },
        { value: 'property', label: T(l, 'Un immeuble ou un travail sur un immeuble', 'Real property or work on it') },
      ] },
      amountField(l, 1000, 'mt', T(l, 'Prix avant taxes', 'Price before tax')),
    ],
    run: (v) => {
      const de = s(v, 'de') as Prov, to = s(v, 'pr') as Prov, ty = s(v, 'ty'), mt = n(v, 'mt');
      const r = placeOfSupply(to, mt);
      const name = r.hst ? T(l, 'TVH', 'HST') : T(l, 'TPS', 'GST');
      const why = {
        goods: T(l, `Pour un bien, le lieu est la province de livraison : ${provName(to, l)}.`, `For goods, the place of supply is the delivery province: ${provName(to, l)}.`),
        service: T(l, `Pour un service, le lieu est la province de l’adresse du client que vous obtenez normalement : ${provName(to, l)}.`, `For a service, the place of supply is the province of the customer address you normally obtain: ${provName(to, l)}.`),
        person: T(l, `Un service rendu à 90 % ou plus en présence du client suit la province où il est surtout rendu : ${provName(to, l)}.`, `A service performed 90% or more in the customer’s presence follows the province where it is mainly performed: ${provName(to, l)}.`),
        property: T(l, `Un immeuble suit la province où il se trouve : ${provName(to, l)}.`, `Real property follows the province where it is located: ${provName(to, l)}.`),
      }[ty];
      const seller = de === to ? '' : T(l, ` Votre province (${provName(de, l)}) ne change pas ce taux.`, ` Your own province (${provName(de, l)}) does not change this rate.`);
      const rows: Array<[string, string, number?]> = [
        [`${name} ${rate(r.rate, l)}`, money(r.tax, l), r.tax],
        [T(l, 'Total facturé', 'Invoice total'), money(mt + r.tax, l)],
      ];
      if (r.provRate > 0) rows.push([T(l, `Si vous êtes inscrit à la ${provLabel(to, LT(l))} ${rate(r.provRate, l)}`, `If registered for ${provLabel(to, LT(l))} ${rate(r.provRate, l)}`), money(r.provTaxIfRegistered, l)]);
      return {
        label: T(l, 'Taxe fédérale à facturer', 'Federal tax to charge'), value: rate(r.rate, l),
        sub: `${name} ${provIn(to, l)}, ${money(r.tax, l)}`,
        rows,
        note: why + seller + (r.provRate > 0 ? T(l, ` La ${provLabel(to, LT(l))} suit les règles de ${provName(to, l)} : vérifiez si vous devez vous y inscrire.`, ` ${provLabel(to, LT(l))} follows ${provName(to, l)}’s own rules: check whether you must register there.`) : ''),
      };
    },
  }),

  /* Seuil du petit fournisseur. */
  petit: (l) => ({
    inputs: [
      amountField(l, 6000, 'q1', T(l, 'Il y a trois trimestres', 'Three quarters ago'), T(l, 'Ce que vous avez facturé, avant taxes et avant dépenses', 'What you invoiced, before tax and before expenses'), 100000000),
      amountField(l, 7000, 'q2', T(l, 'Il y a deux trimestres', 'Two quarters ago'), undefined, 100000000),
      amountField(l, 8000, 'q3', T(l, 'Trimestre précédent', 'Previous quarter'), undefined, 100000000),
      amountField(l, 6000, 'q4', T(l, 'Dernier trimestre terminé', 'Last completed quarter'), undefined, 100000000),
      { kind: 'select', id: 'ty', label: T(l, 'Vous êtes', 'You are'), def: 'general', wide: true, options: [{ value: 'general', label: T(l, 'Une entreprise ou un travailleur autonome', 'A business or self-employed person') }, { value: 'psb', label: T(l, 'Un organisme de services publics (ni organisme de bienfaisance ni institution publique)', 'A public service body (not a charity or public institution)') }] },
    ],
    run: (v) => {
      const th = s(v, 'ty') === 'psb' ? P.smallSupplier.psb : P.smallSupplier.general;
      const q = smallSupplier([n(v, 'q1'), n(v, 'q2'), n(v, 'q3'), n(v, 'q4')], th);
      const msg = {
        small: T(l, 'Non, vous n’avez pas à vous inscrire', 'No, you do not have to register'),
        four: T(l, 'Oui, vous devez vous inscrire à la TPS/TVH', 'Yes, you must register for GST/HST'),
        single: T(l, 'Oui, vous devez vous inscrire à la TPS/TVH', 'Yes, you must register for GST/HST'),
      }[q.status];
      const what = {
        small: T(l, 'Inscription facultative. Attention aux trimestres à venir : le critère se recalcule à chaque trimestre.', 'Registration is optional. Watch the coming quarters: the test is run again each quarter.'),
        four: T(l, `Vous percevez la taxe à partir de la fin du mois qui suit ce trimestre. Exemple : trimestre terminé le 30 septembre, taxe sur vos ventes après le 31 octobre. Vous avez ${P.smallSupplier.registerDays} jours pour vous inscrire, à compter de la première de ces ventes.`, `You charge tax from the end of the month after this quarter. Example: quarter ended September 30, tax on your sales after October 31. You have ${P.smallSupplier.registerDays} days to register, counted from the first of those sales.`),
        single: T(l, `Vous cessez de l’être à la vente qui fait dépasser le seuil : cette vente porte déjà la taxe. Inscription dans les ${P.smallSupplier.registerDays} jours.`, `You stop at the sale that takes you over: that sale already carries the tax. Register within ${P.smallSupplier.registerDays} days.`),
      }[q.status];
      return {
        label: q.status === 'small' ? T(l, `Il reste avant la limite de ${whole(th, l)}`, `Left before the ${whole(th, l)} limit`) : T(l, `Au-dessus de la limite de ${whole(th, l)}`, `Over the ${whole(th, l)} limit by`), value: q.status === 'small' ? whole(q.room, l) : whole(q.over, l),
        reponse: msg, 
        rows: [[T(l, 'Ventes taxables, quatre trimestres', 'Taxable sales, four quarters'), whole(q.sum, l), q.sum], [T(l, 'Limite', 'Limit'), whole(th, l), th]],
        note: what,
        next: q.status === 'small' ? T(l, 'Refaites le test à la fin de chaque trimestre civil.', 'Run the test again at the end of each calendar quarter.') : T(l, 'Inscrivez-vous auprès de l’ARC, ou de Revenu Québec si vous êtes au Québec.', 'Register with the CRA, or with Revenu Québec if you are in Quebec.'),
        nextLien: q.status === 'small' ? undefined : [T(l, 'Page officielle de l’ARC →', 'Official CRA page →'), l === 'fr' ? P.sources.cra_register.url : P.sources.cra_register.url_en],
      };
    },
  }),

  /* Méthode rapide contre méthode ordinaire. */
  rapide: (l) => ({
    inputs: [
      provField(l, 'ON', 'pr', T(l, 'Votre établissement', 'Your permanent establishment')),
      provField(l, 'ON', 'to', T(l, 'Vos ventes se font', 'Your sales are made in')),
      { kind: 'choice', id: 'gr', label: T(l, 'Activité', 'Activity'), def: 'services', options: [{ value: 'services', label: T(l, 'Services', 'Services') }, { value: 'goods', label: T(l, 'Revente', 'Resale') }] },
      amountField(l, 80000, 'mt', T(l, 'Ventes taxables de l’année', 'Taxable sales for the year'), T(l, 'Avant taxes', 'Before tax')),
      amountField(l, 15000, 'de', T(l, 'Dépenses taxables de l’année', 'Taxable expenses for the year'), T(l, 'Avant taxes, hors immobilisations', 'Before tax, not capital assets')),
    ],
    run: (v) => {
      const pe = s(v, 'pr') as Prov, to = s(v, 'to') as Prov, gr = s(v, 'gr') as QuickGroup;
      const q = quickMethod({ pe, supply: to, group: gr, sales: n(v, 'mt'), expenses: n(v, 'de') });
      const rows: Array<[string, string, number?]> = [
        [T(l, 'Ventes, taxes comprises', 'Sales, tax included'), money(q.incl, l)],
        [T(l, 'Taux de versement', 'Remittance rate'), rate(q.rate, l)],
      ];
      if (q.credit > 0) rows.push([T(l, 'Crédit sur ces ventes', 'Credit on these sales'), rate(q.credit, l)]);
      rows.push([T(l, 'Crédit de 1 % déduit', '1% credit deducted'), money(q.onePct, l)]);
      rows.push([T(l, 'À verser, méthode rapide', 'To remit, Quick Method'), money(q.remit, l), Math.max(q.remit, 0)]);
      rows.push([T(l, 'À verser, méthode ordinaire', 'To remit, regular method'), money(q.regular, l), Math.max(q.regular, 0)]);
      if (q.qc) rows.push([T(l, 'TVQ à verser, rapide puis ordinaire', 'QST to remit, quick then regular'), `${money(q.qstRemit, l)} / ${money(q.qstRegular, l)}`]);
      return {
        label: T(l, 'Gain de la méthode rapide, par an', 'Quick Method gain, per year'), value: money(q.qc ? q.totalGain : q.gain, l),
        sub: (q.qc ? q.totalGain : q.gain) >= 0 ? T(l, 'Ce que vous gardez de plus avec la méthode rapide.', 'What you keep with the Quick Method.') : T(l, 'La méthode ordinaire reste plus avantageuse ici.', 'The regular method is better here.'),
        rows,
        note: !q.eligible ? T(l, `Non admissible : plus de ${whole(P.quick.maxRevenue, l)} de ventes annuelles, taxes comprises.`, `Not eligible: over ${whole(P.quick.maxRevenue, l)} of annual sales, tax included.`)
          : T(l, 'Les services comptables, juridiques et de tenue de livres sont exclus. Le gain est à inclure dans votre revenu d’entreprise.', 'Accounting, legal and bookkeeping services are excluded. The gain counts as business income.'),
      };
    },
  }),

  /* Crédit de taxe sur les intrants. */
  cti: (l) => ({
    inputs: [
      amountField(l, 113, 'mt', T(l, 'Total payé, taxes comprises', 'Total paid, tax included')),
      provField(l, 'ON', 'pr', T(l, 'Province de l’achat', 'Province of the purchase')),
      { id: 'us', label: T(l, 'Part de l’usage pour l’entreprise', 'Share used for the business'), def: 100, unit: '%', max: 100 },
      yesNo(l, 'rp', T(l, 'Repas ou divertissement ?', 'Meal or entertainment?')),
    ],
    run: (v) => {
      const p = s(v, 'pr') as Prov;
      const r = itc({ paid: n(v, 'mt'), prov: p, use: n(v, 'us') / 100, meals: s(v, 'rp') === 'oui' });
      const rows: Array<[string, string, number?]> = [
        [T(l, 'Prix avant taxes', 'Price before tax'), money(r.pre, l)],
        [T(l, 'Taxes payées', 'Tax paid'), money(r.tax, l)],
        [T(l, 'Part récupérable', 'Recoverable share'), formatPercent(r.share, 0, l)],
      ];
      if (r.itr > 0) rows.push([T(l, 'RTI (TVQ)', 'ITR (QST)'), money(r.itr, l)]);
      if (r.lost > 0) rows.push([`${provLabel(p, LT(l))} ${T(l, 'non récupérable', 'not recoverable')}`, money(r.lost, l)]);
      return {
        label: T(l, 'Crédit de taxe sur les intrants', 'Input tax credit'), value: money(r.itc + r.itr, l),
        sub: systemOf(p) === 'hst' ? T(l, 'Toute la TVH, fédérale et provinciale.', 'All the HST, federal and provincial.') : r.itr > 0 ? T(l, 'CTI pour la TPS et RTI pour la TVQ.', 'ITC for GST and ITR for QST.') : T(l, 'La TPS seulement.', 'GST only.'),
        rows,
        note: T(l, 'Il faut être inscrit, avoir la pièce justificative et demander le crédit dans le délai. Certains grands inscrits et institutions financières sont soumis à des règles plus strictes.', 'You must be registered, hold the supporting document and claim within the time limit. Some large registrants and financial institutions face stricter rules.'),
      };
    },
  }),

  /* Période de déclaration, échéances, acomptes. */
  periode: (l) => ({
    inputs: [
      amountField(l, 200000, 'mt', T(l, 'Ventes taxables annuelles', 'Annual taxable revenue')),
      yesNo(l, 'in', T(l, 'Particulier en affaires, année civile ?', 'Sole proprietor, calendar year?'), 'oui'),
      amountField(l, 2500, 'pv', T(l, 'Taxe nette de l’an dernier', 'Net tax last year')),
      amountField(l, 3500, 'cu', T(l, 'Taxe nette prévue cette année', 'Net tax expected this year')),
    ],
    run: (v) => {
      const r = reporting({ revenue: n(v, 'mt'), prior: n(v, 'pv'), current: n(v, 'cu') });
      const sole = s(v, 'in') === 'oui';
      const name = { annual: T(l, 'Annuelle', 'Annual'), quarterly: T(l, 'Trimestrielle', 'Quarterly'), monthly: T(l, 'Mensuelle', 'Monthly') }[r.assigned];
      const opt = { annual: T(l, 'Mensuelle ou trimestrielle, sur demande', 'Monthly or quarterly, on request'), quarterly: T(l, 'Mensuelle, sur demande', 'Monthly, on request'), monthly: T(l, 'Aucune', 'None') }[r.assigned];
      const due = r.assigned === 'annual'
        ? (sole ? T(l, 'Paiement le 30 avril, déclaration le 15 juin', 'Payment April 30, return June 15') : T(l, '3 mois après la fin de l’exercice', '3 months after year-end'))
        : T(l, '1 mois après la fin de la période', '1 month after the period ends');
      const rows: Array<[string, string, number?]> = [[T(l, 'Autre possibilité', 'Other option'), opt], [T(l, 'Date limite', 'Due date'), due]];
      if (r.assigned === 'annual') rows.push([T(l, 'Acomptes trimestriels', 'Quarterly instalments'), r.instalments ? T(l, `${money(r.instalment, l)} par trimestre`, `${money(r.instalment, l)} a quarter`) : T(l, 'Non requis', 'Not required')]);
      return {
        label: T(l, 'Période attribuée', 'Assigned reporting period'), value: name,
        sub: T(l, 'Période attribuée par défaut selon vos ventes taxables.', 'Default period based on your taxable revenue.'),
        rows,
        note: r.assigned === 'annual' ? T(l, `Acomptes si la taxe nette atteint ${whole(P.reporting.instalmentMin, l)} l’an dernier et cette année. Échéances d’un exercice civil : 30 avril, 31 juillet, 31 octobre, 31 janvier.`, `Instalments apply when net tax reaches ${whole(P.reporting.instalmentMin, l)} both last year and this year. Calendar-year dates: April 30, July 31, October 31, January 31.`) : undefined,
      };
    },
  }),

  /* Ce qu'une facture doit porter. */
  facture: (l) => ({
    inputs: [amountField(l, 650, 'mt', T(l, 'Montant de la vente', 'Sale amount'), T(l, 'Total payé ou à payer', 'Total paid or payable')), provField(l, 'ON')],
    run: (v) => {
      const mt = n(v, 'mt'), p = s(v, 'pr') as Prov, tier = invoiceTier(mt);
      const add = removeTax(mt, p);
      const yes = T(l, 'Requis', 'Required'), no = T(l, 'Pas exigé', 'Not required');
      return {
        label: T(l, 'Pour ce montant, la facture doit porter', 'For this amount, the invoice must show'), value: tier === 1 ? T(l, 'les mentions de base', 'the basic details') : tier === 2 ? T(l, 'la taxe et votre numéro', 'the tax and your number') : T(l, 'toutes les mentions', 'every detail'),
        sub: tier === 1 ? T(l, `Moins de ${whole(P.invoice.tier2, l)}`, `Under ${whole(P.invoice.tier2, l)}`) : tier === 2 ? T(l, `De ${whole(P.invoice.tier2, l)} à moins de ${whole(P.invoice.tier3, l)}`, `${whole(P.invoice.tier2, l)} to under ${whole(P.invoice.tier3, l)}`) : T(l, `${whole(P.invoice.tier3, l)} ou plus`, `${whole(P.invoice.tier3, l)} or more`),
        rows: [
          [T(l, 'Nom du vendeur, date, total', 'Seller name, date, total'), yes],
          [T(l, 'Taxe indiquée et numéro d’inscription', 'Tax shown and registration number'), tier >= 2 ? yes : no],
          [T(l, 'Nom de l’acheteur, description, conditions', 'Buyer name, description, terms'), tier === 3 ? yes : no],
          [T(l, 'Taxes comprises dans ce total', 'Tax included in this total'), money(add.tax, l)],
        ],
        note: T(l, 'Ces mentions servent à l’acheteur inscrit pour demander son crédit de taxe sur les intrants.', 'These details are what a registered buyer needs to claim an input tax credit.'),
      };
    },
  }),

  /* Arrondi : ligne par ligne ou sur le total. */
  arrondi: (l) => ({
    inputs: [
      amountField(l, 0.33, 'mt', T(l, 'Prix unitaire avant taxes', 'Unit price before tax')),
      { id: 'qt', label: T(l, 'Quantité', 'Quantity'), def: 10, max: 100000 },
      provField(l, 'ON'),
    ],
    run: (v) => {
      const p = s(v, 'pr') as Prov, g = roundingGap(n(v, 'mt'), Math.round(n(v, 'qt')), p);
      return {
        label: T(l, 'Écart entre les deux calculs', 'Gap between the two methods'), value: money(Math.abs(g.gap), l),
        sub: `${rate(g.rate, l)} ${provIn(p, l)}`,
        rows: [[T(l, 'Taxe arrondie à chaque ligne', 'Tax rounded on each line'), money(g.taxByLine, l)], [T(l, 'Taxe arrondie sur le total', 'Tax rounded on the total'), money(g.taxOnTotal, l)]],
        note: T(l, 'Les deux sont admis quand tous les articles portent le même taux, à condition de garder la même façon de faire.', 'Both are allowed when all items carry the same rate, as long as you stay consistent.'),
      };
    },
  }),

  /* Remboursements sur une habitation neuve. */
  logement: (l) => ({
    inputs: [
      amountField(l, 600000, 'mt', T(l, 'Prix de l’habitation neuve', 'New home price'), T(l, 'Avant taxes, achat à un constructeur', 'Before tax, bought from a builder')),
      provField(l, 'ON'),
      yesNo(l, 'pa', T(l, 'Premier acheteur admissible ?', 'Eligible first-time buyer?'), 'oui'),
    ],
    run: (v) => {
      const p = s(v, 'pr') as Prov, h = housing({ price: n(v, 'mt'), prov: p, first: s(v, 'pa') === 'oui' });
      const rows: Array<[string, string, number?]> = [
        [systemOf(p) === 'hst' ? T(l, 'TVH, part fédérale', 'HST, federal part') : T(l, 'TPS', 'GST'), whole(h.gst, l), h.gst],
        [T(l, 'Remboursement pour habitation neuve', 'New housing rebate'), whole(h.nhr, l)],
        [T(l, 'Remboursement pour premier acheteur', 'First-time buyer rebate'), whole(h.fthb, l)],
        [T(l, 'TPS qui reste à payer', 'Federal tax left to pay'), whole(h.net, l)],
      ];
      if (h.provPart > 0) rows.push([T(l, 'TVH, part provinciale (non réduite ici)', 'HST, provincial part (not reduced here)'), whole(h.provPart, l)]);
      return {
        label: T(l, 'Remboursement fédéral estimé', 'Estimated federal rebate'), value: whole(h.rebate, l),
        sub: T(l, 'Habitation neuve qui sera votre résidence principale.', 'New home that will be your primary residence.'),
        rows,
        note: T(l, 'Estimation sur le prix. Le prix réel, la juste valeur marchande et les conditions (âge, résidence, date de la convention) sont ceux du guide RC4028. Les remboursements provinciaux ne sont pas calculés.', 'Estimate on the price. Actual consideration, fair market value and conditions (age, residence, agreement date) are set out in Guide RC4028. Provincial rebates are not computed.'),
      };
    },
  }),
};

/** Ce que suppose l'exemple : le montant et la province affichés (« Example: $1,000, Nova Scotia »). */
export function suppose(spec: ToolSpec, v: V, l: Lang): string | undefined {
  const mt = spec.inputs.find((i) => i.id === 'mt'), pr = spec.inputs.find((i) => i.id === 'pr');
  const bouts = [mt && `${whole2(n(v, 'mt'), l)}`, pr && PN[s(v, 'pr') as Prov]?.[l]].filter(Boolean);
  return bouts.length ? `${T(l, 'Exemple\u00a0: ', 'Example: ')}${bouts.join(', ')}` : undefined;
}
const whole2 = (x: number, l: Lang) => (Number.isInteger(x) ? whole(x, l) : money(x, l));

export function getTool(kind: string, lang: Lang, arg?: Args): ToolSpec {
  const f = SPECS[kind];
  if (!f) throw new Error(`Unknown tool ${kind}`);
  const spec = f(lang, arg);
  if (arg) for (const i of spec.inputs) if (arg[i.id] !== undefined) (i as { def: number | string }).def = i.kind === 'choice' || i.kind === 'select' ? String(arg[i.id]) : Number(arg[i.id]);
  return spec;
}
export function runTool(kind: string, lang: Lang, args: V = {}) {
  const spec = getTool(kind, lang);
  const v: V = resolve(spec.inputs, { ...Object.fromEntries(spec.inputs.map((i) => [i.id, i.def])), ...args });
  return spec.run(v);
}
export const TOOL_KINDS = Object.keys(SPECS);
