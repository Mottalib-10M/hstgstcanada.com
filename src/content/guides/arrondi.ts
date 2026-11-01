import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const g = K.gap(0.33, 10, 'ON');
const half = K.add(10.1, 'AB');
const qcFed = K.cur('QC').fed, qcProv = K.cur('QC').prov, qcAll = qcFed + qcProv;
const two = K.add(10.1, 'QC'), one = K.cents(10.1 * qcAll);
const total100 = K.add(100, 'QC');
const low = K.cents(100 * 0.0997), lowAll = K.cents(100 * 0.1497);
const hund = K.gap(0.99, 100, 'NB');
const backNS = K.remove(114, 'NS');

export default defineGuide({
  id: 'arrondi', group: 'calc', order: 6, tool: 'arrondi',
  toolArg: { mt: 0.33, qt: 10, pr: 'ON' },
  related: ['inverse', 'prov-qc', 'facture', 'hst', 'cti'],
  sources: ['rc4022', 'rq_calc', 'cra_rates', 'cra_itc'],
  en: {
    slug: 'gst-hst-rounding-rules',
    nav: 'Rounding rules', card: 'Half a cent goes up, line or total both work, and in Quebec one step and two steps can differ by a cent.',
    title: `GST HST Rounding ${Y}: Line or Total, Half a Cent, QST`,
    description: `GST and HST rounding rules ${Y}: half a cent rounds up, tax per line or on the total, and Quebec's choice between ${E.r(qcProv)} in two steps and ${E.r(qcAll)} in one.`,
    h1: `GST and HST rounding rules in ${Y}: where the cent goes`,
    intro: 'Two correct calculations can give two different totals. Enter a unit price and a quantity to see the gap between rounding on each line and rounding once on the whole bill.',
    resume: `The rule from the Canada Revenue Agency is short: round the tax to the nearest cent, down when the fraction is under half a cent, up when it is half a cent or more. So ${E.c(10.1)} in Alberta carries ${E.c(half.fedTax)} of GST, because ${E.r(qcFed)} of that price is 50.5 cents, and half a cent goes up. When every item carries the same rate, you may total the prices first and round the tax once, or round on each line. The results can differ: ten items at ${E.c(0.33)} in Ontario give ${E.c(g.taxByLine)} rounded by line and ${E.c(g.taxOnTotal)} on the total. Quebec adds a second choice. Revenu Québec accepts a register that works in two steps at ${E.r(qcProv)} for the QST, or in one step at ${E.r(qcAll)} for both taxes, and the two can differ by a cent. None of this is an error, as long as the method stays consistent.`,
    faqs: [
      { q: 'Do you round GST up or down?', a: `To the nearest cent. A fraction under half a cent goes down and a fraction of half a cent or more goes up, as Guide RC4022 states. There is no general rule to round in the customer's favour or in the agency's favour. The tax on ${E.c(10.1)} at ${E.r(qcFed)} works out to 50.5 cents, so it becomes ${E.c(half.fedTax)}.` },
      { q: 'Is sales tax calculated per item or on the total?', a: `Both are allowed when all items carry the same rate: the guide lets you add the prices first, then calculate and round the tax once. With mixed rates, you group the items of each rate. The two methods can differ by a few cents on a long receipt, and neither is wrong. A register usually does one or the other for every sale.` },
      { q: 'Why does my receipt not match the calculator by one cent?', a: `Usually because of a difference in rounding. The store may round each line while the calculator rounds once on the amount you typed, or a Quebec store may apply the combined rate in one step. The agency's own calculator warns that its results may differ by a cent or two. A gap of more than a few cents points to something else, such as a different rate.` },
      { q: 'Which QST rate should a cash register use?', a: `Revenu Québec says ${E.r(qcProv)} if the register calculates GST and QST in two steps, and ${E.r(qcAll)} if it calculates both in one step. If a register cannot handle three decimals, it allows rounding those rates to 9.97% or 14.97%. On ${E.c(100)}, that older-register rounding moves the QST from ${E.c(total100.provTax)} to ${E.c(low)}.` },
    ],
    body: (h) => `
<h2>The rule in one sentence</h2>
<p>${h.src('rc4022', 'Guide RC4022')} sets it out: round to the nearest cent, with half a cent going up. The same guide adds that if all items are taxed at the same rate, you may total the prices first, then calculate and round the tax once. Every calculator on this site rounds this way, tax by tax.</p>
<h2>By line or on the total</h2>
<p>Small unit prices are where it shows. One item at ${h.c(0.33)} in Ontario carries ${h.r(g.rate)} of ${h.c(0.33)}, which rounds to ${h.c(K.add(0.33, 'ON').tax)}. Ten of them, rounded each time, make ${h.c(g.taxByLine)}. Rounded once on ${h.c(3.3)}, the tax is ${h.c(g.taxOnTotal)}. On larger amounts, the gap can go either way: a hundred items at ${h.c(0.99)} in New Brunswick give ${h.c(hund.taxByLine)} by line and ${h.c(hund.taxOnTotal)} on the total.</p>
<p>Which should a business choose? Both follow the guide when rates are the same, and the difference is small. What matters is staying consistent, so that a customer's invoice and your records agree. A buyer claiming an ${h.a('cti', 'input tax credit')} claims the tax shown on the invoice, not a recalculated figure, and the ${h.a('facture', 'invoice page')} lists what that invoice must show.</p>
${h.mini('arrondi', { t: 'Try it with your own prices', p: ['mt', 'qt'], d: { mt: 1.15, qt: 7, pr: 'NS' } })}
<h2>Two taxes, two roundings</h2>
<p>Where the GST sits beside a provincial tax, each line is rounded on its own. The HST, by contrast, is one tax and one rounding. Either way, rounding explains a small oddity: at any rate, some totals have no exact price behind them, as the ${h.a('inverse', 'reverse calculator')} shows, while ${h.c(114)} in Nova Scotia holds exactly ${h.c(backNS.pre)}.</p>
<h2>Quebec: ${h.r(qcProv)} or ${h.r(qcAll)}</h2>
<p>${h.src('rq_calc', 'Revenu Québec')} describes both register setups. In two steps, GST and QST are worked out and rounded separately. In one step, the combined rate applies to the price. On ${h.c(10.1)}, two steps give ${h.c(two.fedTax)} and ${h.c(two.provTax)}, or ${h.c(two.tax)} in all, and one step gives ${h.c(one)}. Only a register that cannot handle three decimals may round the rates, to 9.97% or 14.97%, and on ${h.c(100)} that gives ${h.c(low)} of QST or ${h.c(lowAll)} for both taxes.</p>
<p>Our calculators use two steps, because that is how the taxes are defined and it gives a line for each. The agency's ${h.src('cra_rates', 'own calculator')} warns that results may differ from final totals by a cent or two for the same reason.</p>
<h2>On a tax return</h2>
<p>Rounding on invoices does not disappear at filing time. You report what you actually collected, and your records should show it. The Quick Method rounds revenue to the nearest dollar on line 101, which is a separate matter handled in ${h.a('methode-rapide', 'its own calculation')}. Rate changes in the ${Y} federal budget, if any, would not alter the rounding rule unless the rule itself changes, and we will check it again after ${h.day(K.P.watch.federal_budget)}.</p>
`,
  },
  fr: {
    slug: 'arrondi-taxes-tps-tvh',
    nav: 'Règles d’arrondi', card: 'Le demi-cent monte, la ligne ou le total sont admis, et au Québec une étape ou deux peuvent différer d’un cent.',
    title: `Arrondi TPS TVH ${Y} : ligne ou total, demi-cent, TVQ`,
    description: `Règles d’arrondi de la TPS et de la TVH ${Y} : le demi-cent monte, taxe par ligne ou sur le total, et au Québec ${F.r(qcProv)} en deux étapes ou ${F.r(qcAll)} en une.`,
    h1: `Les règles d’arrondi de la TPS et de la TVH en ${Y} : où va le cent`,
    intro: 'Deux calculs justes peuvent donner deux totaux différents. Entrez un prix unitaire et une quantité pour voir l’écart entre l’arrondi à chaque ligne et l’arrondi unique sur toute la facture.',
    resume: `La règle de l'Agence du revenu du Canada est courte : on arrondit la taxe au cent le plus proche, vers le bas quand la fraction est inférieure à un demi-cent, vers le haut quand elle atteint un demi-cent ou plus. Ainsi, ${F.c(10.1)} en Alberta portent ${F.c(half.fedTax)} de TPS, car ${F.r(qcFed)} de ce prix font 50,5 cents, et le demi-cent monte. Quand tous les articles ont le même taux, on peut additionner les prix puis arrondir la taxe une seule fois, ou arrondir à chaque ligne. Les résultats peuvent différer : dix articles à ${F.c(0.33)} en Ontario donnent ${F.c(g.taxByLine)} arrondis par ligne et ${F.c(g.taxOnTotal)} sur le total. Le Québec ajoute un deuxième choix. Revenu Québec accepte une caisse qui travaille en deux étapes à ${F.r(qcProv)} pour la TVQ, ou en une étape à ${F.r(qcAll)} pour les deux taxes, et les deux peuvent différer d'un cent. Rien de cela n'est une erreur, tant que la méthode reste la même.`,
    faqs: [
      { q: 'Arrondit-on la TPS vers le haut ou vers le bas ?', a: `Au cent le plus proche. Une fraction inférieure à un demi-cent descend, une fraction d'un demi-cent ou plus monte, comme l'indique le guide RC4022. Aucune règle générale ne favorise le client ni l'agence. La taxe sur ${F.c(10.1)} à ${F.r(qcFed)} tombe sur 50,5 cents : elle devient donc ${F.c(half.fedTax)}.` },
      { q: 'La taxe se calcule-t-elle par article ou sur le total ?', a: `Les deux sont admis quand tous les articles ont le même taux : le guide permet d'additionner d'abord les prix, puis de calculer et d'arrondir la taxe une fois. Avec des taux différents, on regroupe les articles de chaque taux. Les deux méthodes peuvent différer de quelques cents sur un long reçu, et aucune n'est fausse. Une caisse fait en général l'une ou l'autre à chaque vente.` },
      { q: 'Pourquoi mon reçu diffère-t-il d’un cent du calculateur ?', a: `Le plus souvent, à cause de l'arrondi. Le commerce peut arrondir chaque ligne alors que le calculateur arrondit une fois sur le montant entré, ou une caisse du Québec peut appliquer le taux combiné en une étape. La calculatrice de l'agence prévient elle-même que ses résultats peuvent différer d'un cent ou deux. Un écart de plus de quelques cents indique autre chose, comme un autre taux.` },
      { q: 'Quel taux de TVQ une caisse enregistreuse doit-elle utiliser ?', a: `Revenu Québec indique ${F.r(qcProv)} si la caisse calcule la TPS et la TVQ en deux étapes, et ${F.r(qcAll)} si elle calcule les deux en une étape. Si une caisse ne peut pas traiter trois décimales, il permet d'arrondir ces taux à 9,97 % ou 14,97 %. Sur ${F.c(100)}, cet arrondi fait passer la TVQ de ${F.c(total100.provTax)} à ${F.c(low)}.` },
    ],
    body: (h) => `
<h2>La règle en une phrase</h2>
<p>Le ${h.src('rc4022', 'guide RC4022')} la formule : on arrondit au cent le plus proche, et le demi-cent monte. Le même guide ajoute que si tous les articles sont taxés au même taux, on peut additionner les prix, puis calculer et arrondir la taxe une seule fois. Tous les calculateurs de ce site arrondissent ainsi, taxe par taxe.</p>
<h2>Par ligne ou sur le total</h2>
<p>C'est sur les petits prix unitaires que cela se voit. Un article à ${h.c(0.33)} en Ontario porte ${h.r(g.rate)} de ${h.c(0.33)}, ce qui s'arrondit à ${h.c(K.add(0.33, 'ON').tax)}. Dix articles, arrondis à chaque fois, font ${h.c(g.taxByLine)}. Arrondie une fois sur ${h.c(3.3)}, la taxe est de ${h.c(g.taxOnTotal)}. Sur des montants plus élevés, l'écart peut aller dans les deux sens : cent articles à ${h.c(0.99)} au Nouveau-Brunswick donnent ${h.c(hund.taxByLine)} par ligne et ${h.c(hund.taxOnTotal)} sur le total.</p>
<p>Laquelle choisir pour une entreprise ? Les deux suivent le guide quand les taux sont les mêmes, et l'écart reste petit. L'important est de rester constant, pour que la facture du client et vos livres concordent. Un acheteur qui demande un ${h.a('cti', 'crédit de taxe sur les intrants')} demande la taxe indiquée sur la facture, pas un chiffre recalculé, et la ${h.a('facture', 'page sur la facture')} énumère ce qu'elle doit porter.</p>
${h.mini('arrondi', { t: 'Essayez avec vos propres prix', p: ['mt', 'qt'], d: { mt: 1.15, qt: 7, pr: 'NS' } })}
<h2>Deux taxes, deux arrondis</h2>
<p>Là où la TPS côtoie une taxe provinciale, chaque ligne s'arrondit à part. La TVH, elle, est une seule taxe et un seul arrondi. Dans les deux cas, l'arrondi explique une petite curiosité : à tous les taux, certains totaux n'ont pas de prix exact derrière eux, comme le montre le ${h.a('inverse', 'calcul inverse')}, alors que ${h.c(114)} en Nouvelle-Écosse contiennent exactement ${h.c(backNS.pre)}.</p>
<h2>Québec : ${h.r(qcProv)} ou ${h.r(qcAll)}</h2>
<p>${h.src('rq_calc', 'Revenu Québec')} décrit les deux réglages de caisse. En deux étapes, la TPS et la TVQ se calculent et s'arrondissent séparément. En une étape, le taux combiné s'applique au prix. Sur ${h.c(10.1)}, deux étapes donnent ${h.c(two.fedTax)} et ${h.c(two.provTax)}, soit ${h.c(two.tax)} en tout, et une étape donne ${h.c(one)}. Seule une caisse qui ne traite pas trois décimales peut arrondir les taux, à 9,97 % ou 14,97 % : sur ${h.c(100)}, cela donne ${h.c(low)} de TVQ ou ${h.c(lowAll)} pour les deux taxes.</p>
<p>Nos calculateurs travaillent en deux étapes, car c'est ainsi que les taxes sont définies et que chacune a sa ligne. La ${h.src('cra_rates', 'calculatrice de l’agence')} prévient elle aussi que ses résultats peuvent différer d'un cent ou deux du total final.</p>
<h2>Sur la déclaration</h2>
<p>L'arrondi des factures ne disparaît pas au moment de produire. Vous déclarez ce que vous avez réellement perçu, et vos livres doivent le montrer. La méthode rapide arrondit le revenu au dollar le plus proche à la ligne 101, ce qui est une autre affaire, traitée dans ${h.a('methode-rapide', 'son propre calcul')}. Un changement de taux au budget fédéral de ${Y}, s'il y en a un, ne toucherait pas la règle d'arrondi à moins qu'elle ne change elle-même, et nous la relirons après le ${h.day(K.P.watch.federal_budget)}.</p>
`,
  },
});
