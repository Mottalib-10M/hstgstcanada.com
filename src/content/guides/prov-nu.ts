import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const rate = K.rate('NU');
const a300 = K.add(300, 'NU'), back = K.remove(210, 'NU');
const qs = K.quickRate('NU', 'NU', 'services').rate, qg = K.quickRate('NU', 'NU', 'goods').rate, qsON = K.quickRate('NU', 'ON', 'services').rate;
const sv = K.quick({ pe: 'NU', supply: 'NU', group: 'services', sales: 80000, expenses: 10000 });
const gd = K.quick({ pe: 'NU', supply: 'NU', group: 'goods', sales: 200000, expenses: 150000 });
const small = K.P.smallSupplier.general, ex = K.small([8000, 9000, 7000, 8000], small), fine = K.small([6000, 7000, 8000, 6000], small);
const qmax = K.P.quick.maxRevenue, base = K.P.quick.creditBase, inst = K.P.reporting.instalmentMin;

export default defineGuide({
  id: 'prov-nu', group: 'prov', order: 53, tool: 'taxe',
  toolArg: { pr: 'NU', mt: 100 },
  related: ['petit-fournisseur', 'methode-rapide', 'echeances', 'prov-nt', 'gst'],
  sources: ['cra_rates', 'cra_register', 'rc4058', 'cra_deadlines'],
  en: {
    slug: 'nunavut-gst-calculator',
    nav: 'Nunavut', card: `${E.r(rate)} GST alone, and for a small business: the ${E.m(small)} test and the Quick Method at ${E.r(qs)} or ${E.r(qg)}.`,
    title: `GST Nunavut ${Y}: ${E.r(rate)}, Small Business and Quick Method`,
    description: `GST Nunavut ${Y}: ${E.r(rate)} with no territorial sales tax. Add or remove it, test the ${E.m(small)} small supplier limit and compare the Quick Method at ${E.r(qs)} or ${E.r(qg)}.`,
    h1: `GST in Nunavut in ${Y}: ${E.r(rate)}, and what a small business owes`,
    intro: 'The tax itself is simple here. Harder questions come when you start selling: whether to register, how much to remit, and when. The calculator handles the sum, the page the rest.',
    resume: `Nunavut has no territorial sales tax on the Canada Revenue Agency's table, so a regular sale in ${Y} carries the federal GST of ${E.r(rate)} and nothing else. On ${E.c(300)}, that is ${E.c(a300.tax)} of tax and ${E.c(a300.total)} in all; a total of ${E.c(210)} holds a price of ${E.c(back.pre)}. For an Iqaluit business, the questions come next. You need not register while taxable sales stay at or under ${E.m(small)} over four consecutive calendar quarters. Once registered, you may be able to use the Quick Method, which remits ${E.r(qs)} of tax-included sales for most service businesses and ${E.r(qg)} for those buying goods to resell, in place of tracking the GST on each expense. On ${E.m(80000)} of service sales, that method sends ${E.c(sv.remit)} to the agency, against ${E.c(sv.regular)} under the regular method with ${E.m(10000)} of taxable costs.`,
    faqs: [
      { q: 'Do you pay GST in Nunavut?', a: `Yes. Nunavut has the federal GST of ${E.r(rate)}, like the other territories, though no territorial sales tax appears on the Canada Revenue Agency's table. A ${E.c(100)} purchase costs ${E.c(K.add(100, 'NU').total)}. Basic groceries are zero-rated and pay nothing. Items delivered from the South carry ${E.r(rate)} too, since the place of supply for shipped goods is the destination.` },
      { q: 'When does a small business in Nunavut have to register for GST?', a: `When taxable sales pass ${E.m(small)}, either in a single calendar quarter or over four consecutive quarters. In the first case you stop being a small supplier on the sale that crosses the line, and that sale carries the tax. In the second, you stop at the end of the month after the quarter. You then have ${K.P.smallSupplier.registerDays} days to register.` },
      { q: 'Is the Quick Method worth it for a Nunavut store?', a: `It depends on costs. A store that buys goods to resell remits ${E.r(qg)} of tax-included sales if purchases reach ${E.p(K.P.quick.goodsShare, 0)} of its sales. With high purchases and GST on all of them, the regular method may return more, because the input tax credits are large. Test your own figures in the calculator, since each case turns on what you pay.` },
    ],
    body: (h) => `
<h2>Step one: must you charge it at all?</h2>
<p>The ${h.src('cra_register', 'small supplier rules')} look at taxable sales, calendar quarter by calendar quarter. Two businesses show the difference. One sold ${h.c(6000)}, ${h.c(7000)}, ${h.c(8000)} and ${h.c(6000)} over four quarters, or ${h.m(fine.sum)}: it still has ${h.m(fine.room)} of room. The other sold ${h.c(8000)}, ${h.c(9000)}, ${h.c(7000)} and ${h.c(8000)}, or ${h.m(ex.sum)}: it is over by ${h.m(ex.over)} and stops being a small supplier at the end of the month after that quarter.</p>
${h.mini('petit', { t: 'Your last four quarters', p: ['q3', 'q4'], d: { q1: 8000, q2: 9000, q3: 7000, q4: 8000 } })}
<p>Registering voluntarily is allowed. It adds ${h.r(rate)} to your prices, which a registered customer recovers but a household does not. Self-employed taxi and commercial ride-sharing drivers are an exception: they must register from their first fare, whatever their sales. The ${h.a('petit-fournisseur', 'small supplier page')} covers this in more detail.</p>
<h2>Step two: regular or Quick Method</h2>
<p>A registered business normally remits the GST it collects minus the GST it paid. The ${h.src('rc4058', 'Quick Method')} replaces that with one percentage of tax-included sales, and you keep the difference. You may elect it with up to ${h.m(qmax)} of annual sales, tax included, unless you are excluded: bookkeeping, accounting and legal practices and financial consultants cannot use it. A credit of ${h.r(K.P.quick.creditRate)} applies to the first ${h.m(base)} each fiscal year.</p>
${h.table(['Business', 'Sales before tax', 'Taxable costs', 'Quick Method', 'Regular method'], [
  ['Service', h.m(80000), h.m(10000), h.c(sv.remit), h.c(sv.regular)],
  ['Store buying goods to resell', h.m(200000), h.m(150000), h.c(gd.remit), h.c(gd.regular)],
], 'Amounts remitted for the year, sales all in Nunavut.', ['l', 'r', 'r', 'r', 'r'])}
<p>The service firm saves ${h.c(sv.gain)} a year. For the store with high purchases, the gap is ${h.c(gd.gain)}: a negative figure means the regular method is better. Sales outside the territory change the percentage: a service firm here remits ${h.r(qsON)} on tax-included services supplied in Ontario. The gain counts as business income. The ${h.a('methode-rapide', 'Quick Method calculator')} runs your numbers.</p>
<h2>Step three: when to file</h2>
<p>Most small businesses are assigned annual reporting. The ${h.src('cra_deadlines', 'deadlines page')} gives three months after the fiscal year-end, except for individuals with business income and a December 31 year-end: payment by April 30 and the return by June 15. Instalments apply once net tax reaches ${h.m(inst)} in both the past and the current year. See the ${h.a('echeances', 'filing dates page')}.</p>
<h2>For a shopper</h2>
<p>Most people here only need the ${h.r(rate)} sum, and the calculator above gives it. Should an online store quote more on a delivery to Nunavut, compare it with the destination rule on the ${h.a('gst', 'GST page')}, and check the shipping address entered at checkout. Basic groceries are zero-rated here as elsewhere in Canada, so they add nothing, while soft drinks, candy and chips are taxable. A receipt of ${h.c(210)} holds ${h.c(back.pre)} of price and ${h.c(back.tax)} of tax.</p>
`,
  },
  fr: {
    slug: 'calcul-tps-nunavut',
    nav: 'Nunavut', card: `La TPS à ${F.r(rate)} seule et, pour une petite entreprise, le seuil de ${F.m(small)} et la méthode rapide à ${F.r(qs)} ou ${F.r(qg)}.`,
    title: `TPS Nunavut ${Y} : ${F.r(rate)}, petite entreprise, méthode rapide`,
    description: `TPS Nunavut ${Y} : ${F.r(rate)} sans taxe territoriale. Ajoutez-la ou enlevez-la, testez le seuil de ${F.m(small)} du petit fournisseur et comparez la méthode rapide.`,
    h1: `La TPS au Nunavut en ${Y} : ${F.r(rate)}, et ce que doit une petite entreprise`,
    intro: 'La taxe elle-même est simple ici. Les vraies questions arrivent quand on commence à vendre : s’inscrire ou non, combien verser, et quand. Le calculateur fait la somme, la page s’occupe du reste.',
    resume: `Le Nunavut n'a pas de taxe de vente territoriale dans le tableau de l'Agence du revenu du Canada : une vente courante porte donc en ${Y} la TPS fédérale de ${F.r(rate)} et rien d'autre. Sur ${F.c(300)}, cela fait ${F.c(a300.tax)} de taxe et ${F.c(a300.total)} en tout ; un total de ${F.c(210)} contient un prix de ${F.c(back.pre)}. Pour une entreprise d'Iqaluit, les questions viennent ensuite. Vous n'avez pas à vous inscrire tant que vos ventes taxables ne dépassent pas ${F.m(small)} sur quatre trimestres civils consécutifs. Une fois inscrit, vous pouvez peut-être utiliser la méthode rapide, qui verse ${F.r(qs)} des ventes, taxes comprises, pour la plupart des entreprises de services et ${F.r(qg)} pour celles qui achètent des biens à revendre, sans suivre la TPS de chaque dépense. Sur ${F.m(80000)} de services, cette méthode envoie ${F.c(sv.remit)} à l'agence, contre ${F.c(sv.regular)} à la méthode ordinaire avec ${F.m(10000)} de coûts taxables.`,
    faqs: [
      { q: 'Paie-t-on la TPS au Nunavut ?', a: `Oui. Le Nunavut a la TPS fédérale de ${F.r(rate)}, comme les autres territoires, sans taxe de vente territoriale dans le tableau de l'Agence du revenu du Canada. Un achat de ${F.c(100)} coûte ${F.c(K.add(100, 'NU').total)}. L'épicerie de base est détaxée et ne paie rien. Les articles livrés du Sud portent aussi ${F.r(rate)}, car le lieu de fourniture d'un bien expédié est sa destination.` },
      { q: 'Quand une petite entreprise du Nunavut doit-elle s’inscrire à la TPS ?', a: `Quand ses ventes taxables dépassent ${F.m(small)}, en un seul trimestre civil ou sur quatre trimestres consécutifs. Dans le premier cas, elle cesse d'être petit fournisseur à la vente qui franchit le seuil, et cette vente porte la taxe. Dans le second, elle cesse à la fin du mois qui suit le trimestre. Elle a alors ${K.P.smallSupplier.registerDays} jours pour s'inscrire.` },
      { q: 'La méthode rapide vaut-elle la peine pour un magasin du Nunavut ?', a: `Cela dépend des coûts. Un magasin qui achète des biens à revendre verse ${F.r(qg)} des ventes, taxes comprises, si ses achats atteignent ${F.p(K.P.quick.goodsShare, 0)} de ses ventes. Avec de gros achats portant tous la TPS, la méthode ordinaire peut rendre davantage, car les crédits de taxe sur les intrants sont importants. Testez vos chiffres dans le calculateur : chaque cas dépend de ce que vous payez.` },
    ],
    body: (h) => `
<h2>Première étape : devez-vous la facturer ?</h2>
<p>Les ${h.src('cra_register', 'règles du petit fournisseur')} regardent les ventes taxables, trimestre civil par trimestre civil. Deux entreprises montrent la différence. L'une a vendu pour ${h.c(6000)}, ${h.c(7000)}, ${h.c(8000)} et ${h.c(6000)} en quatre trimestres, soit ${h.m(fine.sum)} : il lui reste ${h.m(fine.room)} de marge. L'autre a vendu pour ${h.c(8000)}, ${h.c(9000)}, ${h.c(7000)} et ${h.c(8000)}, soit ${h.m(ex.sum)} : elle dépasse de ${h.m(ex.over)} et cesse d'être petit fournisseur à la fin du mois qui suit ce trimestre.</p>
${h.mini('petit', { t: 'Vos quatre derniers trimestres', p: ['q3', 'q4'], d: { q1: 8000, q2: 9000, q3: 7000, q4: 8000 } })}
<p>L'inscription volontaire est permise. Elle ajoute ${h.r(rate)} à vos prix, qu'un client inscrit récupère, mais pas un ménage. Les chauffeurs de taxi et de covoiturage commercial autonomes font exception : ils doivent s'inscrire dès leur première course, quelles que soient leurs ventes. La ${h.a('petit-fournisseur', 'page du petit fournisseur')} détaille tout cela.</p>
<h2>Deuxième étape : méthode ordinaire ou rapide</h2>
<p>Une entreprise inscrite verse normalement la TPS perçue moins la TPS payée. La ${h.src('rc4058', 'méthode rapide')} remplace ce calcul par un seul pourcentage des ventes, taxes comprises, et vous gardez la différence. Vous pouvez la choisir jusqu'à ${h.m(qmax)} de ventes annuelles, taxes comprises, sauf exclusion : les cabinets de tenue de livres, de comptabilité et de droit et les conseillers financiers n'y ont pas droit. Un crédit de ${h.r(K.P.quick.creditRate)} s'applique aux premiers ${h.m(base)} de chaque exercice.</p>
${h.table(['Entreprise', 'Ventes avant taxes', 'Coûts taxables', 'Méthode rapide', 'Méthode ordinaire'], [
  ['Services', h.m(80000), h.m(10000), h.c(sv.remit), h.c(sv.regular)],
  ['Magasin qui revend des biens', h.m(200000), h.m(150000), h.c(gd.remit), h.c(gd.regular)],
], 'Montants versés pour l’année, ventes toutes au Nunavut.', ['l', 'r', 'r', 'r', 'r'])}
<p>L'entreprise de services gagne ${h.c(sv.gain)} par an. Pour le magasin aux gros achats, l'écart est de ${h.c(gd.gain)} : un chiffre négatif signifie que la méthode ordinaire est meilleure. Les ventes hors du territoire changent le pourcentage : une entreprise de services d'ici verse ${h.r(qsON)} sur les services fournis en Ontario, taxes comprises. Le gain compte comme revenu d'entreprise. Le ${h.a('methode-rapide', 'calculateur de la méthode rapide')} traite vos chiffres.</p>
<h2>Troisième étape : quand déclarer</h2>
<p>La plupart des petites entreprises reçoivent une période annuelle. La ${h.src('cra_deadlines', 'page des dates limites')} donne trois mois après la fin de l'exercice, sauf pour les particuliers en affaires dont l'exercice finit le 31 décembre : paiement au 30 avril et déclaration au 15 juin. Les acomptes s'appliquent quand la taxe nette atteint ${h.m(inst)} l'an dernier et cette année. Voir la ${h.a('echeances', 'page des échéances')}.</p>
<h2>Pour un acheteur</h2>
<p>La plupart des gens d'ici n'ont besoin que de la somme à ${h.r(rate)}, que donne le calculateur ci-dessus. Si une boutique en ligne annonce davantage pour une livraison au Nunavut, comparez avec la règle de la destination sur la ${h.a('gst', 'page de la TPS')} et vérifiez l'adresse de livraison saisie à la commande. L'épicerie de base est détaxée ici comme ailleurs au Canada et n'ajoute rien, alors que les boissons gazeuses, les friandises et les croustilles sont taxables. Un reçu de ${h.c(210)} contient ${h.c(back.pre)} de prix et ${h.c(back.tax)} de taxe.</p>
`,
  },
});
