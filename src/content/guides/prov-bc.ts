import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const c = K.cur('BC'), rate = K.rate('BC');
const B = K.P.bc;
const a100 = K.add(100, 'BC');
const dinnerFood = 60, dinnerWine = 30;
const foodTax = K.add(dinnerFood, 'BC', 'meal').tax;
const wineTax = K.cents(dinnerWine * (c.fed + B.liquor));
const coat = K.add(80, 'BC', 'kids'), book = K.add(25, 'BC', 'book');
const hotel = 200, hotelTax = K.cents(hotel * (c.fed + B.accommodation));
const backOut = K.remove(a100.total, 'BC');

export default defineGuide({
  id: 'prov-bc', group: 'prov', order: 43, tool: 'taxe',
  toolArg: { pr: 'BC', mt: 100 },
  related: ['articles', 'lieu', 'cti', 'prov-ab', 'gst'],
  sources: ['bc_pst', 'bc_exempt', 'bc_updates', 'bc_pause', 'bc_guide', 'cra_rates'],
  en: {
    slug: 'bc-pst-calculator',
    nav: 'British Columbia', card: `PST at ${E.r(c.prov)} on top of GST at ${E.r(c.fed)}, the exempt items, and the October ${Y} changes.`,
    title: `PST BC ${Y}: ${E.r(c.prov)} PST + ${E.r(c.fed)} GST Calculator, Both Ways`,
    description: `PST BC ${Y}: add or remove ${E.r(c.prov)} PST and ${E.r(c.fed)} GST, see what is exempt, the ${E.r(B.liquor)} on liquor, and what changed on October 1 while the services expansion paused.`,
    h1: `PST in British Columbia in ${Y}: ${E.r(c.prov)}, with many exceptions`,
    intro: 'Enter a price or a receipt total. The calculator splits GST and PST, and drops the PST on items British Columbia exempts, such as restaurant meals and children’s clothing.',
    resume: `British Columbia adds a provincial sales tax of ${E.r(c.prov)} to the federal GST of ${E.r(c.fed)}, for ${E.r(rate)} on most purchases. They are two separate taxes, each worked out on the price before tax, so ${E.c(100)} gives ${E.c(a100.fedTax)} of GST, ${E.c(a100.provTax)} of PST and a bill of ${E.c(a100.total)}. The PST is not one rate everywhere, though: liquor pays ${E.r(B.liquor)}, accommodation ${E.r(B.accommodation)}, and vehicles follow their own scale. Plenty of things pay none at all, including restaurant meals, books, and children's clothing, which then carry GST only. ${Y} brought real changes. The expansion of PST to accounting, engineering and other professional services planned for October 1 was paused on September 18, while exemptions on clothing alterations, clothing patterns, basic cable and home landlines ended on that date as scheduled.`,
    faqs: [
      { q: 'What is the PST rate in BC?', a: `The general rate is ${E.r(c.prov)} of the purchase or lease price, added to the federal ${E.r(c.fed)} GST for ${E.r(rate)} in all. The province applies other rates to some goods and services: ${E.r(B.liquor)} on liquor, ${E.r(B.accommodation)} on accommodation and ${E.r(B.fossilFuelSystems)} on fossil fuel combustion systems, while vehicle rates vary and are set out in a separate provincial bulletin.` },
      { q: 'Are restaurant meals taxed in BC?', a: `Restaurant meals pay the ${E.r(c.fed)} GST but no PST, because prepared food is on the province's exemption list. Alcohol on the same bill is different: wine or beer pays ${E.r(c.fed)} GST plus ${E.r(B.liquor)} PST, so a dinner receipt can carry two rates. Soft drinks and certain other non-alcoholic beverages also fall outside the food exemption.` },
      { q: 'Do accountants and engineers charge PST in BC now?', a: `No. The province had planned to extend PST to accounting, bookkeeping, architectural, engineering, geoscience, non-residential real estate and security services on October 1, ${Y}. The province announced a pause on September 18, saying it would delay the change until the trade war is over. Firms that had already registered for a PST account are told they should cancel it.` },
    ],
    body: (h) => `
<h2>PST in BC: not one rate but a short table</h2>
<p>The ${h.src('bc_pst', 'province’s PST page')} gives ${h.r(c.prov)} as the general rate, "with some exceptions". The exceptions are worth knowing, because a generic calculator applies ${h.r(rate)} to all of them.</p>
${h.table(['What you buy', 'PST', 'With GST', `Tax on ${h.c(100)}`], [
  ['Most goods and taxable services', h.r(c.prov), h.r(rate), h.c(a100.tax)],
  ['Liquor', h.r(B.liquor), h.r(c.fed + B.liquor), h.c(K.cents(100 * (c.fed + B.liquor)))],
  ['Accommodation', h.r(B.accommodation), h.r(c.fed + B.accommodation), h.c(K.cents(100 * (c.fed + B.accommodation)))],
  ['Restaurant meals, books, children’s clothing', h.r(0), h.r(c.fed), h.c(K.add(100, 'BC', 'book').tax)],
  ['Basic groceries', h.r(0), h.r(0), h.c(K.add(100, 'BC', 'grocery').tax)],
], 'British Columbia rates in the provincial rate table, added to the federal GST where it applies.', ['l', 'r', 'r', 'r'])}
<p>The calculator's item list covers meals, books, children's clothing and groceries. For liquor and hotel stays, use the table above: the other rates are not in the item list. Vehicles have a variable rate set by provincial bulletin and are left out altogether.</p>
<h2>Dinner, a hotel and a coat</h2>
<p>A restaurant bill shows why the distinction matters. On ${h.c(dinnerFood)} of food and ${h.c(dinnerWine)} of wine, the food carries ${h.c(foodTax)} of GST and the wine ${h.c(wineTax)} of combined tax. A ${h.c(hotel)} room pays ${h.c(hotelTax)}, and some communities add a municipal and regional district tax on top: the ${h.src('bc_updates', 'provincial updates page')} lists changes to it, such as a move from ${h.r(K.P.bc.mrdtThompsonNicola.from)} to ${h.r(K.P.bc.mrdtThompsonNicola.to)} in part of the Thompson-Nicola on November 1, ${Y}. A ${h.c(80)} child's coat is ${h.src('bc_exempt', 'exempt from PST')} and costs ${h.c(coat.total)}. A ${h.c(25)} book costs ${h.c(book.total)}.</p>
<p>The exemption list goes further than the calculator's item list. Newspapers and magazines, bicycles, and certain adult-sized clothing for children under 15 also pay no PST. Food for human consumption is exempt as a rule, with liquor, soda beverages and some other non-alcoholic drinks as the exceptions, so a can of pop in a grocery bag carries both taxes while the bread beside it carries neither.</p>
${h.mini('taxe', { t: 'Same price, different item', p: ['mt', 'ar'], d: { pr: 'BC', mt: 80, ar: 'kids' } })}
<h2>What changed on October 1, ${Y}</h2>
<p>Two separate things happened that autumn. The first is the ${h.src('bc_pause', 'pause announced on September 18')}: accounting, bookkeeping, architectural, engineering, geoscience, non-residential real estate and security services stay outside the PST. The second went ahead. Per the ${h.src('bc_updates', 'province’s update log')}, these are no longer exempt:</p>
<ul>
<li>clothing patterns and related materials, including yarn and fabric commonly used for making or repairing clothing;</li>
<li>alterations and repairs to clothing or footwear, except on exempt protective items;</li>
<li>basic cable TV, residential landline and toll-free telephone services.</li>
</ul>
<p>Dry-cleaning, wet-cleaning and laundry stay exempt. Legal services relating to a jurisdiction other than British Columbia are also exempt when the client lives or carries on business in the province.</p>
<h2>For a business</h2>
<p>The GST on expenses comes back as an ${h.a('cti', 'input tax credit')}. The PST does not: it is a cost. A firm in Vancouver shipping to a customer in Ontario charges HST, not GST plus PST, because the federal tax follows the destination (${h.a('lieu', 'place of supply')}). To take the taxes out of a ${h.c(a100.total)} receipt, the answer is ${h.c(backOut.pre)}; the ${h.a('inverse', 'reverse calculator')} explains how.</p>
`,
  },
  fr: {
    slug: 'calcul-tvp-colombie-britannique',
    nav: 'Colombie-Britannique', card: `La TVP à ${F.r(c.prov)} en plus de la TPS à ${F.r(c.fed)}, les exemptions et les changements d’octobre ${Y}.`,
    title: `TVP Colombie-Britannique ${Y} : calcul à ${F.r(c.prov)} + TPS`,
    description: `TVP Colombie-Britannique ${Y} : ajoutez ou enlevez ${F.r(c.prov)} de TVP et ${F.r(c.fed)} de TPS, voyez toutes les exemptions, l’alcool à ${F.r(B.liquor)} et les changements du 1er octobre.`,
    h1: `La TVP en Colombie-Britannique en ${Y} : ${F.r(c.prov)}, avec bien des exceptions`,
    intro: 'Entrez un prix ou le total d’un reçu de la Colombie-Britannique. Le calculateur sépare la TPS et la TVP, et retire la TVP des articles exemptés, comme les repas au restaurant et les vêtements d’enfants.',
    resume: `La Colombie-Britannique ajoute une taxe de vente provinciale de ${F.r(c.prov)} à la TPS fédérale de ${F.r(c.fed)}, soit ${F.r(rate)} sur la plupart des achats. Ce sont deux taxes distinctes, calculées chacune sur le prix avant taxes : ${F.c(100)} donnent ${F.c(a100.fedTax)} de TPS, ${F.c(a100.provTax)} de TVP et une facture de ${F.c(a100.total)}. La TVP n'a pourtant pas un seul taux : l'alcool paie ${F.r(B.liquor)}, l'hébergement ${F.r(B.accommodation)}, et les véhicules suivent leur propre barème. Bien des choses n'en paient aucune, dont les repas au restaurant, les livres et les vêtements d'enfants, qui ne portent alors que la TPS. L'année ${Y} a apporté de vrais changements. L'élargissement de la TVP à la comptabilité, au génie et à d'autres services professionnels, prévu pour le 1er octobre, a été suspendu le 18 septembre, tandis que les exemptions sur les retouches de vêtements, les patrons, le câble de base et les lignes résidentielles ont pris fin à cette date comme prévu.`,
    faqs: [
      { q: 'Quel est le taux de la TVP en Colombie-Britannique ?', a: `Le taux général est de ${F.r(c.prov)} du prix d'achat ou de location, ajouté à la TPS fédérale de ${F.r(c.fed)}, soit ${F.r(rate)} en tout. La province applique d'autres taux à certains biens et services : ${F.r(B.liquor)} sur l'alcool, ${F.r(B.accommodation)} sur l'hébergement et ${F.r(B.fossilFuelSystems)} sur les systèmes à combustion de combustibles fossiles. Les taux des véhicules varient et figurent dans un bulletin provincial distinct.` },
      { q: 'Les repas au restaurant sont-ils taxés en Colombie-Britannique ?', a: `Les repas au restaurant paient la TPS de ${F.r(c.fed)} mais pas de TVP, car les aliments préparés figurent dans la liste des exemptions de la province. L'alcool sur la même facture est traité autrement : le vin ou la bière paie ${F.r(c.fed)} de TPS et ${F.r(B.liquor)} de TVP, si bien qu'un reçu peut porter deux taux. Les boissons gazeuses et certaines autres boissons sans alcool restent aussi hors de l'exemption alimentaire.` },
      { q: 'Les comptables et les ingénieurs facturent-ils la TVP en Colombie-Britannique ?', a: `Non. La province prévoyait d'étendre la TVP à la comptabilité, à la tenue de livres, à l'architecture, au génie, à la géoscience, à l'immobilier non résidentiel et aux services de sécurité le 1er octobre ${Y}. La province a annoncé une pause le 18 septembre, en disant reporter ce changement jusqu'à la fin de la guerre commerciale. Les entreprises déjà inscrites à un compte de TVP sont invitées à l'annuler.` },
    ],
    body: (h) => `
<h2>TVP en Colombie-Britannique : un petit tableau de taux</h2>
<p>La ${h.src('bc_pst', 'page de la province sur la TVP')} donne ${h.r(c.prov)} comme taux général, avec des exceptions. Elles méritent d'être connues, car un calculateur générique leur applique à toutes ${h.r(rate)}.</p>
${h.table(['Ce que vous achetez', 'TVP', 'Avec la TPS', `Taxes sur ${h.c(100)}`], [
  ['La plupart des biens et services taxables', h.r(c.prov), h.r(rate), h.c(a100.tax)],
  ['Alcool', h.r(B.liquor), h.r(c.fed + B.liquor), h.c(K.cents(100 * (c.fed + B.liquor)))],
  ['Hébergement', h.r(B.accommodation), h.r(c.fed + B.accommodation), h.c(K.cents(100 * (c.fed + B.accommodation)))],
  ['Repas au restaurant, livres, vêtements d’enfants', h.r(0), h.r(c.fed), h.c(K.add(100, 'BC', 'book').tax)],
  ['Épicerie de base', h.r(0), h.r(0), h.c(K.add(100, 'BC', 'grocery').tax)],
], 'Taux de la Colombie-Britannique selon son tableau, ajoutés à la TPS fédérale quand elle s’applique.', ['l', 'r', 'r', 'r'])}
<p>La liste du calculateur couvre les repas, les livres, les vêtements d'enfants et l'épicerie. Pour l'alcool et l'hôtel, servez-vous du tableau ci-dessus : ces taux ne sont pas dans la liste. Les véhicules ont un taux variable fixé par bulletin provincial et sont laissés de côté.</p>
<h2>Un souper, un hôtel et un manteau</h2>
<p>Une facture de restaurant montre l'intérêt de la distinction. Sur ${h.c(dinnerFood)} de nourriture et ${h.c(dinnerWine)} de vin, la nourriture porte ${h.c(foodTax)} de TPS et le vin ${h.c(wineTax)} de taxes combinées. Une chambre à ${h.c(hotel)} paie ${h.c(hotelTax)}, et certaines localités ajoutent une taxe municipale et régionale : la ${h.src('bc_updates', 'page des mises à jour de la province')} en signale les changements, comme le passage de ${h.r(K.P.bc.mrdtThompsonNicola.from)} à ${h.r(K.P.bc.mrdtThompsonNicola.to)} dans une partie de Thompson-Nicola le 1er novembre ${Y}. Un manteau d'enfant à ${h.c(80)} est ${h.src('bc_exempt', 'exempté de TVP')} et coûte ${h.c(coat.total)}. Un livre à ${h.c(25)} coûte ${h.c(book.total)}.</p>
<p>La liste des exemptions va plus loin que celle du calculateur. Les journaux et magazines, les vélos et certains vêtements de taille adulte pour les moins de 15 ans ne paient pas non plus de TVP. Les aliments destinés à la consommation humaine sont exemptés en règle générale, sauf l'alcool, les boissons gazeuses et certaines autres boissons sans alcool : une canette dans un sac d'épicerie porte les deux taxes, le pain d'à côté aucune.</p>
${h.mini('taxe', { t: 'Même prix, autre article', p: ['mt', 'ar'], d: { pr: 'BC', mt: 80, ar: 'kids' } })}
<h2>Ce qui a changé le 1er octobre ${Y}</h2>
<p>Deux choses distinctes se sont produites cet automne. La première est la ${h.src('bc_pause', 'pause annoncée le 18 septembre')} : la comptabilité, la tenue de livres, l'architecture, le génie, la géoscience, l'immobilier non résidentiel et les services de sécurité restent hors de la TVP. La seconde a bien eu lieu. Selon le ${h.src('bc_updates', 'registre des mises à jour de la province')}, ne sont plus exemptés :</p>
<ul>
<li>les patrons de vêtements et le matériel connexe, dont le fil et le tissu servant couramment à confectionner ou à réparer des vêtements ;</li>
<li>les retouches et réparations de vêtements ou de chaussures, sauf sur les articles de protection exemptés ;</li>
<li>le câble de base, les lignes téléphoniques résidentielles et les services sans frais.</li>
</ul>
<p>Le nettoyage à sec, le nettoyage à l'eau et la lessive restent exemptés. Les services juridiques liés à un autre territoire que la Colombie-Britannique le sont aussi quand le client réside ou exerce ses activités dans la province.</p>
<h2>Pour une entreprise</h2>
<p>La TPS sur les dépenses revient sous forme de ${h.a('cti', 'crédit de taxe sur les intrants')}. La TVP, elle, ne revient pas : c'est un coût. Une entreprise de Vancouver qui livre un client en Ontario facture la TVH, et non la TPS et la TVP, parce que la taxe fédérale suit la destination (${h.a('lieu', 'lieu de fourniture')}). Pour enlever les taxes d'un reçu de ${h.c(a100.total)}, la réponse est ${h.c(backOut.pre)} ; le ${h.a('inverse', 'calcul inverse')} explique comment.</p>
`,
  },
});
