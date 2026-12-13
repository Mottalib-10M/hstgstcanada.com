import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const I = K.P.itc, yrs = I.years, meals = I.mealsShare;
const on = K.itc({ paid: 1130, prov: 'ON', use: 1, meals: false });
const mixed = K.itc({ paid: 1130, prov: 'ON', use: 0.6, meals: false });
const lunch = K.itc({ paid: 113, prov: 'ON', use: 1, meals: true });
const bc = K.itc({ paid: 1120, prov: 'BC', use: 1, meals: false });
const qc = K.itc({ paid: 1149.75, prov: 'QC', use: 1, meals: false });
const ab = K.itc({ paid: 1050, prov: 'AB', use: 1, meals: false });

export default defineGuide({
  id: 'cti', group: 'biz', order: 15, tool: 'cti',
  toolArg: { mt: 1130, pr: 'ON', us: 100, rp: 'non' },
  related: ['facture', 'methode-rapide', 'echeances', 'prov-bc', 'prov-qc'],
  sources: ['cra_itc', 'cra_itc_methods', 'rc4022'],
  en: {
    slug: 'input-tax-credit-calculator',
    nav: 'Input tax credits', card: `What you get back on an expense: all the HST, the GST but never the PST, half on meals.`,
    title: `Input Tax Credit ${Y}: Calculate What You Can Claim Back`,
    description: `Input tax credit ${Y}: what a registered business recovers on an expense, by province and use, with the ${E.p(meals, 0)} rule on meals and the ${yrs}-year limit to claim.`,
    h1: `Input tax credits in ${Y}: what your business gets back on an expense`,
    intro: 'Enter a receipt total, the province, the share used for the business and whether it was a meal. The calculator gives the credit and any tax you cannot recover.',
    resume: `An input tax credit lets a GST/HST registrant recover the tax paid on purchases used in its commercial activities. It is claimed on line 106 of the return and reduces what you remit. What comes back depends on the province. On a ${E.c(1130)} purchase in Ontario, the full ${E.c(on.itc)} of HST returns, provincial part included. In Alberta, a ${E.c(1050)} bill returns ${E.c(ab.itc)} of GST. In British Columbia, the ${E.c(bc.itc)} of GST on a ${E.c(1120)} bill returns but the ${E.c(bc.lost)} of PST is a cost. Quebec's QST has its own recovery, an input tax refund. The credit follows the share of commercial use, so ${K.en.p(0.6, 0)} business use on the Ontario purchase gives ${E.c(mixed.itc)}. Meals and entertainment are generally limited to ${E.p(meals, 0)}. Most registrants have ${yrs} years to claim, and need the right documents before they do.`,
    faqs: [
      { q: 'What can a business not claim as an input tax credit?', a: `Purchases used to make exempt supplies, personal spending and club memberships whose main purpose is recreation, dining or sport give no credit. Neither does British Columbia's PST, Saskatchewan's PST or Manitoba's RST, which are separate provincial taxes. A business also needs to be registered when the tax is paid or payable, and small suppliers that have not registered recover nothing.` },
      { q: 'How far back can I claim an input tax credit?', a: `Most registrants have ${yrs} years. The deadline is the due date of the return for the last period ending within ${yrs} years of the period when the tax became payable. A purchase made in the October to December 2024 quarter can be claimed until January 31, 2029 for a quarterly filer. Listed financial institutions and many larger businesses have only two years.` },
      { q: `Why is the credit on meals only ${K.en.p(meals, 0)}?`, a: `Because income tax limits the deduction for most meals and entertainment to ${E.p(meals, 0)}, and the GST/HST credit follows it. You can claim half each period, or claim it all and repay the excess when you file. Long-haul truckers have an ${E.p(0.8, 0)} rate, and charities and public institutions are not limited in the same way.` },
      { q: 'Can I claim tax on a car or a home office?', a: `Yes, for the share used in commercial activities, and the rules differ for individuals, partnerships and corporations, and for capital property such as vehicles. Passenger vehicles have a cap on the amount that counts. Work out the commercial share from real records, such as a mileage log. The calculator on this page applies the percentage you enter to the tax paid.` },
    ],
    body: (h) => `
<h2>What an input tax credit gives back, by province</h2>
<p>The same ${h.m(1000)} purchase before tax, for a business registered for GST/HST and fully used in commercial activities. The ${h.src('cra_itc', 'Canada Revenue Agency page on credits')} gives the conditions.</p>
${h.table(['Purchase in', 'Total paid', 'Credit', 'Quebec refund', 'Stays a cost'], [
  [K.prov('ON', 'en'), h.c(1130), h.c(on.itc), h.c(0), h.c(0)],
  [K.prov('AB', 'en'), h.c(1050), h.c(ab.itc), h.c(0), h.c(0)],
  [K.prov('BC', 'en'), h.c(1120), h.c(bc.itc), h.c(0), h.c(bc.lost)],
  [K.prov('QC', 'en'), h.c(1149.75), h.c(qc.itc), h.c(qc.itr), h.c(0)],
], 'The QST refund requires a QST registration; a business outside Quebec may not have one.', ['l', 'r', 'r', 'r', 'r'])}
<p>This is why a ${h.m(1000)} purchase costs the same in Ontario and Alberta for a registrant, and more in British Columbia. A company that resells to its customers should price from its true cost, including any provincial tax it cannot recover.</p>
<h2>The five conditions</h2>
<ul>
<li>The purchase was acquired for use in commercial activities.</li>
<li>You were a registrant at the time.</li>
<li>The GST/HST was paid or became payable.</li>
<li>You hold the ${h.a('facture', 'documents the invoice rules require')}.</li>
<li>You claim within the time limit.</li>
</ul>
<p>Miss one and the credit can be refused in an audit, even when the tax was really paid. Invoices from a supplier that is not registered carry no recoverable tax, whatever a line on the receipt may say.</p>
<h2>Mixed use</h2>
<p>A purchase used partly for the business gives a partial credit, calculated by the extent of commercial use. For a business that makes taxable and exempt supplies, that means allocating the shared costs by a method that is fair and reasonable and applied consistently through the year. The ${h.src('cra_itc_methods', 'agency’s page on methods')} covers this. A business whose capital property is used in several ways has further rules.</p>
${h.mini('cti', { t: 'A client lunch in Ontario', p: ['mt', 'rp'], d: { mt: 113, pr: 'ON', us: 100, rp: 'oui' } })}
<p>The ${h.c(113)} lunch above returns ${h.c(lunch.itc)}, half the HST. The other half stays a cost, like the half of the meal that income tax does not allow you to deduct.</p>
<h2>Timing</h2>
<p>You can claim in the period the tax became payable or any later one within the limit. The ${yrs}-year period gives room to catch up on missed receipts, and the ${h.src('rc4022', 'guide for registrants')} sets out the exact wording. Larger businesses have tighter limits: two years applies to listed financial institutions and to those whose taxable sales pass ${h.m(K.P.reporting.quarterlyMax)}, with exceptions for charities and for businesses making at least ${h.p(0.9, 0)} taxable sales.</p>
<h2>Under the Quick Method</h2>
<p>Credits narrow considerably: only capital assets and real property still qualify. If you are thinking of electing, weigh what you would give up using the ${h.a('methode-rapide', 'Quick Method comparison')}.</p>
<p>Credits reduce your net tax on the next return, and a business with more credits than tax collected gets a refund. Check when you next file on the ${h.a('echeances', 'deadlines page')}.</p>
`,
  },
  fr: {
    slug: 'calcul-credit-taxe-intrants',
    nav: 'Crédits de taxe sur les intrants', card: `Ce qui revient sur une dépense : toute la TVH, la TPS mais jamais la TVP, la moitié sur les repas.`,
    title: `Crédit de taxe sur les intrants ${Y} : le calcul du CTI`,
    description: `Crédit de taxe sur les intrants ${Y} : ce qu'un inscrit récupère selon la province et l'usage, avec la règle de ${F.p(meals, 0)} sur les repas et le délai de ${yrs} ans.`,
    h1: `Les crédits de taxe sur les intrants en ${Y} : ce que votre entreprise récupère`,
    intro: 'Entrez le total d’un reçu, la province, la part d’usage pour l’entreprise et s’il s’agit d’un repas. Le calculateur donne le crédit et la taxe non récupérable.',
    resume: `Le crédit de taxe sur les intrants permet à un inscrit à la TPS/TVH de récupérer la taxe payée sur les achats utilisés dans ses activités commerciales. Il se demande à la ligne 106 de la déclaration et réduit ce que vous versez. Ce qui revient dépend de la province. Sur un achat de ${F.c(1130)} en Ontario, les ${F.c(on.itc)} de TVH reviennent en entier, part provinciale comprise. En Alberta, une facture de ${F.c(1050)} rend ${F.c(ab.itc)} de TPS. En Colombie-Britannique, les ${F.c(bc.itc)} de TPS d'une facture de ${F.c(1120)} reviennent, mais les ${F.c(bc.lost)} de TVP restent un coût. La TVQ du Québec a son propre mécanisme, le remboursement de la taxe sur les intrants. Le crédit suit la part d'usage commercial : un usage à ${K.fr.p(0.6, 0)} sur l'achat ontarien donne ${F.c(mixed.itc)}. Les repas et divertissements sont en général limités à ${F.p(meals, 0)}. La plupart des inscrits ont ${yrs} ans pour demander le crédit, et doivent avoir les bonnes pièces avant de le faire.`,
    faqs: [
      { q: 'Que ne peut-on pas demander comme crédit de taxe sur les intrants ?', a: `Les achats servant à des fournitures exonérées, les dépenses personnelles et les droits d'adhésion à un club dont le but principal est le loisir, les repas ou le sport ne donnent aucun crédit. Pas plus que la TVP de la Colombie-Britannique et de la Saskatchewan ou la taxe du Manitoba, qui sont des taxes provinciales distinctes. Il faut aussi être inscrit quand la taxe est payée ou à payer.` },
      { q: 'Jusqu’à quand demander un crédit de taxe sur les intrants ?', a: `La plupart des inscrits ont ${yrs} ans. La limite est la date d'échéance de la déclaration de la dernière période se terminant dans les ${yrs} ans suivant la période où la taxe est devenue à payer. Un achat du trimestre d'octobre à décembre 2024 peut être demandé jusqu'au 31 janvier 2029 par un déclarant trimestriel. Les institutions financières désignées et bien des grandes entreprises n'ont que deux ans.` },
      { q: `Pourquoi le crédit sur les repas n’est-il que de ${K.fr.p(meals, 0)} ?`, a: `Parce que l'impôt limite à ${F.p(meals, 0)} la déduction de la plupart des repas et divertissements, et le crédit de TPS/TVH suit cette limite. Vous pouvez demander la moitié à chaque période, ou le tout puis rembourser l'excédent en produisant. Les camionneurs de longue distance ont un taux de ${F.p(0.8, 0)}, et les organismes de bienfaisance et institutions publiques ne sont pas limités de la même façon.` },
      { q: 'Peut-on récupérer la taxe sur une voiture ou un bureau à domicile ?', a: `Oui, pour la part utilisée dans les activités commerciales, et les règles diffèrent selon qu'il s'agit d'un particulier, d'une société de personnes ou d'une société, et pour les immobilisations comme les véhicules. Un plafond limite le montant retenu pour les voitures de tourisme. Établissez la part commerciale à partir de registres réels, comme un carnet de route. Le calculateur applique le pourcentage entré à la taxe payée.` },
    ],
    body: (h) => `
<h2>Le crédit de taxe sur les intrants selon la province</h2>
<p>Le même achat de ${h.m(1000)} avant taxes, par une entreprise inscrite à la TPS/TVH, utilisé entièrement dans ses activités commerciales. La ${h.src('cra_itc', 'page de l’Agence du revenu du Canada sur les crédits')} donne les conditions.</p>
${h.table(['Achat en', 'Total payé', 'Crédit', 'RTI du Québec', 'Reste un coût'], [
  [K.prov('ON', 'fr'), h.c(1130), h.c(on.itc), h.c(0), h.c(0)],
  [K.prov('AB', 'fr'), h.c(1050), h.c(ab.itc), h.c(0), h.c(0)],
  [K.prov('BC', 'fr'), h.c(1120), h.c(bc.itc), h.c(0), h.c(bc.lost)],
  [K.prov('QC', 'fr'), h.c(1149.75), h.c(qc.itc), h.c(qc.itr), h.c(0)],
], 'Le RTI suppose une inscription à la TVQ, qu’une entreprise hors Québec peut ne pas avoir.', ['l', 'r', 'r', 'r', 'r'])}
<p>Voilà pourquoi un achat de ${h.m(1000)} coûte la même chose en Ontario et en Alberta pour un inscrit, et davantage en Colombie-Britannique. Une société qui revend à ses clients doit fixer ses prix à partir de son vrai coût, y compris la taxe provinciale qu'elle ne récupère pas.</p>
<h2>Les cinq conditions</h2>
<ul>
<li>L'achat a été acquis pour servir dans des activités commerciales.</li>
<li>Vous étiez inscrit à ce moment.</li>
<li>La TPS/TVH a été payée ou est devenue à payer.</li>
<li>Vous détenez les ${h.a('facture', 'pièces exigées par les règles de facturation')}.</li>
<li>Vous demandez le crédit dans le délai.</li>
</ul>
<p>Qu'une seule manque, et le crédit peut être refusé lors d'une vérification, même si la taxe a bien été payée. Les factures d'un fournisseur non inscrit ne portent aucune taxe récupérable, quoi qu'indique une ligne du reçu.</p>
<h2>L'usage mixte</h2>
<p>Un achat utilisé en partie pour l'entreprise donne un crédit partiel, calculé selon la mesure de l'usage commercial. Pour une entreprise qui fait des fournitures taxables et exonérées, cela veut dire répartir les coûts communs selon une méthode juste et raisonnable, appliquée de façon constante pendant l'année. La ${h.src('cra_itc_methods', 'page de l’agence sur les méthodes')} traite de ce point. Une entreprise dont les immobilisations ont plusieurs usages a des règles de plus.</p>
${h.mini('cti', { t: 'Un dîner d’affaires en Ontario', p: ['mt', 'rp'], d: { mt: 113, pr: 'ON', us: 100, rp: 'oui' } })}
<p>Le dîner de ${h.c(113)} ci-dessus rend ${h.c(lunch.itc)}, la moitié de la TVH. L'autre moitié reste un coût, comme la moitié du repas que l'impôt ne permet pas de déduire.</p>
<h2>Le moment de la demande</h2>
<p>Vous pouvez demander le crédit pour la période où la taxe est devenue à payer ou pour une période ultérieure dans le délai. Les ${yrs} ans laissent le temps de rattraper des reçus oubliés, et le ${h.src('rc4022', 'guide pour les inscrits')} donne le libellé exact. Les grandes entreprises ont des délais plus courts : deux ans pour les institutions financières désignées et pour celles dont les ventes taxables passent ${h.m(K.P.reporting.quarterlyMax)}, sauf exceptions pour les organismes de bienfaisance et les entreprises dont au moins ${h.p(0.9, 0)} des ventes sont taxables.</p>
<h2>Avec la méthode rapide</h2>
<p>Les crédits se réduisent beaucoup : seuls les immobilisations et les immeubles restent admissibles. Si vous songez à ce choix, pesez ce que vous perdriez avec la ${h.a('methode-rapide', 'comparaison de la méthode rapide')}.</p>
<p>Les crédits réduisent votre taxe nette à la prochaine déclaration, et une entreprise qui a plus de crédits que de taxe perçue reçoit un remboursement. Voyez votre prochaine date sur la ${h.a('echeances', 'page des échéances')}.</p>
`,
  },
});
