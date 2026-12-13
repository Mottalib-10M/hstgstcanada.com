import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const c = K.cur('QC'), rate = K.rate('QC');
const a100 = K.add(100, 'QC'), a50 = K.add(50, 'QC'), a1200 = K.add(1200, 'QC');
const back = K.remove(a100.total, 'QC');
const stuck = K.remove(10, 'QC');
const two = K.add(12.5, 'QC').tax, one = K.cents(12.5 * rate);
const book = K.add(40, 'QC', 'book');
const Q = K.P.quick.qst;
const svc = K.quickRate('QC', 'QC', 'services').rate, res = K.quickRate('QC', 'QC', 'goods').rate;

export default defineGuide({
  id: 'prov-qc', group: 'prov', order: 42, tool: 'taxe',
  toolArg: { pr: 'QC', mt: 100 },
  related: ['inverse', 'arrondi', 'methode-rapide', 'articles', 'prov-on'],
  sources: ['rq_rates', 'rq_calc', 'rq_quick', 'rq_books', 'qc_zero', 'qc_zero_end', 'qc_update', 'cra_rates'],
  en: {
    slug: 'quebec-gst-qst-calculator',
    nav: 'Quebec', card: `GST at ${E.r(c.fed)} and QST at ${E.r(c.prov)}, each rounded on its own line, in both directions.`,
    title: `QST Quebec ${Y}: GST + QST Tax Calculator at ${E.r(rate)}`,
    description: `QST Quebec ${Y}: add or remove GST at ${E.r(c.fed)} and QST at ${E.r(c.prov)}, each on the pre-tax price and rounded apart, with the totals no price can produce. Free to use.`,
    h1: `GST and QST in Quebec in ${Y}: two taxes, two roundings`,
    intro: 'Enter a price to add GST (the federal tax) and QST (the Quebec tax), or a receipt total to find them. Each tax gets its own line, as on a Quebec invoice.',
    resume: `Quebec charges two sales taxes: GST at ${E.r(c.fed)} and QST at ${E.r(c.prov)}, for ${E.r(rate)} in all. Revenu Québec states that both are calculated on the selling price, so the QST is not charged on the GST. On ${E.c(100)} before tax, the GST is ${E.c(a100.fedTax)}, the QST is ${E.c(a100.provTax)} and the bill is ${E.c(a100.total)}. Because tax is rounded to the cent, as everywhere in Canada, some totals cannot be reached by any price. No pre-tax amount produces exactly ${E.c(10)}, and the closest gives ${E.c(stuck.total)}. Printed books with an ISBN pay GST but no QST, and basic groceries pay neither. Quebec businesses also deal with one administration for both taxes, since Revenu Québec generally administers the GST as well as its own QST.`,
    faqs: [
      { q: 'How do you calculate GST and QST in Quebec?', a: `Take the price before tax. Multiply it by ${E.r(c.fed)} for the GST, then multiply the same price by ${E.r(c.prov)} for the QST. Round each result to the cent and add both to the price. Since 2013 the QST has not been charged on top of the GST, so ${E.c(50)} gives ${E.c(a50.fedTax)} and ${E.c(a50.provTax)}, for ${E.c(a50.total)}.` },
      { q: 'What is the combined GST and QST rate?', a: `The combined rate is ${E.r(rate)}: ${E.r(c.fed)} federal plus ${E.r(c.prov)} provincial. Revenu Québec accepts it for a cash register that works out both taxes in one step. A register that works in two steps uses each rate separately, and the two ways can differ by a cent on the same price, so a receipt can legitimately be a cent away from your own sum.` },
      { q: 'How do I remove GST and QST from a total?', a: `Divide the total by 1 plus ${E.r(rate)}, then check the result by adding the two taxes back. ${E.c(a100.total)} returns ${E.c(back.pre)}. When nothing lands exactly on your total, the calculator tells you, and it shows the closest price and the one-cent gap instead of hiding it.` },
    ],
    body: (h) => `
<h2>What sits on a Quebec receipt</h2>
<p>A Quebec invoice normally shows the two taxes apart. The ${h.src('rq_calc', 'Revenu Québec page on calculating the taxes')} sets out the method: GST on the selling price, QST on the selling price excluding GST. The QST rate of ${h.r(c.prov)} has applied since January 1, 2013, as the ${h.src('rq_rates', 'table of rates')} shows.</p>
${h.table(['Before tax', `GST ${h.r(c.fed)}`, `QST ${h.r(c.prov)}`, 'Total'], [50, 100, 1200].map((x) => { const b = K.add(x, 'QC'); return [h.c(b.pre), h.c(b.fedTax), h.c(b.provTax), h.c(b.total)]; }), 'Each tax is rounded to the cent on its own line.', ['r', 'r', 'r', 'r'])}
<h2>Why ${h.c(10)} cannot be a Quebec total</h2>
<p>Raise a price by one cent and the total usually rises by one cent too. Every so often, though, one of the taxes also ticks up, and the total jumps by two cents, skipping a value. That is why a shop cannot set a tax-included price of exactly ${h.c(10)}: the nearest pre-tax price, ${h.c(stuck.pre)}, gives ${h.c(stuck.total)}. Bookkeepers meet this when they split a round total from a contract or a card statement. Most calculators divide and print a result that does not add up; this one searches the cents around that result and tells you when no exact answer exists. The general method is on the ${h.a('inverse', 'reverse calculator page')}.</p>
<h2>One step or two at the till</h2>
<p>Revenu Québec describes both set-ups. A register that calculates the taxes in two steps uses ${h.r(c.prov)} for the QST. One that calculates in a single step uses ${h.r(rate)} on the price. Rounding the rate down to two decimals is allowed only when a register cannot handle three. On ${h.c(12.5)}, two steps give ${h.c(two)} of tax and one step gives ${h.c(one)}. Neither is a mistake, which settles many arguments over a stray cent. See also ${h.a('arrondi', 'the rounding page')}.</p>
${h.mini('taxe', { t: 'Check a Quebec total', p: ['mo', 'mt'], d: { pr: 'QC', mo: 'remove', mt: 10 } })}
<h2>Where the QST and the GST part ways</h2>
<p>Printed books show that the two taxes are separate systems. Revenu Québec ${h.src('rq_books', 'zero-rates printed books with an ISBN')} for the QST while the GST still applies, so a ${h.c(40)} novel costs ${h.c(book.total)}. Ruled notebooks, accounting books, newspapers and periodicals do not count as printed books for this purpose.</p>
<p>Since July 15, 2026, the province has also ${h.src('qc_zero', 'zero-rated certain grocery products')} for the QST: single servings of ice cream, pudding and sweet baked goods, fruit salads, toilet paper and facial tissues. Vending machines, caterers and most restaurants are left out. The GST still applies to these products.</p>
<h2>What changes for the QST in 2027</h2>
<p>That relief is ending. Finances Québec ${h.src('qc_zero_end', 'announced on December 7, 2026')} that the QST returns on all these products on ${h.day(K.P.qcZeroRating.backOn)}. The government has also ${h.src('qc_update', 'committed to remove the QST')} from used goods and used vehicles, but the rules are still being written and no date is set, so the tax applies to them for now. The QST rate itself stays at ${h.r(c.prov)}. The calculator's item list does not include these grocery products: check the bulletin for a specific one.</p>
<h2>Running a business in Quebec</h2>
<p>Businesses located in Quebec generally file both taxes with Revenu Québec rather than the federal agency, and the ${h.a('petit-fournisseur', 'small supplier test')} applies under both. The ${h.src('rq_quick', 'Quick Method')} has its own pairs of rates: ${h.r(res)} and ${h.r(Q.goods)} for retailers and wholesalers, ${h.r(svc)} and ${h.r(Q.services)} for most service firms. The ${h.a('methode-rapide', 'Quick Method calculator')} runs both taxes side by side.</p>
`,
  },
  fr: {
    slug: 'calcul-tps-tvq-quebec',
    nav: 'Québec', card: `La TPS à ${F.r(c.fed)} et la TVQ à ${F.r(c.prov)}, chacune arrondie sur sa ligne, dans les deux sens.`,
    title: `TPS TVQ Québec ${Y} : le calcul des taxes à ${F.r(rate)}`,
    description: `TPS TVQ Québec ${Y} : ajoutez ou enlevez la TPS de ${F.r(c.fed)} et la TVQ de ${F.r(c.prov)}, calculées sur le prix hors taxes et arrondies à part, ligne par ligne. Gratuit.`,
    h1: `Calcul des taxes au Québec en ${Y} : TPS et TVQ, ligne par ligne`,
    intro: 'Entrez un prix pour ajouter la TPS (taxe fédérale) et la TVQ (taxe du Québec), ou le total d’un reçu pour les retrouver. Chaque taxe a sa ligne, comme sur une facture québécoise.',
    resume: `Le Québec applique deux taxes de vente : la TPS à ${F.r(c.fed)} et la TVQ à ${F.r(c.prov)}, soit ${F.r(rate)} au total. Revenu Québec précise que les deux se calculent sur le prix de vente : la TVQ ne s'applique donc pas sur la TPS. Sur ${F.c(100)} avant taxes, la TPS est de ${F.c(a100.fedTax)}, la TVQ de ${F.c(a100.provTax)} et la facture de ${F.c(a100.total)}. Comme la taxe s'arrondit au cent, ici comme partout au Canada, certains totaux ne peuvent venir d'aucun prix. Aucun montant avant taxes ne donne exactement ${F.c(10)}, et le plus proche donne ${F.c(stuck.total)}. Les livres imprimés avec un ISBN paient la TPS mais pas la TVQ, et l'épicerie de base ne paie ni l'une ni l'autre. Les entreprises québécoises ont aussi un seul interlocuteur, puisque Revenu Québec administre généralement la TPS en plus de la TVQ.`,
    faqs: [
      { q: 'Comment calculer la TPS et la TVQ ?', a: `Prenez le prix avant taxes. Multipliez-le par ${F.r(c.fed)} pour la TPS, puis multipliez le même prix par ${F.r(c.prov)} pour la TVQ. Arrondissez chaque résultat au cent et ajoutez les deux au prix. La TVQ ne se calcule pas sur la TPS : ${F.c(50)} donne ${F.c(a50.fedTax)} et ${F.c(a50.provTax)}, pour un total de ${F.c(a50.total)}.` },
      { q: 'Quel est le taux combiné de la TPS et de la TVQ ?', a: `Le taux combiné est de ${F.r(rate)}, soit ${F.r(c.fed)} au fédéral et ${F.r(c.prov)} au Québec. Revenu Québec l'accepte pour une caisse qui calcule les deux taxes en une seule étape. Une caisse en deux étapes utilise chaque taux à part, et les deux façons peuvent différer d'un cent sur un même prix : un reçu peut donc s'écarter d'un cent de votre propre calcul.` },
      { q: 'Comment enlever les taxes d’un montant au Québec ?', a: `Divisez le total par 1 plus ${F.r(rate)}, puis vérifiez en rajoutant les deux taxes. ${F.c(a100.total)} redonne ${F.c(back.pre)}. Quand aucun prix ne retombe exactement sur votre total, le calculateur vous le dit : il affiche le prix le plus proche et l'écart d'un cent, au lieu d'un résultat qui ne s'additionne pas. Choisissez Retrouver les taxes et entrez le total du reçu.` },
    ],
    body: (h) => `
<h2>Ce qui figure sur un reçu québécois</h2>
<p>Une facture du Québec montre normalement les deux taxes séparément. La ${h.src('rq_calc', 'page de Revenu Québec sur le calcul des taxes')} donne la méthode : la TPS sur le prix de vente, la TVQ sur le prix de vente sans la TPS. Le taux de ${h.r(c.prov)} s'applique depuis le 1er janvier 2013, comme le montre l'${h.src('rq_rates', 'historique des taux')}.</p>
${h.table(['Avant taxes', `TPS ${h.r(c.fed)}`, `TVQ ${h.r(c.prov)}`, 'Total'], [50, 100, 1200].map((x) => { const b = K.add(x, 'QC'); return [h.c(b.pre), h.c(b.fedTax), h.c(b.provTax), h.c(b.total)]; }), 'Chaque taxe est arrondie au cent sur sa propre ligne.', ['r', 'r', 'r', 'r'])}
<h2>Pourquoi ${h.c(10)} ne peut pas être un total au Québec</h2>
<p>Quand un prix monte d'un cent, le total monte généralement d'un cent aussi. De temps à autre, l'une des taxes grimpe en même temps : le total saute alors de deux cents et une valeur disparaît. Voilà pourquoi un commerce ne peut pas afficher un prix, taxes comprises, d'exactement ${h.c(10)} : le prix le plus proche, ${h.c(stuck.pre)}, donne ${h.c(stuck.total)}. Les teneurs de livres le constatent en ventilant un total rond tiré d'un contrat ou d'un relevé de carte. La plupart des calculateurs divisent et affichent un résultat qui ne s'additionne pas ; celui-ci cherche parmi les cents voisins et vous dit quand il n'existe pas de réponse exacte. La méthode générale est sur la ${h.a('inverse', 'page du calcul inverse')}.</p>
<h2>Une étape ou deux à la caisse</h2>
<p>Revenu Québec décrit les deux réglages. Une caisse qui calcule en deux étapes utilise ${h.r(c.prov)} pour la TVQ. Celle qui calcule en une seule étape applique ${h.r(rate)} au prix. Arrondir le taux à deux décimales n'est permis que si la caisse ne peut pas en traiter trois. Sur ${h.c(12.5)}, deux étapes donnent ${h.c(two)} de taxes et une étape ${h.c(one)}. Aucune des deux n'est une erreur, ce qui règle bien des discussions sur un cent égaré. Voir aussi la ${h.a('arrondi', 'page sur l’arrondi')}.</p>
${h.mini('taxe', { t: 'Vérifiez un total québécois', p: ['mo', 'mt'], d: { pr: 'QC', mo: 'remove', mt: 10 } })}
<h2>Là où la TVQ et la TPS se séparent</h2>
<p>Les livres imprimés montrent que ce sont deux régimes distincts. Revenu Québec ${h.src('rq_books', 'détaxe les livres imprimés portant un ISBN')} pour la TVQ, tandis que la TPS s'applique toujours : un roman à ${h.c(40)} coûte donc ${h.c(book.total)}. Les cahiers lignés, les livres comptables, les journaux et les périodiques ne comptent pas comme livres imprimés pour cette règle.</p>
<p>Depuis le 15 juillet 2026, la province a aussi ${h.src('qc_zero', 'détaxé certains produits d’épicerie')} pour la TVQ : portions individuelles de crème glacée, de pouding et de pâtisseries, salades de fruits, papier hygiénique et mouchoirs. Les distributeurs, les traiteurs et la plupart des restaurants en sont exclus. La TPS s'applique toujours à ces produits.</p>
<h2>Ce qui change pour la TVQ en 2027</h2>
<p>Cet allègement prend fin. Finances Québec a ${h.src('qc_zero_end', 'annoncé le 7 décembre 2026')} que la TVQ revient sur tous ces produits le ${h.day(K.P.qcZeroRating.backOn)}. Le gouvernement s'est aussi ${h.src('qc_update', 'engagé à abolir la TVQ')} sur les biens et les véhicules usagés, mais les règles sont en préparation et aucune date n'est fixée : la taxe s'y applique donc pour l'instant. Le taux de la TVQ reste de ${h.r(c.prov)}. La liste d'articles du calculateur ne comprend pas ces produits d'épicerie : vérifiez un produit précis dans le bulletin.</p>
<h2>Exploiter une entreprise au Québec</h2>
<p>Les entreprises situées au Québec produisent généralement leurs deux déclarations auprès de Revenu Québec plutôt que de l'agence fédérale, et le ${h.a('petit-fournisseur', 'critère du petit fournisseur')} vaut dans les deux régimes. La ${h.src('rq_quick', 'méthode rapide')} a ses propres paires de taux : ${h.r(res)} et ${h.r(Q.goods)} pour les détaillants et les grossistes, ${h.r(svc)} et ${h.r(Q.services)} pour la plupart des entreprises de services. Le ${h.a('methode-rapide', 'calculateur de la méthode rapide')} traite les deux taxes côte à côte.</p>
`,
  },
});
