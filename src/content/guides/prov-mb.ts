import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const c = K.cur('MB'), rate = K.rate('MB');
const ps = K.periods('MB');
const up = ps[1].from, down = ps[2].from, high = ps[1].prov;
const a100 = K.add(100, 'MB'), past = K.add(100, 'MB', 'standard', 1);
const lim = K.P.items.kids.provZeroUpTo.MB;
const at = K.add(lim, 'MB', 'kids'), over = K.add(lim + 1, 'MB', 'kids');
const meal = K.add(30, 'MB', 'meal'), book = K.add(25, 'MB', 'book');
const back = K.remove(a100.total, 'MB');
const snackStore = K.cents(4 * (1 + c.fed)), snackFood = K.add(4, 'MB').total;
const big = K.add(1500, 'MB');

export default defineGuide({
  id: 'prov-mb', group: 'prov', order: 46, tool: 'taxe',
  toolArg: { pr: 'MB', mt: 100 },
  related: ['historique', 'articles', 'prov-sk', 'lieu', 'inverse'],
  sources: ['mb_rst', 'mb_030', 'mb_001', 'mb_2601', 'mb_1901', 'mb_2013', 'cra_rates'],
  en: {
    slug: 'manitoba-pst-rst-calculator',
    nav: 'Manitoba', card: `RST at ${E.r(c.prov)} plus GST at ${E.r(c.fed)}, the ${E.m(lim)} line on children's clothing, and the July ${Y} food change.`,
    title: `PST Manitoba ${Y}: ${E.r(c.prov)} RST + GST Calculator, Both Ways`,
    description: `PST Manitoba ${Y}: add or remove ${E.r(c.prov)} RST and ${E.r(c.fed)} GST, the ${E.m(lim)} limit on children's clothing, the July food exemption, and the former ${E.r(high)} rate on old invoices.`,
    h1: `RST in Manitoba in ${Y}: what people call the PST`,
    intro: 'Manitoba’s provincial tax is officially the Retail Sales Tax. Enter a price or a total to split it from the GST, including on invoices from the years when the rate was higher.',
    resume: `Manitoba's provincial tax is the Retail Sales Tax, the RST, which most people still call the PST. It stands at ${E.r(c.prov)} and is calculated on the selling price before GST, so it adds to the federal ${E.r(c.fed)} for ${E.r(rate)} on most purchases. On ${E.c(100)}, that means ${E.c(a100.fedTax)} of GST, ${E.c(a100.provTax)} of RST and a bill of ${E.c(a100.total)}. The rate was ${E.r(high)} from ${E.day(up)} until ${E.day(down)}, which still matters for older invoices. Children's clothing and footwear are exempt up to ${E.c(lim)} an item, and only up to that price: one dollar more and the whole item is taxed. Since July 1, ${Y}, a long list of ready-to-eat foods, snacks and drinks sold in stores has been exempt from RST too, though restaurants, bakeries and food trucks still charge it.`,
    faqs: [
      { q: 'What is the PST rate in Manitoba?', a: `It is ${E.r(c.prov)}, under its official name of Retail Sales Tax. With the ${E.r(c.fed)} federal GST, most purchases pay ${E.r(rate)}. The RST is calculated on the selling price before GST is applied, so neither tax is charged on the other. Most goods and certain services are taxable, and books and basic groceries are among the exemptions.` },
      { q: 'When did Manitoba lower the PST to 7%?', a: `The rate went from ${E.r(high)} to ${E.r(c.prov)} on ${E.day(down)}, under the 2019 budget. It had risen from ${E.r(ps[0].prov)} to ${E.r(high)} on ${E.day(up)}. The lower rate applies to goods purchased after June 30, 2019, and separate date rules covered services. For an old invoice, choose the period in the calculator.` },
      { q: 'Is children’s clothing exempt from RST in Manitoba?', a: `Yes, up to ${E.c(lim)} an item, if it falls within the children's size ranges in the provincial schedule. Larger sizes also qualify when the buyer certifies in writing that the item is for a child aged 14 or under. Above ${E.c(lim)} the item is taxable in full, and a set such as a suit counts as a single item.` },
    ],
    body: (h) => `
<h2>Manitoba PST (RST): three periods since 2013</h2>
<p>The ${h.src('mb_rst', 'province’s tax page')} gives the current general rate. Earlier invoices need more care, because the rate rose and then came back down within a decade.</p>
${h.table(['From', 'RST', 'With GST', `Bill on ${h.c(100)}`], ps.map((x, i) => [h.day(x.from), h.r(x.prov), h.r(K.rateAt('MB', i)), h.c(K.add(100, 'MB', 'standard', i).total)]).reverse(), 'General rate by date. The first line starts where the federal rate table starts, not when the rate began.', ['l', 'r', 'r', 'r'])}
<p>The increase came with the ${h.src('mb_2013', '2013 budget')}, and the cut with the 2019 one. ${h.src('mb_1901', 'Notice RST 19-01')} sets out the transition: goods purchased after June 30, 2019 pay the lower rate, and services follow their own date rules. So a ${h.c(100)} invoice from 2018 totals ${h.c(past.total)}, not ${h.c(a100.total)}.</p>
${h.mini('taxe', { t: 'An invoice from the years at the higher rate', p: ['mt', 'pe'], d: { pr: 'MB', mt: 100, pe: '1' } })}
<h2>The ${h.c(lim)} line on children’s clothing</h2>
<p>${h.src('mb_001', 'Bulletin 001')} draws a clean line. At ${h.c(lim)} before tax, a child's winter coat pays GST only and costs ${h.c(at.total)}. At ${h.c(lim + 1)}, the whole price carries RST and the bill reaches ${h.c(over.total)}. Items that normally sell as a set count together, so a two-piece suit is judged on its combined price. The exemption works automatically within the listed sizes. Beyond those sizes, the seller needs a signed certification that the item is for a child aged 14 or under, and without it the sale is taxable.</p>
<h2>What changed in stores on July 1, ${Y}</h2>
<p>${h.src('mb_2601', 'Notice RST 26-01')} widened the food exemption well beyond basic groceries, whatever the packaging or serving size. It now covers self-serve sandwiches, soups, rotisserie chickens and sushi platters, soft drinks and non-carbonated drinks, single-serve baked goods, candy, chips and ice cream.</p>
<p>The exemption stops at the door of a food business. Restaurants, bakeries, coffee shops, food courts, food trucks, licensed premises, cinemas and sports venues keep charging RST. So a ${h.c(30)} restaurant meal still costs ${h.c(meal.total)}. Note that this is a provincial change only: the GST still applies to soft drinks, candy and chips, which the federal rules treat as taxable. The calculator's item list does not separate these store items, so for them, use the amount and subtract the RST line.</p>
<p>Inside a supermarket the line runs through the building: a food counter whose purchases are not paid at the grocery checkout still charges RST. A ${h.c(4)} bag of chips rung up at the grocery till costs ${h.c(snackStore)}, while a ${h.c(4)} snack from a food court costs ${h.c(snackFood)}.</p>
<h2>Goods, services and purchases from away</h2>
<p>${h.src('mb_030', 'Bulletin RST 030')} sets the general logic. The tax covers most goods and certain services. Books are among the exemptions, which is why a ${h.c(25)} book costs ${h.c(book.total)}. Goods bought from out of province are taxable, including the freight charges. On a ${h.c(1500)} appliance ordered from elsewhere, the RST alone is ${h.c(big.provTax)}. To split a total of ${h.c(a100.total)}, the ${h.a('inverse', 'reverse calculator')} returns ${h.c(back.pre)}.</p>
`,
  },
  fr: {
    slug: 'calcul-tvd-manitoba',
    nav: 'Manitoba', card: `La TVD à ${F.r(c.prov)} et la TPS à ${F.r(c.fed)}, la limite de ${F.m(lim)} sur les vêtements d’enfants et le changement alimentaire de juillet ${Y}.`,
    title: `TVD Manitoba ${Y} : calcul de la TVP à ${F.r(c.prov)} et de la TPS`,
    description: `TVD Manitoba ${Y} : ajoutez ou enlevez ${F.r(c.prov)} de TVD et ${F.r(c.fed)} de TPS, la limite de ${F.m(lim)} sur les vêtements d’enfants, et le taux de ${F.r(high)} des vieilles factures.`,
    h1: `La taxe sur les ventes au détail du Manitoba en ${Y}, dite TVP`,
    intro: 'La taxe provinciale du Manitoba s’appelle officiellement taxe sur les ventes au détail. Entrez un prix ou un total pour la séparer de la TPS, y compris sur les factures des années où le taux était plus élevé.',
    resume: `La taxe provinciale du Manitoba est la taxe sur les ventes au détail, ou TVD, que bien des gens appellent encore la TVP. Elle est de ${F.r(c.prov)} et se calcule sur le prix de vente avant la TPS : elle s'ajoute donc aux ${F.r(c.fed)} du fédéral, soit ${F.r(rate)} sur la plupart des achats. Sur ${F.c(100)}, cela fait ${F.c(a100.fedTax)} de TPS, ${F.c(a100.provTax)} de TVD et une facture de ${F.c(a100.total)}. Le taux a été de ${F.r(high)} du ${F.day(up)} au ${F.day(down)}, ce qui compte encore pour les anciennes factures. Les vêtements et chaussures d'enfants sont exemptés jusqu'à ${F.c(lim)} par article, et seulement jusqu'à ce prix : un dollar de plus et tout l'article est taxé. Depuis le 1er juillet ${Y}, une longue liste d'aliments prêts à manger, de grignotines et de boissons vendus en magasin est aussi exemptée de la TVD, mais les restaurants, les boulangeries et les camions de cuisine la perçoivent toujours.`,
    faqs: [
      { q: 'Quel est le taux de la TVP au Manitoba ?', a: `Il est de ${F.r(c.prov)}, sous son nom officiel de taxe sur les ventes au détail. Avec les ${F.r(c.fed)} de TPS, la plupart des achats paient ${F.r(rate)}. La taxe se calcule sur le prix de vente avant la TPS : aucune des deux ne s'applique sur l'autre. La plupart des biens et certains services sont taxables, et les livres et l'épicerie de base figurent parmi les exemptions.` },
      { q: 'Quand le Manitoba a-t-il baissé sa taxe de vente ?', a: `Le taux est passé de ${F.r(high)} à ${F.r(c.prov)} le ${F.day(down)}, en vertu du budget de 2019. Il était monté de ${F.r(ps[0].prov)} à ${F.r(high)} le ${F.day(up)}. Le taux réduit vise les biens achetés après le 30 juin 2019, et des règles de date distinctes couvraient les services. Pour une vieille facture, choisissez la période dans le calculateur.` },
      { q: 'Les vêtements d’enfants sont-ils exemptés au Manitoba ?', a: `Oui, jusqu'à ${F.c(lim)} par article, s'ils entrent dans les tailles pour enfants de l'annexe provinciale. Les tailles plus grandes y ont aussi droit si l'acheteur atteste par écrit que l'article est pour un enfant de 14 ans ou moins. Au-dessus de ${F.c(lim)}, l'article est taxable en entier, et un ensemble, comme un complet, compte pour un seul article.` },
    ],
    body: (h) => `
<h2>TVD au Manitoba : trois périodes depuis 2013</h2>
<p>La ${h.src('mb_rst', 'page fiscale de la province')} donne le taux général actuel. Les factures anciennes demandent plus d'attention, car le taux a monté, puis est redescendu en moins de dix ans.</p>
${h.table(['Depuis le', 'TVD', 'Avec la TPS', `Facture sur ${h.c(100)}`], ps.map((x, i) => [h.day(x.from), h.r(x.prov), h.r(K.rateAt('MB', i)), h.c(K.add(100, 'MB', 'standard', i).total)]).reverse(), 'Taux général par date. La première ligne commence où commence le tableau fédéral des taux, et non à l’entrée en vigueur du taux.', ['l', 'r', 'r', 'r'])}
<p>La hausse vient du ${h.src('mb_2013', 'budget de 2013')} et la baisse de celui de 2019. L'${h.src('mb_1901', 'avis RST 19-01')} précise la transition : les biens achetés après le 30 juin 2019 paient le taux réduit, et les services suivent leurs propres règles de date. Une facture de ${h.c(100)} de 2018 totalise donc ${h.c(past.total)}, et non ${h.c(a100.total)}.</p>
${h.mini('taxe', { t: 'Une facture des années au taux plus élevé', p: ['mt', 'pe'], d: { pr: 'MB', mt: 100, pe: '1' } })}
<h2>La limite de ${h.c(lim)} sur les vêtements d’enfants</h2>
<p>Le ${h.src('mb_001', 'bulletin 001')} trace une ligne nette. À ${h.c(lim)} avant taxes, un manteau d'hiver d'enfant ne paie que la TPS et coûte ${h.c(at.total)}. À ${h.c(lim + 1)}, tout le prix porte la TVD et la facture atteint ${h.c(over.total)}. Les articles vendus habituellement en ensemble comptent ensemble : un complet deux pièces s'évalue sur son prix combiné. L'exemption joue d'office dans les tailles énumérées. Au-delà, le vendeur doit obtenir une attestation signée indiquant que l'article est pour un enfant de 14 ans ou moins ; sans elle, la vente est taxable.</p>
<h2>Ce qui a changé en magasin le 1er juillet ${Y}</h2>
<p>L'${h.src('mb_2601', 'avis RST 26-01')} a étendu l'exemption alimentaire bien au-delà de l'épicerie de base, quels que soient l'emballage ou la portion. Elle couvre désormais les sandwichs et soupes en libre-service, les poulets rôtis et les plateaux de sushis, les boissons gazeuses et non gazeuses, les pâtisseries en portion individuelle, les bonbons, les croustilles et la crème glacée.</p>
<p>L'exemption s'arrête à la porte des commerces d'alimentation. Les restaurants, boulangeries, cafés, aires de restauration, camions de cuisine, établissements titulaires d'un permis d'alcool, cinémas et lieux sportifs perçoivent toujours la TVD. Un repas à ${h.c(30)} au restaurant coûte donc toujours ${h.c(meal.total)}. Ce changement est seulement provincial : la TPS reste due sur les boissons gazeuses, les bonbons et les croustilles, que les règles fédérales traitent comme taxables. La liste du calculateur ne distingue pas ces articles de magasin : pour eux, prenez le montant et retranchez la ligne de TVD.</p>
<p>Dans un supermarché, la ligne traverse le bâtiment : un comptoir alimentaire dont les achats ne se paient pas à la caisse d'épicerie perçoit toujours la TVD. Un sac de croustilles à ${h.c(4)} passé à la caisse coûte ${h.c(snackStore)}, alors qu'une collation à ${h.c(4)} dans une aire de restauration coûte ${h.c(snackFood)}.</p>
<h2>Biens, services et achats d’ailleurs</h2>
<p>Le ${h.src('mb_030', 'bulletin RST 030')} donne la logique générale. La taxe vise la plupart des biens et certains services. Les livres sont exemptés : un livre à ${h.c(25)} coûte donc ${h.c(book.total)}. Les biens achetés hors de la province sont taxables, frais de transport compris. Sur un appareil à ${h.c(1500)} commandé ailleurs, la TVD seule est de ${h.c(big.provTax)}. Pour ventiler un total de ${h.c(a100.total)}, le ${h.a('inverse', 'calcul inverse')} donne ${h.c(back.pre)}.</p>
`,
  },
});
