/** Moteur : chaque taux contre le tableau officiel, chaque règle aux bornes (RECETTE §17.4). */
import { describe, expect, it } from 'vitest';
import P from '../src/data/params-2026.json';
import { PROVS, addTax, removeTax, rateOf, current, periodAt, periodsOf, periodEnd, cents, itemRates, roundingGap, placeOfSupply, smallSupplier, quickRate, quickMethod, itc, reporting, invoiceTier, nhr, fthb, housing, taxName, type Prov } from '../src/lib/engine/tax';

describe('taux en vigueur (tableau de canada.ca, relu le 2026-11-01)', () => {
  const expected: Record<Prov, [number, number]> = { AB: [0.05, 0], BC: [0.05, 0.07], MB: [0.05, 0.07], NB: [0.05, 0.10], NL: [0.05, 0.10], NT: [0.05, 0], NS: [0.05, 0.09], NU: [0.05, 0], ON: [0.05, 0.08], PE: [0.05, 0.10], QC: [0.05, 0.09975], SK: [0.05, 0.06], YT: [0.05, 0] };
  for (const p of PROVS) it(p, () => { expect(current(p).fed).toBe(expected[p][0]); expect(current(p).prov).toBe(expected[p][1]); });
  it('13 juridictions, sans doublon', () => { expect(PROVS.length).toBe(13); expect(new Set(PROVS).size).toBe(13); expect(Object.keys(P.provinces).sort()).toEqual([...PROVS].sort()); });
  it('Noms de taxe', () => { expect(taxName('ON', 'en')).toBe('HST'); expect(taxName('QC', 'fr')).toBe('TPS + TVQ'); expect(taxName('MB', 'en')).toBe('GST + RST'); expect(taxName('AB', 'fr')).toBe('TPS'); });
});

describe('historique daté, des deux côtés de chaque date (tableau de canada.ca depuis 2013-04-01)', () => {
  const at = (p: Prov, iso: string) => { const i = periodAt(p, iso); return i === null ? null : Math.round(rateOf(p, i) * 100000) / 1000; };
  it('Nouvelle-Écosse : 15 % le 31 mars 2025, 14 % le 1er avril', () => { expect(at('NS', '2025-03-31')).toBe(15); expect(at('NS', '2025-04-01')).toBe(14); });
  it('Nouveau-Brunswick et Terre-Neuve : 13 % puis 15 % au 1er juillet 2016', () => { for (const p of ['NB', 'NL'] as Prov[]) { expect(at(p, '2016-06-30')).toBe(13); expect(at(p, '2016-07-01')).toBe(15); } });
  it('Île-du-Prince-Édouard : 14 % puis 15 % au 1er octobre 2016', () => { expect(at('PE', '2016-09-30')).toBe(14); expect(at('PE', '2016-10-01')).toBe(15); });
  it('Manitoba : 7, 8 puis 7 %', () => { expect(at('MB', '2013-06-30')).toBe(12); expect(at('MB', '2013-07-01')).toBe(13); expect(at('MB', '2019-06-30')).toBe(13); expect(at('MB', '2019-07-01')).toBe(12); });
  it('Saskatchewan : 5 % puis 6 % au 23 mars 2017', () => { expect(at('SK', '2017-03-22')).toBe(10); expect(at('SK', '2017-03-23')).toBe(11); });
  it('Avant le 1er avril 2013 : hors du tableau, pas de réponse', () => { expect(at('ON', '2013-03-31')).toBeNull(); });
  it('Fin de période calculée', () => { expect(periodEnd('NS', 0)).toBe('2025-03-31'); expect(periodEnd('NS', 1)).toBeNull(); });
  it('Périodes en ordre et sans trou', () => { for (const p of PROVS) { const ps = periodsOf(p); expect(ps[0].from).toBe('2013-04-01'); for (let i = 1; i < ps.length; i++) expect(ps[i].from > ps[i - 1].from).toBe(true); } });
  it('Un calcul à une période passée applique son taux', () => { expect(addTax(100, 'NS', 'standard', 0).total).toBe(115); expect(addTax(100, 'NS').total).toBe(114); });
});

describe('ajouter la taxe', () => {
  it('Ontario 100 $ : 13 $ dont 5 $ et 8 $', () => { const b = addTax(100, 'ON'); expect(b.tax).toBe(13); expect(b.fedTax).toBe(5); expect(b.provTax).toBe(8); expect(b.total).toBe(113); });
  it('Québec 100 $ : 5 $ + 9,98 $ = 114,98 $ (TVQ sur le prix hors TPS)', () => { const b = addTax(100, 'QC'); expect(b.fedTax).toBe(5); expect(b.provTax).toBe(9.98); expect(b.total).toBe(114.98); });
  it('C.-B. 100 $ : 5 $ + 7 $', () => { expect(addTax(100, 'BC').total).toBe(112); });
  it('Saskatchewan 100 $ : 5 $ + 6 $', () => { expect(addTax(100, 'SK').total).toBe(111); });
  it('Alberta 100 $ : 5 $', () => { const b = addTax(100, 'AB'); expect(b.total).toBe(105); expect(b.provTax).toBe(0); });
  it('Demi-cent arrondi vers le haut (RC4022)', () => { expect(cents(0.505)).toBe(0.51); expect(cents(0.5049)).toBe(0.5); expect(addTax(10.1, 'AB').fedTax).toBe(0.51); });
  it('Zéro et négatif', () => { expect(addTax(0, 'ON').total).toBe(0); expect(addTax(-5, 'ON').total).toBe(0); });
  it('Grand montant', () => { expect(addTax(1000000, 'NS').total).toBe(1140000); });
});

describe('enlever la taxe', () => {
  it('Ontario 113 $ donne 100 $', () => { const b = removeTax(113, 'ON'); expect(b.pre).toBe(100); expect(b.exact).toBe(true); });
  it('Québec 114,98 $ donne 100 $', () => { const b = removeTax(114.98, 'QC'); expect(b.pre).toBe(100); expect(b.provTax).toBe(9.98); expect(b.exact).toBe(true); });
  it('Aller-retour exact pour tous les prix testés, partout', () => {
    for (const p of PROVS) for (const x of [0.01, 0.99, 1, 3.33, 9.99, 19.95, 49.5, 99.99, 100, 250.75, 1234.56, 99999.99]) {
      const t = addTax(x, p).total; const b = removeTax(t, p);
      expect(b.total, `${p} ${x}`).toBe(t); expect(b.exact).toBe(true);
    }
  });
  it('Total impossible au Québec : signalé, écart d’un cent au plus', () => {
    let impossible = 0;
    for (let c = 100; c < 3000; c++) { const t = c / 100; const b = removeTax(t, 'QC'); if (!b.exact) { impossible++; expect(Math.abs(b.total - t)).toBeLessThan(0.0101); } else expect(b.total).toBe(t); }
    expect(impossible).toBeGreaterThan(0);
  });
  it('Article à taux réduit : livre à 105 $ en Ontario', () => { expect(removeTax(105, 'ON', 'book').pre).toBe(100); });
  it('Période passée : 115 $ en Nouvelle-Écosse avant 2025', () => { expect(removeTax(115, 'NS', 'standard', 0).pre).toBe(100); });
});

describe('articles : ce que le taux affiché ne dit pas', () => {
  const eff = (p: Prov, i: 'grocery' | 'book' | 'kids' | 'meal', pre = 50) => { const r = itemRates(p, i, pre); return Math.round((r.fed + r.prov) * 100000) / 1000; };
  it('Épicerie de base : 0 partout', () => { for (const p of PROVS) expect(eff(p, 'grocery')).toBe(0); });
  it('Livre imprimé : 5 % partout', () => { for (const p of PROVS) expect(eff(p, 'book'), p).toBe(5); });
  it('Vêtements d’enfants : ON, NS, PE et C.-B. à 5 %', () => { for (const p of ['ON', 'NS', 'PE', 'BC'] as Prov[]) expect(eff(p, 'kids'), p).toBe(5); });
  it('Vêtements d’enfants : N.-B. et T.-N.-L. à 15 %, QC à 14,975 %, SK à 11 %', () => { expect(eff('NB', 'kids')).toBe(15); expect(eff('NL', 'kids')).toBe(15); expect(eff('QC', 'kids')).toBe(14.975); expect(eff('SK', 'kids')).toBe(11); });
  it('Manitoba : exempté à 150 $, taxé à 150,01 $', () => { expect(eff('MB', 'kids', 150)).toBe(5); expect(eff('MB', 'kids', 150.01)).toBe(12); });
  it('Ontario : repas de 4 $ à 5 %, 4,01 $ à 13 %', () => { expect(eff('ON', 'meal', 4)).toBe(5); expect(eff('ON', 'meal', 4.01)).toBe(13); });
  it('Repas au restaurant : C.-B. 5 %, SK 11 %, MB 12 %, QC 14,975 %', () => { expect(eff('BC', 'meal')).toBe(5); expect(eff('SK', 'meal')).toBe(11); expect(eff('MB', 'meal')).toBe(12); expect(eff('QC', 'meal')).toBe(14.975); });
  it('Enlever la taxe respecte le seuil de 4 $', () => { expect(removeTax(4.2, 'ON', 'meal').pre).toBe(4); expect(removeTax(5.65, 'ON', 'meal').pre).toBe(5); });
  it('Enlever la taxe respecte le seuil de 150 $', () => { expect(removeTax(157.5, 'MB', 'kids').pre).toBe(150); expect(removeTax(224, 'MB', 'kids').pre).toBe(200); });
});

describe('arrondi', () => {
  it('3 articles à 0,99 $ en Ontario : ligne par ligne 0,39 $, sur le total 0,39 $', () => { const g = roundingGap(0.99, 3, 'ON'); expect(g.taxOnTotal).toBe(0.39); expect(g.taxByLine).toBe(0.39); });
  it('10 articles à 0,10 $ en Ontario : 0,10 $ par ligne, 0,13 $ sur le total', () => { const g = roundingGap(0.1, 10, 'ON'); expect(g.taxByLine).toBe(0.1); expect(g.taxOnTotal).toBe(0.13); expect(g.gap).toBe(-0.03); });
});

describe('lieu de fourniture (exemple de canada.ca)', () => {
  it('Matelas livré en Ontario par un magasin de C.-B. : 13 %', () => { expect(placeOfSupply('ON', 1000).rate).toBe(0.13); expect(placeOfSupply('ON', 1000).tax).toBe(130); });
  it('Vers le Manitoba : 5 %, la TVD à part', () => { const r = placeOfSupply('MB', 1000); expect(r.rate).toBe(0.05); expect(r.tax).toBe(50); expect(r.provTaxIfRegistered).toBe(70); expect(r.hst).toBe(false); });
  it('Vers le Québec : 5 %, TVQ si inscrit', () => { const r = placeOfSupply('QC', 1000); expect(r.tax).toBe(50); expect(r.provTaxIfRegistered).toBe(99.75); });
  it('Vers la Nouvelle-Écosse : 14 %', () => { expect(placeOfSupply('NS', 100).tax).toBe(14); });
});

describe('petit fournisseur, aux bornes', () => {
  const T = P.smallSupplier.general;
  it('Exactement 30 000 $ sur quatre trimestres : encore petit fournisseur', () => { expect(smallSupplier([7500, 7500, 7500, 7500], T).status).toBe('small'); });
  it('30 000,01 $ sans trimestre au-dessus : perdu à la fin du mois suivant', () => { expect(smallSupplier([7500, 7500, 7500, 7500.01], T).status).toBe('four'); });
  it('Un trimestre au-dessus de 30 000 $ : perdu tout de suite', () => { expect(smallSupplier([0, 0, 0, 30000.01], T).status).toBe('single'); });
  it('Un trimestre à 30 000 $ pile : pas au-dessus', () => { expect(smallSupplier([0, 0, 0, 30000], T).status).toBe('small'); });
  it('Marge restante', () => { expect(smallSupplier([5000, 5000, 5000, 5000], T).room).toBe(10000); });
  it('Organisme de services publics : 50 000 $', () => { expect(smallSupplier([10000, 10000, 10000, 10000], P.smallSupplier.psb).status).toBe('small'); expect(smallSupplier([15000, 15000, 15000, 15000], P.smallSupplier.psb).status).toBe('four'); });
});

describe('méthode rapide (tableaux du guide RC4058, Rev. 25)', () => {
  it('Taux de service et de revente', () => {
    expect(quickRate('AB', 'AB', 'services').rate).toBe(0.036); expect(quickRate('AB', 'AB', 'goods').rate).toBe(0.018);
    expect(quickRate('ON', 'ON', 'services').rate).toBe(0.088); expect(quickRate('ON', 'ON', 'goods').rate).toBe(0.044);
    expect(quickRate('NS', 'NS', 'services').rate).toBe(0.094); expect(quickRate('NS', 'NS', 'goods').rate).toBe(0.047);
    expect(quickRate('NB', 'NB', 'services').rate).toBe(0.10); expect(quickRate('NB', 'NB', 'goods').rate).toBe(0.05);
  });
  it('Vente hors province', () => { expect(quickRate('AB', 'ON', 'services').rate).toBe(0.105); expect(quickRate('ON', 'AB', 'services').rate).toBe(0.018); });
  it('Exemple du guide : établissement en Ontario, ventes au Manitoba, biens : 0 % et crédit de 2,8 %', () => { const r = quickRate('ON', 'MB', 'goods'); expect(r.rate).toBe(0); expect(r.credit).toBe(0.028); });
  it('Exemple du guide : 4,4 % en Ontario sur 36 000 $ taxes comprises = 1 584 $', () => { expect(cents(36000 * quickRate('ON', 'ON', 'goods').rate)).toBe(1584); });
  it('Service en Ontario, 50 000 $ de ventes', () => {
    const q = quickMethod({ pe: 'ON', supply: 'ON', group: 'services', sales: 50000, expenses: 10000 });
    expect(q.incl).toBe(56500); expect(q.collected).toBe(6500); expect(q.onePct).toBe(300);
    expect(q.remit).toBe(cents(56500 * 0.088 - 300)); expect(q.itc).toBe(1300); expect(q.regular).toBe(5200);
    expect(q.gain).toBe(cents(5200 - q.remit));
  });
  it('Crédit de 1 % plafonné à 300 $, moins sous 30 000 $', () => { expect(quickMethod({ pe: 'AB', supply: 'AB', group: 'services', sales: 100000, expenses: 0 }).onePct).toBe(300); expect(quickMethod({ pe: 'AB', supply: 'AB', group: 'services', sales: 10000, expenses: 0 }).onePct).toBe(105); });
  it('Admissibilité : 400 000 $ taxes comprises', () => { expect(quickMethod({ pe: 'AB', supply: 'AB', group: 'goods', sales: 380952, expenses: 0 }).eligible).toBe(true); expect(quickMethod({ pe: 'AB', supply: 'AB', group: 'goods', sales: 381000, expenses: 0 }).eligible).toBe(false); });
  it('Québec : TPS 3,6 % et TVQ 6,6 % pour les services', () => {
    const q = quickMethod({ pe: 'QC', supply: 'QC', group: 'services', sales: 50000, expenses: 0 });
    expect(q.remit).toBe(cents(52500 * 0.036 - 300)); expect(q.qstRemit).toBe(cents(54987.5 * 0.066 - 314.21)); expect(q.qc).toBe(true);
  });
});

describe('crédits de taxe sur les intrants', () => {
  it('Ontario 113 $ payés, usage entier : 13 $', () => { const r = itc({ paid: 113, prov: 'ON', use: 1, meals: false }); expect(r.itc).toBe(13); expect(r.lost).toBe(0); });
  it('Repas : la moitié', () => { expect(itc({ paid: 113, prov: 'ON', use: 1, meals: true }).itc).toBe(6.5); });
  it('Colombie-Britannique : TPS récupérable, TVP perdue', () => { const r = itc({ paid: 112, prov: 'BC', use: 1, meals: false }); expect(r.itc).toBe(5); expect(r.lost).toBe(7); });
  it('Québec : CTI et RTI', () => { const r = itc({ paid: 114.98, prov: 'QC', use: 1, meals: false }); expect(r.itc).toBe(5); expect(r.itr).toBe(9.98); });
  it('Usage à 60 %', () => { expect(itc({ paid: 105, prov: 'AB', use: 0.6, meals: false }).itc).toBe(3); });
});

describe('période de déclaration, aux bornes', () => {
  it('1,5 M$ : annuelle ; un cent de plus : trimestrielle', () => { expect(reporting({ revenue: 1500000, prior: 0, current: 0 }).assigned).toBe('annual'); expect(reporting({ revenue: 1500000.01, prior: 0, current: 0 }).assigned).toBe('quarterly'); });
  it('6 M$ : trimestrielle ; au-delà : mensuelle', () => { expect(reporting({ revenue: 6000000, prior: 0, current: 0 }).assigned).toBe('quarterly'); expect(reporting({ revenue: 6000000.01, prior: 0, current: 0 }).assigned).toBe('monthly'); });
  it('Acomptes : 3 000 $ les deux années', () => { expect(reporting({ revenue: 100000, prior: 3000, current: 3000 }).instalments).toBe(true); expect(reporting({ revenue: 100000, prior: 3000, current: 3000 }).instalment).toBe(750); expect(reporting({ revenue: 100000, prior: 2999.99, current: 5000 }).instalments).toBe(false); expect(reporting({ revenue: 100000, prior: 5000, current: 2999 }).instalments).toBe(false); });
});

describe('facture', () => {
  it('Paliers de 100 $ et 500 $', () => { expect(invoiceTier(99.99)).toBe(1); expect(invoiceTier(100)).toBe(2); expect(invoiceTier(499.99)).toBe(2); expect(invoiceTier(500)).toBe(3); });
});

describe('habitation neuve, aux bornes (RC4028 et mémorandum 19-3-10)', () => {
  it('Remboursement de base : 36 %, plafond de 6 300 $', () => { expect(nhr(300000)).toBe(5400); expect(nhr(350000)).toBe(6300); });
  it('Réduit entre 350 000 $ et 450 000 $', () => { expect(nhr(400000)).toBe(3150); expect(nhr(449999)).toBeCloseTo(0.06, 2); });
  it('Nul à 450 000 $', () => { expect(nhr(450000)).toBe(0); });
  it('Premier acheteur : A moins B à 1 M$ ou moins', () => { expect(fthb(400000, 20000)).toBe(20000 - 3150); expect(fthb(1000000, 50000)).toBe(50000); });
  it('Exemple de canada.ca : 1,25 M$ donne 25 000 $', () => { expect(fthb(1250000, 62500)).toBe(25000); });
  it('Nul à 1,5 M$', () => { expect(fthb(1500000, 75000)).toBe(0); });
  it('À 400 000 $, les deux couvrent toute la TPS', () => { const h = housing({ price: 400000, prov: 'AB', first: true }); expect(h.rebate).toBe(20000); expect(h.net).toBe(0); });
  it('Sans premier achat', () => { const h = housing({ price: 400000, prov: 'AB', first: false }); expect(h.rebate).toBe(3150); });
  it('En Ontario, la part provinciale reste', () => { const h = housing({ price: 1000000, prov: 'ON', first: true }); expect(h.gst).toBe(50000); expect(h.provPart).toBe(80000); expect(h.fthb).toBe(50000); });
});
