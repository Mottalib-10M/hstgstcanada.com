import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';
import { formatDecimal } from '../../lib/format';

const F = K.fr, E = K.en, Y = K.YEAR;
const on = K.rate('ON');
const b113 = K.remove(113, 'ON');
const wrong113 = K.cents(113 * on);
const big = K.remove(5650, 'ON'), bigWrong = K.cents(5650 * on);
const qc = K.remove(114.98, 'QC');
// Totaux sans prix exact : comptés par le moteur, jamais écrits à la main.
const tries = Array.from({ length: 1000 }, (_, i) => (1000 + i) / 100);
const impossible = tries.filter((t) => !K.remove(t, 'QC').exact);
const ex = impossible[0], exB = K.remove(ex, 'QC');
const gaps = (p: (typeof K.PROVS)[number]) => tries.filter((t) => !K.remove(t, p).exact).length;
const div = (p: (typeof K.PROVS)[number], l: 'en' | 'fr') => formatDecimal(1 + K.rate(p), 5, l);
const rows = (l: 'en' | 'fr') => { const f = K.fmt(l); return K.PROVS.map((p) => { const b = K.remove(100, p); return [K.prov(p, l), f.r(K.rate(p)), div(p, l), f.c(b.pre), f.c(b.tax)]; }).sort((a, b) => a[0].localeCompare(b[0], l)); };
const book = K.remove(105, 'ON', 'book');

export default defineGuide({
  id: 'inverse', group: 'calc', order: 3, tool: 'taxe',
  toolArg: { mo: 'remove', pr: 'ON', mt: 113 },
  related: ['hst', 'gst', 'arrondi', 'prov-qc', 'cti'],
  sources: ['cra_rates', 'rq_calc', 'rc4022', 'cra_itc'],
  en: {
    slug: 'reverse-sales-tax-calculator',
    nav: 'Reverse tax calculator', card: 'From a total to the price before tax, with the number to divide by in each province and a warning when a total cannot exist.',
    title: `Reverse HST ${Y}: From Total to Price, All 13 Provinces`,
    description: `Reverse HST and sales tax ${Y}: find the exact price before tax from any total, with the divisor for each province and the tax on each line, to the cent.`,
    h1: `Reverse sales tax calculator ${Y}: from total to price`,
    intro: 'The reverse HST calculator takes the tax out of a total. Enter what you paid and the province: you get the price before tax and each tax, to the cent.',
    resume: `To take sales tax out of a total, divide the total by one plus the rate, then round to the cent. In Ontario, ${E.c(113)} divided by ${div('ON', 'en')} gives ${E.c(b113.pre)} before tax and ${E.c(b113.tax)} of HST. The divisor is ${div('AB', 'en')} in Alberta and the territories, ${div('SK', 'en')} in Saskatchewan, ${div('BC', 'en')} in British Columbia and Manitoba, ${div('NS', 'en')} in Nova Scotia, ${div('NB', 'en')} in New Brunswick, Newfoundland and Labrador and Prince Edward Island, and ${div('QC', 'en')} in Quebec. The common mistake is to take the rate of the total: ${E.r(on)} of ${E.c(113)} gives ${E.c(wrong113)}, which is too high, because the tax was charged on the lower price. There is one more wrinkle. A price moves by one cent while the total can jump by two, so at every rate some totals cannot be produced by any price. Our calculator finds the exact price when one exists, and tells you when none does.`,
    faqs: [
      { q: 'How do you calculate sales tax backwards?', a: `Divide the total by one plus the tax rate. With ${E.r(on)}, divide by ${div('ON', 'en')}; the result is the price, and the difference from the total is the tax. On ${E.c(5650)} in Ontario, that gives ${E.c(big.pre)} and ${E.c(big.tax)}. The same method works for every rate in the country, once you know which province the sale belongs to.` },
      { q: 'Why is subtracting 13% from the total wrong?', a: `Because the tax was charged on the price, not on the total. On ${E.c(5650)}, ${E.r(on)} of the total is ${E.c(bigWrong)}, while the real tax is ${E.c(big.tax)}: you would overstate it by ${E.c(K.cents(bigWrong - big.tax))}. In a business, that error flows straight into your input tax credit claim or your records, and grows with the amount.` },
      { q: 'How do I take GST and QST out of a Quebec total?', a: `Divide by ${div('QC', 'en')}. A total of ${E.c(114.98)} gives a price of ${E.c(qc.pre)}, then ${E.c(qc.fedTax)} of GST and ${E.c(qc.provTax)} of QST, each calculated on that price. If your total has no exact price behind it, the store probably applied the combined rate in one step or rounded line by line, and both are common.` },
      { q: 'Can I work backwards from a receipt with a rebated item?', a: `Not with the headline rate. A printed book in Ontario pays only the federal part, so ${E.c(105)} holds ${E.c(book.pre)} and not the ${E.c(K.remove(105, 'ON').pre)} you would get by dividing by ${div('ON', 'en')}. Pick the item in the calculator. On a mixed receipt, work each rate separately: the tax lines on the receipt usually show which is which.` },
    ],
    body: (h) => `
<h2>Reverse HST: the divisor for every province</h2>
<p>Each divisor comes from the ${h.src('cra_rates', 'rates published by the Canada Revenue Agency')}, plus one. The two last columns show what a total of ${h.c(100)} contains.</p>
${h.table(['Province or territory', 'Rate', 'Divide by', 'Price', 'Tax'], rows('en'), `What ${h.c(100)} tax included contains, at ${Y} rates on a regular good or service.`, ['l', 'r', 'r', 'r', 'r'])}
<h2>The mistake that looks right</h2>
<p>Working out ${h.r(on)} of a total feels natural, and on a small receipt the error passes for rounding. It grows with the sum. On ${h.c(5650)} in Ontario the real tax is ${h.c(big.tax)}, and the shortcut gives ${h.c(bigWrong)}. If you claim that as an ${h.a('cti', 'input tax credit')}, you are claiming ${h.c(K.cents(bigWrong - big.tax))} too much. The ${h.src('cra_itc', 'agency’s rules')} require supporting documents, so a figure that does not match the invoice will not hold up.</p>
<h2>Some totals have no price behind them</h2>
<p>A price moves one cent at a time, but the tax rounds up now and then, so the total it produces can jump by two cents. The total in between cannot come from any price. This happens at every rate. Between ${h.c(tries[0])} and ${h.c(tries[tries.length - 1])}, out of ${tries.length} possible totals, ${gaps('AB')} are out of reach in Alberta, ${gaps('ON')} in Ontario and ${impossible.length} in Quebec, where two taxes round one after the other.</p>
<p>In Quebec, the first is ${h.c(ex)}. The closest price, ${h.c(exB.pre)}, gives ${h.c(exB.total)}. That does not make a receipt false: the store may have rounded line by line, and ${h.src('rq_calc', 'Revenu Québec')} also allows registers to apply the combined rate in one step, which can give a slightly different total. The calculator shows the closest result and says so. The ${h.a('arrondi', 'rounding page')} explains these ways of counting.</p>
${h.mini('taxe', { t: 'Test a Quebec total', p: ['mt'], d: { mo: 'remove', pr: 'QC', mt: ex } })}
<h2>Why a price search rather than a division</h2>
<p>A plain division answers most of the time. We go one step further: after dividing, the calculator tries the neighbouring prices, cent by cent, and rebuilds the bill from each one, tax by tax, rounded as ${h.src('rc4022', 'Guide RC4022')} requires. It keeps the price that lands exactly on your total. It also respects rules that depend on the price, such as Ontario's ${h.c(K.P.items.meal.hstRebateUpTo.ON)} limit on prepared food, where the rate itself changes with the answer. For older receipts, pick the invoice date in the same form: ${h.c(115)} from Nova Scotia before April 2025 holds ${h.c(K.remove(115, 'NS', 'standard', 0).pre)}, and ${h.c(K.remove(115, 'NS').pre)} today.</p>
`,
  },
  fr: {
    slug: 'calcul-inverse-taxes',
    nav: 'Calcul inverse des taxes', card: 'D’un total au prix avant taxes, avec le diviseur de chaque province et une alerte quand un total ne peut pas exister.',
    title: `TPS TVH à l’envers ${Y} : du total au prix, 13 provinces`,
    description: `Taxes à l’envers ${Y} : retrouvez le prix avant taxes à partir d’un total, avec le diviseur de chaque province et chaque taxe sur sa ligne, au cent près.`,
    h1: `Calcul inverse des taxes en ${Y} : la TPS et la TVH à l’envers`,
    intro: 'Calculer la TPS et la TVH à l’envers, c’est retirer la taxe d’un total. Entrez ce que vous avez payé et la province : vous obtenez le prix avant taxes et chaque taxe, au cent près.',
    resume: `Pour sortir la taxe d'un total, on divise le total par un plus le taux, puis on arrondit au cent. En Ontario, ${F.c(113)} divisés par ${div('ON', 'fr')} donnent ${F.c(b113.pre)} avant taxes et ${F.c(b113.tax)} de TVH. Le diviseur est de ${div('AB', 'fr')} en Alberta et dans les territoires, de ${div('SK', 'fr')} en Saskatchewan, de ${div('BC', 'fr')} en Colombie-Britannique et au Manitoba, de ${div('NS', 'fr')} en Nouvelle-Écosse, de ${div('NB', 'fr')} au Nouveau-Brunswick, à Terre-Neuve-et-Labrador et à l'Île-du-Prince-Édouard, et de ${div('QC', 'fr')} au Québec. L'erreur courante consiste à prendre le taux sur le total : ${F.r(on)} de ${F.c(113)} donnent ${F.c(wrong113)}, soit trop, car la taxe a été perçue sur le prix plus bas. Reste une particularité. Le prix bouge d'un cent alors que le total peut sauter de deux : à tous les taux, certains totaux ne peuvent donc venir d'aucun prix. Notre calculateur trouve le prix exact quand il existe, et le dit quand il n'existe pas.`,
    faqs: [
      { q: 'Comment calculer une taxe à l’envers ?', a: `Divisez le total par un plus le taux de la taxe. À ${F.r(on)}, divisez par ${div('ON', 'fr')} : le résultat est le prix, et l'écart avec le total est la taxe. Sur ${F.c(5650)} en Ontario, on obtient ${F.c(big.pre)} et ${F.c(big.tax)}. La même méthode vaut pour tous les taux du pays, dès que l'on sait à quelle province la vente appartient.` },
      { q: 'Pourquoi soustraire 13 % du total est-il faux ?', a: `Parce que la taxe a été perçue sur le prix, et non sur le total. Sur ${F.c(5650)}, ${F.r(on)} du total font ${F.c(bigWrong)}, alors que la taxe réelle est de ${F.c(big.tax)} : vous la surestimeriez de ${F.c(K.cents(bigWrong - big.tax))}. Dans une entreprise, cette erreur passe directement dans votre demande de crédit de taxe sur les intrants ou dans vos livres, et elle grandit avec le montant.` },
      { q: 'Comment enlever la TPS et la TVQ d’un total au Québec ?', a: `Divisez par ${div('QC', 'fr')}. Un total de ${F.c(114.98)} donne un prix de ${F.c(qc.pre)}, puis ${F.c(qc.fedTax)} de TPS et ${F.c(qc.provTax)} de TVQ, chacune calculée sur ce prix. Si votre total n'a pas de prix exact derrière lui, le commerce a sans doute appliqué le taux combiné en une étape ou arrondi ligne par ligne, deux pratiques courantes.` },
      { q: 'Peut-on remonter d’un reçu avec un article remboursé ?', a: `Pas avec le taux affiché. Un livre imprimé en Ontario ne paie que la part fédérale : ${F.c(105)} contiennent donc ${F.c(book.pre)}, et non les ${F.c(K.remove(105, 'ON').pre)} qu'on obtiendrait en divisant par ${div('ON', 'fr')}. Choisissez l'article dans le calculateur. Sur un reçu mêlé, traitez chaque taux à part : les lignes de taxes du reçu indiquent en général lequel est lequel.` },
    ],
    body: (h) => `
<h2>TPS et TVH à l'envers : le diviseur de chaque province</h2>
<p>Chaque diviseur vient des ${h.src('cra_rates', 'taux publiés par l’Agence du revenu du Canada')}, plus un. Les deux dernières colonnes montrent ce que contient un total de ${h.c(100)}.</p>
${h.table(['Province ou territoire', 'Taux', 'Diviser par', 'Prix', 'Taxes'], rows('fr'), `Ce que contiennent ${h.c(100)} taxes comprises, aux taux de ${Y}, pour un bien ou un service courant.`, ['l', 'r', 'r', 'r', 'r'])}
<h2>L'erreur qui a l'air juste</h2>
<p>Calculer ${h.r(on)} d'un total paraît naturel, et sur un petit reçu l'erreur passe pour un arrondi. Elle grandit avec la somme. Sur ${h.c(5650)} en Ontario, la taxe réelle est de ${h.c(big.tax)}, et le raccourci donne ${h.c(bigWrong)}. Demander ce montant comme ${h.a('cti', 'crédit de taxe sur les intrants')} revient à demander ${h.c(K.cents(bigWrong - big.tax))} de trop. Les ${h.src('cra_itc', 'règles de l’agence')} exigent des pièces justificatives : un chiffre qui ne correspond pas à la facture ne tient pas.</p>
<h2>Certains totaux n'ont aucun prix derrière eux</h2>
<p>Un prix avance d'un cent à la fois, mais la taxe s'arrondit vers le haut de temps en temps : le total peut donc sauter de deux cents. Le total intermédiaire ne peut venir d'aucun prix. Cela arrive à tous les taux. Entre ${h.c(tries[0])} et ${h.c(tries[tries.length - 1])}, sur ${tries.length} totaux possibles, ${gaps('AB')} sont hors d'atteinte en Alberta, ${gaps('ON')} en Ontario et ${impossible.length} au Québec, où deux taxes s'arrondissent l'une après l'autre.</p>
<p>Au Québec, le premier est ${h.c(ex)}. Le prix le plus proche, ${h.c(exB.pre)}, donne ${h.c(exB.total)}. Cela ne rend pas un reçu faux : le commerce a pu arrondir ligne par ligne, et ${h.src('rq_calc', 'Revenu Québec')} permet aussi aux caisses d'appliquer le taux combiné en une étape, ce qui peut donner un total légèrement différent. Le calculateur montre le résultat le plus proche et le signale. La ${h.a('arrondi', 'page sur l’arrondi')} explique ces façons de compter.</p>
${h.mini('taxe', { t: 'Testez un total du Québec', p: ['mt'], d: { mo: 'remove', pr: 'QC', mt: ex } })}
<h2>Pourquoi chercher un prix plutôt que diviser</h2>
<p>Une simple division répond presque toujours. Nous allons un peu plus loin : après la division, le calculateur essaie les prix voisins, cent par cent, et reconstruit la facture à partir de chacun, taxe par taxe, arrondie comme le demande le ${h.src('rc4022', 'guide RC4022')}. Il garde le prix qui tombe exactement sur votre total. Il respecte aussi les règles qui dépendent du prix, comme la limite de ${h.c(K.P.items.meal.hstRebateUpTo.ON)} sur les aliments préparés en Ontario, où le taux lui-même change avec la réponse. Pour un ancien reçu, choisissez la date de la facture dans le même formulaire : ${h.c(115)} de Nouvelle-Écosse avant avril 2025 contiennent ${h.c(K.remove(115, 'NS', 'standard', 0).pre)}, et ${h.c(K.remove(115, 'NS').pre)} aujourd'hui.</p>
`,
  },
});
