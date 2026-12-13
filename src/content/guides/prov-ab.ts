import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const c = K.cur('AB'), rate = K.rate('AB');
// Taxe d'hébergement : params-2026.json, clé ab (lue sur alberta.ca/tourism-levy le 2026-11-01).
const LEVY = K.P.ab.tourismLevy, LEVY_OLD = K.P.ab.tourismLevyBefore, LEVY_URL = K.P.ab.url;
const car = K.add(30000, 'AB'), carBC = K.add(30000, 'BC'), carNS = K.add(30000, 'NS');
const a84 = K.remove(84, 'AB');
const toON = K.place('ON', 2000), toQC = K.place('QC', 2000), toNS = K.place('NS', 2000);
const svcHome = K.quickRate('AB', 'AB', 'services').rate, svcON = K.quickRate('AB', 'ON', 'services').rate;
const pc = K.add(1500, 'AB'), pcBC = K.add(1500, 'BC'), pcSK = K.add(1500, 'SK'), pcON = K.add(1500, 'ON');
const itcON = K.itc({ paid: 113, prov: 'ON', use: 1, meals: false });

export default defineGuide({
  id: 'prov-ab', group: 'prov', order: 44, tool: 'taxe',
  toolArg: { pr: 'AB', mt: 100 },
  related: ['gst', 'lieu', 'petit-fournisseur', 'prov-bc', 'prov-sk'],
  sources: ['cra_rates', 'cra_place', 'rc4058', 'cra_itc'],
  en: {
    slug: 'alberta-gst-calculator',
    nav: 'Alberta', card: `${E.r(rate)} GST and no provincial sales tax, but Alberta firms still charge HST to customers elsewhere.`,
    title: `GST Alberta ${Y}: ${E.r(rate)} Calculator, No Provincial Sales Tax`,
    description: `GST Alberta ${Y}: add or remove ${E.r(rate)} on any amount, see why Alberta firms still charge HST on sales to other provinces, and what the tourism levy adds to a stay.`,
    h1: `GST in Alberta in ${Y}: ${E.r(rate)}, and the trap for Alberta sellers`,
    intro: 'Enter a price or a total. In Alberta the sum is simple. The harder question is what an Alberta business must charge a customer in another province, and the page answers it.',
    resume: `Alberta has no provincial sales tax, so a purchase there carries only the federal GST of ${E.r(rate)}, the lowest total in the country alongside the three territories. On a ${E.m(30000)} car, that means ${E.c(car.fedTax)} of tax, against ${E.c(carBC.tax)} at British Columbia's general rate and ${E.c(carNS.tax)} at Nova Scotia's. To take the GST out of a receipt, divide by ${(1 + rate).toFixed(2)}: ${E.c(84)} hides a price of ${E.c(a84.pre)}. The low rate only covers sales made in Alberta. An Alberta business that ships goods or sells services to a customer in Ontario must charge Ontario's ${E.r(K.rate('ON'))} HST, because the place of supply decides the rate and the seller's province does not. Alberta also has a tourism levy on short stays, which is separate from sales tax.`,
    faqs: [
      { q: 'Does Alberta have PST?', a: `No. Alberta has no provincial sales tax, so the Canada Revenue Agency's table shows ${E.r(rate)} of GST and a provincial rate of zero. Shoppers pay GST only on taxable purchases, and basic groceries pay nothing. A separate tourism levy applies to short-term accommodation, but it is not a general sales tax and does not touch other purchases.` },
      { q: 'Do I charge GST or HST to a customer in Ontario from Alberta?', a: `You charge Ontario's HST of ${E.r(K.rate('ON'))} once you are registered, if the goods are delivered there or the customer's address you normally obtain is there. On ${E.c(2000)}, that is ${E.c(toON.tax)} rather than ${E.c(K.place('AB', 2000).tax)}. Being based in Alberta does not change it. You send the whole amount to the federal agency with your usual return.` },
      { q: 'What is the tax on a hotel in Alberta?', a: `A hotel room carries ${E.r(rate)} GST and a tourism levy, which the province sets at ${E.r(LEVY)} of the purchase price for accommodation booked after March 31, 2026. The earlier ${E.r(LEVY_OLD)} rate still applies to older bookings. Hotels, residential hosts and some online brokers collect it. The calculator on this page covers the GST only.` },
    ],
    body: (h) => `
<h2>GST in Alberta: the simplest sum in Canada</h2>
<p>The ${h.src('cra_rates', 'federal rate table')} gives Alberta ${h.r(rate)} and no provincial part.  No second line, no rebate list and no province-specific exemptions to learn: what is zero-rated federally, such as basic groceries, pays nothing, and the rest pays ${h.r(rate)}.</p>
<h2>When an Alberta business charges more than ${h.r(rate)}</h2>
<p>This is where people go wrong. Rates follow the customer, under the ${h.src('cra_place', 'place-of-supply rules')}. A Calgary firm invoicing a ${h.c(2000)} job or shipment owes a different tax depending on where the invoice goes:</p>
${h.table(['Customer or delivery in', 'Federal tax to charge', 'Amount on ' + h.c(2000)], [
  [K.prov('AB', 'en'), h.r(rate), h.c(K.place('AB', 2000).tax)],
  [K.prov('ON', 'en'), h.r(toON.rate), h.c(toON.tax)],
  [K.prov('NS', 'en'), h.r(toNS.rate), h.c(toNS.tax)],
  [K.prov('QC', 'en'), h.r(toQC.rate), h.c(toQC.tax)],
], 'GST or HST only. Quebec’s QST and the PST of other provinces follow their own registration rules.', ['l', 'r', 'r'])}
<p>Forgetting this leaves the seller owing the difference out of its own margin. The rule covers a registered seller, so a business under the ${h.a('petit-fournisseur', 'small supplier threshold')} that has not registered charges nothing at all. The ${h.a('lieu', 'place-of-supply calculator')} handles each type of sale.</p>
${h.mini('lieu', { t: 'What does your Alberta firm charge?', p: ['pr', 'mt'], d: { de: 'AB', pr: 'ON', mt: 2000 } })}
<h2>HST paid elsewhere comes back in full</h2>
<p>An Alberta registrant that pays HST on a ${h.c(113)} purchase made in Ontario can claim the whole ${h.c(itcON.itc)} as an ${h.a('cti', 'input tax credit')}, within the ${h.src('cra_itc', 'usual conditions')}, including the part that is provincial. Under the Quick Method the sums work the other way: ${h.r(svcHome)} applies to tax-included service sales in Alberta, ${h.r(svcON)} to sales in Ontario, since the rate has to absorb the extra HST you collected.</p>
<h2>The tourism levy, a separate charge</h2>
<p>Short-term accommodation is the one place Alberta adds something of its own. ${h.ext(LEVY_URL, 'The province’s page')} sets the tourism levy at ${h.r(LEVY)} of the purchase price for rooms booked after March 31, 2026, up from ${h.r(LEVY_OLD)} for earlier bookings. Operators, residential hosts and online brokers that handle payment collect it. It is outside this calculator, which applies GST alone, so a hotel bill will show a further line. Nothing else in a normal shopping basket is affected.</p>
<h2>What the low rate saves, and when it does not</h2>
<p>A ${h.c(1500)} laptop bought and picked up in Calgary costs ${h.c(pc.total)}. At the same price, the general rates make it ${h.c(pcBC.total)} in Vancouver, ${h.c(pcSK.total)} in Regina and ${h.c(pcON.total)} in Toronto. Have it shipped to a home in Ontario, though, and a registered seller charges Ontario's HST, so the saving depends on where the goods are delivered and not on where the seller sits. A visitor from ${h.a('prov-sk', 'Saskatchewan')} should also know that the province taxes goods brought in for use there.</p>
<h2>Reading an Alberta receipt</h2>
<p>A receipt from an Alberta shop should show one tax line and a GST registration number once the sale reaches ${h.c(K.P.invoice.tier2)}, as the ${h.a('facture', 'invoice rules')} explain. If a receipt shows ${h.r(K.rate('ON'))} on a purchase picked up in Alberta, ask why: pickup in the province is a delivery there.</p>
`,
  },
  fr: {
    slug: 'calcul-tps-alberta',
    nav: 'Alberta', card: `${F.r(rate)} de TPS sans taxe provinciale, mais une entreprise albertaine facture quand même la TVH ailleurs.`,
    title: `TPS Alberta ${Y} : calcul à ${F.r(rate)}, sans taxe provinciale`,
    description: `TPS Alberta ${Y} : ajoutez ou enlevez ${F.r(rate)} à un prix, voyez pourquoi une entreprise albertaine facture la TVH hors province et ce que coûte la taxe de tourisme.`,
    h1: `La TPS en Alberta en ${Y} : ${F.r(rate)}, et le piège des vendeurs albertains`,
    intro: 'Entrez un prix ou un total. En Alberta, le calcul est simple. La vraie question est ce qu’une entreprise albertaine doit facturer à un client d’une autre province, et cette page y répond.',
    resume: `L'Alberta n'a pas de taxe de vente provinciale : un achat n'y porte que la TPS fédérale de ${F.r(rate)}, le total le plus bas du pays avec les trois territoires. Sur une voiture à ${F.m(30000)}, cela fait ${F.c(car.fedTax)} de taxe, contre ${F.c(carBC.tax)} au taux général de la Colombie-Britannique et ${F.c(carNS.tax)} à celui de la Nouvelle-Écosse. Pour retirer la TPS d'un reçu, on divise par ${(1 + rate).toFixed(2).replace(".", ",")} : ${F.c(84)} cachent un prix de ${F.c(a84.pre)}. Ce taux bas ne vaut que pour les ventes faites en Alberta. Une entreprise albertaine qui livre des biens ou vend des services à un client de l'Ontario doit facturer la TVH de ${F.r(K.rate('ON'))}, car c'est le lieu de fourniture qui décide du taux, et non la province du vendeur. L'Alberta a aussi une taxe de tourisme sur les courts séjours, distincte de la taxe de vente.`,
    faqs: [
      { q: 'Y a-t-il une TVP en Alberta ?', a: `Non. L'Alberta n'a pas de taxe de vente provinciale : le tableau de l'Agence du revenu du Canada indique ${F.r(rate)} de TPS et une part provinciale nulle. Les acheteurs ne paient que la TPS sur les achats taxables, et l'épicerie de base ne paie rien. Une taxe de tourisme distincte vise l'hébergement de courte durée, mais ce n'est pas une taxe de vente générale.` },
      { q: 'Dois-je facturer la TPS ou la TVH à un client de l’Ontario depuis l’Alberta ?', a: `Vous facturez la TVH de l'Ontario, soit ${F.r(K.rate('ON'))}, une fois inscrit, si les biens y sont livrés ou si l'adresse du client que vous obtenez normalement s'y trouve. Sur ${F.c(2000)}, cela fait ${F.c(toON.tax)} et non ${F.c(K.place('AB', 2000).tax)}. Être établi en Alberta n'y change rien. Vous versez le tout à l'agence fédérale avec votre déclaration habituelle.` },
      { q: 'Quelle est la taxe sur un hôtel en Alberta ?', a: `Une chambre d'hôtel porte ${F.r(rate)} de TPS et une taxe de tourisme, que la province fixe à ${F.r(LEVY)} du prix pour l'hébergement réservé après le 31 mars 2026. L'ancien taux de ${F.r(LEVY_OLD)} vaut encore pour les réservations antérieures. Les hôtels, les hôtes résidentiels et certains courtiers en ligne la perçoivent. Le calculateur de cette page ne traite que la TPS.` },
    ],
    body: (h) => `
<h2>TPS en Alberta : le calcul le plus simple du Canada</h2>
<p>Le ${h.src('cra_rates', 'tableau fédéral des taux')} donne à l'Alberta ${h.r(rate)} et aucune part provinciale.  Ni deuxième ligne, ni liste de remboursements, ni exemption provinciale à retenir : ce qui est détaxé au fédéral, comme l'épicerie de base, ne paie rien, et le reste paie ${h.r(rate)}.</p>
<h2>Quand une entreprise albertaine facture plus de ${h.r(rate)}</h2>
<p>C'est là que l'erreur se produit. Les taux suivent le client, selon les ${h.src('cra_place', 'règles du lieu de fourniture')}. Une entreprise de Calgary qui facture un travail ou un envoi de ${h.c(2000)} doit une taxe différente selon la destination :</p>
${h.table(['Client ou livraison', 'Taxe fédérale à facturer', 'Montant sur ' + h.c(2000)], [
  [K.prov('AB', 'fr'), h.r(rate), h.c(K.place('AB', 2000).tax)],
  [K.prov('ON', 'fr'), h.r(toON.rate), h.c(toON.tax)],
  [K.prov('NS', 'fr'), h.r(toNS.rate), h.c(toNS.tax)],
  [K.prov('QC', 'fr'), h.r(toQC.rate), h.c(toQC.tax)],
], 'TPS ou TVH seulement. La TVQ du Québec et la TVP des autres provinces suivent leurs propres règles d’inscription.', ['l', 'r', 'r'])}
<p>L'oubli laisse le vendeur redevable de la différence, à même sa marge. La règle vise le vendeur inscrit : une entreprise sous le ${h.a('petit-fournisseur', 'seuil du petit fournisseur')} qui ne s'est pas inscrite ne facture rien du tout. Le ${h.a('lieu', 'calculateur du lieu de fourniture')} traite chaque type de vente.</p>
${h.mini('lieu', { t: 'Que facture votre entreprise albertaine ?', p: ['pr', 'mt'], d: { de: 'AB', pr: 'ON', mt: 2000 } })}
<h2>La TVH payée ailleurs revient en entier</h2>
<p>Un inscrit albertain qui paie la TVH sur un achat de ${h.c(113)} fait en Ontario peut demander les ${h.c(itcON.itc)} comme ${h.a('cti', 'crédit de taxe sur les intrants')}, aux ${h.src('cra_itc', 'conditions habituelles')}, y compris la part provinciale. Avec la méthode rapide, le calcul se fait à l'inverse : ${h.r(svcHome)} s'applique aux ventes de services en Alberta, taxes comprises, et ${h.r(svcON)} à celles faites en Ontario, puisque le taux doit absorber la TVH supplémentaire perçue.</p>
<h2>La taxe de tourisme, une charge à part</h2>
<p>L'hébergement de courte durée est le seul endroit où l'Alberta ajoute quelque chose. ${h.ext(LEVY_URL, 'La page de la province')} fixe cette taxe à ${h.r(LEVY)} du prix pour les chambres réservées après le 31 mars 2026, contre ${h.r(LEVY_OLD)} pour les réservations antérieures. Les exploitants, les hôtes résidentiels et les courtiers en ligne qui gèrent le paiement la perçoivent. Elle reste hors de ce calculateur, qui n'applique que la TPS : une facture d'hôtel montrera donc une ligne de plus. Rien d'autre dans un panier ordinaire n'est touché.</p>
<h2>Ce que le taux bas fait économiser, et ses limites</h2>
<p>Un portable à ${h.c(1500)} acheté et retiré à Calgary coûte ${h.c(pc.total)}. Au même prix, les taux généraux le portent à ${h.c(pcBC.total)} à Vancouver, ${h.c(pcSK.total)} à Regina et ${h.c(pcON.total)} à Toronto. S'il est livré à domicile en Ontario, un vendeur inscrit facture toutefois la TVH de l'Ontario : l'économie dépend du lieu de livraison, et non de l'adresse du vendeur. Un visiteur de la ${h.a('prov-sk', 'Saskatchewan')} doit aussi savoir que sa province taxe les biens qu'on y rapporte pour les utiliser.</p>
<h2>Lire un reçu de l’Alberta</h2>
<p>Un reçu d'un commerce albertain doit montrer une seule ligne de taxe et un numéro d'inscription à la TPS dès que la vente atteint ${h.c(K.P.invoice.tier2)}, comme l'expliquent les ${h.a('facture', 'règles de facturation')}. Si un reçu montre ${h.r(K.rate('ON'))} sur un achat retiré en Alberta, demandez pourquoi : le retrait dans la province vaut livraison sur place.</p>
`,
  },
});
