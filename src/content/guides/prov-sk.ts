import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const c = K.cur('SK'), rate = K.rate('SK');
const hike = K.periods('SK')[1].from, oldP = K.periods('SK')[0];
const a100 = K.add(100, 'SK'), old100 = K.add(100, 'SK', 'standard', 0);
const kid = K.add(60, 'SK', 'kids'), kidBC = K.add(60, 'BC', 'kids');
const meal = K.add(45, 'SK', 'meal'), mealBC = K.add(45, 'BC', 'meal');
const book = K.add(30, 'SK', 'book');
const importPst = K.cents(800 * c.prov), importGst = K.place('SK', 800).tax;
const groc = K.add(60, 'SK', 'grocery'), tools = K.add(100, 'SK');
const receipt = K.remove(222, 'SK');

export default defineGuide({
  id: 'prov-sk', group: 'prov', order: 45, tool: 'taxe',
  toolArg: { pr: 'SK', mt: 100 },
  related: ['historique', 'articles', 'prov-mb', 'prov-bc', 'cti'],
  sources: ['sk_pst', 'sk_2017', 'cra_rates'],
  en: {
    slug: 'saskatchewan-pst-calculator',
    nav: 'Saskatchewan', card: `PST at ${E.r(c.prov)} plus GST at ${E.r(c.fed)}, with the items the province stopped exempting in 2017.`,
    title: `PST Saskatchewan ${Y}: ${E.r(c.prov)} + GST Calculator, Both Ways`,
    description: `PST Saskatchewan ${Y}: add or remove ${E.r(c.prov)} PST and ${E.r(c.fed)} GST, see why restaurant meals and children's clothing are taxed here, and what you owe on goods from away.`,
    h1: `PST in Saskatchewan in ${Y}: ${E.r(c.prov)} on a wider base than its neighbours`,
    intro: 'Enter a price or a total. The calculator splits GST and PST. It also applies Saskatchewan’s own rules, where meals and children’s clothing are taxed but books are not.',
    resume: `Saskatchewan adds a provincial sales tax of ${E.r(c.prov)} to the federal GST of ${E.r(c.fed)}, for ${E.r(rate)} on most purchases. On ${E.c(100)} before tax, that makes ${E.c(a100.fedTax)} of GST and ${E.c(a100.provTax)} of PST, and a bill of ${E.c(a100.total)}. The headline rate is lower than in British Columbia or Manitoba, but it covers more. The 2017 budget raised the PST from ${E.r(oldP.prov)} to ${E.r(c.prov)} on ${E.day(hike)} and, from April 1 of that year, ended the exemptions on children's clothing and on restaurant meals and snack foods. So a child's coat or a restaurant dinner pays the full ${E.r(rate)}, where British Columbia charges ${E.r(c.fed)}. Basic groceries, prescription drugs, and books and magazines remain exempt. The tax also reaches goods you bring in from elsewhere, used items included, and when a seller collects nothing you report it yourself.`,
    faqs: [
      { q: 'What is the PST rate in Saskatchewan?', a: `It is ${E.r(c.prov)} on taxable goods and services used or consumed in the province, added to the ${E.r(c.fed)} federal GST for ${E.r(rate)} in all. The rate rose from ${E.r(oldP.prov)} on ${E.day(hike)} and has not changed since. Both taxes are calculated on the price before tax, so one is never charged on the other.` },
      { q: 'Is children’s clothing taxed in Saskatchewan?', a: `Yes. The exemption ended on April 1, 2017, so children's clothing and footwear pay ${E.r(c.fed)} GST and ${E.r(c.prov)} PST. A ${E.c(60)} coat costs ${E.c(kid.total)}. Older pages that describe an exemption are out of date, and the province's current bulletins list these items as taxable. British Columbia and Manitoba treat them differently.` },
      { q: 'Do I pay PST on something I order from outside Saskatchewan?', a: `Yes, if it is taxable and used in the province. When an unlicensed supplier outside Saskatchewan collects no PST, you must self-assess and pay it directly to the province. On an ${E.c(800)} order, that comes to ${E.c(importPst)} of PST, on top of the ${E.c(importGst)} of GST a registered seller should already charge. Used goods count too.` },
    ],
    body: (h) => `
<h2>Saskatchewan PST: what the 2017 budget changed</h2>
<p>Most of what is distinctive about the Saskatchewan tax goes back to one budget. The ${h.src('sk_2017', 'province’s backgrounder')} records three moves: the rate went up one point, the exemption for children's clothing ended, and so did the one for restaurant meals and snack foods, both from April 1, 2017.</p>
${h.table(['Period', 'PST', 'With GST', `Bill on ${h.c(100)}`], [
  [`Before ${h.day(hike)}`, h.r(oldP.prov), h.r(K.rateAt('SK', 0)), h.c(old100.total)],
  [`Since ${h.day(hike)}`, h.r(c.prov), h.r(rate), h.c(a100.total)],
], 'General rate. For an invoice dated before the change, choose the period in the calculator.', ['l', 'r', 'r', 'r'])}
<p>An old invoice therefore needs the old rate. The field under the amount picks it, and the ${h.a('historique', 'rate history page')} lists every change in the country since 2013.</p>
<h2>Where Saskatchewan parts ways with its neighbours</h2>
<p>A comparison across provinces is more useful here than a list. A ${h.c(45)} restaurant dinner costs ${h.c(meal.total)} in Regina and ${h.c(mealBC.total)} in Vancouver, even though the general rate is higher on the coast. A ${h.c(60)} child's coat costs ${h.c(kid.total)} against ${h.c(kidBC.total)}. A ${h.c(30)} book goes the other way and pays GST alone, at ${h.c(book.total)}, since paperback and hardcover books are exempt, and audio books have joined them since April 1, 2022.</p>
${h.mini('taxe', { t: 'Price an item in Saskatchewan', p: ['mt', 'ar'], d: { pr: 'SK', mt: 45, ar: 'meal' } })}
<p>The ${h.a('articles', 'taxable and exempt items page')} sets these side by side for all thirteen jurisdictions.</p>
<h2>A week of receipts in Saskatoon</h2>
<p>Put these rules on one household's spending. ${h.c(60)} of basic groceries pays nothing, so the bill stays at ${h.c(groc.total)}. ${h.c(100)} of tools from a hardware store pays both taxes and comes to ${h.c(tools.total)}. A family dinner and a child's coat pay both as well, which is where Saskatchewan differs most from its neighbours. The same budget also extended the tax to insurance premiums from August 1, 2017, so those belong on the list too. Prescription drugs stay exempt from the PST.</p>
<h2>Goods from elsewhere, new or used</h2>
<p>The ${h.src('sk_pst', 'provincial page')} is direct about two points. New and used goods are both subject to tax, so a second-hand purchase from a business is not automatically free of it. And the tax applies to goods imported for use in the province: when you buy from an unlicensed supplier outside Saskatchewan who collects nothing, you self-assess and pay the province yourself. That is a real bill for anyone ordering machinery or equipment online.</p>
<h2>For a business in Saskatchewan</h2>
<p>Businesses operating in the province register for a PST number, either a vendor's licence or a registered consumer number. That registration is separate from the federal one, so two accounts and two returns apply. The GST you pay on expenses comes back as an ${h.a('cti', 'input tax credit')}; the PST does not. To split a ${h.c(222)} receipt, the calculator returns ${h.c(receipt.pre)} before tax.</p>
`,
  },
  fr: {
    slug: 'calcul-tvp-saskatchewan',
    nav: 'Saskatchewan', card: `La TVP à ${F.r(c.prov)} et la TPS à ${F.r(c.fed)}, avec les articles que la province a cessé d’exempter en 2017.`,
    title: `TVP Saskatchewan ${Y} : calcul à ${F.r(c.prov)} + TPS, dans les 2 sens`,
    description: `TVP Saskatchewan ${Y} : ajoutez ou enlevez ${F.r(c.prov)} de TVP et ${F.r(c.fed)} de TPS, voyez pourquoi repas et vêtements d’enfants y sont taxés et le coût d’un achat d’ailleurs.`,
    h1: `La TVP en Saskatchewan en ${Y} : ${F.r(c.prov)} sur une assiette plus large qu’ailleurs`,
    intro: 'Entrez un prix ou un total. Le calculateur sépare la TPS et la TVP et applique les règles propres à la Saskatchewan, où les repas et les vêtements d’enfants sont taxés, mais pas les livres.',
    resume: `La Saskatchewan ajoute une taxe de vente provinciale de ${F.r(c.prov)} à la TPS fédérale de ${F.r(c.fed)}, soit ${F.r(rate)} sur la plupart des achats. Sur ${F.c(100)} avant taxes, cela fait ${F.c(a100.fedTax)} de TPS, ${F.c(a100.provTax)} de TVP et une facture de ${F.c(a100.total)}. Le taux affiché est plus bas qu'en Colombie-Britannique ou au Manitoba, mais il couvre davantage. Le budget de 2017 a porté la TVP de ${F.r(oldP.prov)} à ${F.r(c.prov)} le ${F.day(hike)} et, à compter du 1er avril de la même année, a mis fin aux exemptions sur les vêtements d'enfants, les repas au restaurant et les grignotines. Un manteau d'enfant ou un souper au restaurant paie donc le plein ${F.r(rate)}, là où la Colombie-Britannique demande ${F.r(c.fed)}. L'épicerie de base, les médicaments sur ordonnance, les livres et les magazines restent exemptés. La taxe vise aussi les biens apportés d'ailleurs, même usagés, et quand le vendeur ne perçoit rien, c'est à vous de la déclarer.`,
    faqs: [
      { q: 'Quel est le taux de la TVP en Saskatchewan ?', a: `Il est de ${F.r(c.prov)} sur les biens et services taxables utilisés ou consommés dans la province, ajouté à la TPS fédérale de ${F.r(c.fed)}, soit ${F.r(rate)} en tout. Le taux a augmenté depuis ${F.r(oldP.prov)} le ${F.day(hike)} et n'a pas bougé depuis. Les deux taxes se calculent sur le prix avant taxes : l'une ne s'applique jamais sur l'autre.` },
      { q: 'Les vêtements d’enfants sont-ils taxés en Saskatchewan ?', a: `Oui. L'exemption a pris fin le 1er avril 2017 : les vêtements et chaussures d'enfants paient ${F.r(c.fed)} de TPS et ${F.r(c.prov)} de TVP. Un manteau à ${F.c(60)} coûte ${F.c(kid.total)}. Les pages anciennes qui décrivent une exemption sont périmées, et les bulletins actuels de la province classent ces articles parmi les biens taxables. La Colombie-Britannique et le Manitoba les traitent autrement.` },
      { q: 'Dois-je payer la TVP sur un achat fait hors de la Saskatchewan ?', a: `Oui, s'il est taxable et utilisé dans la province. Quand un fournisseur sans permis situé à l'extérieur ne perçoit pas la TVP, vous devez l'autocotiser et la payer directement à la province. Sur une commande de ${F.c(800)}, cela fait ${F.c(importPst)} de TVP, en plus des ${F.c(importGst)} de TPS qu'un vendeur inscrit doit déjà facturer. Les biens usagés comptent aussi.` },
    ],
    body: (h) => `
<h2>TVP en Saskatchewan : ce que le budget de 2017 a changé</h2>
<p>L'essentiel de ce qui distingue la taxe de la Saskatchewan remonte à un seul budget. Le ${h.src('sk_2017', 'document d’information de la province')} consigne trois mesures : le taux a monté d'un point, l'exemption des vêtements d'enfants a pris fin, et celle des repas au restaurant et des grignotines aussi, les deux au 1er avril 2017.</p>
${h.table(['Période', 'TVP', 'Avec la TPS', `Facture sur ${h.c(100)}`], [
  [`Avant le ${h.day(hike)}`, h.r(oldP.prov), h.r(K.rateAt('SK', 0)), h.c(old100.total)],
  [`Depuis le ${h.day(hike)}`, h.r(c.prov), h.r(rate), h.c(a100.total)],
], 'Taux général. Pour une facture antérieure au changement, choisissez la période dans le calculateur.', ['l', 'r', 'r', 'r'])}
<p>Une vieille facture demande donc l'ancien taux. Le champ sous le montant permet de le choisir, et la ${h.a('historique', 'page de l’historique des taux')} donne tous les changements au pays depuis 2013.</p>
<h2>Là où la Saskatchewan se distingue de ses voisines</h2>
<p>Une comparaison entre provinces parle plus qu'une liste. Un souper à ${h.c(45)} coûte ${h.c(meal.total)} à Regina et ${h.c(mealBC.total)} à Vancouver, alors que le taux général est plus élevé sur la côte. Un manteau d'enfant à ${h.c(60)} coûte ${h.c(kid.total)} contre ${h.c(kidBC.total)}. Un livre à ${h.c(30)} va dans l'autre sens et ne paie que la TPS, soit ${h.c(book.total)}, car les livres brochés et reliés sont exemptés, rejoints par les livres audio depuis le 1er avril 2022.</p>
${h.mini('taxe', { t: 'Le prix d’un article en Saskatchewan', p: ['mt', 'ar'], d: { pr: 'SK', mt: 45, ar: 'meal' } })}
<p>La ${h.a('articles', 'page des articles taxables et exonérés')} les compare pour les treize provinces et territoires.</p>
<h2>Une semaine de reçus à Saskatoon</h2>
<p>Appliquons ces règles aux dépenses d'un ménage. ${h.c(60)} d'épicerie de base ne paient rien : la facture reste à ${h.c(groc.total)}. ${h.c(100)} d'outils à la quincaillerie portent les deux taxes et reviennent à ${h.c(tools.total)}. Un souper en famille et un manteau d'enfant paient les deux aussi, et c'est là que la Saskatchewan se distingue le plus de ses voisines. Le même budget a étendu la taxe aux primes d'assurance à compter du 1er août 2017 : elles sont donc à ajouter à la liste. Les médicaments sur ordonnance restent exemptés de la TVP.</p>
<h2>Les biens venus d’ailleurs, neufs ou usagés</h2>
<p>La ${h.src('sk_pst', 'page de la province')} est nette sur deux points. Les biens neufs et usagés sont taxables : un achat d'occasion auprès d'une entreprise n'y échappe pas d'office. Et la taxe vise les biens importés pour être utilisés dans la province : quand vous achetez d'un fournisseur sans permis situé à l'extérieur qui ne perçoit rien, vous vous autocotisez et payez vous-même la province. La facture est bien réelle pour qui commande de la machinerie ou de l'équipement en ligne.</p>
<h2>Pour une entreprise de la Saskatchewan</h2>
<p>Les entreprises actives dans la province s'inscrivent pour obtenir un numéro de TVP, permis de vendeur ou numéro de consommateur inscrit. Cette inscription est distincte de celle du fédéral : il y a donc deux comptes et deux déclarations. La TPS payée sur les dépenses revient sous forme de ${h.a('cti', 'crédit de taxe sur les intrants')}, mais pas la TVP. Pour ventiler un reçu de ${h.c(222)}, le calculateur donne ${h.c(receipt.pre)} avant taxes.</p>
`,
  },
});
