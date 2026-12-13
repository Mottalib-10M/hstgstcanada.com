import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const on = K.rate('ON'), ns = K.rate('NS'), nb = K.rate('NB'), gst = K.cur('AB').fed;
const toON = K.place('ON', 1000), toMB = K.place('MB', 1000), toQC = K.place('QC', 1000), toAB = K.place('AB', 1000), toNS = K.place('NS', 1000);
const assess = K.P.selfAssessMonthly;

export default defineGuide({
  id: 'lieu', group: 'biz', order: 11, tool: 'lieu',
  toolArg: { de: 'AB', pr: 'ON', mt: 1000 },
  related: ['petit-fournisseur', 'facture', 'cti', 'prov-on', 'prov-qc'],
  sources: ['cra_place', 'cra_rates', 'cra_digital'],
  en: {
    slug: 'gst-hst-place-of-supply',
    nav: 'Out-of-province sales', card: `Which rate to charge a customer in another province: the destination decides, from ${E.r(gst)} to ${E.r(nb)}.`,
    title: `Place of Supply GST/HST ${Y}: Rate for Out-of-Province Sales`,
    description: `Place of supply GST/HST ${Y}: the rate to charge a customer in another province, for goods, services, in-person work and real property, from ${E.r(gst)} to ${E.r(nb)}.`,
    h1: `GST/HST place of supply in ${Y}: which rate to charge another province`,
    intro: 'The GST/HST place of supply decides which rate you charge. Pick your province, your customer’s and what you sell: the calculator gives the rate and the rule behind it.',
    resume: `A registered business does not charge the rate of its own province. It charges the rate of the place of supply, which for most sales means where the customer or the goods end up. An Alberta company that ships ${E.c(1000)} of goods to Toronto charges ${E.r(on)} HST, so ${E.c(toON.tax)}, and the same shipment to Halifax carries ${E.r(ns)}, so ${E.c(toNS.tax)}. Sent to Calgary, Winnipeg or Montreal, it carries ${E.r(gst)} GST, so ${E.c(toAB.tax)}. Goods follow the delivery province. Services generally follow the customer address you obtain in the normal course of business. In-person services follow the province where they are mainly performed, and real property follows its location. Provincial sales taxes in British Columbia, Saskatchewan, Manitoba and Quebec are separate systems with their own registration rules, which the calculator flags without assuming you are registered there.`,
    faqs: [
      { q: 'What tax do I charge a customer in another province?', a: `Charge the rate of the place of supply, not your home rate. For goods that is the delivery province, and for most services it is the province of the customer's address. A business in Ontario selling to Alberta charges ${E.r(gst)} GST, and a business in Alberta selling to Ontario charges ${E.r(on)} HST. You must be registered for GST/HST for this to apply.` },
      { q: 'Do I charge HST or GST when shipping from British Columbia to Ontario?', a: `HST, at ${E.r(on)}. The Canada Revenue Agency uses this very case: a store in British Columbia delivering a mattress to a customer in Ontario charges Ontario's rate, because the place of supply is Ontario. On ${E.c(1000)}, that is ${E.c(toON.tax)}. British Columbia's own PST is a separate question, decided by that province's rules.` },
      { q: 'Which province applies when a client has no address on file?', a: `Then the general rule for services looks at where the work is done. If the Canadian part is not performed primarily in participating provinces, GST applies. Otherwise the participating province with the largest share of the work applies, and an equal split takes the highest HST rate. Obtaining the address in the normal course of business avoids that analysis.` },
      { q: 'Does a customer pay tax if an out-of-province seller charged too little?', a: `Possibly. Some purchasers must self-assess the provincial part of HST on goods, services or intangible property acquired elsewhere and used in a participating province with a higher rate. The agency sets a ${E.m(assess)} monthly threshold for this, and registered businesses that use the purchase at least 90% in commercial activities are generally out of the rule.` },
    ],
    body: (h) => `
<h2>GST/HST place of supply: the seller's province does not set the rate</h2>
<p>This is the point most invoices get wrong. Canada has three levels of federal tax on the same sale: ${h.r(gst)} in non-participating provinces and territories, and the HST rates of ${h.r(on)}, ${h.r(ns)} or ${h.r(nb)} in participating ones. The ${h.src('cra_place', 'place-of-supply rules')} say which applies, and they turn on where the sale ends up.</p>
${h.table(['Customer or delivery in', 'Federal tax to charge', `On ${h.c(1000)}`, 'Separate provincial tax'], [
  [K.prov('ON', 'en'), `${h.r(on)} HST`, h.c(toON.tax), 'None'],
  [K.prov('NS', 'en'), `${h.r(ns)} HST`, h.c(toNS.tax), 'None'],
  [K.prov('MB', 'en'), `${h.r(gst)} GST`, h.c(toMB.tax), `RST ${h.r(K.cur('MB').prov)}, under Manitoba's rules`],
  [K.prov('QC', 'en'), `${h.r(gst)} GST`, h.c(toQC.tax), `QST ${h.r(K.cur('QC').prov)}, under Quebec's rules`],
  [K.prov('AB', 'en'), `${h.r(gst)} GST`, h.c(toAB.tax), 'None'],
], 'The same sale from any registered Canadian business.', ['l', 'l', 'r', 'l'])}
<h2>Goods</h2>
<p>When the supplier delivers goods or makes them available, the place of supply is the province of delivery. Mailed or couriered goods take the province they are sent to, and goods shipped to a destination named in the contract take that destination. Leases of three months or less follow the same logic. Longer leases treat each interval as a separate supply, taxed where the goods ordinarily sit at that time: a photocopier leased to a New Brunswick firm and moved to Manitoba in the fourth interval pays New Brunswick's HST for three intervals and then GST.</p>
<h2>Services</h2>
<p>The general rule takes the province of the customer's address, when you obtain it in the normal course of business. With several addresses, use the one most closely connected with the supply. A consultant in Calgary who bills a client in Moncton charges ${h.r(nb)} HST. Personal services work differently: a haircut, a massage or any service performed 90% or more in the customer's presence follows the province where it is mainly performed. Advisory, consulting and professional services generally stay under the general rule.</p>
${h.mini('lieu', { t: 'A consultant billing a client in another province', p: ['pr', 'mt'], d: { de: 'AB', pr: 'NB', ty: 'service', mt: 2500 } })}
<h2>Real property and work on it</h2>
<p>A sale of real property is taxed where the property is. Work on real property across a border uses the largest proportion measured by physical size, not value. In the agency's example, a landscaping contract covering land split 40% in Alberta, 35% in Prince Edward Island and 25% in Ontario takes Prince Edward Island's HST rate, because the participating provinces hold the majority and Prince Edward Island holds the largest share among them.</p>
<h2>Digital and other intangible property</h2>
<p>Licences and similar intangible property have their own order of tests, set out on the same page, with simpler rules for sales of ${h.m(300)} or less. They look at the customer's address when you obtain it in the normal course of business and at where the property can be used, and in some cases they lead to the highest HST rate. Check the page before invoicing a large licence. Since July 1, 2021, non-resident vendors and digital platforms that sell to Canadian consumers have a ${h.src('cra_digital', 'separate simplified regime')}.</p>
<h2>After you have the rate</h2>
<p>Put it on the invoice with your registration number (${h.a('facture', 'what the invoice must show')}). A buyer registered for GST/HST recovers it as an ${h.a('cti', 'input tax credit')}, whatever the rate. If your sales are small, check first whether you need to charge at all with the ${h.a('petit-fournisseur', 'small supplier test')}.</p>
`,
  },
  fr: {
    slug: 'lieu-de-fourniture-tps-tvh',
    nav: 'Ventes hors province', card: `Quel taux facturer à un client d’une autre province : la destination décide, de ${F.r(gst)} à ${F.r(nb)}.`,
    title: `Lieu de fourniture TPS/TVH ${Y} : taux hors province`,
    description: `Lieu de fourniture TPS/TVH ${Y} : le taux à facturer à un client d'une autre province, pour un bien, un service, en personne ou un immeuble, de ${F.r(gst)} à ${F.r(nb)}.`,
    h1: `Le lieu de fourniture TPS/TVH en ${Y} : quel taux facturer hors province`,
    intro: 'Le lieu de fourniture décide du taux de TPS/TVH à facturer. Choisissez votre province, celle du client et ce que vous vendez : le calculateur donne le taux et la règle.',
    resume: `Une entreprise inscrite ne facture pas le taux de sa propre province. Elle facture celui du lieu de fourniture, c'est-à-dire, pour la plupart des ventes, là où aboutissent le client ou les biens. Une société albertaine qui expédie ${F.c(1000)} de marchandises à Toronto facture ${F.r(on)} de TVH, soit ${F.c(toON.tax)}, et le même envoi à Halifax porte ${F.r(ns)}, soit ${F.c(toNS.tax)}. Envoyé à Calgary, à Winnipeg ou à Montréal, il porte ${F.r(gst)} de TPS, soit ${F.c(toAB.tax)}. Un bien suit la province de livraison. Un service suit en général l'adresse du client obtenue dans le cours normal des activités. Un service en personne suit la province où il est surtout rendu, et un immeuble suit son emplacement. Les taxes provinciales de la Colombie-Britannique, de la Saskatchewan, du Manitoba et du Québec sont des régimes distincts, avec leurs propres règles d'inscription : le calculateur les signale sans supposer que vous y êtes inscrit.`,
    faqs: [
      { q: 'Je vends dans une autre province : quel taux appliquer ?', a: `Facturez le taux du lieu de fourniture, pas celui de chez vous. Pour un bien, c'est la province de livraison ; pour la plupart des services, celle de l'adresse du client. Une entreprise de l'Ontario qui vend en Alberta facture ${F.r(gst)} de TPS, et une entreprise de l'Alberta qui vend en Ontario facture ${F.r(on)} de TVH. Cela suppose d'être inscrit à la TPS/TVH.` },
      { q: 'TVH ou TPS pour un envoi de la Colombie-Britannique vers l’Ontario ?', a: `La TVH, à ${F.r(on)}. L'Agence du revenu du Canada prend ce cas même : un commerce de la Colombie-Britannique qui livre un matelas à un client de l'Ontario facture le taux de l'Ontario, car le lieu de fourniture est l'Ontario. Sur ${F.c(1000)}, cela fait ${F.c(toON.tax)}. La TVP britanno-colombienne est une autre question, réglée par cette province.` },
      { q: 'Quelle province retenir si le client n’a pas d’adresse au dossier ?', a: `La règle générale des services regarde alors où le travail se fait. Si la partie canadienne n'est pas rendue surtout dans des provinces participantes, la TPS s'applique. Sinon, c'est la province participante où se fait la plus grande part du travail ; à parts égales, le taux de TVH le plus élevé. Obtenir l'adresse dans le cours normal des activités évite cette analyse.` },
      { q: 'L’acheteur doit-il payer si le vendeur hors province a trop peu facturé ?', a: `C'est possible. Certains acheteurs doivent autocotiser la part provinciale de la TVH sur des biens, services ou biens incorporels acquis ailleurs et utilisés dans une province participante à taux plus élevé. L'agence prévoit un seuil mensuel de ${F.m(assess)}, et les inscrits qui utilisent l'achat à 90 % au moins dans leurs activités commerciales échappent en général à cette règle.` },
    ],
    body: (h) => `
<h2>Lieu de fourniture et TPS/TVH : la province du vendeur ne fixe pas le taux</h2>
<p>C'est l'erreur la plus courante sur les factures. Le Canada connaît plusieurs niveaux de taxe fédérale sur une même vente : ${h.r(gst)} dans les provinces et territoires non participants, et les taux de TVH de ${h.r(on)}, ${h.r(ns)} ou ${h.r(nb)} dans les provinces participantes. Les ${h.src('cra_place', 'règles du lieu de fourniture')} disent lequel s'applique, et tout dépend de l'endroit où la vente aboutit.</p>
${h.table(['Client ou livraison', 'Taxe fédérale à facturer', `Sur ${h.c(1000)}`, 'Taxe provinciale distincte'], [
  [K.prov('ON', 'fr'), `${h.r(on)} de TVH`, h.c(toON.tax), 'Aucune'],
  [K.prov('NS', 'fr'), `${h.r(ns)} de TVH`, h.c(toNS.tax), 'Aucune'],
  [K.prov('MB', 'fr'), `${h.r(gst)} de TPS`, h.c(toMB.tax), `TVD ${h.r(K.cur('MB').prov)}, selon les règles du Manitoba`],
  [K.prov('QC', 'fr'), `${h.r(gst)} de TPS`, h.c(toQC.tax), `TVQ ${h.r(K.cur('QC').prov)}, selon les règles du Québec`],
  [K.prov('AB', 'fr'), `${h.r(gst)} de TPS`, h.c(toAB.tax), 'Aucune'],
], 'La même vente, par n’importe quelle entreprise canadienne inscrite.', ['l', 'l', 'r', 'l'])}
<h2>Les biens</h2>
<p>Quand le fournisseur livre le bien ou le met à disposition, le lieu de fourniture est la province de livraison. Un bien posté ou confié à un messager prend la province d'envoi, et un bien expédié à une destination prévue au contrat prend cette destination. Les locations de trois mois ou moins suivent la même logique. Les locations plus longues traitent chaque période comme une fourniture distincte, taxée là où le bien se trouve habituellement à ce moment : un photocopieur loué à une société du Nouveau-Brunswick et déplacé au Manitoba à la quatrième période paie la TVH du Nouveau-Brunswick pendant trois périodes, puis la TPS.</p>
<h2>Les services</h2>
<p>La règle générale retient la province de l'adresse du client, quand vous l'obtenez dans le cours normal de vos activités. S'il y a plusieurs adresses, on prend celle qui a le lien le plus étroit avec la fourniture. Un consultant de Calgary qui facture un client de Moncton applique ${h.r(nb)} de TVH. Les services personnels font exception : une coupe de cheveux, un massage ou tout service rendu à 90 % ou plus en présence du client suit la province où il est surtout rendu. Les services de conseil et les services professionnels restent en général sous la règle générale.</p>
${h.mini('lieu', { t: 'Un consultant qui facture un client d’une autre province', p: ['pr', 'mt'], d: { de: 'AB', pr: 'NB', ty: 'service', mt: 2500 } })}
<h2>Les immeubles et les travaux sur un immeuble</h2>
<p>La vente d'un immeuble est taxée là où il se trouve. Un travail sur un terrain à cheval sur une frontière retient la plus grande proportion, mesurée selon la taille physique et non la valeur. Dans l'exemple de l'agence, un contrat d'aménagement paysager sur un terrain réparti à 40 % en Alberta, 35 % à l'Île-du-Prince-Édouard et 25 % en Ontario prend le taux de TVH de l'Île-du-Prince-Édouard : les provinces participantes détiennent la majorité, et cette île la plus grande part parmi elles.</p>
<h2>Les biens numériques et incorporels</h2>
<p>Les licences et biens semblables ont leur propre suite de critères, sur la même page, avec des règles plus simples pour les ventes de ${h.m(300)} ou moins. Ils regardent l'adresse du client quand vous l'obtenez dans le cours normal de vos activités et l'endroit où le bien peut servir, et mènent parfois au taux de TVH le plus élevé. Lisez la page avant de facturer une licence importante. Depuis le 1er juillet 2021, les vendeurs non résidents et les plateformes numériques qui vendent à des consommateurs canadiens relèvent d'un ${h.src('cra_digital', 'régime simplifié distinct')}.</p>
<h2>Une fois le taux trouvé</h2>
<p>Portez-le sur la facture avec votre numéro d'inscription (${h.a('facture', 'ce que la facture doit indiquer')}). Un acheteur inscrit à la TPS/TVH le récupère sous forme de ${h.a('cti', 'crédit de taxe sur les intrants')}, quel que soit le taux. Si vos ventes sont faibles, vérifiez d'abord s'il faut facturer quoi que ce soit avec le ${h.a('petit-fournisseur', 'critère du petit fournisseur')}.</p>
`,
  },
});
