import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const g = K.cur('AB').fed;
const a100 = K.add(100, 'AB'), a80 = K.add(80, 'AB'), a2500 = K.add(2500, 'YT');
const back = K.remove(105, 'AB');
const bc = K.add(100, 'BC'), sk = K.add(100, 'SK'), mb = K.add(100, 'MB'), qc = K.add(100, 'QC');
const toOn = K.place('ON', 300), toAb = K.place('AB', 300);
const quickS = K.quickRate('AB', 'AB', 'services').rate, quickG = K.quickRate('AB', 'AB', 'goods').rate;
const th = K.P.smallSupplier.general;
const budget = K.P.budget;
const rows = (l: 'en' | 'fr') => { const f = K.fmt(l); return K.PROVS.map((p) => { const b = K.add(100, p); return [K.prov(p, l), K.taxName(p, l), f.c(K.system(p) === 'hst' ? b.fedTax : b.fedTax), K.system(p) === 'gst' ? f.c(0) : f.c(b.provTax), f.c(b.total)]; }).sort((a, b) => a[0].localeCompare(b[0], l)); };

export default defineGuide({
  id: 'gst', group: 'calc', order: 2, tool: 'taxe',
  toolArg: { pr: 'AB', mt: 100 },
  related: ['hst', 'inverse', 'prov-ab', 'prov-qc', 'petit-fournisseur'],
  sources: ['cra_rates', 'cra_type', 'cra_place', 'rq_calc', 'mb_rst'],
  en: {
    slug: 'gst-calculator',
    nav: 'GST calculator', card: `${E.r(g)} everywhere: alone in Alberta and the territories, beside a provincial tax or inside the HST elsewhere.`,
    title: `GST Calculator ${Y}: ${E.r(g)} Federal Tax, Add or Remove It`,
    description: `GST calculator ${Y}: add or remove the ${E.r(g)} federal tax, alone in Alberta and the territories, with PST or QST beside it elsewhere, and what pays no GST at all.`,
    h1: `GST calculator ${Y}: ${E.r(g)}, and what sits beside it`,
    intro: 'The federal rate is the same across the country. What changes is what comes with it. Pick your province to see the GST on its own line, and any provincial tax next to it.',
    resume: `The Goods and Services Tax is ${E.r(g)} in ${Y}, on the price before tax, everywhere in Canada. On ${E.c(100)}, that is ${E.c(a100.tax)}, for ${E.c(a100.total)} to pay. To remove it from a total, divide by 1.05: ${E.c(105)} holds a price of ${E.c(back.pre)}. Alberta, Yukon, the Northwest Territories and Nunavut charge the GST alone, so it is the whole tax on the bill. British Columbia, Saskatchewan, Manitoba and Quebec add their own provincial tax on a separate line, worked out on the same price before GST. In the five HST provinces, the ${E.r(g)} is built into a single higher rate and you never see the word GST on the receipt. Basic groceries, prescription drugs and many other supplies are zero-rated and pay nothing. The rate a seller charges depends on where the sale is made, so a shipment from Alberta to Ontario does not pay ${E.r(g)}.`,
    faqs: [
      { q: 'What is the GST rate in Canada?', a: `It is ${E.r(g)} on most goods and services in ${Y}. The rate is set federally and does not vary by province. Provinces can add to it: separately, as in British Columbia or Quebec, or inside a single HST, as in Ontario. Zero-rated supplies such as basic groceries are taxed at 0% rather than ${E.r(g)}.` },
      { q: 'How do I calculate 5% GST from a total?', a: `Divide the total by 1.05 and round to the cent. A total of ${E.c(105)} gives a price of ${E.c(back.pre)} and ${E.c(back.tax)} of GST. Taking ${E.r(g)} of the total would give ${E.c(K.cents(105 * g))}, which is too much, and the gap grows with the amount, because the tax was never charged on itself.` },
      { q: 'Which provinces only charge GST?', a: `Alberta is the only province with GST alone. Yukon, the Northwest Territories and Nunavut are in the same position among the territories. All four show ${E.r(g)} on a receipt and no provincial sales tax line. Their residents still pay more when a seller delivers to a higher-tax province, since the rate follows the destination of the goods.` },
      { q: 'When does a small business start charging GST?', a: `Not until your taxable sales pass ${E.m(th)} over four consecutive calendar quarters, or in a single quarter. Below that you are a small supplier and registration is optional. Taxi and commercial ride-sharing drivers are the exception: they must register from their first fare, whatever their revenue. Our small supplier calculator runs the test on your quarters.` },
    ],
    body: (h) => `
<h2>Same ${h.r(g)}, thirteen different bills</h2>
<p>The ${h.src('cra_rates', 'federal rates table')} is short because the GST itself never varies. The table below shows what ${h.c(100)} becomes in each province and territory today. The federal column does not move. The next column is where the country splits.</p>
${h.table(['Province or territory', 'Tax', 'Federal part', 'Provincial part', 'Total'], rows('en'), `Tax on ${h.c(100)} of a regular good or service, ${Y}.`, ['l', 'l', 'r', 'r', 'r'])}
<h2>Where GST is the whole story</h2>
<p>In Alberta and the three territories, ${h.c(80)} of goods costs ${h.c(a80.total)}, and a ${h.c(2500)} repair in Whitehorse carries ${h.c(a2500.tax)} of GST. There is one rate and one line on the invoice, and that line goes to the Canada Revenue Agency. Businesses there have a simple life when they sell at home, and a less simple one when they ship away: a ${h.c(300)} order sent from Calgary to Ottawa carries ${h.c(toOn.tax)} of HST, not ${h.c(toAb.tax)}, under the ${h.src('cra_place', 'place-of-supply rules')}.</p>
<h2>Where a second tax comes after it</h2>
<p>In four provinces the GST is followed by a tax that the province runs itself: ${h.c(bc.provTax)} of PST on ${h.c(100)} in British Columbia, ${h.c(sk.provTax)} in Saskatchewan, ${h.c(mb.provTax)} of RST in Manitoba and ${h.c(qc.provTax)} of QST in Quebec. None of them is calculated on top of the GST. ${h.src('mb_rst', 'Manitoba')} says so in its rule, and ${h.src('rq_calc', 'Revenu Québec')} says the same of the QST, which is worked out on the price excluding GST. That is why the two lines add up to the combined rate and not to a little more. For the Quebec case, the ${h.a('prov-qc', 'GST and QST page')} goes through the detail.</p>
${h.mini('taxe', { t: 'Add or remove GST on any amount', p: ['mo', 'mt'], d: { pr: 'AB', mt: 250 } })}
<h2>What pays no GST in Canada</h2>
<p>The ${h.src('cra_type', 'types of supply')} matter as much as the rate. Basic groceries such as milk, bread and vegetables are zero-rated, while soft drinks, candy and chips are taxable. Long-term residential rentals and most medical services are exempt. The ${h.a('articles', 'taxable items page')} explains the difference, which counts for a business because only zero-rated sales allow input tax credits.</p>
<h2>If you collect it</h2>
<p>Below ${h.m(th)} of taxable sales over four quarters, you may stay out of the system: the ${h.a('petit-fournisseur', 'small supplier test')} shows where you stand. Once registered, you remit what you collect minus your credits, or a set share of your sales under the ${h.a('methode-rapide', 'Quick Method')}: ${h.r(quickS)} for a service business and ${h.r(quickG)} for a reseller in a GST-only province. The federal budget of ${h.day(budget)} kept the GST at ${h.r(K.cur('AB').fed)}. It ${h.src('budget2026', 'proposes to exempt')} massage therapy given by a qualifying therapist, for services supplied after that day.</p>
`,
  },
  fr: {
    slug: 'calcul-tps',
    nav: 'Calcul de la TPS', card: `${F.r(g)} partout : seule en Alberta et dans les territoires, à côté d’une taxe provinciale ou dans la TVH ailleurs.`,
    title: `TPS ${Y} : taxe fédérale de ${F.r(g)}, l’ajouter ou l’enlever`,
    description: `Calcul de la TPS ${Y} : ajoutez ou enlevez la taxe fédérale de ${F.r(g)}, seule en Alberta et dans les territoires, avec TVP ou TVQ ailleurs, et ce qui n’en paie pas.`,
    h1: `Calcul de la TPS en ${Y} : ${F.r(g)}, et ce qui l’accompagne`,
    intro: 'Le taux fédéral est le même partout au pays. Ce qui change, c’est ce qui vient avec lui. Choisissez votre province pour voir la TPS sur sa ligne, et la taxe provinciale à côté.',
    resume: `La taxe sur les produits et services est de ${F.r(g)} en ${Y}, sur le prix avant taxes, partout au Canada. Sur ${F.c(100)}, cela fait ${F.c(a100.tax)}, soit ${F.c(a100.total)} à payer. Pour l'enlever d'un total, on divise par 1,05 : ${F.c(105)} contiennent un prix de ${F.c(back.pre)}. L'Alberta, le Yukon, les Territoires du Nord-Ouest et le Nunavut n'appliquent que la TPS : c'est toute la taxe de la facture. La Colombie-Britannique, la Saskatchewan, le Manitoba et le Québec ajoutent leur propre taxe sur une ligne distincte, calculée sur le même prix hors TPS. Dans les cinq provinces de la TVH, les ${F.r(g)} sont fondus dans un seul taux plus élevé, et le mot TPS n'apparaît pas sur le reçu. L'épicerie de base, les médicaments sur ordonnance et bien d'autres fournitures sont détaxés et ne paient rien. Le taux suit le lieu de la vente : un envoi de l'Alberta vers l'Ontario ne paie donc pas ${F.r(g)}.`,
    faqs: [
      { q: 'Quel est le taux de la TPS au Canada ?', a: `Il est de ${F.r(g)} sur la plupart des biens et services en ${Y}. Le taux est fixé au fédéral et ne varie pas selon la province. Les provinces peuvent s'y ajouter, à part comme en Colombie-Britannique ou au Québec, ou dans une seule TVH comme en Ontario. Les fournitures détaxées, comme l'épicerie de base, sont taxées à 0 % et non à ${F.r(g)}.` },
      { q: 'Comment calculer la TPS de 5 % à partir d’un total ?', a: `Divisez le total par 1,05 et arrondissez au cent. Un total de ${F.c(105)} donne un prix de ${F.c(back.pre)} et ${F.c(back.tax)} de TPS. Prendre ${F.r(g)} du total donnerait ${F.c(K.cents(105 * g))}, soit trop, et l'écart grandit avec le montant, car la taxe n'a jamais été perçue sur elle-même.` },
      { q: 'Quelles provinces n’ont que la TPS ?', a: `L'Alberta est la seule province à n'avoir que la TPS. Le Yukon, les Territoires du Nord-Ouest et le Nunavut sont dans le même cas parmi les territoires. Les quatre affichent ${F.r(g)} sur un reçu, sans ligne de taxe de vente provinciale. Leurs résidents paient toutefois davantage quand le vendeur livre vers une province plus taxée, puisque le taux suit la destination des biens.` },
      { q: 'Dois-je facturer la TPS quand mon entreprise est petite ?', a: `Pas tant que vos ventes taxables ne dépassent pas ${F.m(th)} sur quatre trimestres civils consécutifs, ou en un seul trimestre. En dessous, vous êtes un petit fournisseur et l'inscription reste facultative. Les chauffeurs de taxi et de covoiturage commercial font exception : ils s'inscrivent dès la première course, quel que soit leur revenu. Notre calculateur du petit fournisseur fait le test sur vos trimestres.` },
    ],
    body: (h) => `
<h2>Les mêmes ${h.r(g)}, treize factures différentes</h2>
<p>Le ${h.src('cra_rates', 'tableau fédéral des taux')} est court, car la TPS elle-même ne varie jamais. Le tableau ci-dessous montre ce que deviennent ${h.c(100)} dans chaque province et territoire aujourd'hui. La colonne fédérale ne bouge pas. C'est la suivante qui divise le pays.</p>
${h.table(['Province ou territoire', 'Taxe', 'Part fédérale', 'Part provinciale', 'Total'], rows('fr'), `Taxes sur ${h.c(100)} d’un bien ou d’un service courant, ${Y}.`, ['l', 'l', 'r', 'r', 'r'])}
<h2>Là où la TPS est toute la taxe</h2>
<p>En Alberta et dans les trois territoires, ${h.c(80)} de marchandises coûtent ${h.c(a80.total)}, et une réparation de ${h.c(2500)} à Whitehorse porte ${h.c(a2500.tax)} de TPS. Il y a un seul taux et une seule ligne, versée à l'Agence du revenu du Canada. Les entreprises y ont la vie simple quand elles vendent chez elles, et moins simple quand elles expédient au loin : une commande de ${h.c(300)} envoyée de Calgary à Ottawa porte ${h.c(toOn.tax)} de TVH, et non ${h.c(toAb.tax)}, selon les ${h.src('cra_place', 'règles du lieu de fourniture')}.</p>
<h2>Là où une deuxième taxe la suit</h2>
<p>Dans quatre provinces, la TPS est suivie d'une taxe gérée par la province : ${h.c(bc.provTax)} de TVP sur ${h.c(100)} en Colombie-Britannique, ${h.c(sk.provTax)} en Saskatchewan, ${h.c(mb.provTax)} de TVD au Manitoba et ${h.c(qc.provTax)} de TVQ au Québec. Aucune n'est calculée sur la TPS. Le ${h.src('mb_rst', 'Manitoba')} le dit dans sa règle, et ${h.src('rq_calc', 'Revenu Québec')} dit la même chose de la TVQ, calculée sur le prix hors TPS. Voilà pourquoi les deux lignes s'additionnent pour donner le taux combiné, et non un peu plus. Pour le Québec, la ${h.a('prov-qc', 'page TPS et TVQ')} entre dans le détail.</p>
${h.mini('taxe', { t: 'Ajoutez ou enlevez la TPS sur tout montant', p: ['mo', 'mt'], d: { pr: 'AB', mt: 250 } })}
<h2>Ce qui ne paie pas de TPS</h2>
<p>Le ${h.src('cra_type', 'type de fourniture')} compte autant que le taux. L'épicerie de base, comme le lait, le pain et les légumes, est détaxée, alors que les boissons gazeuses, les friandises et les croustilles sont taxables. La location résidentielle de longue durée et la plupart des services médicaux sont exonérés. La ${h.a('articles', 'page des articles taxables')} explique la différence, qui compte pour une entreprise : seules les ventes détaxées ouvrent droit aux crédits de taxe sur les intrants.</p>
<h2>Si vous la percevez</h2>
<p>Sous ${h.m(th)} de ventes taxables sur quatre trimestres, vous pouvez rester hors du système : le ${h.a('petit-fournisseur', 'critère du petit fournisseur')} montre où vous en êtes. Une fois inscrit, vous versez ce que vous percevez moins vos crédits, ou une part fixe de vos ventes avec la ${h.a('methode-rapide', 'méthode rapide')} : ${h.r(quickS)} pour une entreprise de services et ${h.r(quickG)} pour un revendeur d'une province qui n'a que la TPS. Le budget fédéral du ${h.day(budget)} a gardé la TPS à ${h.r(K.cur('AB').fed)}. Il ${h.src('budget2026', 'propose d’exonérer')} les massages donnés par un massothérapeute admissible, pour les services fournis après ce jour.</p>
`,
  },
});
