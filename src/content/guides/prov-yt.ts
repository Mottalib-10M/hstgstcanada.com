import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const c = K.cur('YT'), rate = K.rate('YT');
const a1000 = K.add(1000, 'YT'), back = K.remove(525, 'YT');
const order = 800, hereTax = K.place('YT', order), onTax = K.place('ON', order), nsTax = K.place('NS', order), ship = K.place('YT', order);
const inON = K.add(order, 'ON');

export default defineGuide({
  id: 'prov-yt', group: 'prov', order: 51, tool: 'taxe',
  toolArg: { pr: 'YT', mt: 100 },
  related: ['gst', 'lieu', 'inverse', 'prov-nt', 'prov-bc'],
  sources: ['cra_rates', 'cra_place', 'cra_type'],
  en: {
    slug: 'yukon-gst-calculator',
    nav: 'Yukon', card: `${E.r(rate)} GST and no territorial sales tax, including on orders shipped north. How to check the checkout.`,
    title: `GST Yukon ${Y}: ${E.r(rate)} Calculator, Orders From the South`,
    description: `GST Yukon ${Y}: add or remove ${E.r(rate)} on any amount, with no territorial sales tax on top, and check that an order shipped from the South was charged the right rate.`,
    h1: `GST in Yukon in ${Y}: ${E.r(rate)} and orders shipped north`,
    intro: 'In Yukon, you pay only the GST. Enter a price to add it or a total to take it out. The page also shows what a southern store should charge when it delivers to you.',
    resume: `Yukon has one sales tax in ${Y}: the federal Goods and Services Tax of ${E.r(rate)}. The Canada Revenue Agency's table shows no territorial sales tax alongside it. On ${E.c(1000)}, the tax is ${E.c(a1000.tax)} and the total ${E.c(a1000.total)}; a total of ${E.c(525)} holds a price of ${E.c(back.pre)}. The point worth checking is online shopping. For goods, the place of supply is the province or territory of delivery, wherever the seller sits. An ${E.c(order)} order sent to Whitehorse from Ontario should carry ${E.c(hereTax.tax)} of GST, not the ${E.c(onTax.tax)} of HST an Ontario address would pay. A checkout that shows the higher tax probably has the wrong destination. Goods you collect in person in another province are different: there, the tax of that province applies.`,
    faqs: [
      { q: 'Is there PST in Yukon?', a: `No. The Canada Revenue Agency's rates table shows ${E.r(rate)} of GST and 0% of provincial sales tax for Yukon, so a regular purchase carries ${E.r(rate)} in total. On ${E.c(200)}, that is ${E.c(K.add(200, 'YT').tax)}. Basic groceries are zero-rated, so they pay nothing, and some services such as most residential rentals of a month or longer are exempt.` },
      { q: 'Why did an online store charge me HST on a delivery to Whitehorse?', a: `It probably used the seller's province or a wrong address. For goods shipped by mail or courier, the place of supply is where they are sent, so a registered seller delivering to Yukon should charge ${E.r(rate)}. Check the shipping address on the order, then ask the seller to correct the tax. The store is the one that issues the corrected invoice.` },
      { q: 'What tax do I pay when I buy something in person in Toronto and bring it to Yukon?', a: `You pay the tax of the place where the goods are delivered to you, which is Ontario here: ${E.r(K.rate('ON'))} of HST on regular goods. On ${E.c(order)}, that is ${E.c(inON.tax)}. Having the store ship the same goods to Whitehorse instead brings the tax to ${E.c(ship.tax)}, since the place of supply is then Yukon. Bringing them home yourself does not change the receipt.` },
    ],
    body: (h) => `
<h2>GST in Yukon: what a southern store should charge</h2>
<p>The rule comes from the ${h.src('cra_place', 'place-of-supply page')} of the Canada Revenue Agency: when goods are mailed or couriered, the place of supply is the province or territory they are sent to. So the location of the warehouse is irrelevant. A registered seller applies the destination's rate.</p>
${h.table(['If the same order went to', 'Rate', `Tax on ${h.c(order)}`], [
  ['Whitehorse', h.r(hereTax.rate), h.c(hereTax.tax)],
  ['Toronto', h.r(onTax.rate), h.c(onTax.tax)],
  ['Halifax', h.r(nsTax.rate), h.c(nsTax.tax)],
], 'The federal or harmonized tax a registered seller charges by destination.', ['l', 'r', 'r'])}
<p>When a checkout quotes the wrong figure, look first at the address. Some carts may work out the tax before a shipping address is entered, so a figure seen early is not final. Compare the result with the ${h.a('lieu', 'place-of-supply calculator')} and ask the seller to correct it before you pay; afterward, the correction goes through the same seller.</p>
${h.mini('lieu', { t: 'What should this order carry?', p: ['de', 'mt'], d: { de: 'ON', pr: 'YT', ty: 'goods', mt: 800 } })}
<h2>Collecting in person is a different case</h2>
<p>Goods handed over at the counter are delivered there. A purchase made during a trip to Toronto therefore pays Ontario's HST, ${h.c(inON.tax)} on ${h.c(order)}, and bringing it home does not change the receipt. The saving appears only when the seller delivers to Yukon: the same goods shipped to Whitehorse carry ${h.c(ship.tax)}. In British Columbia, Saskatchewan, Manitoba and Quebec the federal part is the same ${h.r(rate)} either way, and the provincial tax has rules of its own, set by each province.</p>
<h2>When the tax is ${h.r(0)}, or does not apply</h2>
<p>The ${h.src('cra_type', 'type of supply')} matters as much as the place. Zero-rated supplies carry no tax anywhere in Canada: basic groceries such as milk, bread and vegetables, prescription drugs and certain medical devices. Soft drinks, candy and chips are taxable. Exempt supplies, such as residential rent of a month or longer, most medical and dental services and child care, also carry none, although the provider recovers no tax on its costs. The ${h.a('articles', 'item page')} goes through more cases.</p>
<h2>Reading a Yukon receipt</h2>
<p>With a single rate, the sums are short. Divide the total by 1.05 to get the price: ${h.c(525)} is ${h.c(back.pre)} and ${h.c(back.tax)} of tax. If the tax on a receipt from a Yukon shop is more than one twenty-first of the total, something other than GST has been added, or a rate from elsewhere was used. The ${h.a('inverse', 'reverse calculator')} works the same way for receipts from other provinces, and the ${h.a('gst', 'GST page')} explains where this rate applies across the country.</p>
<h2>If you sell from Yukon</h2>
<p>Your own location does not protect you from higher rates. Once registered, a Whitehorse firm shipping to Ontario charges ${h.r(onTax.rate)}, because the same destination rule applies. A business below the ${h.a('petit-fournisseur', 'small supplier threshold')} of ${h.m(K.P.smallSupplier.general)} over four quarters does not have to register or charge any of this.</p>
`,
  },
  fr: {
    slug: 'calcul-tps-yukon',
    nav: 'Yukon', card: `La TPS à ${F.r(rate)} sans taxe territoriale, y compris sur les commandes livrées au Nord. Comment vérifier le panier.`,
    title: `TPS Yukon ${Y} : calcul à ${F.r(rate)}, commandes en ligne aussi`,
    description: `TPS Yukon ${Y} : ajoutez ou enlevez ${F.r(rate)} sur tout montant, sans taxe territoriale en plus, et vérifiez qu’une commande venue du Sud porte le bon taux. Gratuit.`,
    h1: `La TPS au Yukon en ${Y} : ${F.r(rate)} et les commandes livrées au Nord`,
    intro: 'Au Yukon, on ne paie que la TPS. Entrez un prix pour l’ajouter ou un total pour la retirer. La page montre aussi ce qu’un commerce du Sud doit facturer quand il vous livre.',
    resume: `Le Yukon a une seule taxe de vente en ${Y} : la taxe fédérale sur les produits et services, de ${F.r(rate)}. Le tableau de l'Agence du revenu du Canada n'indique aucune taxe de vente territoriale à côté. Sur ${F.c(1000)}, la taxe est de ${F.c(a1000.tax)} et le total de ${F.c(a1000.total)} ; un total de ${F.c(525)} contient un prix de ${F.c(back.pre)}. Le point à vérifier, c'est l'achat en ligne. Pour un bien, le lieu de fourniture est la province ou le territoire de livraison, où que soit le vendeur. Une commande de ${F.c(order)} envoyée d'Ontario à Whitehorse doit porter ${F.c(hereTax.tax)} de TPS, et non les ${F.c(onTax.tax)} de TVH d'une adresse ontarienne. Un panier qui affiche la taxe la plus élevée a sans doute la mauvaise destination. Un bien pris en personne dans une autre province est un autre cas : la taxe de cette province s'applique.`,
    faqs: [
      { q: 'Y a-t-il une TVP au Yukon ?', a: `Non. Le tableau des taux de l'Agence du revenu du Canada indique ${F.r(rate)} de TPS et 0 % de taxe de vente provinciale pour le Yukon : un achat courant porte donc ${F.r(rate)} en tout. Sur ${F.c(200)}, cela fait ${F.c(K.add(200, 'YT').tax)}. L'épicerie de base est détaxée et ne paie rien, et certains services, comme la plupart des loyers résidentiels d'un mois ou plus, sont exonérés.` },
      { q: 'Pourquoi une boutique en ligne m’a-t-elle facturé la TVH pour une livraison à Whitehorse ?', a: `Elle a sans doute retenu la province du vendeur ou une mauvaise adresse. Pour un bien expédié par la poste ou par messagerie, le lieu de fourniture est celui de la destination : un vendeur inscrit qui livre au Yukon doit facturer ${F.r(rate)}. Vérifiez l'adresse de livraison, puis demandez au vendeur de corriger la taxe. C'est lui qui émet la facture corrigée.` },
      { q: 'Quelle taxe paie-t-on en achetant sur place à Toronto pour rapporter au Yukon ?', a: `Celle du lieu où le bien vous est remis, soit ici l'Ontario : ${F.r(K.rate('ON'))} de TVH sur un bien courant. Sur ${F.c(order)}, cela fait ${F.c(inON.tax)}. Si le commerce expédie le même bien à Whitehorse, la taxe revient à ${F.c(ship.tax)}, car le lieu de fourniture est alors le Yukon. Le rapporter vous-même chez vous ne change rien au reçu.` },
    ],
    body: (h) => `
<h2>TPS au Yukon : ce qu'un commerce du Sud doit facturer</h2>
<p>La règle vient de la ${h.src('cra_place', 'page du lieu de fourniture')} de l'Agence du revenu du Canada : quand un bien est envoyé par la poste ou par messagerie, le lieu de fourniture est la province ou le territoire de destination. L'emplacement de l'entrepôt ne compte donc pas. Un vendeur inscrit applique le taux de la destination.</p>
${h.table(['Si la même commande allait à', 'Taux', `Taxe sur ${h.c(order)}`], [
  ['Whitehorse', h.r(hereTax.rate), h.c(hereTax.tax)],
  ['Toronto', h.r(onTax.rate), h.c(onTax.tax)],
  ['Halifax', h.r(nsTax.rate), h.c(nsTax.tax)],
], 'La taxe fédérale ou harmonisée facturée par un vendeur inscrit, selon la destination.', ['l', 'r', 'r'])}
<p>Quand un panier affiche un mauvais chiffre, regardez d'abord l'adresse. Certains paniers peuvent calculer la taxe avant la saisie de l'adresse de livraison : un chiffre vu tôt n'est pas définitif. Comparez le résultat avec le ${h.a('lieu', 'calculateur du lieu de fourniture')} et demandez la correction au vendeur avant de payer ; ensuite, elle passe par le même vendeur.</p>
${h.mini('lieu', { t: 'Que doit porter cette commande ?', p: ['de', 'mt'], d: { de: 'ON', pr: 'YT', ty: 'goods', mt: 800 } })}
<h2>Prendre le bien sur place, c'est un autre cas</h2>
<p>Un bien remis au comptoir est livré à cet endroit. Un achat fait lors d'un voyage à Toronto paie donc la TVH de l'Ontario, soit ${h.c(inON.tax)} sur ${h.c(order)}, et le rapporter chez soi ne change pas le reçu. L'économie n'apparaît que si le vendeur livre au Yukon : le même bien expédié à Whitehorse porte ${h.c(ship.tax)}. En Colombie-Britannique, en Saskatchewan, au Manitoba et au Québec, la part fédérale reste de ${h.r(rate)} dans les deux cas, et la taxe provinciale a ses propres règles, fixées par chaque province.</p>
<h2>Quand la taxe est de ${h.r(0)}, ou ne s'applique pas</h2>
<p>Le ${h.src('cra_type', 'type de fourniture')} compte autant que le lieu. Les fournitures détaxées ne portent aucune taxe au Canada : épicerie de base comme le lait, le pain et les légumes, médicaments sur ordonnance et certains appareils médicaux. Les boissons gazeuses, les friandises et les croustilles sont taxables. Les fournitures exonérées, comme le loyer résidentiel d'un mois ou plus, la plupart des services médicaux et dentaires et la garde d'enfants, n'en portent pas non plus, mais le fournisseur ne récupère aucune taxe sur ses coûts. La ${h.a('articles', 'page des articles')} passe en revue d'autres cas.</p>
<h2>Lire un reçu du Yukon</h2>
<p>Avec un seul taux, les calculs sont courts. Divisez le total par 1,05 pour obtenir le prix : ${h.c(525)} donne ${h.c(back.pre)} et ${h.c(back.tax)} de taxe. Si la taxe d'un reçu de commerce yukonnais dépasse un vingt et unième du total, autre chose que la TPS s'y est ajouté, ou un taux d'ailleurs a servi. Le ${h.a('inverse', 'calcul inverse')} marche de la même façon pour les reçus d'autres provinces, et la ${h.a('gst', 'page de la TPS')} explique où ce taux s'applique au pays.</p>
<h2>Si vous vendez depuis le Yukon</h2>
<p>Votre emplacement ne vous met pas à l'abri des taux plus élevés. Une fois inscrite, une entreprise de Whitehorse qui expédie en Ontario facture ${h.r(onTax.rate)}, car la même règle de destination s'applique. Une entreprise sous le ${h.a('petit-fournisseur', 'seuil du petit fournisseur')} de ${h.m(K.P.smallSupplier.general)} sur quatre trimestres n'a ni à s'inscrire ni à facturer quoi que ce soit.</p>
`,
  },
});
