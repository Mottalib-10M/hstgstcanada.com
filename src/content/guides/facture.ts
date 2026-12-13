import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const I = K.P.invoice, t2 = I.tier2, t3 = I.tier3;
const on = K.add(650, 'ON'), qc = K.add(650, 'QC'), bc = K.add(650, 'BC'), yrs = K.P.itc.years;

export default defineGuide({
  id: 'facture', group: 'biz', order: 13, tool: 'facture',
  toolArg: { mt: 650, pr: 'ON' },
  related: ['cti', 'arrondi', 'petit-fournisseur', 'lieu', 'echeances'],
  sources: ['rc4022', 'cra_itc', 'rq_calc'],
  en: {
    slug: 'gst-hst-invoice-requirements',
    nav: 'What an invoice must show', card: `Three levels, at ${E.m(t2)} and ${E.m(t3)}: what a receipt must carry so the buyer can claim the tax back.`,
    title: `GST/HST Invoice Requirements ${Y}: ${E.m(t2)} and ${E.m(t3)} Rules`,
    description: `GST/HST invoice requirements ${Y}: what a receipt must show under ${E.m(t2)}, up to ${E.m(t3)} and above, and how one missing detail costs a buyer the tax credit.`,
    h1: `GST/HST invoice requirements in ${Y}: what to show at ${E.m(t2)} and ${E.m(t3)}`,
    intro: 'GST/HST invoice requirements depend on the amount of the sale. Enter the amount: the calculator lists what the invoice must show and the tax included in the total.',
    resume: `What an invoice must carry depends on the total of the sale. Under ${E.m(t2)}, the supplier's name, the invoice date and the total paid or payable are enough. From ${E.m(t2)} to under ${E.m(t3)}, add an indication of the GST/HST charged, the status of any exempt or zero-rated items on a mixed invoice, and the supplier's GST/HST registration number. From ${E.m(t3)}, add the buyer's name, a brief description of the goods or services, and the terms of payment. These rules come from the Canada Revenue Agency's guide for registrants, and they matter most to the buyer: a registered business can only claim an input tax credit if it holds this evidence before claiming. For a seller, a complete invoice avoids a call from customers. On ${E.c(650)} before tax in Ontario, the invoice shows ${E.c(on.tax)} of HST and a total of ${E.c(on.total)}.`,
    faqs: [
      { q: 'Do I need a GST number on an invoice under $100?', a: `No. Under ${E.m(t2)}, the agency asks only for the supplier's name, the invoice date and the total paid or payable. The registration number becomes necessary from ${E.m(t2)}. Many businesses print it on every receipt anyway, since customers often add expenses together and it saves a request for a new copy.` },
      { q: 'What must an invoice show for a sale of $500 or more?', a: `All the earlier details, plus the buyer's name or trade name, a brief description of what was sold and the terms of payment. So that is the supplier's name, date, total, tax charged, the status of any untaxed items, registration number, buyer, description and terms: nine details in all. A receipt without the buyer's name does not support an input tax credit at this level.` },
      { q: 'Do I show GST and QST separately on a Quebec invoice?', a: `Show each tax with its amount and your numbers for both when the rules ask for them. On ${E.c(650)} in Quebec, the GST is ${E.c(qc.fedTax)} and the QST ${E.c(qc.provTax)}, for ${E.c(qc.total)}. Revenu Québec sets out how to calculate the two amounts; the QST is worked out on the price excluding GST.` },
      { q: 'How long should I keep invoices for GST/HST?', a: `Six years from the end of the year they relate to, which the agency states in its guides, and it may ask for longer. A buyer also needs them to back an input tax credit, which can be claimed up to ${yrs} years later for most registrants. Destroying records earlier requires a written request and the agency's written approval.` },
    ],
    body: (h) => `
<h2>GST/HST invoice requirements: the three levels</h2>
<p>The ${h.src('rc4022', 'guide for registrants')} sets the levels by the total of the sale, not per item.</p>
${h.table(['Detail', `Under ${h.m(t2)}`, `${h.m(t2)} to under ${h.m(t3)}`, `${h.m(t3)} or more`], [
  ['Supplier’s name', 'Yes', 'Yes', 'Yes'],
  ['Invoice date', 'Yes', 'Yes', 'Yes'],
  ['Total paid or payable', 'Yes', 'Yes', 'Yes'],
  ['GST/HST charged, or an indication that it is included', 'No', 'Yes', 'Yes'],
  ['Status of exempt or zero-rated items on the invoice', 'No', 'Yes', 'Yes'],
  ['Supplier’s registration number', 'No', 'Yes', 'Yes'],
  ['Buyer’s name', 'No', 'No', 'Yes'],
  ['Brief description of goods or services', 'No', 'No', 'Yes'],
  ['Terms of payment', 'No', 'No', 'Yes'],
], 'Details required by the Canada Revenue Agency at each level.', ['l', 'l', 'l', 'l'])}
<h2>The same ${h.c(650)} invoice in three provinces</h2>
<p>The form of the tax line changes with the province, following the ${h.a('lieu', 'place of supply')}. In Ontario, one line: ${h.c(on.tax)} of HST, for ${h.c(on.total)}. In British Columbia, the GST of ${h.c(bc.fedTax)} and the PST of ${h.c(bc.provTax)} are separate taxes for ${h.c(bc.total)}, and a buyer recovers only the first. In Quebec, GST of ${h.c(qc.fedTax)} and QST of ${h.c(qc.provTax)} for ${h.c(qc.total)}, each recoverable under its own system (${h.src('rq_calc', 'how Revenu Québec calculates them')}).</p>
${h.mini('facture', { t: 'The level for your sale', p: ['mt', 'pr'], d: { mt: 120, pr: 'BC' } })}
<h2>Tax-included prices</h2>
<p>A seller may show one price with tax included, as long as the invoice says so. That is enough at the middle level, since the rule asks for an indication of the tax. A buyer who wants the amount can work it back from the total with the ${h.a('inverse', 'tax-removal calculator')}. Rounding differences of a cent between lines and the total are normal: see ${h.a('arrondi', 'how tax is rounded')}.</p>
<h2>Why the buyer checks these details</h2>
<p>The ${h.src('cra_itc', 'input tax credit rules')} require sufficient documentary evidence before the claim. In an audit, an expense over ${h.m(t3)} without a buyer name, or over ${h.m(t2)} without a registration number, can lose its credit even though the tax was truly paid. If you buy for your business, get a proper invoice at the time rather than asking months later, and check that a supplier's number is real: the agency offers an online check for GST/HST numbers, and Revenu Québec does the same for QST numbers.</p>
<h2>Several purchases, one invoice</h2>
<p>The levels apply to the total on the invoice, so a supplier who groups several small orders on one monthly statement must meet the level of that total. A statement of ${h.m(800)} needs the buyer's name, a description and the payment terms even if each order was under ${h.m(t2)}. Credit notes follow the same logic: they should name the original invoice and show the tax adjusted, so that both sides can correct the return for the period. Electronic invoices are fine as long as they carry the same details and you can produce them in an audit. A photo of a faded paper receipt kept in good order is safer than a receipt nobody can read.</p>
<h2>If you are not registered</h2>
<p>A small supplier that is not registered does not charge tax and has no number to show. Do not add a line that looks like GST: only registrants collect it. See the ${h.a('petit-fournisseur', 'small supplier test')} to know when that changes.</p>
`,
  },
  fr: {
    slug: 'facture-tps-tvh-mentions',
    nav: 'Mentions d’une facture', card: `Trois niveaux, à ${F.m(t2)} et ${F.m(t3)} : ce qu’un reçu doit porter pour que l’acheteur récupère la taxe.`,
    title: `Facture TPS/TVH ${Y} : mentions requises à ${F.m(t2)} et ${F.m(t3)}`,
    description: `Facture TPS/TVH ${Y} : ce qu'un reçu doit indiquer sous ${F.m(t2)}, jusqu'à ${F.m(t3)} et au-delà, le numéro d'inscription, et le crédit perdu si une mention manque.`,
    h1: `Les mentions d’une facture TPS/TVH en ${Y} : à ${F.m(t2)} et à ${F.m(t3)}`,
    intro: 'Une facture avec TPS/TVH porte plus ou moins de mentions selon le montant. Entrez le montant de la vente : le calculateur donne les mentions requises et la taxe comprise dans le total.',
    resume: `Ce qu'une facture doit porter dépend du total de la vente. Sous ${F.m(t2)}, le nom du fournisseur, la date de la facture et le total payé ou à payer suffisent. De ${F.m(t2)} à moins de ${F.m(t3)}, il faut ajouter une indication de la TPS/TVH facturée, le statut des articles exonérés ou détaxés sur une facture mixte et le numéro d'inscription du fournisseur. À partir de ${F.m(t3)}, on ajoute le nom de l'acheteur, une brève description des biens ou services et les conditions de paiement. Ces règles viennent du guide de l'Agence du revenu du Canada pour les inscrits, et elles comptent surtout pour l'acheteur : une entreprise inscrite ne peut demander un crédit de taxe sur les intrants que si elle détient ces pièces avant sa demande. Pour le vendeur, une facture complète évite les appels de clients. Sur ${F.c(650)} avant taxes en Ontario, la facture indique ${F.c(on.tax)} de TVH et un total de ${F.c(on.total)}.`,
    faqs: [
      { q: 'Faut-il un numéro de TPS sur une facture de moins de 100 $ ?', a: `Non. Sous ${F.m(t2)}, l'agence demande seulement le nom du fournisseur, la date de la facture et le total payé ou à payer. Le numéro d'inscription devient nécessaire à partir de ${F.m(t2)}. Bien des entreprises l'impriment tout de même sur chaque reçu, car les clients additionnent souvent leurs dépenses et cela évite de demander une nouvelle copie.` },
      { q: 'Que doit indiquer une facture de 500 $ ou plus ?', a: `Toutes les mentions précédentes, plus le nom ou la raison sociale de l'acheteur, une brève description de ce qui a été vendu et les conditions de paiement. Soit le fournisseur, la date, le total, la taxe, le statut des articles non taxés, le numéro d'inscription, l'acheteur, la description et les conditions : neuf mentions. Un reçu sans le nom de l'acheteur n'appuie pas un crédit à ce niveau.` },
      { q: 'Faut-il indiquer la TPS et la TVQ séparément au Québec ?', a: `Indiquez chaque taxe avec son montant et vos numéros pour les deux quand les règles le demandent. Sur ${F.c(650)} au Québec, la TPS est de ${F.c(qc.fedTax)} et la TVQ de ${F.c(qc.provTax)}, pour ${F.c(qc.total)}. Revenu Québec explique le calcul des deux montants : la TVQ se calcule sur le prix sans la TPS.` },
      { q: 'Combien de temps garder ses factures pour la TPS/TVH ?', a: `Six ans après la fin de l'année à laquelle elles se rapportent, selon les guides de l'agence, qui peut demander plus. Un acheteur en a aussi besoin pour appuyer un crédit de taxe sur les intrants, qu'il peut demander jusqu'à ${yrs} ans plus tard dans la plupart des cas. Détruire ses registres plus tôt exige une demande écrite et l'accord écrit de l'agence.` },
    ],
    body: (h) => `
<h2>La facture avec TPS/TVH : les trois niveaux</h2>
<p>Le ${h.src('rc4022', 'guide pour les inscrits')} fixe les niveaux selon le total de la vente, et non par article.</p>
${h.table(['Mention', `Moins de ${h.m(t2)}`, `De ${h.m(t2)} à moins de ${h.m(t3)}`, `${h.m(t3)} ou plus`], [
  ['Nom du fournisseur', 'Oui', 'Oui', 'Oui'],
  ['Date de la facture', 'Oui', 'Oui', 'Oui'],
  ['Total payé ou à payer', 'Oui', 'Oui', 'Oui'],
  ['TPS/TVH facturée, ou mention qu’elle est incluse', 'Non', 'Oui', 'Oui'],
  ['Statut des articles exonérés ou détaxés', 'Non', 'Oui', 'Oui'],
  ['Numéro d’inscription du fournisseur', 'Non', 'Oui', 'Oui'],
  ['Nom de l’acheteur', 'Non', 'Non', 'Oui'],
  ['Brève description des biens ou services', 'Non', 'Non', 'Oui'],
  ['Conditions de paiement', 'Non', 'Non', 'Oui'],
], 'Mentions exigées par l’Agence du revenu du Canada à chaque niveau.', ['l', 'l', 'l', 'l'])}
<h2>La même facture de ${h.c(650)} dans trois provinces</h2>
<p>La forme de la ligne de taxe change avec la province, selon le ${h.a('lieu', 'lieu de fourniture')}. En Ontario, une ligne : ${h.c(on.tax)} de TVH, pour ${h.c(on.total)}. En Colombie-Britannique, la TPS de ${h.c(bc.fedTax)} et la TVP de ${h.c(bc.provTax)} sont deux taxes distinctes pour ${h.c(bc.total)}, et l'acheteur ne récupère que la première. Au Québec, une TPS de ${h.c(qc.fedTax)} et une TVQ de ${h.c(qc.provTax)} pour ${h.c(qc.total)}, chacune récupérable dans son régime (${h.src('rq_calc', 'le calcul selon Revenu Québec')}).</p>
${h.mini('facture', { t: 'Le niveau de votre vente', p: ['mt', 'pr'], d: { mt: 120, pr: 'BC' } })}
<h2>Les prix taxes comprises</h2>
<p>Un vendeur peut afficher un seul prix, taxes comprises, pourvu que la facture le dise. Cela suffit au niveau intermédiaire, puisque la règle demande une indication de la taxe. L'acheteur qui veut le montant le retrouve à partir du total avec le ${h.a('inverse', 'calcul inverse')}. Les écarts d'un cent entre les lignes et le total sont normaux : voir ${h.a('arrondi', 'comment la taxe s’arrondit')}.</p>
<h2>Pourquoi l'acheteur vérifie ces mentions</h2>
<p>Les ${h.src('cra_itc', 'règles des crédits de taxe sur les intrants')} exigent des pièces justificatives suffisantes avant la demande. Lors d'une vérification, une dépense de plus de ${h.m(t3)} sans nom d'acheteur, ou de plus de ${h.m(t2)} sans numéro d'inscription, peut perdre son crédit même si la taxe a bien été payée. Si vous achetez pour votre entreprise, obtenez une vraie facture sur le moment plutôt que des mois plus tard, et vérifiez le numéro du fournisseur : l'agence offre une vérification en ligne pour la TPS/TVH, et Revenu Québec fait de même pour la TVQ.</p>
<h2>Plusieurs achats, une seule facture</h2>
<p>Les niveaux s'appliquent au total de la facture : un fournisseur qui regroupe plusieurs petites commandes sur un relevé mensuel doit respecter le niveau de ce total. Un relevé de ${h.m(800)} exige le nom de l'acheteur, une description et les conditions de paiement, même si chaque commande faisait moins de ${h.m(t2)}. Les notes de crédit suivent la même logique : elles doivent renvoyer à la facture d'origine et indiquer la taxe rajustée, pour que les deux parties corrigent leur déclaration. Une facture électronique convient si elle porte les mêmes mentions et que vous pouvez la produire lors d'une vérification. Une photo d'un reçu papier qui s'efface, bien classée, vaut mieux qu'un reçu illisible.</p>
<h2>Si vous n'êtes pas inscrit</h2>
<p>Un petit fournisseur non inscrit ne facture pas de taxe et n'a aucun numéro à indiquer. N'ajoutez pas de ligne qui ressemble à la TPS : seuls les inscrits la perçoivent. Le ${h.a('petit-fournisseur', 'critère du petit fournisseur')} dit quand cela change.</p>
`,
  },
});
