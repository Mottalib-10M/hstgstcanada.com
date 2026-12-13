import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const c = K.cur('NS'), rate = K.rate('NS'), old = K.rateAt('NS', 0), since = K.periods('NS')[1].from, lastOld = K.periodEnd('NS', 0) as string;
const now = K.add(1000, 'NS'), before = K.add(1000, 'NS', 'standard', 0), car = K.add(30000, 'NS'), carOld = K.add(30000, 'NS', 'standard', 0);
const back = K.remove(114, 'NS'), backOld = K.remove(115, 'NS', 'standard', 0);
const kid = K.add(80, 'NS', 'kids'), book = K.add(25, 'NS', 'book');
const qk = K.quickRate('NS', 'NS', 'services').rate, qg = K.quickRate('NS', 'NS', 'goods').rate;

export default defineGuide({
  id: 'prov-ns', group: 'prov', order: 47, tool: 'taxe',
  toolArg: { pr: 'NS', mt: 100 },
  related: ['historique', 'hst', 'inverse', 'methode-rapide', 'prov-nb'],
  sources: ['cra_rates', 'notice342', 'gi063', 'gi065', 'rc4058'],
  en: {
    slug: 'nova-scotia-hst-calculator',
    nav: 'Nova Scotia', card: `HST fell to ${E.r(rate)} on ${E.day(since)}: today's rate, the old ${E.r(old)} for earlier invoices.`,
    title: `HST Nova Scotia ${Y}: ${E.r(rate)} Since April 2025, Old ${E.r(old)}`,
    description: `HST Nova Scotia ${Y}: ${E.r(rate)} since ${E.day(since)}, ${E.r(old)} before. Add or remove tax at either rate, check an older invoice and see the items that pay only ${E.r(c.fed)}.`,
    h1: `HST in Nova Scotia in ${Y}: ${E.r(rate)}, down from ${E.r(old)}`,
    intro: 'Nova Scotia HST went down in April 2025, and many price lists still show the old rate. Choose the invoice date: the calculator applies the rate of that period.',
    resume: `Nova Scotia's Harmonized Sales Tax is ${E.r(rate)} in ${Y}. The province cut its part from ${E.r(K.periods('NS')[0].prov)} to ${E.r(c.prov)} on ${E.day(since)}, which brought the combined rate down from ${E.r(old)}. The federal part stayed at ${E.r(c.fed)}. On a ${E.c(1000)} purchase, the tax is now ${E.c(now.tax)}, against ${E.c(before.tax)} under the old rate. The date that decides is not always the delivery date: for goods and services, the rate follows the earlier of the day the tax became payable and the day it was paid, so an invoice issued before the change keeps ${E.r(old)} even when settled later. To remove the tax from a current total, divide by 1.14: ${E.c(114)} is a price of ${E.c(back.pre)}. Printed books, children's clothing and footwear, and diapers pay only the federal ${E.r(c.fed)} when the province's rebate is applied at the till.`,
    faqs: [
      { q: 'Is the HST in Nova Scotia 14% or 15%?', a: `It is ${E.r(rate)} now. The rate was ${E.r(old)} until ${E.day(lastOld)} and dropped on ${E.day(since)}, when the province lowered its part by one point. Any page, app or till still showing ${E.r(old)} on a new sale is out of date. Older invoices can still correctly show ${E.r(old)}, so the date on the document matters when you check it.` },
      { q: 'Which HST rate applies to an invoice dated March 2025 and paid in April in Nova Scotia?', a: `Generally ${E.r(old)}. Under the transitional rules, the rate follows the earlier of the day the tax became payable and the day it was paid, and a tax normally becomes payable when the invoice is issued or the amount falls due. Paying later does not lower it. Real property has separate rules that look at ownership and possession.` },
      { q: 'Do I need to change anything in my accounting software for the Nova Scotia rate?', a: `Yes: new sales must carry ${E.r(rate)}, and the rate belongs in your tax table with its start date, so that credit notes and adjustments on older sales keep ${E.r(old)}. If you use the Quick Method, the remittance rates changed too: ${E.r(qk)} for services and ${E.r(qg)} for resale on sales made in the province.` },
    ],
    body: (h) => `
<h2>Nova Scotia HST: what the one-point cut changes</h2>
<p>One point looks small until the purchase is large. The table compares the two rates, using the figures in the ${h.src('cra_rates', 'Canada Revenue Agency rates table')}, which shows ${h.r(old)} for Nova Scotia from ${h.day(K.periods('NS')[0].from)} to ${h.day(lastOld)} and ${h.r(rate)} after that.</p>
${h.table(['Price before tax', `HST at ${h.r(old)}`, `HST at ${h.r(rate)}`, 'Saved'], [100, 1000, 5000, 30000].map((x) => { const a = K.add(x, 'NS', 'standard', 0), b = K.add(x, 'NS'); return [h.c(x), h.c(a.tax), h.c(b.tax), h.c(a.tax - b.tax)]; }), 'The same price under the former and the current Nova Scotia rate.', ['r', 'r', 'r', 'r'])}
<p>On a ${h.c(30000)} vehicle the gap reaches ${h.c(carOld.tax - car.tax)}. That is why buyers and sellers looked closely at the date of each transaction around the change.</p>
<h2>Sales that straddled ${h.day(since)}</h2>
<p>The ${h.src('notice342', 'Canada Revenue Agency Notice 342')} sets the general rule for goods and services. The rate is based on the earlier of two days: the day the HST became payable and the day it was paid. Three cases follow from it.</p>
<ul>
<li><strong>Invoice issued before the change, paid after.</strong> The tax was already payable, so ${h.r(old)} applies.</li>
<li><strong>Payment made early, before any invoice or due date.</strong> The tax became payable on the payment day, so ${h.r(old)} applies even if the amount was only due later.</li>
<li><strong>Lease payments.</strong> A payment due before the change keeps ${h.r(old)} even if paid afterward. One due on or after ${h.day(since)} takes ${h.r(rate)}, unless it was paid beforehand.</li>
</ul>
<p>Housing and other real property follow a separate notice based on when ownership and possession pass, so the calculator's period choice is only a starting point there. If your file involves a new home, read that notice before relying on a figure here.</p>
${h.mini('taxe', { t: 'Check an invoice at the former rate', p: ['mt', 'pe'], d: { pr: 'NS', mt: 1000, pe: '0' } })}
<h2>Taking the tax out of a total</h2>
<p>Pick the divisor from the date on the document. A ${h.c(114)} total today is ${h.c(back.pre)} plus ${h.c(back.tax)}. A ${h.c(115)} total from before the change is ${h.c(backOld.pre)} plus ${h.c(backOld.tax)}. Dividing an old receipt by 1.14 overstates the price and understates the tax you may claim back; the ${h.a('inverse', 'reverse calculator')} explains the method.</p>
<h2>Items that pay only the federal part</h2>
<p>Nova Scotia gives back its part at the till on printed books, as listed in ${h.src('gi065', 'Info Sheet GI-065')}, and on children's clothing, footwear and diapers, as in ${h.src('gi063', 'Info Sheet GI-063')}. Those sheets date from 2014 and still print the provincial part as ${h.r(K.periods('NS')[0].prov)}: the rebate equals the provincial part, now ${h.r(c.prov)}. A ${h.c(80)} child's parka costs ${h.c(kid.total)}, and a ${h.c(25)} book ${h.c(book.total)}.</p>
<p>For a small business here, the rate cut also moved the ${h.a('methode-rapide', 'Quick Method')} percentages, so a remittance worked out with an older table is wrong. The full list of dated rates in Canada is on the ${h.a('historique', 'rate history page')}.</p>
`,
  },
  fr: {
    slug: 'calcul-tvh-nouvelle-ecosse',
    nav: 'Nouvelle-Écosse', card: `La TVH est passée à ${F.r(rate)} le ${F.day(since)} : le taux du jour, et l’ancien ${F.r(old)} pour les factures antérieures.`,
    title: `TVH Nouvelle-Écosse ${Y} : ${F.r(rate)} depuis le 1er avril 2025`,
    description: `TVH Nouvelle-Écosse ${Y} : ${F.r(rate)} depuis le ${F.day(since)}, ${F.r(old)} avant. Ajoutez ou enlevez la taxe à l’un ou l’autre taux et vérifiez une ancienne facture.`,
    h1: `La TVH en Nouvelle-Écosse en ${Y} : ${F.r(rate)}, au lieu de ${F.r(old)}`,
    intro: 'La TVH de la Nouvelle-Écosse a baissé en avril 2025, et bien des listes de prix gardent l’ancien taux. Choisissez la date de la facture : le calculateur applique le taux de cette période.',
    resume: `La taxe de vente harmonisée de la Nouvelle-Écosse est de ${F.r(rate)} en ${Y}. La province a réduit sa part de ${F.r(K.periods('NS')[0].prov)} à ${F.r(c.prov)} le ${F.day(since)}, ce qui a fait baisser le taux combiné, auparavant de ${F.r(old)}. La part fédérale est restée à ${F.r(c.fed)}. Sur un achat de ${F.c(1000)}, la taxe est maintenant de ${F.c(now.tax)}, contre ${F.c(before.tax)} à l'ancien taux. La date qui compte n'est pas toujours celle de la livraison : pour les biens et les services, le taux suit le premier des deux jours où la taxe est devenue payable ou a été payée. Une facture émise avant le changement garde donc ${F.r(old)}, même réglée plus tard. Pour enlever la taxe d'un total actuel, on divise par 1,14 : ${F.c(114)} correspond à un prix de ${F.c(back.pre)}. Les livres imprimés, les vêtements et chaussures d'enfants et les couches ne paient que les ${F.r(c.fed)} fédéraux quand le remboursement provincial s'applique à la caisse.`,
    faqs: [
      { q: 'La TVH en Nouvelle-Écosse est-elle de 14 % ou de 15 % ?', a: `Elle est maintenant de ${F.r(rate)}. Le taux était de ${F.r(old)} jusqu'au ${F.day(lastOld)} et a baissé le ${F.day(since)}, quand la province a réduit sa part d'un point. Une page, une application ou une caisse qui affiche encore ${F.r(old)} pour une nouvelle vente n'est pas à jour. Une ancienne facture peut toutefois porter ${F.r(old)} à bon droit : la date du document compte.` },
      { q: 'Quel taux pour une facture de mars 2025 payée en avril en Nouvelle-Écosse ?', a: `En général ${F.r(old)}. Selon les règles transitoires, le taux suit le premier des deux jours où la taxe est devenue payable ou a été payée, et une taxe devient normalement payable à l'émission de la facture ou à la date d'échéance. Payer plus tard ne la réduit pas. Les immeubles ont des règles distinctes, fondées sur la propriété et la possession.` },
      { q: 'Faut-il modifier mon logiciel comptable pour le taux de la Nouvelle-Écosse ?', a: `Oui : les nouvelles ventes doivent porter ${F.r(rate)}, et le taux doit figurer dans votre table avec sa date de début, pour que les notes de crédit et les rajustements sur d'anciennes ventes gardent ${F.r(old)}. Avec la méthode rapide, les taux de versement ont aussi changé : ${F.r(qk)} pour les services et ${F.r(qg)} pour la revente sur les ventes faites dans la province.` },
    ],
    body: (h) => `
<h2>TVH en Nouvelle-Écosse : ce que change la baisse d'un point</h2>
<p>Un point paraît peu de chose jusqu'à ce que l'achat soit important. Le tableau compare les deux taux, à partir du ${h.src('cra_rates', 'tableau de l’Agence du revenu du Canada')}, qui indique ${h.r(old)} pour la Nouvelle-Écosse du ${h.day(K.periods('NS')[0].from)} au ${h.day(lastOld)} et ${h.r(rate)} ensuite.</p>
${h.table(['Prix avant taxes', `TVH à ${h.r(old)}`, `TVH à ${h.r(rate)}`, 'Économie'], [100, 1000, 5000, 30000].map((x) => { const a = K.add(x, 'NS', 'standard', 0), b = K.add(x, 'NS'); return [h.c(x), h.c(a.tax), h.c(b.tax), h.c(a.tax - b.tax)]; }), 'Le même prix à l’ancien et au nouveau taux de la Nouvelle-Écosse.', ['r', 'r', 'r', 'r'])}
<p>Sur un véhicule à ${h.c(30000)}, l'écart atteint ${h.c(carOld.tax - car.tax)}. D'où l'attention portée à la date de chaque opération autour du changement.</p>
<h2>Les ventes à cheval sur le ${h.day(since)}</h2>
<p>L'${h.src('notice342', 'avis 342 de l’Agence du revenu du Canada')} fixe la règle générale pour les biens et les services. Le taux dépend du premier de deux jours : celui où la TVH est devenue payable et celui où elle a été payée. Trois cas en découlent.</p>
<ul>
<li><strong>Facture émise avant le changement, payée après.</strong> La taxe était déjà payable : ${h.r(old)} s'applique.</li>
<li><strong>Paiement anticipé, avant toute facture ou échéance.</strong> La taxe est devenue payable le jour du paiement : ${h.r(old)} s'applique même si le montant n'était dû que plus tard.</li>
<li><strong>Paiements de location.</strong> Un paiement dû avant le changement garde ${h.r(old)}, même réglé après. Un paiement dû le ${h.day(since)} ou plus tard prend ${h.r(rate)}, sauf s'il a été réglé d'avance.</li>
</ul>
<p>Les habitations et autres immeubles relèvent d'un avis distinct, fondé sur le moment où la propriété et la possession sont transférées : le choix de période du calculateur n'y est qu'un point de départ.</p>
${h.mini('taxe', { t: 'Vérifiez une facture à l’ancien taux', p: ['mt', 'pe'], d: { pr: 'NS', mt: 1000, pe: '0' } })}
<h2>Sortir la taxe d'un total</h2>
<p>Choisissez le diviseur d'après la date du document. Un total de ${h.c(114)} aujourd'hui donne ${h.c(back.pre)} plus ${h.c(back.tax)}. Un total de ${h.c(115)} d'avant le changement donne ${h.c(backOld.pre)} plus ${h.c(backOld.tax)}. Diviser un ancien reçu par 1,14 gonfle le prix et réduit la taxe que vous pouvez récupérer ; le ${h.a('inverse', 'calcul inverse')} explique la méthode.</p>
<h2>Les articles qui ne paient que la part fédérale</h2>
<p>La Nouvelle-Écosse rend sa part à la caisse sur les livres imprimés, selon l'${h.src('gi065', 'info-fiche GI-065')}, et sur les vêtements et chaussures d'enfants et les couches, selon l'${h.src('gi063', 'info-fiche GI-063')}. Ces fiches datent de 2014 et indiquent encore une part provinciale de ${h.r(K.periods('NS')[0].prov)} : le remboursement équivaut à la part provinciale, aujourd'hui de ${h.r(c.prov)}. Un manteau d'enfant à ${h.c(80)} coûte ${h.c(kid.total)}, et un livre à ${h.c(25)}, ${h.c(book.total)}.</p>
<p>Pour une petite entreprise d'ici, la baisse a aussi modifié les pourcentages de la ${h.a('methode-rapide', 'méthode rapide')} : un versement calculé avec un ancien tableau est faux. La liste complète des taux datés au Canada se trouve à la ${h.a('historique', 'page de l’historique')}.</p>
`,
  },
});
