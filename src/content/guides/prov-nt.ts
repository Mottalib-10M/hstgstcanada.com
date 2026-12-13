import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const rate = K.rate('NT');
const a500 = K.add(500, 'NT'), back = K.remove(1050, 'NT');
const fee = 5000, nt = K.place('NT', fee), on = K.place('ON', fee), ns = K.place('NS', fee), nb = K.place('NB', fee), qc = K.place('QC', fee);
const small = K.P.smallSupplier.general;
const qs = K.quickRate('NT', 'NT', 'services').rate, qg = K.quickRate('NT', 'NT', 'goods').rate, qsON = K.quickRate('NT', 'ON', 'services').rate;
const qk = K.quick({ pe: 'NT', supply: 'NT', group: 'services', sales: 60000, expenses: 5000 });
const parts = K.place('NT', 2500), partsON = K.place('ON', 2500);
const buy = K.itc({ paid: 1130, prov: 'ON', use: 1, meals: false }), buyHere = K.itc({ paid: 1050, prov: 'NT', use: 1, meals: false });

export default defineGuide({
  id: 'prov-nt', group: 'prov', order: 52, tool: 'taxe',
  toolArg: { pr: 'NT', mt: 100 },
  related: ['lieu', 'gst', 'facture', 'prov-yt', 'prov-nu'],
  sources: ['cra_rates', 'cra_place', 'rc4022', 'cra_register', 'rc4058'],
  en: {
    slug: 'northwest-territories-gst-calculator',
    nav: 'Northwest Territories', card: `${E.r(rate)} GST, no territorial sales tax, and the rate a contractor or consultant bills across borders.`,
    title: `GST Northwest Territories ${Y}: ${E.r(rate)} and Service Bills`,
    description: `GST Northwest Territories ${Y}: ${E.r(rate)} with no territorial sales tax. Add or remove it, and see what a contractor or consultant bills a client elsewhere in Canada.`,
    h1: `GST in the Northwest Territories in ${Y}: ${E.r(rate)} on goods and services`,
    intro: 'In the Northwest Territories, a price carries only the GST. Enter a price to add it or a total to take it out. The page also explains which rate to put on a service invoice.',
    resume: `The Northwest Territories charge only the federal Goods and Services Tax in ${Y}, at ${E.r(rate)}. The Canada Revenue Agency's table shows no territorial sales tax. On ${E.c(500)}, that means ${E.c(a500.tax)} of tax and ${E.c(a500.total)} in all, and an invoice of ${E.c(1050)} holds ${E.c(back.pre)} before tax. Much of the work done here is billed across borders, by engineers, consultants and contractors, so the rule that matters is the one for services. It generally follows the customer's address obtained in the normal course of business. A Yellowknife consultant who bills an Ontario client ${E.c(fee)} charges ${E.c(on.tax)} of HST, while a Toronto firm billing a Yellowknife client charges ${E.c(nt.tax)} of GST. In-person services and work on real property follow where the work takes place, not the address on the invoice.`,
    faqs: [
      { q: 'What is the sales tax in Yellowknife?', a: `It is ${E.r(rate)}, the federal GST, as everywhere in the Northwest Territories. The Canada Revenue Agency's rates table lists no territorial sales tax. A ${E.c(100)} purchase costs ${E.c(K.add(100, 'NT').total)}. Basic groceries are zero-rated and pay nothing, and exempt supplies, such as most residential rentals of a month or longer, carry no GST either.` },
      { q: 'What GST does a southern contractor charge for work in the Northwest Territories?', a: `For work on real property, the rate follows the province or territory where the property is, so a job on a building in Yellowknife carries ${E.r(rate)} even when the contractor is based in Ontario. For advisory or professional services, the general rule looks at the customer's address. A registered contractor applies these rules wherever its office sits.` },
      { q: 'Can a Northwest Territories business recover HST paid in Ontario?', a: `Yes, generally. A registered business can claim an input tax credit on the HST it pays on purchases for its taxable activities, so the higher rate is not a final cost. A ${E.c(1130)} supply bought in Ontario returns ${E.c(buy.itc)}. Provincial sales tax paid in British Columbia, Saskatchewan or Manitoba is different: it does not come back through this credit.` },
    ],
    body: (h) => `
<h2>GST in the Northwest Territories: the rate on a service invoice</h2>
<p>The ${h.src('cra_place', 'place-of-supply page')} separates three kinds of service, and only one of them looks at the customer's address.</p>
${h.table(['Kind of service', 'What decides the rate', 'Example, from Yellowknife'], [
  ['Advisory, consulting, professional', 'The customer’s address obtained in the normal course of business', `A report for an Ontario client: ${h.r(on.rate)}`],
  ['In person, 90% or more with the customer present', 'The province where it is mainly performed', `Training delivered in Yellowknife: ${h.r(nt.rate)}`],
  ['Work on real property', 'Where the property is', `Repairs to a building in Hay River: ${h.r(nt.rate)}`],
], 'Three rules for services, as set out by the Canada Revenue Agency.', ['l', 'l', 'l'])}
<p>Other cases exist, such as services linked to goods, but these three cover most bills. Keep the client's address on file: it is the evidence for the rate you used.</p>
<h2>One ${h.c(fee)} fee, four possible results</h2>
<p>A consulting mandate billed from the territory carries a different federal tax according to the client's address. The table gives the GST or HST only.</p>
${h.table(['Client’s address', 'Rate', 'Tax', 'Invoice total'], [
  [K.prov('NT', 'en'), h.r(nt.rate), h.c(nt.tax), h.c(fee + nt.tax)],
  [K.prov('QC', 'en'), h.r(qc.rate), h.c(qc.tax), h.c(fee + qc.tax)],
  [K.prov('ON', 'en'), h.r(on.rate), h.c(on.tax), h.c(fee + on.tax)],
  [K.prov('NS', 'en'), h.r(ns.rate), h.c(ns.tax), h.c(fee + ns.tax)],
  [K.prov('NB', 'en'), h.r(nb.rate), h.c(nb.tax), h.c(fee + nb.tax)],
], 'The federal tax only. Provincial sales tax and QST follow each province’s own rules.', ['l', 'r', 'r', 'r'])}
${h.mini('lieu', { t: 'Bill a client elsewhere', p: ['pr', 'mt'], d: { de: 'NT', pr: 'ON', ty: 'service', mt: 5000 } })}
<h2>When you do not have to charge anything</h2>
<p>A consultant starting out need not register while taxable sales stay at or under ${h.m(small)} over four consecutive calendar quarters, under the ${h.src('cra_register', 'small supplier rules')}. A single quarter above that amount ends the status on the sale that crosses it. The ${h.a('petit-fournisseur', 'small supplier test')} applies them to your figures. Registering early can still be worthwhile if clients are registered themselves and your costs carry tax, since you can then recover it.</p>
<h2>What the invoice must show</h2>
<p>The ${h.src('rc4022', 'guide RC4022')} ties the required details to the amount, with steps at ${h.m(K.P.invoice.tier2)} and ${h.m(K.P.invoice.tier3)}. A registered client needs your registration number to support its credit, so check that it appears. The ${h.a('facture', 'invoice page')} lists the details for each level.</p>
<h2>Purchases: what comes back</h2>
<p>Bought here, a ${h.c(1050)} supply returns ${h.c(buyHere.itc)} once you are registered. Bought in Ontario for ${h.c(1130)}, it returns ${h.c(buy.itc)}, so paying the higher rate costs nothing in the end. For everyday prices, the ${h.a('gst', 'GST page')} sums up where the ${h.r(rate)} rate applies.</p>
<h2>Equipment and parts shipped north</h2>
<p>Goods follow a different rule from services: what counts is the province or territory of delivery, not the customer's address on file. A ${h.c(2500)} order of parts sent from an Ontario supplier to a Yellowknife shop carries ${h.c(parts.tax)} of GST. The same order delivered to a job site in Ontario carries ${h.c(partsON.tax)} of HST, even though the buyer is a Northwest Territories business. If you run projects in several provinces, match the rate on each supplier invoice to the place the goods actually went before you book the credit.</p>
<h2>The Quick Method for a small consulting firm</h2>
<p>Once registered, a firm can skip tracking the GST on most expenses. The ${h.src('rc4058', 'Quick Method')} remits ${h.r(qs)} of tax-included sales for services made here, or ${h.r(qg)} for a business buying goods to resell, and ${h.r(qsON)} on services supplied in Ontario. On ${h.m(60000)} of local fees with ${h.m(5000)} of taxable costs, that means ${h.c(qk.remit)} against ${h.c(qk.regular)} under the regular method. The ${h.a('methode-rapide', 'Quick Method calculator')} tests your own figures and shows whether you are eligible.</p>
`,
  },
  fr: {
    slug: 'calcul-tps-territoires-du-nord-ouest',
    nav: 'Territoires du Nord-Ouest', card: `La TPS à ${F.r(rate)}, sans taxe territoriale, et le taux qu’un entrepreneur ou un consultant facture hors du territoire.`,
    title: `TPS Territoires du Nord-Ouest ${Y} : ${F.r(rate)} et services`,
    description: `TPS Territoires du Nord-Ouest ${Y} : ${F.r(rate)} sans taxe territoriale. Ajoutez-la ou enlevez-la, et voyez ce qu’un consultant facture à ses clients ailleurs.`,
    h1: `La TPS aux Territoires du Nord-Ouest en ${Y} : ${F.r(rate)} sur les biens et les services`,
    intro: 'Dans les Territoires du Nord-Ouest, un prix ne porte que la TPS. Entrez un prix pour l’ajouter ou un total pour la retirer. La page explique aussi quel taux mettre sur une facture de service.',
    resume: `Les Territoires du Nord-Ouest n'appliquent en ${Y} que la taxe fédérale sur les produits et services, à ${F.r(rate)}. Le tableau de l'Agence du revenu du Canada n'indique aucune taxe de vente territoriale. Sur ${F.c(500)}, cela fait ${F.c(a500.tax)} de taxe et ${F.c(a500.total)} en tout, et une facture de ${F.c(1050)} contient ${F.c(back.pre)} avant taxes. Une bonne part du travail fait ici se facture d'une province à l'autre, par des ingénieurs, des consultants et des entrepreneurs : la règle qui compte est donc celle des services. En général, elle suit l'adresse du client obtenue dans le cours normal des activités. Un consultant de Yellowknife qui facture ${F.c(fee)} à un client ontarien perçoit ${F.c(on.tax)} de TVH, alors qu'une firme de Toronto qui facture un client de Yellowknife perçoit ${F.c(nt.tax)} de TPS. Les services en personne et le travail sur un immeuble suivent le lieu des travaux, et non l'adresse de la facture.`,
    faqs: [
      { q: 'Quelle est la taxe de vente à Yellowknife ?', a: `Elle est de ${F.r(rate)}, la TPS fédérale, comme partout aux Territoires du Nord-Ouest. Le tableau des taux de l'Agence du revenu du Canada n'indique aucune taxe de vente territoriale. Un achat de ${F.c(100)} coûte ${F.c(K.add(100, 'NT').total)}. L'épicerie de base est détaxée et ne paie rien, et les fournitures exonérées, comme la plupart des loyers résidentiels d'un mois ou plus, ne portent pas de TPS.` },
      { q: 'Quelle TPS facture un entrepreneur du Sud pour des travaux aux Territoires du Nord-Ouest ?', a: `Pour des travaux sur un immeuble, le taux suit la province ou le territoire où se trouve l'immeuble : un chantier à Yellowknife porte ${F.r(rate)}, même si l'entrepreneur est établi en Ontario. Pour des services de conseil ou professionnels, la règle générale regarde l'adresse du client. Un entrepreneur inscrit applique ces règles où que soit son bureau.` },
      { q: 'Une entreprise des Territoires du Nord-Ouest récupère-t-elle la TVH payée en Ontario ?', a: `Oui, en général. Une entreprise inscrite peut demander un crédit de taxe sur les intrants pour la TVH payée sur des achats liés à ses activités taxables : le taux plus élevé n'est donc pas un coût final. Un achat de ${F.c(1130)} en Ontario rend ${F.c(buy.itc)}. La taxe de vente provinciale payée en Colombie-Britannique, en Saskatchewan ou au Manitoba ne revient pas par ce crédit.` },
    ],
    body: (h) => `
<h2>TPS aux Territoires du Nord-Ouest : le taux d'une facture de service</h2>
<p>La ${h.src('cra_place', 'page du lieu de fourniture')} distingue trois sortes de services, et une seule regarde l'adresse du client.</p>
${h.table(['Sorte de service', 'Ce qui décide du taux', 'Exemple, depuis Yellowknife'], [
  ['Conseil, services professionnels', 'L’adresse du client obtenue dans le cours normal des activités', `Un rapport pour un client ontarien : ${h.r(on.rate)}`],
  ['En personne, à 90 % ou plus en présence du client', 'La province où il est surtout rendu', `Une formation donnée à Yellowknife : ${h.r(nt.rate)}`],
  ['Travail sur un immeuble', 'Le lieu de l’immeuble', `Des réparations à Hay River : ${h.r(nt.rate)}`],
], 'Trois règles pour les services, selon l’Agence du revenu du Canada.', ['l', 'l', 'l'])}
<p>Il existe d'autres cas, comme les services liés à des biens, mais ces trois-là couvrent la plupart des factures. Gardez l'adresse du client au dossier : elle prouve le taux utilisé.</p>
<h2>Des honoraires de ${h.c(fee)}, quatre résultats possibles</h2>
<p>Un mandat de conseil facturé depuis le territoire porte une taxe fédérale différente selon l'adresse du client. Le tableau donne la TPS ou la TVH seulement.</p>
${h.table(['Adresse du client', 'Taux', 'Taxe', 'Total de la facture'], [
  [K.prov('NT', 'fr'), h.r(nt.rate), h.c(nt.tax), h.c(fee + nt.tax)],
  [K.prov('QC', 'fr'), h.r(qc.rate), h.c(qc.tax), h.c(fee + qc.tax)],
  [K.prov('ON', 'fr'), h.r(on.rate), h.c(on.tax), h.c(fee + on.tax)],
  [K.prov('NS', 'fr'), h.r(ns.rate), h.c(ns.tax), h.c(fee + ns.tax)],
  [K.prov('NB', 'fr'), h.r(nb.rate), h.c(nb.tax), h.c(fee + nb.tax)],
], 'La taxe fédérale seulement. La taxe de vente provinciale et la TVQ suivent les règles de chaque province.', ['l', 'r', 'r', 'r'])}
${h.mini('lieu', { t: 'Facturez un client ailleurs', p: ['pr', 'mt'], d: { de: 'NT', pr: 'ON', ty: 'service', mt: 5000 } })}
<h2>Quand vous n'avez rien à facturer</h2>
<p>Un consultant qui débute n'a pas à s'inscrire tant que ses ventes taxables ne dépassent pas ${h.m(small)} sur quatre trimestres civils consécutifs, selon les ${h.src('cra_register', 'règles du petit fournisseur')}. Un seul trimestre au-dessus de ce montant met fin au statut à la vente qui le franchit. Le ${h.a('petit-fournisseur', 'critère du petit fournisseur')} les applique à vos chiffres. S'inscrire tôt peut quand même valoir la peine si vos clients sont inscrits et que vos coûts portent de la taxe, puisque vous pouvez alors la récupérer.</p>
<h2>Ce que la facture doit porter</h2>
<p>Le ${h.src('rc4022', 'guide RC4022')} lie les mentions au montant, avec des paliers à ${h.m(K.P.invoice.tier2)} et ${h.m(K.P.invoice.tier3)}. Un client inscrit a besoin de votre numéro d'inscription pour appuyer son crédit : vérifiez qu'il y figure. La ${h.a('facture', 'page sur la facture')} donne les mentions de chaque palier.</p>
<h2>Les achats : ce qui revient</h2>
<p>Acheté ici, un bien à ${h.c(1050)} rend ${h.c(buyHere.itc)} une fois inscrit. Acheté en Ontario à ${h.c(1130)}, il rend ${h.c(buy.itc)} : payer le taux plus élevé ne coûte donc rien au bout du compte. Pour les prix de tous les jours, la ${h.a('gst', 'page de la TPS')} résume où le taux de ${h.r(rate)} s'applique.</p>
<h2>Le matériel et les pièces expédiés au Nord</h2>
<p>Les biens obéissent à une autre règle que les services : ce qui compte est la province ou le territoire de livraison, et non l'adresse du client au dossier. Une commande de pièces de ${h.c(2500)} envoyée par un fournisseur ontarien à un atelier de Yellowknife porte ${h.c(parts.tax)} de TPS. La même commande livrée sur un chantier en Ontario porte ${h.c(partsON.tax)} de TVH, même si l'acheteur est une entreprise des Territoires du Nord-Ouest. Si vous menez des projets dans plusieurs provinces, comparez le taux de chaque facture de fournisseur au lieu où les biens sont vraiment allés, avant d'inscrire le crédit.</p>
<h2>La méthode rapide pour un petit cabinet de conseil</h2>
<p>Une fois inscrite, une entreprise peut se passer de suivre la TPS de la plupart de ses dépenses. La ${h.src('rc4058', 'méthode rapide')} verse ${h.r(qs)} des ventes de services faites ici, taxes comprises, ou ${h.r(qg)} pour une entreprise qui achète des biens à revendre, et ${h.r(qsON)} sur les services fournis en Ontario. Sur ${h.m(60000)} d'honoraires locaux avec ${h.m(5000)} de coûts taxables, cela fait ${h.c(qk.remit)} contre ${h.c(qk.regular)} à la méthode ordinaire. Le ${h.a('methode-rapide', 'calculateur de la méthode rapide')} teste vos propres chiffres et indique si vous y avez droit.</p>
`,
  },
});
