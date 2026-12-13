import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const c = K.cur('ON'), rate = K.rate('ON');
const a100 = K.add(100, 'ON'), a250 = K.add(250, 'ON'), kid = K.add(60, 'ON', 'kids'), book = K.add(30, 'ON', 'book');
const lunchIn = K.add(K.P.items.meal.hstRebateUpTo.ON, 'ON', 'meal'), lunchOver = K.add(12, 'ON', 'meal');
const backOut = K.remove(113, 'ON');
const shipBC = K.add(500, 'BC'), shipON = K.add(500, 'ON');
const reb = K.P.items.meal.hstRebateUpTo.ON;

export default defineGuide({
  id: 'prov-on', group: 'prov', order: 41, tool: 'taxe',
  toolArg: { pr: 'ON', mt: 100 },
  related: ['hst', 'inverse', 'articles', 'lieu', 'prov-qc'],
  sources: ['cra_rates', 'on_pos', 'gi063', 'gi064', 'gi065'],
  en: {
    slug: 'ontario-hst-calculator',
    nav: 'Ontario', card: `HST at ${E.r(rate)} in one line, and the items where Ontario gives back its ${E.r(c.prov)} part.`,
    title: `HST Ontario ${Y}: ${E.r(rate)} Calculator, Add or Remove Tax`,
    description: `HST Ontario ${Y}: add or remove ${E.r(rate)} on any amount, split into ${E.r(c.fed)} federal and ${E.r(c.prov)} provincial, plus the items that pay only ${E.r(c.fed)} at the till. Free, no sign-up.`,
    h1: `HST in Ontario in ${Y}: ${E.r(rate)}, and when you pay less`,
    intro: 'Type a price or a receipt total. The calculator gives the HST in both directions, with the federal and provincial parts, and knows the items Ontario partly rebates.',
    resume: `Ontario charges a single Harmonized Sales Tax of ${E.r(rate)}: ${E.r(c.fed)} federal and ${E.r(c.prov)} provincial, collected as one line on the bill, with no separate provincial sales tax. On ${E.c(100)} before tax, that is ${E.c(a100.tax)} of HST and ${E.c(a100.total)} to pay. To go the other way, divide by 1.13: a total of ${E.c(113)} hides a price of ${E.c(backOut.pre)}. The rate does not always apply in full. Ontario rebates its ${E.r(c.prov)} part at the till on printed books, children's clothing and footwear, children's car seats, diapers, newspapers, and prepared food and drinks when the bill is ${E.c(reb)} or less before tax, so these pay ${E.r(c.fed)}. Basic groceries pay nothing at all. The calculator below applies each of these rules from the item you choose.`,
    faqs: [
      { q: 'What is the HST rate in Ontario?', a: `It is ${E.r(rate)} in ${Y}, made of a ${E.r(c.fed)} federal part and an ${E.r(c.prov)} provincial part. The Canada Revenue Agency's table shows the same rate on every line back to April 1, 2013. Ontario has no separate provincial sales tax, so a receipt shows one HST line, and a business remits one amount to the federal agency.` },
      { q: 'How do I calculate 13% HST backwards in Ontario?', a: `Divide the total by 1.13, then round to the cent. A receipt of ${E.c(113)} gives a price of ${E.c(backOut.pre)} and ${E.c(backOut.tax)} of HST. Do not take 13% of the total: that gives ${E.c(K.cents(113 * rate))}, which is too much, because the tax was worked out on the lower price. The calculator does this when you choose Find the tax.` },
      { q: 'Why was I only charged 5% on a coffee and a muffin in Ontario?', a: `Prepared food and drinks get Ontario's rebate when the qualifying items together cost ${E.c(reb)} or less before tax, so only the ${E.r(c.fed)} federal part remains. One cent over and the full ${E.r(rate)} applies to the whole order. Other goods in the same purchase, such as groceries, do not count toward that limit. Alcohol never qualifies.` },
    ],
    body: (h) => `
<h2>Ontario HST: one tax, two parts</h2>
<p>Since the province moved to harmonization, a sale in Ontario carries one tax rather than two. The ${h.src('cra_rates', 'Canada Revenue Agency rates table')} lists ${h.r(rate)} for Ontario. The split only matters in a few places: on the rebates below, in a business's accounting when goods cross a provincial line, and when you explain a receipt. For almost everyone, the sum to remember is the total rate.</p>
<p>The tax is worked out on the price before tax and rounded to the nearest cent. On ${h.c(250)}, the HST is ${h.c(a250.tax)} and the bill is ${h.c(a250.total)}. Because there is one tax and one rounding, an amount worked out backwards always returns to the same price, which is not true in Quebec, where two taxes are rounded separately (see the ${h.a('prov-qc', 'Quebec page')}).</p>
<h2>Six items that pay ${h.r(c.fed)} instead of ${h.r(rate)}</h2>
<p>The province gives back its ${h.r(c.prov)} part on a short list, set out on the ${h.src('on_pos', 'Ontario rebates page')}. The store normally takes it off at the till, so the customer simply sees ${h.r(c.fed)}.</p>
${h.table(['Item', `On ${h.c(100)} before tax`, 'What the rule covers'], [
  ['Printed books', h.c(K.add(100, 'ON', 'book').tax), 'Printed and audio versions of books. Not e-books, magazines or colouring books.'],
  ['Children’s clothing and footwear', h.c(K.add(100, 'ON', 'kids').tax), 'Sizes designed for children. Not adult sizes, costumes or sports-only items such as skates.'],
  ['Children’s car seats and diapers', h.c(K.add(100, 'ON', 'kids').tax), 'Car seats, booster seats and diapers.'],
  ['Newspapers', h.c(K.add(100, 'ON', 'kids').tax), 'Printed newspapers. Not flyers or magazines.'],
  ['Prepared food up to ' + h.c(reb), h.c(K.add(reb, 'ON', 'meal').tax) + ' on ' + h.c(reb), 'Hot food, sandwiches, dispensed drinks. Never alcohol.'],
], 'Tax paid when the Ontario rebate is applied at the till.', ['l', 'r', 'l'])}
<p>A ${h.c(60)} child's coat costs ${h.c(kid.total)}, not ${h.c(K.add(60, 'ON').total)}. A ${h.c(30)} novel costs ${h.c(book.total)}. If a store charged the full rate, the rebate can be claimed from the agency with Form GST189 within four years, as ${h.src('gi064', 'Info Sheet GI-064')} explains for food.</p>
<h2>The ${h.c(reb)} limit is a cliff</h2>
<p>A ${h.c(reb)} breakfast costs ${h.c(lunchIn.total)}. A ${h.c(12)} lunch costs ${h.c(lunchOver.total)}, with the full ${h.r(rate)} on all of it: the rebate does not cover the first ${h.c(reb)} of a larger bill. The limit applies to what one person buys at one time, so a shared order that passes it loses the rebate for every item in it.</p>
${h.mini('taxe', { t: 'Try the limit on prepared food', p: ['mt', 'ar'], d: { pr: 'ON', mt: 4, ar: 'meal' } })}
<h2>Buying from out of province</h2>
<p>Tax follows the destination. A store in British Columbia that ships a ${h.c(500)} mattress to Toronto charges Ontario's ${h.c(shipON.tax)} of HST, not the ${h.c(shipBC.tax)} it would collect at home. A seller registered for GST/HST must apply this, wherever it sits: the ${h.a('lieu', 'place-of-supply calculator')} shows why.</p>
<p>If you run a business in Ontario, the HST you pay on expenses comes back as an ${h.a('cti', 'input tax credit')}, once you are registered. You must register once your sales pass the ${h.a('petit-fournisseur', 'small supplier threshold')}, and many small service firms then find the ${h.a('methode-rapide', 'Quick Method')} simpler, at ${h.r(K.quickRate('ON', 'ON', 'services').rate)} of tax-included sales.</p>
`,
  },
  fr: {
    slug: 'calcul-tvh-ontario',
    nav: 'Ontario', card: `La TVH à ${F.r(rate)} en une ligne, et les articles où l’Ontario rend sa part de ${F.r(c.prov)}.`,
    title: `TVH Ontario ${Y} : calcul à ${F.r(rate)}, ajouter ou enlever`,
    description: `TVH Ontario ${Y} : ajoutez ou enlevez ${F.r(rate)} sur tout montant, partagé en ${F.r(c.fed)} fédéral et ${F.r(c.prov)} provincial, avec les articles à ${F.r(c.fed)} à la caisse. Sans inscription.`,
    h1: `La TVH en Ontario en ${Y} : ${F.r(rate)}, et quand vous payez moins`,
    intro: 'Entrez un prix ou le total d’un reçu. Le calculateur donne la TVH dans les deux sens, avec ses parts fédérale et provinciale, et connaît les articles que l’Ontario rembourse en partie.',
    resume: `L'Ontario applique une seule taxe de vente harmonisée de ${F.r(rate)} : ${F.r(c.fed)} au fédéral et ${F.r(c.prov)} à la province, perçus sur une seule ligne de la facture, sans taxe de vente provinciale à part. Sur ${F.c(100)} avant taxes, cela fait ${F.c(a100.tax)} de TVH et ${F.c(a100.total)} à payer. Dans l'autre sens, on divise par 1,13 : un total de ${F.c(113)} cache un prix de ${F.c(backOut.pre)}. Le taux ne s'applique pas toujours en entier. L'Ontario rembourse sa part de ${F.r(c.prov)} à la caisse sur les livres imprimés, les vêtements et chaussures d'enfants, les sièges d'auto pour enfants, les couches, les journaux et les aliments et boissons préparés quand la facture ne dépasse pas ${F.c(reb)} avant taxes : ces achats paient ${F.r(c.fed)}. L'épicerie de base ne paie rien du tout. Le calculateur applique chacune de ces règles selon l'article choisi.`,
    faqs: [
      { q: 'Quel est le taux de la TVH en Ontario ?', a: `Il est de ${F.r(rate)} en ${Y}, soit une part fédérale de ${F.r(c.fed)} et une part provinciale de ${F.r(c.prov)}. Le tableau de l'Agence du revenu du Canada montre le même taux pour chaque période depuis le 1er avril 2013. L'Ontario n'a pas de taxe de vente provinciale distincte : un reçu porte une seule ligne de TVH, et l'entreprise verse un seul montant à l'agence fédérale.` },
      { q: 'Comment calculer la TVH de 13 % à l’envers en Ontario ?', a: `Divisez le total par 1,13, puis arrondissez au cent. Un reçu de ${F.c(113)} donne un prix de ${F.c(backOut.pre)} et ${F.c(backOut.tax)} de TVH. Ne prenez pas 13 % du total : cela donnerait ${F.c(K.cents(113 * rate))}, soit trop, car la taxe a été calculée sur le prix plus bas. Le calculateur le fait quand vous choisissez Retrouver les taxes.` },
      { q: 'Pourquoi n’ai-je payé que 5 % sur un café et un muffin en Ontario ?', a: `Les aliments et boissons préparés bénéficient du remboursement de l'Ontario quand les articles admissibles coûtent ensemble ${F.c(reb)} ou moins avant taxes : seule la part fédérale de ${F.r(c.fed)} reste. Un cent de plus et le plein taux de ${F.r(rate)} s'applique à toute la commande. Les autres biens du même achat, comme l'épicerie, ne comptent pas dans cette limite. L'alcool n'y a jamais droit.` },
    ],
    body: (h) => `
<h2>TVH en Ontario : une seule taxe, deux parts</h2>
<p>Depuis l'harmonisation, une vente en Ontario porte une seule taxe et non deux. Le ${h.src('cra_rates', 'tableau des taux de l’Agence du revenu du Canada')} indique ${h.r(rate)} pour l'Ontario. Le partage ne compte qu'à quelques endroits : pour les remboursements ci-dessous, dans la comptabilité d'une entreprise quand des biens franchissent une frontière provinciale, et pour expliquer un reçu. Pour presque tout le monde, le chiffre à retenir est le taux total.</p>
<p>La taxe se calcule sur le prix avant taxes et s'arrondit au cent le plus proche. Sur ${h.c(250)}, la TVH est de ${h.c(a250.tax)} et la facture de ${h.c(a250.total)}. Comme il n'y a qu'une taxe et qu'un arrondi, un montant calculé à l'envers revient toujours au même prix, ce qui n'est pas vrai au Québec, où deux taxes s'arrondissent séparément (voir la ${h.a('prov-qc', 'page du Québec')}).</p>
<h2>Six articles qui paient ${h.r(c.fed)} au lieu de ${h.r(rate)}</h2>
<p>La province rend sa part de ${h.r(c.prov)} sur une courte liste, donnée sur la ${h.src('on_pos', 'page des remises de l’Ontario')}. Le commerçant la retire normalement à la caisse : le client voit simplement ${h.r(c.fed)}.</p>
${h.table(['Article', `Sur ${h.c(100)} avant taxes`, 'Ce que la règle couvre'], [
  ['Livres imprimés', h.c(K.add(100, 'ON', 'book').tax), 'Livres imprimés et versions audio. Pas les livres numériques, les magazines ni les cahiers à colorier.'],
  ['Vêtements et chaussures d’enfants', h.c(K.add(100, 'ON', 'kids').tax), 'Tailles conçues pour les enfants. Pas les tailles adultes, les costumes ni les articles de sport comme les patins.'],
  ['Sièges d’auto et couches', h.c(K.add(100, 'ON', 'kids').tax), 'Sièges d’auto, sièges d’appoint et couches.'],
  ['Journaux', h.c(K.add(100, 'ON', 'kids').tax), 'Journaux imprimés. Pas les circulaires ni les magazines.'],
  ['Aliments préparés jusqu’à ' + h.c(reb), h.c(K.add(reb, 'ON', 'meal').tax) + ' sur ' + h.c(reb), 'Plats chauds, sandwichs, boissons servies. Jamais l’alcool.'],
], 'Taxe payée quand le remboursement de l’Ontario s’applique à la caisse.', ['l', 'r', 'l'])}
<p>Un manteau d'enfant à ${h.c(60)} coûte ${h.c(kid.total)}, et non ${h.c(K.add(60, 'ON').total)}. Un roman à ${h.c(30)} coûte ${h.c(book.total)}. Si un commerce a facturé le plein taux, le remboursement se demande à l'agence avec le formulaire GST189 dans les quatre ans, comme l'explique ${h.src('gi064', 'l’info-fiche GI-064')} pour les aliments.</p>
<h2>La limite de ${h.c(reb)} est un couperet</h2>
<p>Un déjeuner à ${h.c(reb)} coûte ${h.c(lunchIn.total)}. Un dîner à ${h.c(12)} coûte ${h.c(lunchOver.total)}, avec le plein ${h.r(rate)} sur le tout : le remboursement ne couvre pas les premiers ${h.c(reb)} d'une facture plus élevée. La limite vise ce qu'une personne achète en une fois : une commande partagée qui la dépasse perd le remboursement pour tous ses articles.</p>
${h.mini('taxe', { t: 'Essayez la limite des aliments préparés', p: ['mt', 'ar'], d: { pr: 'ON', mt: 4, ar: 'meal' } })}
<h2>Acheter hors de la province</h2>
<p>La taxe suit la destination. Un commerce de la Colombie-Britannique qui livre un matelas de ${h.c(500)} à Toronto facture les ${h.c(shipON.tax)} de TVH de l'Ontario, et non les ${h.c(shipBC.tax)} qu'il percevrait chez lui. Tout vendeur inscrit à la TPS/TVH doit l'appliquer, où qu'il soit : le ${h.a('lieu', 'calculateur du lieu de fourniture')} montre pourquoi.</p>
<p>Si vous exploitez une entreprise en Ontario, la TVH payée sur vos dépenses revient sous forme de ${h.a('cti', 'crédit de taxe sur les intrants')}, une fois inscrit. L'inscription devient obligatoire quand vos ventes passent le ${h.a('petit-fournisseur', 'seuil du petit fournisseur')}, et bien des petites entreprises de services trouvent alors la ${h.a('methode-rapide', 'méthode rapide')} plus simple, à ${h.r(K.quickRate('ON', 'ON', 'services').rate)} des ventes, taxes comprises.</p>
`,
  },
});
