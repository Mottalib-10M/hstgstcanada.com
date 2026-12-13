import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';
import { formatDecimal } from '../../lib/format';

const F = K.fr, E = K.en, Y = K.YEAR;
const HST = K.PROVS.filter((p) => K.system(p) === 'hst');
const on = K.rate('ON'), ns = K.rate('NS'), nb = K.rate('NB');
const fed = K.cur('ON').fed;
const budget = K.P.budget;
const ex = (p: 'ON' | 'NS' | 'NB') => K.add(1000, p);
const nsOld = K.add(1000, 'NS', 'standard', 0);
const bookNB = K.add(100, 'NB', 'book'), kidsNB = K.add(100, 'NB', 'kids'), kidsNS = K.add(100, 'NS', 'kids');
const ship = K.place('NB', 200), abHome = K.place('AB', 200);
const rows = (l: 'en' | 'fr') => { const f = K.fmt(l); return HST.map((p) => { const c = K.cur(p), a = K.add(100, p); return [K.prov(p, l), f.r(c.fed + c.prov), f.r(c.fed), f.r(c.prov), f.c(a.tax), f.c(a.total), formatDecimal(1 + c.fed + c.prov, 5, l)]; }).sort((a, b) => a[0].localeCompare(b[0], l)); };

export default defineGuide({
  id: 'hst', group: 'calc', order: 1, tool: 'taxe',
  toolArg: { pr: 'ON', mt: 100 },
  related: ['gst', 'inverse', 'prov-on', 'prov-ns', 'lieu'],
  sources: ['cra_rates', 'cra_place', 'notice342', 'gi063', 'gi065'],
  en: {
    slug: 'hst-calculator',
    nav: 'HST calculator', card: `The five HST provinces at ${E.r(on)}, ${E.r(ns)} or ${E.r(nb)}, in both directions and line by line.`,
    title: `HST Calculator ${Y}: ${E.r(on)}, ${E.r(ns)} or ${E.r(nb)}, Add or Remove Tax`,
    description: `HST calculator ${Y} for Ontario at ${E.r(on)}, Nova Scotia at ${E.r(ns)} and the three provinces at ${E.r(nb)}: add or remove tax, split federal and provincial, item by item.`,
    h1: `HST calculator ${Y}: all five provinces, both ways`,
    intro: 'Choose the province, type a price or a total, and read the HST with its federal and provincial parts. The rate follows where the sale is made, so the province field comes first in every case.',
    resume: `The Harmonized Sales Tax applies in five provinces in ${Y}. Ontario charges ${E.r(on)}, Nova Scotia ${E.r(ns)} since April 1, 2025, and New Brunswick, Newfoundland and Labrador and Prince Edward Island ${E.r(nb)}. Every one of those rates contains the same ${E.r(fed)} federal part; only the provincial part differs. On ${E.c(1000)} before tax, the HST is ${E.c(ex('ON').tax)} in Ontario, ${E.c(ex('NS').tax)} in Nova Scotia and ${E.c(ex('NB').tax)} in the other three. The province that counts is the place of supply, generally where goods are delivered or where the customer's address is, and not where the seller sits. Some items pay less than the headline rate, because a province can rebate its part at the till, and basic groceries pay nothing. The calculator handles the rate, the item and the direction together, and it also accepts a past invoice date.`,
    faqs: [
      { q: 'Which provinces charge HST?', a: `Five: Ontario, Nova Scotia, New Brunswick, Newfoundland and Labrador and Prince Edward Island. The rate is ${E.r(on)} in Ontario, ${E.r(ns)} in Nova Scotia and ${E.r(nb)} in the other three. British Columbia, Saskatchewan, Manitoba and Quebec keep a separate provincial tax beside the GST, and Alberta and the three territories charge the GST alone.` },
      { q: 'Is HST the same thing as GST?', a: `HST contains the GST. It is one tax with a ${E.r(fed)} federal part, equal to the GST, and a provincial part that varies. A store in a participating province shows a single HST line and never adds GST on top. Where HST does not apply, the same ${E.r(fed)} appears on its own as GST.` },
      { q: 'What is the difference between HST and PST?', a: `HST is a single tax that the seller remits to the federal agency, with the provincial part built in. PST is a separate tax run by the province itself, with its own registration, its own exemptions and its own return. A business can recover HST through input tax credits, while PST paid on expenses generally stays a cost.` },
      { q: 'Did the HST go down in Nova Scotia?', a: `Yes. The provincial part fell from ${E.r(K.cur('NS').prov + 0.01)} to ${E.r(K.cur('NS').prov)} on April 1, 2025, taking the total from ${E.r(K.rateAt('NS', 0))} to ${E.r(ns)}. An invoice for a sale made before that date can still carry the older rate, under transition rules. Our calculator lets you pick that older period to check such an invoice.` },
    ],
    body: (h) => `
<h2>HST calculator rates: the five provinces side by side</h2>
<p>The ${h.src('cra_rates', 'rates table of the Canada Revenue Agency')} is the reference for every line below. The last column gives the number to divide a total by when you need the price before tax, which the ${h.a('inverse', 'reverse calculator')} does for you.</p>
${h.table(['Province', 'HST', 'Federal', 'Provincial', `Tax on ${h.c(100)}`, 'Total', 'Divide by'], rows('en'), `HST in force in ${Y}.`, ['l', 'r', 'r', 'r', 'r', 'r', 'r'])}
<p>Read the provincial column first when a figure looks wrong. A ${h.c(1000)} bill in Halifax carries ${h.c(ex('NS').tax)} today, and ${h.c(nsOld.tax)} before the 2025 cut. Someone comparing a quote from Moncton with one from Toronto is looking at a gap of ${h.c(ex('NB').tax - ex('ON').tax)} per ${h.c(1000)} that has nothing to do with the sellers' prices.</p>
<h2>The province that counts is rarely the seller's</h2>
<p>A registered seller charges the rate of the place of supply. The ${h.src('cra_place', 'place-of-supply rules')} say goods take the rate of the province they are delivered to, and most services take the rate of the customer's address. A shop in Edmonton shipping ${h.c(200)} of goods to Fredericton collects ${h.c(ship.tax)}, not the ${h.c(abHome.tax)} it would charge across its own counter. The ${h.a('lieu', 'place-of-supply calculator')} walks through this for each type of sale.</p>
<h2>When the rate on the page is not what you pay</h2>
<p>All five provinces give back their part on printed books, as ${h.src('gi065', 'Info Sheet GI-065')} lists, so a ${h.c(100)} book in New Brunswick costs ${h.c(bookNB.total)} rather than ${h.c(K.add(100, 'NB').total)}. Children's clothing is another matter. According to ${h.src('gi063', 'Info Sheet GI-063')}, Ontario, Nova Scotia and Prince Edward Island rebate it, while New Brunswick and Newfoundland and Labrador do not: ${h.c(100)} of children's clothes comes to ${h.c(kidsNS.total)} in Halifax and ${h.c(kidsNB.total)} in Saint John. Choose the item in the calculator and it applies the right rule. The full table is on the ${h.a('articles', 'taxable items page')}.</p>
${h.mini('taxe', { t: 'The same price in another HST province', p: ['pr', 'mt'], d: { pr: 'NS', mt: 1000 } })}
<h2>HST rates for 2027</h2>
<p>The federal budget of ${h.day(budget)} left every HST rate as it was: its ${h.src('budget2026', 'sales tax measures')} concern massage therapy, one cancer treatment device and financial institutions. Any new rate will go into the same dated table, so older invoices keep their older rate here. The ${h.a('historique', 'rate history')} shows how that table is built.</p>
`,
  },
  fr: {
    slug: 'calcul-tvh',
    nav: 'Calcul de la TVH', card: `Les cinq provinces harmonisées à ${F.r(on)}, ${F.r(ns)} ou ${F.r(nb)}, dans les deux sens et ligne par ligne.`,
    title: `TVH ${Y} : ${F.r(on)}, ${F.r(ns)} ou ${F.r(nb)}, ajouter ou enlever la taxe`,
    description: `Calcul de la TVH ${Y} : Ontario à ${F.r(on)}, Nouvelle-Écosse à ${F.r(ns)}, trois provinces à ${F.r(nb)}. Ajoutez ou enlevez la taxe, parts fédérale et provinciale, par article.`,
    h1: `Calcul de la TVH en ${Y} : les cinq provinces, dans les deux sens`,
    intro: 'Choisissez la province, entrez un prix ou un total, et lisez la TVH avec ses parts fédérale et provinciale. Le taux suit le lieu de la vente : la province décide de tout le reste.',
    resume: `La taxe de vente harmonisée s'applique dans cinq provinces en ${Y}. L'Ontario perçoit ${F.r(on)}, la Nouvelle-Écosse ${F.r(ns)} depuis le 1er avril 2025, et le Nouveau-Brunswick, Terre-Neuve-et-Labrador et l'Île-du-Prince-Édouard ${F.r(nb)}. Chacun de ces taux contient la même part fédérale de ${F.r(fed)} ; seule la part provinciale change. Sur ${F.c(1000)} avant taxes, la TVH est de ${F.c(ex('ON').tax)} en Ontario, de ${F.c(ex('NS').tax)} en Nouvelle-Écosse et de ${F.c(ex('NB').tax)} dans les trois autres. La province qui compte est celle du lieu de fourniture, en général celle où le bien est livré ou celle de l'adresse du client, et non celle du vendeur. Certains articles paient moins que le taux affiché, car une province peut rembourser sa part à la caisse, et l'épicerie de base ne paie rien. Le calculateur réunit le taux, l'article et le sens du calcul, et il accepte aussi la date d'une ancienne facture.`,
    faqs: [
      { q: 'Quelles provinces appliquent la TVH ?', a: `Cinq : l'Ontario, la Nouvelle-Écosse, le Nouveau-Brunswick, Terre-Neuve-et-Labrador et l'Île-du-Prince-Édouard. Le taux est de ${F.r(on)} en Ontario, de ${F.r(ns)} en Nouvelle-Écosse et de ${F.r(nb)} dans les trois autres. La Colombie-Britannique, la Saskatchewan, le Manitoba et le Québec gardent une taxe provinciale à part, et l'Alberta et les trois territoires n'ont que la TPS.` },
      { q: 'La TVH est-elle la même chose que la TPS ?', a: `La TVH contient la TPS. C'est une seule taxe, avec une part fédérale de ${F.r(fed)}, égale à la TPS, et une part provinciale qui varie. Un commerce d'une province participante affiche une seule ligne de TVH et n'ajoute jamais la TPS par-dessus. Là où la TVH ne s'applique pas, les mêmes ${F.r(fed)} paraissent seuls, sous le nom de TPS.` },
      { q: 'Quelle différence entre la TVH et la TVP ?', a: `La TVH est une seule taxe que le vendeur verse à l'agence fédérale, part provinciale comprise. La TVP est une taxe distincte gérée par la province elle-même, avec son inscription, ses exemptions et sa déclaration. Une entreprise récupère la TVH par ses crédits de taxe sur les intrants, alors que la TVP payée sur ses dépenses reste en général un coût.` },
      { q: 'La TVH a-t-elle baissé en Nouvelle-Écosse ?', a: `Oui. La part provinciale est passée de ${F.r(K.cur('NS').prov + 0.01)} à ${F.r(K.cur('NS').prov)} le 1er avril 2025, ce qui a ramené le total de ${F.r(K.rateAt('NS', 0))} à ${F.r(ns)}. La facture d'une vente faite avant cette date peut encore porter l'ancien taux, selon les règles de transition. Notre calculateur permet de choisir cette ancienne période pour vérifier une telle facture.` },
    ],
    body: (h) => `
<h2>Les cinq taux côte à côte</h2>
<p>Le ${h.src('cra_rates', 'tableau des taux de l’Agence du revenu du Canada')} sert de référence à chaque ligne ci-dessous. La dernière colonne donne le nombre par lequel diviser un total pour retrouver le prix avant taxes, ce que le ${h.a('inverse', 'calcul inverse')} fait pour vous.</p>
${h.table(['Province', 'TVH', 'Fédéral', 'Provincial', `Taxe sur ${h.c(100)}`, 'Total', 'Diviser par'], rows('fr'), `TVH en vigueur en ${Y}.`, ['l', 'r', 'r', 'r', 'r', 'r', 'r'])}
<p>Lisez d'abord la colonne provinciale quand un chiffre étonne. Une facture de ${h.c(1000)} à Halifax porte ${h.c(ex('NS').tax)} aujourd'hui, et ${h.c(nsOld.tax)} avant la baisse de 2025. Comparer une soumission de Moncton à une soumission de Toronto, c'est voir un écart de ${h.c(ex('NB').tax - ex('ON').tax)} par tranche de ${h.c(1000)} qui n'a rien à voir avec les prix des vendeurs.</p>
<h2>La province qui compte est rarement celle du vendeur</h2>
<p>Un vendeur inscrit facture le taux du lieu de fourniture. Les ${h.src('cra_place', 'règles du lieu de fourniture')} disent qu'un bien prend le taux de la province de livraison, et que la plupart des services prennent celui de l'adresse du client. Un commerce d'Edmonton qui expédie ${h.c(200)} de marchandises à Fredericton perçoit ${h.c(ship.tax)}, et non les ${h.c(abHome.tax)} qu'il demanderait à son comptoir. Le ${h.a('lieu', 'calculateur du lieu de fourniture')} détaille chaque type de vente.</p>
<h2>Quand le taux affiché n'est pas celui que vous payez</h2>
<p>Les cinq provinces rendent leur part sur les livres imprimés, comme l'indique ${h.src('gi065', 'l’info-fiche GI-065')} : un livre à ${h.c(100)} au Nouveau-Brunswick coûte ${h.c(bookNB.total)} et non ${h.c(K.add(100, 'NB').total)}. Les vêtements d'enfants suivent une autre règle. Selon ${h.src('gi063', 'l’info-fiche GI-063')}, l'Ontario, la Nouvelle-Écosse et l'Île-du-Prince-Édouard les remboursent, mais pas le Nouveau-Brunswick ni Terre-Neuve-et-Labrador : ${h.c(100)} de vêtements d'enfants font ${h.c(kidsNS.total)} à Halifax et ${h.c(kidsNB.total)} à Saint-Jean. Choisissez l'article dans le calculateur et il applique la bonne règle. Le tableau complet se trouve sur la ${h.a('articles', 'page des articles taxables')}.</p>
${h.mini('taxe', { t: 'Le même prix dans une autre province harmonisée', p: ['pr', 'mt'], d: { pr: 'NS', mt: 1000 } })}
<h2>Les taux de TVH pour 2027</h2>
<p>Le budget fédéral du ${h.day(budget)} n'a touché à aucun taux de TVH : ses ${h.src('budget2026', 'mesures de taxe de vente')} visent la massothérapie, un appareil de traitement du cancer et les institutions financières. Un nouveau taux irait dans le même tableau daté : les anciennes factures gardent ici leur ancien taux. L'${h.a('historique', 'historique des taux')} montre comment ce tableau est construit.</p>
`,
  },
});
