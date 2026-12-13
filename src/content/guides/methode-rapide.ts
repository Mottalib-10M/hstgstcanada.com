import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const Q = K.P.quick, max = Q.maxRevenue, base = Q.creditBase, one = Q.creditRate, qq = Q.qst;
const sAB = K.quickRate('AB', 'AB', 'services').rate, gAB = K.quickRate('AB', 'AB', 'goods').rate;
const sON = K.quickRate('ON', 'ON', 'services').rate, gON = K.quickRate('ON', 'ON', 'goods').rate;
const sNS = K.quickRate('NS', 'NS', 'services').rate, gNS = K.quickRate('NS', 'NS', 'goods').rate;
const sNB = K.quickRate('NB', 'NB', 'services').rate, gNB = K.quickRate('NB', 'NB', 'goods').rate;
const toMB = K.quickRate('ON', 'MB', 'goods').credit;
const consultant = K.quick({ pe: 'ON', supply: 'ON', group: 'services', sales: 80000, expenses: 5000 });
const shop = K.quick({ pe: 'ON', supply: 'ON', group: 'goods', sales: 200000, expenses: 150000 });
const quebec = K.quick({ pe: 'QC', supply: 'QC', group: 'services', sales: 80000, expenses: 5000 });
const exSales = 36000, exMB = 9000;
const exA = exSales * gON, exB = exMB * toMB, exC = base * one, exOwing = exA - exB - exC;

export default defineGuide({
  id: 'methode-rapide', group: 'biz', order: 14, tool: 'rapide',
  toolArg: { pr: 'ON', to: 'ON', gr: 'services', mt: 80000, de: 5000 },
  related: ['cti', 'echeances', 'petit-fournisseur', 'prov-qc', 'prov-on'],
  sources: ['rc4058', 'rq_quick'],
  en: {
    slug: 'gst-hst-quick-method',
    nav: 'Quick Method', card: `Remit ${E.r(sON)} instead of ${E.r(K.rate('ON'))} in Ontario, and see in dollars whether it beats the regular method.`,
    title: `Quick Method GST/HST ${Y}: Remittance Rates and Savings`,
    description: `Quick Method GST/HST ${Y}: compare what you would remit with the regular method, using every remittance rate, the ${E.m(max)} ceiling and the 1% credit on ${E.m(base)}.`,
    h1: `The GST/HST Quick Method in ${Y}: does it save you money?`,
    intro: 'With the GST/HST Quick Method, you remit a fixed share of your sales. Enter your province, your activity, your sales and your expenses: the calculator compares it with the regular method.',
    resume: `Under the Quick Method, you still charge customers the normal rate but remit only a set percentage of your tax-included sales, and you give up input tax credits on ordinary expenses. In return there is far less bookkeeping, and the difference stays with you. A consultant in Ontario who sells ${E.m(80000)} before tax and spends ${E.m(5000)} would remit ${E.c(consultant.regular)} under the regular method and ${E.c(consultant.remit)} under the Quick Method at ${E.r(sON)}, a gain of ${E.c(consultant.gain)}. The method suits service businesses with low costs. It often loses for shops with heavy purchases: the same Ontario rules cost a retailer with ${E.m(150000)} of taxable purchases ${E.c(Math.abs(shop.gain))} a year. Taxable sales must stay at or under ${E.m(max)} including tax, and accountants, lawyers, bookkeepers and financial institutions are excluded. You also get a 1% credit on the first ${E.m(base)} of eligible sales each fiscal year.`,
    faqs: [
      { q: 'Who cannot use the GST/HST Quick Method?', a: `Lawyers, accountants, actuaries, bookkeepers, financial and tax consultants and tax return preparers are excluded, along with listed financial institutions, charities, public institutions, municipalities, schools, universities and hospital authorities. You also need a permanent establishment in Canada, at least a year in business, and taxable sales of ${E.m(max)} or less including tax.` },
      { q: 'Can I still claim input tax credits with the Quick Method?', a: `Only on capital assets and real property. Ordinary operating expenses and inventory no longer give credits, because the reduced remittance rate already takes them into account. This is why the method rewards low-cost businesses: if you pay a lot of tax on your purchases, the credits you give up may be worth more than the gap in rates.` },
      { q: 'How do I elect the Quick Method, and how long must I stay in it?', a: `File form GST74 with the Canada Revenue Agency. Annual filers generally elect by the first day of their second fiscal quarter. You must stay in for at least one year, and you can leave afterward by filing the same form. In Quebec, the election for both taxes goes through Revenu Québec on form FP-2074-V.` },
      { q: 'Is the money kept under the Quick Method taxable?', a: `Yes. Revenu Québec states plainly that the portion not remitted must be included in income for income tax purposes, and the gain is business income everywhere in Canada. So a ${E.c(consultant.gain)} gain is not ${E.c(consultant.gain)} in your pocket after income tax. Compare the two methods before income tax, then keep that in mind when deciding.` },
    ],
    body: (h) => `
<h2>How the GST/HST Quick Method works</h2>
<p>Take your eligible sales with tax included, multiply by the remittance rate and subtract the credit. Your invoices do not change: customers still see the normal tax. The ${h.src('rc4058', 'Quick Method guide (RC4058)')} publishes one rate table per type of province.</p>
${h.table(['Business and sales in', 'Goods for resale', 'Services', 'Tax charged to customers'], [
  [`${K.prov('AB', 'en')} and other ${h.r(K.rate('AB'))} provinces`, h.r(gAB), h.r(sAB), h.r(K.rate('AB'))],
  [K.prov('ON', 'en'), h.r(gON), h.r(sON), h.r(K.rate('ON'))],
  [K.prov('NS', 'en'), h.r(gNS), h.r(sNS), h.r(K.rate('NS'))],
  [`${K.prov('NB', 'en')}, ${K.prov('NL', 'en')}, ${K.prov('PE', 'en')}`, h.r(gNB), h.r(sNB), h.r(K.rate('NB'))],
], 'Remittance rates when the business and the sale are in the same province. Rates change when sales cross a provincial line.', ['l', 'r', 'r', 'r'])}
<p>You use the goods rates if purchases of goods for resale reach ${h.p(Q.goodsShare, 0)} of your taxable sales. Otherwise you use the services rates, which are about double.</p>
<h2>Who wins and who loses</h2>
${h.table(['', 'Ontario consultant', 'Ontario shop'], [
  ['Sales before tax', h.m(80000), h.m(200000)],
  ['Taxable expenses before tax', h.m(5000), h.m(150000)],
  ['Regular method: tax to remit', h.c(consultant.regular), h.c(shop.regular)],
  ['Quick Method: tax to remit', h.c(consultant.remit), h.c(shop.remit)],
  ['Difference for the year', h.c(consultant.gain), h.c(shop.gain)],
], 'Same province, opposite results. The difference is before income tax.', ['l', 'r', 'r'])}
<p>The shop loses because each dollar it spends on stock carries tax that the regular method would give back. The quick rate is an average, and a business with costs above that average pays for it. Run your own numbers before electing, with a realistic figure for expenses.</p>
${h.mini('rapide', { t: 'A Quebec consultant, both taxes', p: ['mt', 'de'], d: { pr: 'QC', to: 'QC', gr: 'services', mt: 80000, de: 5000 } })}
<h2>Quebec has two Quick Methods</h2>
<p>Revenu Québec runs ${h.src('rq_quick', 'parallel methods for GST and QST')}. For QST, the rates are ${h.r(qq.goods)} for retailers and wholesalers and ${h.r(qq.services)} for services, with a ${h.m(qq.maxRevenue)} ceiling and a 1% credit on the first ${h.m(qq.creditBase)}. We could not read these four QST figures on Revenu Québec's own page, so check them there before you choose. With the sales above in Quebec, the GST gain is ${h.c(quebec.gain)} and the QST gain is ${h.c(quebec.qstGain)}, so ${h.c(quebec.totalGain)} in all.</p>
<h2>Selling across provinces</h2>
<p>A sale to another province can use a different rate, and in some cases it gives a credit rather than a remittance. The guide's own worked example, a lumber yard in Ontario for one quarter, has ${h.m(exSales)} of eligible Ontario sales at ${h.r(gON)}, so ${h.m(exA)}, then a ${h.r(toMB)} credit on ${h.m(exMB)} of Manitoba sales, ${h.m(exB)}, and the 1% credit of ${h.m(exC)}. That leaves ${h.m(exOwing)} to remit. The calculator on this page assumes all sales go to one province, so split your figures yourself if they do not.</p>
<h2>What stays outside the method</h2>
<p>Zero-rated sales, sales of real property and sales of capital assets are handled the regular way. Tax paid on capital assets and real property can still be claimed as an ${h.a('cti', 'input tax credit')}. Keep your records: the method reduces the work but not the duty to keep them, and your ${h.a('echeances', 'filing dates')} stay the same. The 1% credit cannot be carried forward, so an unused part is lost at the end of the fiscal year.</p>
`,
  },
  fr: {
    slug: 'methode-rapide-tps-tvh',
    nav: 'Méthode rapide', card: `Verser ${F.r(sON)} au lieu de ${F.r(K.rate('ON'))} en Ontario, et voir en dollars si elle bat la méthode ordinaire.`,
    title: `Méthode rapide TPS/TVH ${Y} : taux de versement et gain`,
    description: `Méthode rapide TPS/TVH ${Y} : comparez à la méthode ordinaire ce que vous verseriez, avec les taux de versement, le plafond de ${F.m(max)} et le crédit de 1 %.`,
    h1: `La méthode rapide de TPS/TVH en ${Y} : est-elle rentable ?`,
    intro: 'Avec la méthode rapide de TPS/TVH, vous versez une part fixe de vos ventes. Entrez votre province, votre activité, vos ventes et vos dépenses : le calculateur la compare à la méthode ordinaire.',
    resume: `Avec la méthode rapide, vous facturez toujours le taux normal à vos clients, mais vous ne versez qu'un pourcentage fixe de vos ventes taxes comprises, et vous renoncez aux crédits de taxe sur les intrants pour les dépenses courantes. En échange, la tenue de livres s'allège et l'écart reste chez vous. Un consultant ontarien qui vend ${F.m(80000)} avant taxes et dépense ${F.m(5000)} verserait ${F.c(consultant.regular)} selon la méthode ordinaire et ${F.c(consultant.remit)} selon la méthode rapide à ${F.r(sON)}, soit un gain de ${F.c(consultant.gain)}. La méthode convient aux entreprises de services à faibles coûts. Elle perd souvent chez les commerces aux achats lourds : les mêmes règles ontariennes coûtent ${F.c(Math.abs(shop.gain))} par an à un détaillant qui a ${F.m(150000)} d'achats taxables. Les ventes taxables doivent rester à ${F.m(max)} ou moins, taxes comprises, et les comptables, avocats, teneurs de livres et institutions financières sont exclus. Un crédit de 1 % s'applique aux premiers ${F.m(base)} de ventes admissibles de chaque exercice.`,
    faqs: [
      { q: 'Qui ne peut pas utiliser la méthode rapide de TPS/TVH ?', a: `Les avocats, comptables, actuaires, teneurs de livres, conseillers financiers et fiscaux et préparateurs de déclarations sont exclus, tout comme les institutions financières désignées, organismes de bienfaisance, institutions publiques, municipalités, écoles, universités et administrations hospitalières. Il faut aussi un établissement stable au Canada, un an d'activité et des ventes taxables de ${F.m(max)} ou moins, taxes comprises.` },
      { q: 'Peut-on encore demander des CTI avec la méthode rapide ?', a: `Seulement pour les immobilisations et les immeubles. Les dépenses d'exploitation courantes et les stocks ne donnent plus de crédit, car le taux de versement réduit en tient déjà compte. C'est pourquoi la méthode récompense les entreprises à faibles coûts : si vous payez beaucoup de taxe sur vos achats, les crédits perdus peuvent valoir plus que l'écart de taux.` },
      { q: 'Comment choisir la méthode rapide, et pour combien de temps ?', a: `Produisez le formulaire GST74 auprès de l'Agence du revenu du Canada. Les déclarants annuels font en général ce choix au plus tard le premier jour de leur deuxième trimestre d'exercice. Il faut y rester au moins un an, puis on peut en sortir avec le même formulaire. Au Québec, le choix pour les deux taxes passe par Revenu Québec, avec le formulaire FP-2074-V.` },
      { q: 'L’argent gardé grâce à la méthode rapide est-il imposable ?', a: `Oui. Revenu Québec indique clairement que la partie non versée doit être incluse dans le revenu aux fins de l'impôt, et ce gain est un revenu d'entreprise partout au Canada. Un gain de ${F.c(consultant.gain)} ne laisse donc pas ${F.c(consultant.gain)} dans votre poche après impôt. Comparez les deux méthodes avant impôt, puis gardez cela à l'esprit pour décider.` },
    ],
    body: (h) => `
<h2>Méthode rapide de TPS/TVH : le calcul</h2>
<p>Prenez vos ventes admissibles taxes comprises, multipliez par le taux de versement et soustrayez le crédit. Vos factures ne changent pas : les clients voient toujours la taxe normale. Le ${h.src('rc4058', 'guide de la méthode rapide (RC4058)')} publie une table de taux par type de province.</p>
${h.table(['Entreprise et ventes en', 'Biens à revendre', 'Services', 'Taxe facturée aux clients'], [
  [`${K.prov('AB', 'fr')} et autres provinces à ${h.r(K.rate('AB'))}`, h.r(gAB), h.r(sAB), h.r(K.rate('AB'))],
  [K.prov('ON', 'fr'), h.r(gON), h.r(sON), h.r(K.rate('ON'))],
  [K.prov('NS', 'fr'), h.r(gNS), h.r(sNS), h.r(K.rate('NS'))],
  [`${K.prov('NB', 'fr')}, ${K.prov('NL', 'fr')}, ${K.prov('PE', 'fr')}`, h.r(gNB), h.r(sNB), h.r(K.rate('NB'))],
], 'Taux de versement quand l’entreprise et la vente sont dans la même province. Ils changent quand la vente passe une frontière provinciale.', ['l', 'r', 'r', 'r'])}
<p>Vous prenez les taux des biens si vos achats de biens à revendre atteignent ${h.p(Q.goodsShare, 0)} de vos ventes taxables. Sinon, ce sont ceux des services, à peu près doubles.</p>
<h2>Qui gagne et qui perd</h2>
${h.table(['', 'Consultant ontarien', 'Commerce ontarien'], [
  ['Ventes avant taxes', h.m(80000), h.m(200000)],
  ['Dépenses taxables avant taxes', h.m(5000), h.m(150000)],
  ['Méthode ordinaire : taxe à verser', h.c(consultant.regular), h.c(shop.regular)],
  ['Méthode rapide : taxe à verser', h.c(consultant.remit), h.c(shop.remit)],
  ['Écart sur l’année', h.c(consultant.gain), h.c(shop.gain)],
], 'Même province, résultats opposés. L’écart s’entend avant impôt.', ['l', 'r', 'r'])}
<p>Le commerce perd parce que chaque dollar dépensé en stock porte une taxe que la méthode ordinaire lui rendrait. Le taux rapide est une moyenne, et une entreprise dont les coûts la dépassent en fait les frais. Faites vos propres calculs avant de choisir, avec une estimation réaliste de vos dépenses.</p>
${h.mini('rapide', { t: 'Un consultant au Québec, les deux taxes', p: ['mt', 'de'], d: { pr: 'QC', to: 'QC', gr: 'services', mt: 80000, de: 5000 } })}
<h2>Le Québec a deux méthodes rapides</h2>
<p>Revenu Québec applique des ${h.src('rq_quick', 'méthodes parallèles pour la TPS et la TVQ')}. Pour la TVQ, les taux sont de ${h.r(qq.goods)} pour les détaillants et les grossistes et de ${h.r(qq.services)} pour les services, avec un plafond de ${h.m(qq.maxRevenue)} et un crédit de 1 % sur les premiers ${h.m(qq.creditBase)}. Nous n'avons pas pu lire ces quatre chiffres de TVQ sur la page de Revenu Québec : vérifiez-les là-bas avant de choisir. Avec les ventes ci-dessus au Québec, le gain de TPS est de ${h.c(quebec.gain)} et celui de TVQ de ${h.c(quebec.qstGain)}, soit ${h.c(quebec.totalGain)} au total.</p>
<h2>Vendre d'une province à l'autre</h2>
<p>Une vente dans une autre province peut prendre un autre taux et, dans certains cas, donner un crédit plutôt qu'un versement. L'exemple du guide, une cour à bois ontarienne sur un trimestre, compte ${h.m(exSales)} de ventes ontariennes admissibles à ${h.r(gON)}, soit ${h.m(exA)}, puis un crédit de ${h.r(toMB)} sur ${h.m(exMB)} de ventes au Manitoba, soit ${h.m(exB)}, et le crédit de 1 %, soit ${h.m(exC)}. Reste ${h.m(exOwing)} à verser. Le calculateur de cette page suppose toutes les ventes dans une seule province : répartissez vous-même vos chiffres s'il y en a plusieurs.</p>
<h2>Ce qui reste hors de la méthode</h2>
<p>Les ventes détaxées, les ventes d'immeubles et d'immobilisations suivent la méthode ordinaire. La taxe payée sur les immobilisations et les immeubles reste récupérable par un ${h.a('cti', 'crédit de taxe sur les intrants')}. Conservez vos registres : la méthode réduit le travail, pas l'obligation de les garder, et vos ${h.a('echeances', 'échéances')} ne changent pas. Le crédit de 1 % ne se reporte pas : la part inutilisée est perdue à la fin de l'exercice.</p>
`,
  },
});
