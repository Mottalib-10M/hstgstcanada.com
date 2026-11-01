import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const c = K.cur('NL'), rate = K.rate('NL'), old = K.rateAt('NL', 0), since = K.periods('NL')[1].from, lastOld = K.periodEnd('NL', 0) as string;
const a80 = K.add(80, 'NL'), back = K.remove(57.5, 'NL'), meal = K.add(60, 'NL', 'meal'), mealBC = K.add(60, 'BC', 'meal'), book = K.add(20, 'NL', 'book'), kid = K.add(50, 'NL', 'kids');
const rent = K.add(1200, 'NL', 'standard'), past = K.add(1200, 'NL', 'standard', 0), ship = K.place('NL', 400), shipON = K.place('ON', 400);
const small = K.P.smallSupplier.general;
const itcEx = K.itc({ paid: 575, prov: 'NL', use: 1, meals: false }), itcMeal = K.itc({ paid: 57.5, prov: 'NL', use: 1, meals: true });

export default defineGuide({
  id: 'prov-nl', group: 'prov', order: 49, tool: 'taxe',
  toolArg: { pr: 'NL', mt: 100 },
  related: ['inverse', 'cti', 'articles', 'prov-nb', 'petit-fournisseur'],
  sources: ['cra_rates', 'gi063', 'gi065', 'cra_itc', 'cra_itc_methods'],
  en: {
    slug: 'newfoundland-hst-calculator',
    nav: 'Newfoundland and Labrador', card: `${E.r(rate)} HST on one line, what a receipt really contains, and what a business gets back.`,
    title: `HST Newfoundland ${Y}: ${E.r(rate)} Calculator and Receipts`,
    description: `HST Newfoundland and Labrador ${Y}: add ${E.r(rate)} to a price or take it out of a receipt, with the ${E.r(c.fed)} and ${E.r(c.prov)} parts and what a business can claim back. Free.`,
    h1: `HST in Newfoundland and Labrador in ${Y}: ${E.r(rate)} on a receipt`,
    intro: 'Type a price to add the tax, or a receipt total to find what is inside it. Everything is worked out at the provincial rate, with the older rate available for past invoices.',
    resume: `Newfoundland and Labrador charges ${E.r(rate)} of Harmonized Sales Tax in ${Y}, made of ${E.r(c.fed)} federal and ${E.r(c.prov)} provincial. The rate has applied since ${E.day(since)}; it was ${E.r(old)} before that date. On a ${E.c(80)} bill you pay ${E.c(a80.tax)} of tax and ${E.c(a80.total)} in all. To read a receipt, divide by 1.15, not by taking 15% off: a ${E.c(57.5)} total holds a price of ${E.c(back.pre)} and ${E.c(back.tax)} of HST. Printed books normally pay only the federal part, because the province's share is rebated at the till, and basic groceries pay nothing. Restaurant meals and children's clothing pay the full rate here. If you run a registered business, the whole HST on eligible expenses comes back as an input tax credit, except that meals and entertainment are limited to half.`,
    faqs: [
      { q: 'What is the HST in Newfoundland?', a: `Newfoundland and Labrador has an HST of ${E.r(rate)} in ${Y}: ${E.r(c.fed)} for the federal government and ${E.r(c.prov)} for the province. It replaced the ${E.r(old)} rate on ${E.day(since)}. The same rate applies across the island and Labrador, and there is no separate provincial sales tax on top of it on a receipt.` },
      { q: 'How do I work out the HST included in a Newfoundland receipt?', a: `Divide the total by 1.15 to get the price, then subtract. A receipt of ${E.c(57.5)} holds ${E.c(back.pre)} of price and ${E.c(back.tax)} of tax. Taking 15% of the total gives ${E.c(K.cents(57.5 * rate))}, which overstates the tax, since it was charged on the lower price. A shorter route: the tax is 15/115 of the total.` },
      { q: 'Can a Newfoundland business claim back the HST on a client lunch?', a: `Half of it, in the usual case. When the income tax deduction for meals and entertainment is limited to 50%, the input tax credit is limited in the same way. On a ${E.c(57.5)} lunch, that returns ${E.c(itcMeal.itc)} of the ${E.c(itcMeal.tax)} of HST paid. The business must be registered, keep the receipt and claim within the time limit.` },
    ],
    body: (h) => `
<h2>Reading a receipt line by line</h2>
<p>Most searches for this rate start from a total. A hotel folio, a contractor's bill or a fuel slip gives a figure with tax already in it, and you need the part that can be expensed or claimed. The arithmetic is the same in every case: the price is the total divided by 1.15, and the tax is the difference. The split between the two parts rarely matters to a shopper, but the table shows it for those who need it: two thirds of the tax goes to the province.</p>
${h.table(['Total on the receipt', 'Price', 'HST', 'Federal part', 'Provincial part'], [23, 57.5, 115, 575, 2300].map((x) => { const b = K.remove(x, 'NL'); return [h.c(x), h.c(b.pre), h.c(b.tax), h.c(b.fedTax), h.c(b.provTax)]; }), `Worked backwards at ${h.r(rate)}.`, ['r', 'r', 'r', 'r', 'r'])}
<p>Round numbers such as these are rare in real life; the ${h.a('inverse', 'reverse calculator')} handles any total to the cent, and the mode switch on the calculator above does the same.</p>
<h2>What pays less than ${h.r(rate)} here</h2>
<p>The list is shorter than in Ontario or Nova Scotia. Basic groceries are zero-rated across Canada. Printed books normally pay ${h.r(c.fed)}, since ${h.src('gi065', 'Info Sheet GI-065')} includes Newfoundland and Labrador in the rebate of the provincial part, so a ${h.c(20)} book costs ${h.c(book.total)}. The sheet dates from 2014 and shows the provincial part of that time, ${h.r(K.periods('NL')[0].prov)}: the rebate equals the provincial part, now ${h.r(c.prov)}.</p>
<p>Two things surprise visitors. Children's clothing is not on the provincial list in ${h.src('gi063', 'Info Sheet GI-063')}, so ${h.c(50)} of kids' clothes comes to ${h.c(kid.total)}. And a ${h.c(60)} restaurant meal costs ${h.c(meal.total)}, against ${h.c(mealBC.total)} in British Columbia, where no provincial tax applies to meals. The ${h.a('articles', 'taxable items page')} sets all thirteen jurisdictions side by side.</p>
${h.mini('taxe', { t: 'Compare what you bought', p: ['mt', 'ar'], d: { pr: 'NL', mt: 60, ar: 'meal' } })}
<h2>Before ${h.day(since)}</h2>
<p>The ${h.src('cra_rates', 'Canada Revenue Agency table')} gives ${h.r(old)} up to ${h.day(lastOld)}. If you are rebuilding an old figure, ${h.c(1200)} of a taxable service carried ${h.c(past.tax)} then and carries ${h.c(rent.tax)} today. The period list in the calculator switches between the two.</p>
<h2>Orders delivered to the province</h2>
<p>The tax follows the delivery address, so an online order from Ontario for ${h.c(400)} carries ${h.c(ship.tax)} of HST here rather than the ${h.c(shipON.tax)} it would carry in Toronto. A seller registered for GST/HST should apply this at checkout. See the ${h.a('lieu', 'place-of-supply page')} for services and other cases.</p>
<h2>For a registered business</h2>
<p>A ${h.c(575)} supplier invoice returns ${h.c(itcEx.itc)} as an ${h.src('cra_itc', 'input tax credit')}. Meals follow a ${h.src('cra_itc_methods', 'separate rule')}, as the question above explains. Under ${h.m(small)} of taxable sales over four quarters, you may stay unregistered: you then charge no HST, but you also recover none. The ${h.a('petit-fournisseur', 'small supplier test')} shows where you stand, and the ${h.a('cti', 'ITC calculator')} handles part-business use.</p>
`,
  },
  fr: {
    slug: 'calcul-tvh-terre-neuve',
    nav: 'Terre-Neuve-et-Labrador', card: `La TVH à ${F.r(rate)} sur une ligne, ce que contient vraiment un reçu, et ce qu’une entreprise récupère.`,
    title: `TVH Terre-Neuve ${Y} : calcul à ${F.r(rate)} et lecture du reçu`,
    description: `TVH Terre-Neuve-et-Labrador ${Y} : ajoutez ${F.r(rate)} à un prix ou sortez-la d’un reçu, avec les parts de ${F.r(c.fed)} et ${F.r(c.prov)} et ce que récupère une entreprise. Gratuit.`,
    h1: `La TVH à Terre-Neuve-et-Labrador en ${Y} : ${F.r(rate)} sur un reçu`,
    intro: 'Entrez un prix pour ajouter la taxe, ou le total d’un reçu pour voir ce qu’il contient. Tout se calcule au taux provincial, avec l’ancien taux disponible pour les factures passées.',
    resume: `Terre-Neuve-et-Labrador applique une taxe de vente harmonisée de ${F.r(rate)} en ${Y}, soit ${F.r(c.fed)} au fédéral et ${F.r(c.prov)} à la province. Ce taux s'applique depuis le ${F.day(since)} ; il était de ${F.r(old)} auparavant. Sur une facture de ${F.c(80)}, vous payez ${F.c(a80.tax)} de taxe et ${F.c(a80.total)} en tout. Pour lire un reçu, divisez par 1,15 au lieu de retrancher 15 % : un total de ${F.c(57.5)} contient un prix de ${F.c(back.pre)} et ${F.c(back.tax)} de TVH. Les livres imprimés ne paient normalement que la part fédérale, car la part de la province est remboursée à la caisse, et l'épicerie de base ne paie rien. Les repas au restaurant et les vêtements d'enfants paient le plein taux. Si vous exploitez une entreprise inscrite, toute la TVH sur les dépenses admissibles revient sous forme de crédit de taxe sur les intrants, sauf les repas et divertissements, limités à la moitié.`,
    faqs: [
      { q: 'Quelle est la TVH à Terre-Neuve ?', a: `Terre-Neuve-et-Labrador a une TVH de ${F.r(rate)} en ${Y} : ${F.r(c.fed)} pour le gouvernement fédéral et ${F.r(c.prov)} pour la province. Elle a remplacé le taux de ${F.r(old)} le ${F.day(since)}. Le même taux vaut pour l'île et le Labrador, et aucune taxe de vente provinciale distincte ne s'y ajoute sur un reçu.` },
      { q: 'Comment trouver la TVH comprise dans un reçu de Terre-Neuve ?', a: `Divisez le total par 1,15 pour obtenir le prix, puis soustrayez. Un reçu de ${F.c(57.5)} contient ${F.c(back.pre)} de prix et ${F.c(back.tax)} de taxe. Prendre 15 % du total donne ${F.c(K.cents(57.5 * rate))}, ce qui surestime la taxe, calculée sur le prix plus bas. Un raccourci : la taxe représente 15/115 du total.` },
      { q: 'Une entreprise de Terre-Neuve récupère-t-elle la TVH d’un dîner d’affaires ?', a: `La moitié, dans le cas habituel. Quand la déduction d'impôt pour les repas et divertissements est limitée à 50 %, le crédit de taxe sur les intrants l'est aussi. Sur un dîner à ${F.c(57.5)}, cela rend ${F.c(itcMeal.itc)} des ${F.c(itcMeal.tax)} de TVH payés. L'entreprise doit être inscrite, garder le reçu et demander le crédit dans le délai.` },
    ],
    body: (h) => `
<h2>Lire un reçu ligne par ligne</h2>
<p>La plupart des recherches sur ce taux partent d'un total. Une note d'hôtel, la facture d'un entrepreneur ou un reçu d'essence donne un chiffre qui contient déjà la taxe, et il faut en isoler la part à passer en dépense ou à récupérer. Le calcul est le même partout : le prix est le total divisé par 1,15, et la taxe est la différence. La répartition entre les deux parts importe rarement à un acheteur, mais le tableau la donne à qui en a besoin : les deux tiers de la taxe vont à la province.</p>
${h.table(['Total du reçu', 'Prix', 'TVH', 'Part fédérale', 'Part provinciale'], [23, 57.5, 115, 575, 2300].map((x) => { const b = K.remove(x, 'NL'); return [h.c(x), h.c(b.pre), h.c(b.tax), h.c(b.fedTax), h.c(b.provTax)]; }), `Calcul à l’envers à ${h.r(rate)}.`, ['r', 'r', 'r', 'r', 'r'])}
<p>Ces chiffres ronds sont rares dans la vie réelle ; le ${h.a('inverse', 'calcul inverse')} traite tout total au cent près, tout comme le bouton Enlever du calculateur ci-dessus.</p>
<h2>Ce qui paie moins de ${h.r(rate)} ici</h2>
<p>La liste est plus courte qu'en Ontario ou en Nouvelle-Écosse. L'épicerie de base est détaxée partout au Canada. Les livres imprimés paient normalement ${h.r(c.fed)}, puisque l'${h.src('gi065', 'info-fiche GI-065')} inclut Terre-Neuve-et-Labrador dans le remboursement de la part provinciale : un livre à ${h.c(20)} coûte ${h.c(book.total)}. La fiche date de 2014 et indique la part de l'époque, ${h.r(K.periods('NL')[0].prov)} ; le remboursement équivaut à la part provinciale, aujourd'hui de ${h.r(c.prov)}.</p>
<p>Deux choses étonnent les visiteurs. Les vêtements d'enfants ne figurent pas sur la liste provinciale de l'${h.src('gi063', 'info-fiche GI-063')} : ${h.c(50)} de vêtements coûtent ${h.c(kid.total)}. Et un repas de ${h.c(60)} au restaurant coûte ${h.c(meal.total)}, contre ${h.c(mealBC.total)} en Colombie-Britannique, où les repas échappent à la taxe provinciale. La ${h.a('articles', 'page des articles taxables')} compare les treize juridictions.</p>
${h.mini('taxe', { t: 'Comparez ce que vous avez acheté', p: ['mt', 'ar'], d: { pr: 'NL', mt: 60, ar: 'meal' } })}
<h2>Avant le ${h.day(since)}</h2>
<p>Le ${h.src('cra_rates', 'tableau de l’Agence du revenu du Canada')} indique ${h.r(old)} jusqu'au ${h.day(lastOld)}. Pour reconstituer un ancien chiffre, ${h.c(1200)} d'un service taxable portaient ${h.c(past.tax)} à l'époque et en portent ${h.c(rent.tax)} aujourd'hui. La liste des périodes du calculateur passe de l'un à l'autre.</p>
<h2>Les commandes livrées dans la province</h2>
<p>La taxe suit l'adresse de livraison : une commande en ligne de ${h.c(400)} venue d'Ontario porte ici ${h.c(ship.tax)} de TVH, et non les ${h.c(shipON.tax)} qu'elle porterait à Toronto. Un vendeur inscrit à la TPS/TVH doit l'appliquer à la commande. Voir la ${h.a('lieu', 'page du lieu de fourniture')} pour les services et les autres cas.</p>
<h2>Pour une entreprise inscrite</h2>
<p>Une facture de fournisseur de ${h.c(575)} rend ${h.c(itcEx.itc)} sous forme de ${h.src('cra_itc', 'crédit de taxe sur les intrants')}. Les repas suivent une ${h.src('cra_itc_methods', 'règle à part')}, comme l'explique la question ci-dessus. Sous ${h.m(small)} de ventes taxables sur quatre trimestres, vous pouvez rester non inscrit : vous ne facturez alors aucune TVH, mais vous n'en récupérez aucune. Le ${h.a('petit-fournisseur', 'critère du petit fournisseur')} montre où vous en êtes, et le ${h.a('cti', 'calculateur des CTI')} traite l'usage partiellement commercial.</p>
`,
  },
});
