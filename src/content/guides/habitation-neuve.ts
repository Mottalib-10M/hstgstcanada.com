import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const H = K.P.housing, nhrMax = H.nhrMax, nhrFull = H.nhrFullUpTo, nhrNone = H.nhrNoneFrom;
const fMax = H.fthbMax, fFull = H.fthbFullUpTo, fNone = H.fthbNoneFrom;
const budget = K.P.watch.federal_budget;
const h3 = K.housing({ price: 300000, prov: 'AB', first: false }), h3f = K.housing({ price: 300000, prov: 'AB', first: true });
const h4 = K.housing({ price: 400000, prov: 'AB', first: false }), h6 = K.housing({ price: 600000, prov: 'ON', first: true });
const h6no = K.housing({ price: 600000, prov: 'ON', first: false });
const h1m = K.housing({ price: 1000000, prov: 'AB', first: true }), h125 = K.housing({ price: 1250000, prov: 'AB', first: true });

export default defineGuide({
  id: 'habitation-neuve', group: 'biz', order: 17, tool: 'logement',
  toolArg: { mt: 600000, pr: 'ON', pa: 'oui' },
  related: ['prov-on', 'prov-bc', 'prov-qc', 'lieu', 'hst'],
  sources: ['rc4028', 'cra_fthb'],
  en: {
    slug: 'gst-new-housing-rebate-calculator',
    nav: 'New home rebates', card: `The first-time buyer rebate wipes out the GST up to ${E.m(fFull)}. The older rebate stops at ${E.m(nhrNone)}.`,
    title: `GST New Housing Rebate ${Y}: First-Time Buyer Calculator`,
    description: `GST new housing rebate ${Y}: the federal rebate up to ${E.m(nhrMax)} and the first-time buyer rebate up to ${E.m(fMax)}, by price and province, with conditions and dates.`,
    h1: `GST on a new home in ${Y}: the housing and first-time buyer rebates`,
    intro: 'Enter the price of a new home bought from a builder, the province and whether you qualify as a first-time buyer. The calculator gives the federal rebates and what is left.',
    resume: `A buyer of a new home pays GST, or the federal part of HST, at ${E.r(K.cur('ON').fed)} on the price, and two federal rebates can reduce it. The GST/HST new housing rebate gives back ${E.p(H.nhrShare, 0)} of that tax, up to ${E.m(nhrMax)}, in full up to ${E.m(nhrFull)}, then fades to nothing at ${E.m(nhrNone)}. The first-time home buyer rebate covers the rest of the federal tax up to ${E.m(fMax)}, in full up to ${E.m(fFull)}, then fades to nothing at ${E.m(fNone)}. So an eligible buyer at ${E.m(600000)} in Ontario gets ${E.m(h6.fthb)} back and owes no federal tax, and a buyer at ${E.m(1250000)} gets ${E.m(h125.fthb)} and keeps ${E.m(h125.net)} of tax to pay. The provincial part of HST is a separate matter. Ontario, for example, has its own rebates, which this page mentions but does not calculate. The agreement must be signed on or after March 20, 2025 and before ${H.fthbAgreementBeforeYear}.`,
    faqs: [
      { q: 'Who counts as a first-time buyer for the GST rebate?', a: `You must be at least 18, a Canadian citizen or permanent resident, and acquiring the home as your primary place of residence. Neither you nor your spouse or common-law partner can have lived in a home that either of you owned as a primary residence, in the current calendar year or the four before it. The Canada Revenue Agency page lists the details.` },
      { q: 'Does the first-time buyer rebate cover the Ontario part of HST?', a: `No. The federal rebate reduces only the federal part. On ${E.m(600000)} in Ontario, the federal part is ${E.m(h6.gst)} and the provincial part is ${E.m(h6.provPart)}. That second amount is handled by Ontario's own rebates, including a new housing rebate of up to ${E.m(H.onNewHousingMax)} and further measures that have their own conditions, so check them with the builder.` },
      { q: 'Is the rebate available on a resale home?', a: `The first-time buyer rebate described here concerns new homes, since GST does not normally apply to a resale by an owner who lived in it. In general, it covers homes bought from a builder, homes you have built on your own land, and certain co-op or similar arrangements, each with its own conditions. Ask whether GST applies at all before counting on it.` },
      { q: 'When must I apply for the GST new home rebates?', a: `Generally within two years of the relevant date, and many buyers simply have the builder credit the rebate on closing, with the buyer signing the form. The date varies by the type of purchase, such as the transfer of ownership. An agreement signed before March 20, 2025 and later varied or assigned does not qualify for the first-time buyer rebate.` },
    ],
    body: (h) => `
<h2>What each rebate does across the price range</h2>
<p>These figures take the federal tax at ${h.r(K.cur('ON').fed)}, as the ${h.src('rc4028', 'guide on new housing rebates (RC4028)')} and the ${h.src('cra_fthb', 'first-time buyer page')} describe.</p>
${h.table(['Price before tax', 'Federal tax', 'New housing rebate', 'First-time buyer rebate', 'Federal tax left'], [
  [h.m(300000), h.m(h3f.gst), h.m(h3f.nhr), h.m(h3f.fthb), h.m(h3f.net)],
  [h.m(400000), h.m(h4.gst), h.m(h4.nhr), h.m(K.housing({ price: 400000, prov: 'AB', first: true }).fthb), h.m(K.housing({ price: 400000, prov: 'AB', first: true }).net)],
  [h.m(600000), h.m(h6.gst), h.m(h6.nhr), h.m(h6.fthb), h.m(h6.net)],
  [h.m(1000000), h.m(h1m.gst), h.m(h1m.nhr), h.m(h1m.fthb), h.m(h1m.net)],
  [h.m(1250000), h.m(h125.gst), h.m(h125.nhr), h.m(h125.fthb), h.m(h125.net)],
], 'For a buyer who meets every condition. Not a substitute for the official rebate calculation.', ['r', 'r', 'r', 'r', 'r'])}
<p>A buyer who is not a first-time buyer gets less. At ${h.m(300000)}, the new housing rebate alone gives ${h.m(h3.nhr)}, leaving ${h.m(h3.net)} of federal tax. At ${h.m(600000)}, it gives nothing, and the ${h.m(h6no.gst)} remains.</p>
<h2>The conditions</h2>
<ul>
<li>You are at least 18 and a Canadian citizen or permanent resident.</li>
<li>You have not lived, in the current calendar year or the four before, in a home that you or your spouse or common-law partner owned as a primary residence.</li>
<li>The purchase agreement dates from March 20, 2025 or later and comes before ${H.fthbAgreementBeforeYear}.</li>
<li>Construction begins before ${H.fthbAgreementBeforeYear} and the home is substantially completed before ${H.fthbCompletedBeforeYear}.</li>
<li>The home is your primary place of residence.</li>
</ul>
<p>An agreement signed before March 20, 2025 does not become eligible through a later change or assignment. The official form works out the amount; the fading ranges here use straight lines between the limits shown.</p>
${h.mini('logement', { t: 'A home at the top of the full rebate', p: ['mt'], d: { mt: 1000000, pr: 'NS', pa: 'oui' } })}
<h2>The provincial part of HST</h2>
<p>In HST provinces the bill carries a second, larger amount that the federal rebates leave untouched. On ${h.m(600000)} in Ontario, that is ${h.m(h6.provPart)}. Ontario's new housing rebate takes ${h.p(H.onNewHousingShare, 0)} of the provincial part, up to ${h.m(H.onNewHousingMax)}, and the province also has its own measures with their own conditions, which RC4028 outlines. Nova Scotia, New Brunswick, Newfoundland and Labrador and Prince Edward Island have their own rules too. Quebec's QST has a separate rebate, run by Revenu Québec. Ask your builder which amounts are built into the price, because builder quotes often assume rebates already assigned to them.</p>
<h2>What this page does not cover, and what may change</h2>
<p>The calculator concerns new homes bought from a builder. Owner-built homes, substantial renovations, co-op shares and rentals have their own routes. The federal budget set for ${h.day(budget)} had not been tabled when this page was checked, and if it changes these rebates, this page will be reread and updated.</p>
<p>For the place of supply on real property, see ${h.a('lieu', 'out-of-province sales')}.</p>
`,
  },
  fr: {
    slug: 'remboursement-tps-habitation-neuve',
    nav: 'Habitation neuve', card: `Le remboursement pour premier acheteur efface la TPS jusqu’à ${F.m(fFull)}. L’ancien s’arrête à ${F.m(nhrNone)}.`,
    title: `Remboursement TPS habitation neuve ${Y} : premier acheteur`,
    description: `Remboursement TPS habitation neuve ${Y} : jusqu'à ${F.m(nhrMax)} au fédéral et ${F.m(fMax)} pour le premier acheteur, selon le prix, la province et les conditions.`,
    h1: `La TPS sur une habitation neuve en ${Y} : les remboursements`,
    intro: 'Entrez le prix d’une habitation neuve achetée à un constructeur, la province et si vous êtes un premier acheteur admissible. Le calculateur donne les remboursements fédéraux et ce qui reste.',
    resume: `L'acheteur d'une habitation neuve paie la TPS, ou la part fédérale de la TVH, à ${F.r(K.cur('ON').fed)} sur le prix, et deux remboursements fédéraux peuvent la réduire. Le remboursement pour habitations neuves rend ${F.p(H.nhrShare, 0)} de cette taxe, jusqu'à ${F.m(nhrMax)}, en entier jusqu'à ${F.m(nhrFull)}, puis s'éteint à ${F.m(nhrNone)}. Le remboursement pour les premiers acheteurs couvre le reste de la taxe fédérale jusqu'à ${F.m(fMax)}, en entier jusqu'à ${F.m(fFull)}, puis s'éteint à ${F.m(fNone)}. Un acheteur admissible à ${F.m(600000)} en Ontario récupère donc ${F.m(h6.fthb)} et ne doit aucune taxe fédérale, et un acheteur à ${F.m(1250000)} récupère ${F.m(h125.fthb)} et garde ${F.m(h125.net)} de taxe à payer. La part provinciale de la TVH est une autre affaire. L'Ontario, par exemple, a ses propres remboursements, que cette page mentionne sans les calculer. La convention doit être signée le 20 mars 2025 ou après, et avant ${H.fthbAgreementBeforeYear}.`,
    faqs: [
      { q: 'Qui est un premier acheteur pour le remboursement de la TPS ?', a: `Il faut avoir au moins 18 ans, être citoyen canadien ou résident permanent, et acquérir l'habitation comme résidence principale. Ni vous ni votre époux ou conjoint de fait ne devez avoir vécu dans une habitation dont l'un de vous était propriétaire comme résidence principale, pendant l'année civile en cours ou les quatre précédentes. La page de l'Agence du revenu du Canada donne les détails.` },
      { q: 'Le remboursement couvre-t-il la part ontarienne de la TVH ?', a: `Non. Le remboursement fédéral réduit seulement la part fédérale. Sur ${F.m(600000)} en Ontario, la part fédérale est de ${F.m(h6.gst)} et la part provinciale de ${F.m(h6.provPart)}. Ce second montant relève des remboursements propres à l'Ontario, dont un remboursement pour habitations neuves pouvant atteindre ${F.m(H.onNewHousingMax)} et d'autres mesures à conditions distinctes : vérifiez-les avec le constructeur.` },
      { q: 'Le remboursement s’applique-t-il à une habitation de revente ?', a: `Le remboursement pour premiers acheteurs décrit ici vise les habitations neuves, car la TPS ne s'applique pas en principe à la revente par un propriétaire qui y a vécu. En général, il couvre les habitations achetées à un constructeur, celles que vous faites bâtir sur votre terrain et certains montages en coopérative, chacun avec ses conditions. Vérifiez d'abord si la TPS s'applique avant d'y compter.` },
      { q: 'Quand demander les remboursements de TPS pour une habitation neuve ?', a: `En général dans les deux ans suivant la date applicable, et bien des acheteurs laissent simplement le constructeur créditer le remboursement à la clôture, en signant le formulaire. La date varie selon le type d'achat, comme le transfert de propriété. Une convention signée avant le 20 mars 2025 et ensuite modifiée ou cédée ne donne pas droit au remboursement pour premiers acheteurs.` },
    ],
    body: (h) => `
<h2>Ce que fait chaque remboursement selon le prix</h2>
<p>Ces chiffres prennent la taxe fédérale à ${h.r(K.cur('ON').fed)}, selon le ${h.src('rc4028', 'guide des remboursements pour habitations neuves (RC4028)')} et la ${h.src('cra_fthb', 'page sur les premiers acheteurs')}.</p>
${h.table(['Prix avant taxes', 'Taxe fédérale', 'Habitations neuves', 'Premiers acheteurs', 'Taxe fédérale restante'], [
  [h.m(300000), h.m(h3f.gst), h.m(h3f.nhr), h.m(h3f.fthb), h.m(h3f.net)],
  [h.m(400000), h.m(h4.gst), h.m(h4.nhr), h.m(K.housing({ price: 400000, prov: 'AB', first: true }).fthb), h.m(K.housing({ price: 400000, prov: 'AB', first: true }).net)],
  [h.m(600000), h.m(h6.gst), h.m(h6.nhr), h.m(h6.fthb), h.m(h6.net)],
  [h.m(1000000), h.m(h1m.gst), h.m(h1m.nhr), h.m(h1m.fthb), h.m(h1m.net)],
  [h.m(1250000), h.m(h125.gst), h.m(h125.nhr), h.m(h125.fthb), h.m(h125.net)],
], 'Pour un acheteur qui remplit toutes les conditions. Ne remplace pas le calcul officiel du remboursement.', ['r', 'r', 'r', 'r', 'r'])}
<p>Un acheteur qui n'est pas un premier acheteur reçoit moins. À ${h.m(300000)}, le remboursement pour habitations neuves donne seul ${h.m(h3.nhr)} et laisse ${h.m(h3.net)} de taxe fédérale. À ${h.m(600000)}, il ne donne rien, et les ${h.m(h6no.gst)} restent à payer.</p>
<h2>Les conditions</h2>
<ul>
<li>Vous avez au moins 18 ans et êtes citoyen canadien ou résident permanent.</li>
<li>Vous n'avez pas vécu, pendant l'année civile en cours ou les quatre précédentes, dans une habitation dont vous ou votre époux ou conjoint de fait étiez propriétaire comme résidence principale.</li>
<li>La convention d'achat date du 20 mars 2025 ou après, et d'avant ${H.fthbAgreementBeforeYear}.</li>
<li>La construction commence avant ${H.fthbAgreementBeforeYear} et l'habitation est achevée en grande partie avant ${H.fthbCompletedBeforeYear}.</li>
<li>L'habitation est votre résidence principale.</li>
</ul>
<p>Une convention signée avant le 20 mars 2025 ne devient pas admissible par une modification ou une cession ultérieure. Le formulaire officiel établit le montant ; les zones de baisse sont ici des droites entre les limites indiquées.</p>
${h.mini('logement', { t: 'Une habitation au sommet du remboursement complet', p: ['mt'], d: { mt: 1000000, pr: 'NS', pa: 'oui' } })}
<h2>La part provinciale de la TVH</h2>
<p>Dans les provinces à TVH, la facture porte un second montant, plus élevé, que les remboursements fédéraux laissent intact. Sur ${h.m(600000)} en Ontario, il atteint ${h.m(h6.provPart)}. Le remboursement ontarien pour habitations neuves prend ${h.p(H.onNewHousingShare, 0)} de la part provinciale, jusqu'à ${h.m(H.onNewHousingMax)}, et la province a d'autres mesures à conditions distinctes, que le guide RC4028 présente. La Nouvelle-Écosse, le Nouveau-Brunswick, Terre-Neuve-et-Labrador et l'Île-du-Prince-Édouard ont aussi leurs règles. La TVQ du Québec a son propre remboursement, géré par Revenu Québec. Demandez à votre constructeur quels montants sont intégrés au prix, car ses soumissions supposent souvent des remboursements déjà cédés.</p>
<h2>Ce que cette page ne couvre pas, et ce qui peut changer</h2>
<p>Le calculateur porte sur les habitations neuves achetées à un constructeur. Les maisons bâties par le propriétaire, les rénovations majeures, les parts de coopérative et les immeubles locatifs suivent d'autres voies. Le budget fédéral prévu le ${h.day(budget)} n'avait pas été déposé lors de la vérification de cette page : s'il modifie ces remboursements, elle sera relue et mise à jour.</p>
<p>Pour le lieu de fourniture d'un immeuble, voir ${h.a('lieu', 'les ventes hors province')}.</p>
`,
  },
});
