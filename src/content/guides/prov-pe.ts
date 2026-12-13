import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const c = K.cur('PE'), rate = K.rate('PE'), old = K.rateAt('PE', 0), since = K.periods('PE')[1].from, lastOld = K.periodEnd('PE', 0) as string, first = K.periods('PE')[0].from;
const a50 = K.add(50, 'PE'), back = K.remove(92, 'PE'), shoes = K.add(70, 'PE', 'kids'), shoesFull = K.add(70, 'PE'), book = K.add(35, 'PE', 'book'), groc = K.add(90, 'PE', 'grocery');
const cart = K.add(70, 'PE', 'kids').total + K.add(35, 'PE', 'book').total + K.add(90, 'PE', 'grocery').total + K.add(45, 'PE').total;
const cartFull = K.add(70 + 35 + 45, 'PE').total + 90;
const gift = K.add(45, 'PE');
const qs = K.quickRate('PE', 'PE', 'services').rate, qg = K.quickRate('PE', 'PE', 'goods').rate;

export default defineGuide({
  id: 'prov-pe', group: 'prov', order: 50, tool: 'taxe',
  toolArg: { pr: 'PE', mt: 100, ar: 'kids' },
  related: ['articles', 'hst', 'arrondi', 'prov-ns', 'methode-rapide'],
  sources: ['cra_rates', 'gi063', 'gi065', 'cra_type', 'rc4058'],
  en: {
    slug: 'pei-hst-calculator',
    nav: 'Prince Edward Island', card: `${E.r(rate)} HST, with children's clothing, footwear and books at ${E.r(c.fed)}: the basket worked out.`,
    title: `HST PEI ${Y}: ${E.r(rate)} Calculator, Kids and Books at ${E.r(c.fed)}`,
    description: `HST Prince Edward Island ${Y}: add or remove ${E.r(rate)}, and see how children's clothing, footwear and books come down to ${E.r(c.fed)} at the till. Free, no sign-up asked.`,
    h1: `HST in Prince Edward Island in ${Y}: ${E.r(rate)}, or ${E.r(c.fed)} on some items`,
    intro: 'In PEI, the HST you pay depends on the item. Choose what you bought: the calculator applies the provincial rebate when there is one, and works in both directions.',
    resume: `Prince Edward Island charges ${E.r(rate)} of Harmonized Sales Tax in ${Y}: ${E.r(c.fed)} federal and ${E.r(c.prov)} provincial, since ${E.day(since)}. Before that the rate was ${E.r(old)}. On ${E.c(50)} before tax, you pay ${E.c(a50.tax)} of HST and ${E.c(a50.total)} in all, and a total of ${E.c(92)} comes from a price of ${E.c(back.pre)}. The same trip to the shops can mix three rates. Children's clothing and footwear and printed books get the provincial part back at the till, so they pay ${E.r(c.fed)}. Basic groceries pay nothing. Almost everything else pays the full rate, including restaurant meals and diapers, which Nova Scotia and Ontario rebate but the Island does not. A receipt with several lines is therefore not a simple 15% of the total, and this page shows how to check one.`,
    faqs: [
      { q: 'What is the HST rate in PEI?', a: `It is ${E.r(rate)} in ${Y}, including ${E.r(c.fed)} federal and ${E.r(c.prov)} provincial. The rate took effect on ${E.day(since)}; it was ${E.r(old)} from ${E.day(first)} to ${E.day(lastOld)}. Prince Edward Island has no separate provincial sales tax, so one HST line appears on a receipt, and it may cover items taxed at different effective rates.` },
      { q: 'Are children’s shoes taxed in PEI?', a: `They pay ${E.r(c.fed)} rather than ${E.r(rate)} when the province's rebate is applied at the till. On ${E.c(70)}, that is ${E.c(shoes.tax)} of tax instead of ${E.c(shoesFull.tax)}. The rule covers footwear with an insole of 24.25 cm or less and excludes sports-only items such as skates or cleats. Adult sizes bought for a child do not qualify.` },
      { q: 'Why does my PEI receipt not come to exactly 15% tax?', a: `Most likely it mixes items. Groceries such as milk and bread are zero-rated, and books and children's clothes normally pay ${E.r(c.fed)}, so the total tax is lower than ${E.r(rate)} of the bill. A cent of difference on a single line can also come from rounding. Check each line with the calculator, choosing the item type.` },
    ],
    body: (h) => `
<h2>PEI HST on a real basket, line by line</h2>
<p>Take one trip to a Charlottetown shopping centre. The rate on the sign is ${h.r(rate)}, yet four items end up with three different results, following the ${h.src('cra_type', 'type of supply')} and the provincial rebates.</p>
${h.table(['Item', 'Price', 'Rate paid', 'Tax', 'Total'], [
  ['Child’s running shoes', h.c(70), h.r(c.fed), h.c(shoes.tax), h.c(shoes.total)],
  ['Printed novel', h.c(35), h.r(c.fed), h.c(book.tax), h.c(book.total)],
  ['Basic groceries', h.c(90), h.r(0), h.c(groc.tax), h.c(groc.total)],
  ['Adult sweater', h.c(45), h.r(rate), h.c(gift.tax), h.c(gift.total)],
], 'Each line at its own effective rate.', ['l', 'r', 'r', 'r', 'r'])}
<p>The bill is ${h.c(cart)}. When a line looks wrong, compare it with the item type before assuming an error at the till. A person who assumes ${h.r(rate)} on everything except groceries would expect ${h.c(cartFull)}. The ${h.a('articles', 'taxable items page')} has the same comparison for other provinces, and the ${h.a('arrondi', 'rounding page')} deals with a cent or two of difference.</p>
<h2>What the rebate covers, and where it stops</h2>
<p>${h.src('gi063', 'Info Sheet GI-063')} lists Prince Edward Island for children's clothing and footwear but not for diapers or car seats, which is a narrower list than Ontario's. Clothing qualifies up to girls' size 16 or boys' size 20, or sizes XS to L where no Canada standard size applies. Adult sizes do not qualify, even when bought for a child, nor do costumes or sports-only garments.</p>
<p>Printed books qualify under ${h.src('gi065', 'Info Sheet GI-065')}, along with audio versions that are mainly a reading of a printed book. Magazines, newspapers, catalogues and colouring books do not, and neither do e-books. Those sheets date from 2014 and show the provincial part of the time, ${h.r(K.periods('PE')[0].prov)}: the rebate equals the provincial part, now ${h.r(c.prov)}. If a store charged the full rate, the rebate can be claimed afterward from the Canada Revenue Agency on Form GST189, within four years after the provincial part became payable; no payment is made on a total rebate of two dollars or less.</p>
${h.mini('taxe', { t: 'Your item on the Island', p: ['mt', 'ar'], d: { pr: 'PE', mt: 70, ar: 'book' } })}
<h2>Before ${h.day(since)}</h2>
<p>The ${h.src('cra_rates', 'Canada Revenue Agency table')} shows ${h.r(old)} until ${h.day(lastOld)}. Note that the Island moved three months after New Brunswick and Newfoundland and Labrador, so a dated invoice from that summer differs between the Atlantic provinces. On ${h.c(1000)}, the tax was ${h.c(K.add(1000, 'PE', 'standard', 0).tax)} then and is ${h.c(K.add(1000, 'PE').tax)} now. The period list in the calculator covers both, and the ${h.a('historique', 'rate history')} gives every date.</p>
<h2>For an Island business</h2>
<p>A retailer selling mixed goods must code each product correctly: the rebate is a matter of the item, not of the store. On the ${h.a('methode-rapide', 'Quick Method')}, the ${h.src('rc4058', 'guide RC4058')} gives ${h.r(qs)} for services and ${h.r(qg)} for businesses buying goods for resale on sales made here, on revenue including tax. Zero-rated sales such as groceries stay out of that calculation. A business below the ${h.a('petit-fournisseur', 'small supplier threshold')} need not register at all.</p>
`,
  },
  fr: {
    slug: 'calcul-tvh-ile-du-prince-edouard',
    nav: 'Île-du-Prince-Édouard', card: `La TVH à ${F.r(rate)}, avec vêtements et chaussures d’enfants et livres à ${F.r(c.fed)} : le panier calculé.`,
    title: `TVH Île-du-Prince-Édouard ${Y} : ${F.r(rate)}, enfants à ${F.r(c.fed)}`,
    description: `TVH Île-du-Prince-Édouard ${Y} : ajoutez ou enlevez ${F.r(rate)}, et voyez les vêtements, chaussures d’enfants et livres passer à ${F.r(c.fed)} à la caisse. Gratuit, sans compte.`,
    h1: `La TVH à l’Île-du-Prince-Édouard en ${Y} : ${F.r(rate)}, ou ${F.r(c.fed)} sur certains articles`,
    intro: 'À l’Île-du-Prince-Édouard, la TVH payée dépend de l’article. Choisissez ce que vous avez acheté : le calculateur applique le remboursement provincial s’il existe, dans les deux sens.',
    resume: `L'Île-du-Prince-Édouard applique une taxe de vente harmonisée de ${F.r(rate)} en ${Y} : ${F.r(c.fed)} au fédéral et ${F.r(c.prov)} à la province, depuis le ${F.day(since)}. Auparavant, le taux était de ${F.r(old)}. Sur ${F.c(50)} avant taxes, vous payez ${F.c(a50.tax)} de TVH et ${F.c(a50.total)} en tout, et un total de ${F.c(92)} vient d'un prix de ${F.c(back.pre)}. Une même sortie au magasin peut mêler trois taux. Les vêtements et chaussures d'enfants et les livres imprimés récupèrent la part provinciale à la caisse : ils paient ${F.r(c.fed)}. L'épicerie de base ne paie rien. Presque tout le reste paie le plein taux, y compris les repas au restaurant et les couches, que la Nouvelle-Écosse et l'Ontario remboursent mais pas l'Île. Un reçu de plusieurs lignes n'est donc pas un simple 15 % du total, et cette page montre comment le vérifier.`,
    faqs: [
      { q: 'Quel est le taux de la TVH à l’Île-du-Prince-Édouard ?', a: `Il est de ${F.r(rate)} en ${Y}, dont ${F.r(c.fed)} au fédéral et ${F.r(c.prov)} à la province. Ce taux est entré en vigueur le ${F.day(since)} ; il était de ${F.r(old)} du ${F.day(first)} au ${F.day(lastOld)}. L'Île n'a pas de taxe de vente provinciale distincte : une seule ligne de TVH figure sur un reçu, et elle peut couvrir des articles à des taux effectifs différents.` },
      { q: 'Les chaussures d’enfants sont-elles taxées à l’Île-du-Prince-Édouard ?', a: `Elles paient ${F.r(c.fed)} plutôt que ${F.r(rate)} quand le remboursement provincial s'applique à la caisse. Sur ${F.c(70)}, cela fait ${F.c(shoes.tax)} de taxe au lieu de ${F.c(shoesFull.tax)}. La règle couvre les chaussures dont la semelle intérieure mesure 24,25 cm ou moins et exclut les articles réservés au sport, comme les patins. Les tailles adultes achetées pour un enfant n'y ont pas droit.` },
      { q: 'Pourquoi mon reçu de l’Île ne donne-t-il pas exactement 15 % de taxe ?', a: `Il mêle sans doute plusieurs articles. L'épicerie comme le lait et le pain est détaxée, et les livres et vêtements d'enfants paient normalement ${F.r(c.fed)} : la taxe totale est donc inférieure à ${F.r(rate)} de la facture. Un cent d'écart sur une ligne peut aussi venir de l'arrondi. Vérifiez chaque ligne avec le calculateur, en choisissant le type d'article.` },
    ],
    body: (h) => `
<h2>TVH à l'Île-du-Prince-Édouard : un vrai panier, ligne par ligne</h2>
<p>Prenons une sortie dans un centre commercial de Charlottetown. Le taux affiché est de ${h.r(rate)}, et pourtant quatre articles donnent trois résultats différents, selon le ${h.src('cra_type', 'type de fourniture')} et les remboursements provinciaux.</p>
${h.table(['Article', 'Prix', 'Taux payé', 'Taxe', 'Total'], [
  ['Espadrilles d’enfant', h.c(70), h.r(c.fed), h.c(shoes.tax), h.c(shoes.total)],
  ['Roman imprimé', h.c(35), h.r(c.fed), h.c(book.tax), h.c(book.total)],
  ['Épicerie de base', h.c(90), h.r(0), h.c(groc.tax), h.c(groc.total)],
  ['Chandail d’adulte', h.c(45), h.r(rate), h.c(gift.tax), h.c(gift.total)],
], 'Chaque ligne à son taux effectif.', ['l', 'r', 'r', 'r', 'r'])}
<p>La facture est de ${h.c(cart)}. Quand une ligne semble fausse, comparez-la au type d'article avant de conclure à une erreur de caisse. Qui suppose ${h.r(rate)} sur tout sauf l'épicerie s'attend à ${h.c(cartFull)}. La ${h.a('articles', 'page des articles taxables')} fait la même comparaison pour les autres provinces, et la ${h.a('arrondi', 'page sur l’arrondi')} traite des écarts d'un cent ou deux.</p>
<h2>Ce que couvre le remboursement, et où il s'arrête</h2>
<p>L'${h.src('gi063', 'info-fiche GI-063')} nomme l'Île-du-Prince-Édouard pour les vêtements et chaussures d'enfants, mais pas pour les couches ni les sièges d'auto : la liste est plus courte que celle de l'Ontario. Les vêtements y ont droit jusqu'à la taille 16 pour les filles ou 20 pour les garçons, ou de TP à G s'il n'y a pas de taille normalisée canadienne. Les tailles adultes n'y ont pas droit, même achetées pour un enfant, pas plus que les costumes ou les vêtements réservés au sport.</p>
<p>Les livres imprimés y ont droit selon l'${h.src('gi065', 'info-fiche GI-065')}, ainsi que les versions audio qui sont surtout la lecture d'un livre imprimé. Les magazines, journaux, catalogues et cahiers à colorier n'y ont pas droit, ni les livres numériques. Ces fiches datent de 2014 et indiquent la part de l'époque, ${h.r(K.periods('PE')[0].prov)} ; le remboursement équivaut à la part provinciale, aujourd'hui de ${h.r(c.prov)}. Si un commerce a facturé le plein taux, le remboursement peut se demander ensuite à l'Agence du revenu du Canada avec le formulaire GST189, dans les quatre ans suivant le jour où la part provinciale est devenue payable ; rien n'est versé si le total du remboursement est de deux dollars ou moins.</p>
${h.mini('taxe', { t: 'Votre article sur l’Île', p: ['mt', 'ar'], d: { pr: 'PE', mt: 70, ar: 'book' } })}
<h2>Avant le ${h.day(since)}</h2>
<p>Le ${h.src('cra_rates', 'tableau de l’Agence du revenu du Canada')} indique ${h.r(old)} jusqu'au ${h.day(lastOld)}. L'Île a changé trois mois après le Nouveau-Brunswick et Terre-Neuve-et-Labrador : une facture datée de cet été-là diffère donc d'une province de l'Atlantique à l'autre. Sur ${h.c(1000)}, la taxe était de ${h.c(K.add(1000, 'PE', 'standard', 0).tax)} à l'époque et de ${h.c(K.add(1000, 'PE').tax)} aujourd'hui. La liste des périodes du calculateur couvre les deux, et l'${h.a('historique', 'historique des taux')} donne chaque date.</p>
<h2>Pour une entreprise de l'Île</h2>
<p>Un détaillant aux produits variés doit coder chaque article correctement : le remboursement dépend de l'article, pas du magasin. À la ${h.a('methode-rapide', 'méthode rapide')}, le ${h.src('rc4058', 'guide RC4058')} donne ${h.r(qs)} pour les services et ${h.r(qg)} pour les entreprises qui achètent des biens à revendre, sur les ventes faites ici, taxes comprises. Les ventes détaxées comme l'épicerie restent hors de ce calcul. Une entreprise sous le ${h.a('petit-fournisseur', 'seuil du petit fournisseur')} n'a pas à s'inscrire du tout.</p>
`,
  },
});
