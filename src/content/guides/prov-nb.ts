import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const c = K.cur('NB'), rate = K.rate('NB'), old = K.rateAt('NB', 0), since = K.periods('NB')[1].from, lastOld = K.periodEnd('NB', 0) as string;
const a200 = K.add(200, 'NB'), back = K.remove(230, 'NB'), kid = K.add(100, 'NB', 'kids'), kidNS = K.add(100, 'NS', 'kids'), book = K.add(40, 'NB', 'book');
const groc = K.add(100, 'NB', 'grocery');
const toON = K.place('ON', 1000), toQC = K.place('QC', 1000), home = K.place('NB', 1000), toNS = K.place('NS', 1000);
const qs = K.quickRate('NB', 'NB', 'services').rate, qg = K.quickRate('NB', 'NB', 'goods').rate, qsON = K.quickRate('NB', 'ON', 'services').rate;

export default defineGuide({
  id: 'prov-nb', group: 'prov', order: 48, tool: 'taxe',
  toolArg: { pr: 'NB', mt: 100 },
  related: ['lieu', 'hst', 'cti', 'prov-ns', 'prov-qc'],
  sources: ['cra_rates', 'cra_place', 'gi063', 'gi065', 'rc4058'],
  en: {
    slug: 'new-brunswick-hst-calculator',
    nav: 'New Brunswick', card: `${E.r(rate)} HST, and which rate to charge across the Quebec and Nova Scotia borders.`,
    title: `HST New Brunswick ${Y}: ${E.r(rate)} Calculator, Add or Remove`,
    description: `HST New Brunswick ${Y}: add or remove ${E.r(rate)}, see what a sale to Quebec, Nova Scotia or Ontario carries, and which items pay only ${E.r(c.fed)}. No sign-up is needed.`,
    h1: `HST in New Brunswick in ${Y}: ${E.r(rate)}, and sales across the border`,
    intro: 'Enter a price or a receipt total for the HST, with its two parts. New Brunswick sits between Quebec and Nova Scotia, so the rate on a delivered order often is not the local one.',
    resume: `New Brunswick charges ${E.r(rate)} of Harmonized Sales Tax in ${Y}: ${E.r(c.fed)} federal and ${E.r(c.prov)} provincial, on one line of the bill. The rate went up from ${E.r(old)} on ${E.day(since)} and has not moved since. On ${E.c(200)} before tax, you pay ${E.c(a200.tax)} of HST and ${E.c(a200.total)} in all; a total of ${E.c(230)} comes from a price of ${E.c(back.pre)}. Because the province is at the highest rate in the country, its businesses often charge less than the local rate: goods shipped to a customer in Quebec carry ${E.r(toQC.rate)} of GST, those shipped to Ontario ${E.r(toON.rate)} of HST and those shipped to Nova Scotia ${E.r(toNS.rate)}. The rate follows the destination. Printed books get the provincial part back at the till, but children's clothing does not, unlike in Nova Scotia, Ontario and Prince Edward Island.`,
    faqs: [
      { q: 'What is the HST in New Brunswick?', a: `It is ${E.r(rate)} in ${Y}, with ${E.r(c.fed)} going to the federal government and ${E.r(c.prov)} to the province. The rate rose from ${E.r(old)} on ${E.day(since)}. There is no separate provincial sales tax. Basic groceries are zero-rated, and printed books normally pay only the federal part once the point-of-sale rebate is applied.` },
      { q: 'Does a New Brunswick business charge HST to a customer in Quebec?', a: `For goods delivered to Quebec, it charges ${E.r(toQC.rate)} of GST rather than ${E.r(rate)} of HST, because Quebec is not a participating province and the place of supply is the delivery province. Whether it must also collect Quebec Sales Tax depends on its situation with Revenu Québec. A service follows the customer address obtained in the normal course of business.` },
      { q: 'Is children’s clothing taxed in New Brunswick?', a: `Yes, at the full ${E.r(rate)}. The point-of-sale rebate on children's clothing and footwear exists in Ontario, Nova Scotia and Prince Edward Island, not in New Brunswick. On a ${E.c(100)} purchase, that means ${E.c(kid.tax)} of tax here against ${E.c(kidNS.tax)} in Nova Scotia.` },
    ],
    body: (h) => `
<h2>New Brunswick HST: the rate depends on where the sale goes</h2>
<p>A store in Moncton charges ${h.r(rate)} at its own counter. Once it ships, the ${h.src('cra_place', 'place-of-supply rules')} take over: for goods, the place of supply is the province of delivery. A firm near either border meets this every week.</p>
${h.table(['Delivered to', 'Tax charged', `On ${h.c(1000)}`], [
  [K.prov('NB', 'en'), `HST ${h.r(home.rate)}`, h.c(home.tax)],
  [K.prov('NS', 'en'), `HST ${h.r(toNS.rate)}`, h.c(toNS.tax)],
  [K.prov('ON', 'en'), `HST ${h.r(toON.rate)}`, h.c(toON.tax)],
  [K.prov('QC', 'en'), `GST ${h.r(toQC.rate)}`, h.c(toQC.tax)],
], 'Federal tax on goods shipped from New Brunswick. Provincial taxes in non-participating provinces are separate.', ['l', 'l', 'r'])}
<p>The same applies the other way. A Montreal shop delivering to Fredericton charges ${h.r(rate)} once it is registered for GST/HST, not the rate it uses at home. The ${h.a('lieu', 'place-of-supply calculator')} works through goods, services, in-person work and real property.</p>
<p>Services work differently. A Moncton designer billing a client whose address, obtained in the normal course of business, is in Montreal charges ${h.r(toQC.rate)} of GST on ${h.c(1000)}, or ${h.c(toQC.tax)}, and a client in Halifax pays ${h.r(toNS.rate)}, or ${h.c(toNS.tax)}. Work on a building follows the province where the building stands, so a Fredericton firm repairing a roof in Quebec uses the federal rate there and not its home rate. Registering with Revenu Québec for its own tax is a separate question.</p>
${h.mini('lieu', { t: 'Your sale from New Brunswick', p: ['pr', 'mt'], d: { de: 'NB', pr: 'QC', mt: 1000 } })}
<h2>What the ${h.day(since)} increase means for old paperwork</h2>
<p>The ${h.src('cra_rates', 'Canada Revenue Agency table')} shows ${h.r(old)} until ${h.day(lastOld)}, then ${h.r(rate)}. It matters only if you are rebuilding figures from that time: a lease, a dispute, an old invoice. Choose the earlier period in the calculator and it divides or multiplies at the right rate.</p>
<h2>The items that escape the full rate</h2>
<p>Basic groceries are zero-rated, so a ${h.c(100)} shop of milk, bread and vegetables adds ${h.c(groc.tax)}. Printed books get the provincial part back at the till, as in ${h.src('gi065', 'Info Sheet GI-065')}, so a ${h.c(40)} book costs ${h.c(book.total)}. That sheet dates from 2014, when the provincial part was ${h.r(K.periods('NB')[0].prov)}: the rebate equals the provincial part, now ${h.r(c.prov)}.</p>
<p>Parents often assume the same applies to children's clothes. It does not: ${h.src('gi063', 'Info Sheet GI-063')} names Ontario, Nova Scotia and Prince Edward Island only. A ${h.c(100)} winter coat for a child costs ${h.c(kid.total)} in Saint John and ${h.c(kidNS.total)} delivered to Halifax, if the rebate is applied there.</p>
<h2>For a business in the province</h2>
<p>All the HST paid on business expenses, federal and provincial, can come back as an ${h.a('cti', 'input tax credit')} once registered, as long as it relates to taxable activities. That makes the local rate far less of a cost than it looks. A service firm using the ${h.a('methode-rapide', 'Quick Method')} remits ${h.r(qs)} of tax-included sales made here (${h.r(qg)} for resale), and ${h.r(qsON)} on services supplied in Ontario, which is why the ${h.src('rc4058', 'guide RC4058')} tables have a row per rate.</p>
`,
  },
  fr: {
    slug: 'calcul-tvh-nouveau-brunswick',
    nav: 'Nouveau-Brunswick', card: `La TVH à ${F.r(rate)}, et le taux à facturer de l’autre côté des frontières du Québec et de la Nouvelle-Écosse.`,
    title: `TVH Nouveau-Brunswick ${Y} : calcul à ${F.r(rate)}, dans les 2 sens`,
    description: `TVH Nouveau-Brunswick ${Y} : ajoutez ou enlevez ${F.r(rate)}, voyez ce que porte une vente au Québec ou en Nouvelle-Écosse, et les articles à ${F.r(c.fed)}. Sans inscription.`,
    h1: `La TVH au Nouveau-Brunswick en ${Y} : ${F.r(rate)}, et les ventes hors province`,
    intro: 'Entrez un prix ou le total d’un reçu pour obtenir la TVH et ses deux parts. Le Nouveau-Brunswick est entre le Québec et la Nouvelle-Écosse : le taux d’une commande livrée n’est souvent pas le taux local.',
    resume: `Le Nouveau-Brunswick applique une taxe de vente harmonisée de ${F.r(rate)} en ${Y} : ${F.r(c.fed)} au fédéral et ${F.r(c.prov)} à la province, sur une seule ligne de la facture. Le taux est passé de ${F.r(old)} à ce niveau le ${F.day(since)} et n'a pas bougé depuis. Sur ${F.c(200)} avant taxes, vous payez ${F.c(a200.tax)} de TVH et ${F.c(a200.total)} en tout ; un total de ${F.c(230)} vient d'un prix de ${F.c(back.pre)}. Comme la province applique le taux le plus élevé au pays, ses entreprises facturent souvent moins que le taux local : un bien livré à un client du Québec porte ${F.r(toQC.rate)} de TPS, un bien livré en Ontario ${F.r(toON.rate)} de TVH, et un bien livré en Nouvelle-Écosse ${F.r(toNS.rate)}. Le taux suit la destination. Les livres imprimés récupèrent la part provinciale à la caisse, mais pas les vêtements d'enfants, contrairement à la Nouvelle-Écosse, à l'Ontario et à l'Île-du-Prince-Édouard.`,
    faqs: [
      { q: 'Quelle est la TVH au Nouveau-Brunswick ?', a: `Elle est de ${F.r(rate)} en ${Y}, dont ${F.r(c.fed)} pour le gouvernement fédéral et ${F.r(c.prov)} pour la province. Le taux a augmenté depuis ${F.r(old)} le ${F.day(since)}. Il n'y a pas de taxe de vente provinciale distincte. L'épicerie de base est détaxée, et les livres imprimés ne paient normalement que la part fédérale une fois le remboursement au point de vente appliqué.` },
      { q: 'Une entreprise du Nouveau-Brunswick facture-t-elle la TVH à un client du Québec ?', a: `Pour un bien livré au Québec, elle facture ${F.r(toQC.rate)} de TPS plutôt que ${F.r(rate)} de TVH, car le Québec n'est pas une province participante et le lieu de fourniture est la province de livraison. La perception de la TVQ dépend de sa situation auprès de Revenu Québec. Un service suit l'adresse du client obtenue dans le cours normal des activités.` },
      { q: 'Les vêtements d’enfants sont-ils taxés au Nouveau-Brunswick ?', a: `Oui, au plein taux de ${F.r(rate)}. Le remboursement au point de vente sur les vêtements et chaussures d'enfants existe en Ontario, en Nouvelle-Écosse et à l'Île-du-Prince-Édouard, mais pas au Nouveau-Brunswick. Sur un achat de ${F.c(100)}, cela fait ${F.c(kid.tax)} de taxe ici contre ${F.c(kidNS.tax)} en Nouvelle-Écosse.` },
    ],
    body: (h) => `
<h2>TVH au Nouveau-Brunswick : le taux dépend de la destination</h2>
<p>Un commerce de Moncton facture ${h.r(rate)} à son propre comptoir. Dès qu'il expédie, les ${h.src('cra_place', 'règles du lieu de fourniture')} prennent le relais : pour un bien, le lieu de fourniture est la province de livraison. Une entreprise près de l'une ou l'autre frontière rencontre le cas chaque semaine.</p>
${h.table(['Livré à', 'Taxe facturée', `Sur ${h.c(1000)}`], [
  [K.prov('NB', 'fr'), `TVH ${h.r(home.rate)}`, h.c(home.tax)],
  [K.prov('NS', 'fr'), `TVH ${h.r(toNS.rate)}`, h.c(toNS.tax)],
  [K.prov('ON', 'fr'), `TVH ${h.r(toON.rate)}`, h.c(toON.tax)],
  [K.prov('QC', 'fr'), `TPS ${h.r(toQC.rate)}`, h.c(toQC.tax)],
], 'Taxe fédérale sur des biens expédiés du Nouveau-Brunswick. Les taxes provinciales des provinces non participantes sont à part.', ['l', 'l', 'r'])}
<p>L'inverse est vrai aussi. Une boutique de Montréal qui livre à Fredericton facture ${h.r(rate)}, une fois inscrite à la TPS/TVH, et non le taux qu'elle applique chez elle. Le ${h.a('lieu', 'calculateur du lieu de fourniture')} passe en revue les biens, les services, le travail en personne et les immeubles.</p>
<p>Les services suivent une autre logique. Un studio de design de Moncton qui facture un client dont l'adresse, obtenue dans le cours normal des activités, est à Montréal perçoit ${h.r(toQC.rate)} de TPS sur ${h.c(1000)}, soit ${h.c(toQC.tax)}, et un client de Halifax paie ${h.r(toNS.rate)}, soit ${h.c(toNS.tax)}. Un travail sur un immeuble suit la province où il se trouve : une entreprise de Fredericton qui répare un toit au Québec applique le taux fédéral de là-bas, et non son taux local. L'inscription auprès de Revenu Québec pour sa propre taxe est une question distincte.</p>
${h.mini('lieu', { t: 'Votre vente depuis le Nouveau-Brunswick', p: ['pr', 'mt'], d: { de: 'NB', pr: 'QC', mt: 1000 } })}
<h2>La hausse du ${h.day(since)} et les anciens documents</h2>
<p>Le ${h.src('cra_rates', 'tableau de l’Agence du revenu du Canada')} indique ${h.r(old)} jusqu'au ${h.day(lastOld)}, puis ${h.r(rate)}. Cela ne compte que pour reconstituer des chiffres de cette époque : un bail, un litige, une vieille facture. Choisissez la période antérieure dans le calculateur et il divise ou multiplie au bon taux.</p>
<h2>Les articles qui échappent au plein taux</h2>
<p>L'épicerie de base est détaxée : ${h.c(100)} de lait, de pain et de légumes ajoutent ${h.c(groc.tax)}. Les livres imprimés récupèrent la part provinciale à la caisse, selon l'${h.src('gi065', 'info-fiche GI-065')} : un livre à ${h.c(40)} coûte ${h.c(book.total)}. Cette fiche date de 2014, quand la part provinciale était de ${h.r(K.periods('NB')[0].prov)} ; le remboursement équivaut à la part provinciale, aujourd'hui de ${h.r(c.prov)}.</p>
<p>Les parents supposent souvent qu'il en va de même pour les vêtements d'enfants. Ce n'est pas le cas : l'${h.src('gi063', 'info-fiche GI-063')} ne nomme que l'Ontario, la Nouvelle-Écosse et l'Île-du-Prince-Édouard. Un manteau d'enfant à ${h.c(100)} coûte ${h.c(kid.total)} à Saint-Jean et ${h.c(kidNS.total)} livré à Halifax, si le remboursement y est appliqué.</p>
<h2>Pour une entreprise de la province</h2>
<p>Toute la TVH payée sur les dépenses d'entreprise, fédérale et provinciale, peut revenir sous forme de ${h.a('cti', 'crédit de taxe sur les intrants')} une fois inscrit, si elle se rattache aux activités taxables. Le taux local pèse donc bien moins qu'il n'y paraît. Une entreprise de services à la ${h.a('methode-rapide', 'méthode rapide')} verse ${h.r(qs)} des ventes faites ici, taxes comprises (${h.r(qg)} pour la revente), et ${h.r(qsON)} sur les services fournis en Ontario, d'où les lignes par taux dans le ${h.src('rc4058', 'guide RC4058')}.</p>
`,
  },
});
