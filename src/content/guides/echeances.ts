import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const R = K.P.reporting, an = R.annualMax, qu = R.quarterlyMax, im = R.instalmentMin;
const inst = K.reporting({ revenue: 200000, prior: 4800, current: 5200 });

export default defineGuide({
  id: 'echeances', group: 'biz', order: 16, tool: 'periode',
  toolArg: { mt: 200000, in: 'oui', pv: 4800, cu: 5200 },
  related: ['cti', 'methode-rapide', 'petit-fournisseur', 'facture', 'prov-qc'],
  sources: ['rc4022', 'cra_deadlines', 'rc4058'],
  en: {
    slug: 'gst-hst-filing-deadlines',
    nav: 'Filing deadlines', card: `Annual, quarterly or monthly: your period and your dates, by sales, and instalments from ${E.m(im)}.`,
    title: `GST/HST Filing Deadlines ${Y}: Periods and Instalments`,
    description: `GST/HST filing deadlines ${Y}: your reporting period by annual sales, each due date, the June 15 rule for individuals and the instalments due from ${E.m(im)}.`,
    h1: `GST/HST filing deadlines in ${Y}: your period, your dates, your instalments`,
    intro: 'GST/HST filing deadlines depend on your yearly sales. Enter your sales and your net tax for last year and this year: the calculator gives your filing period and any instalments.',
    resume: `Your GST/HST filing period comes from your annual taxable sales. At ${E.m(an)} or less, you are assigned an annual period and may choose quarterly or monthly. From there up to ${E.m(qu)}, you are assigned quarterly and may choose monthly. Above ${E.m(qu)}, you file monthly. Monthly and quarterly returns and payments are due one month after the period ends, so March 31 leads to April 30. Annual filers generally have three months after the fiscal year-end. Individuals with business income and a December 31 year-end have a special date: the return by June 15, but any payment by April 30. Listed financial institutions have six months. Annual filers whose net tax reaches ${E.m(im)} in both the previous and current fiscal years must also pay quarterly instalments, usually a quarter of last year's net tax. With ${E.m(4800)} last year, each one is ${E.c(inst.instalment)}.`,
    faqs: [
      { q: 'When is GST/HST due for a sole proprietor?', a: `With business income on a personal return and a December 31 year-end, an annual filer has until June 15 to file but April 30 to pay. Interest applies to a balance left unpaid after April 30, so the June date does not delay the money. If a due date falls on a weekend or holiday, the agency accepts the next business day.` },
      { q: 'What are the GST/HST instalment dates?', a: `For a calendar fiscal year, April 30, July 31, October 31 and January 31 of the following year. In general terms, instalments fall due one month after the end of each fiscal quarter. Only annual filers pay them, and only when net tax reaches ${E.m(im)} in both the previous and the current fiscal years.` },
      { q: `What if my net tax turns out under ${E.m(im)} after I skip instalments?`, a: `Then nothing is owed, since the test looks at both years. The danger is the other way: if you estimate low, skip instalments and end above ${E.m(im)}, instalment interest can apply on what should have been paid at each date. When you are unsure, pay a quarter of last year's net tax each time, the usual basis for the amount.` },
      { q: 'Can I change my GST/HST reporting period?', a: `Yes, within limits. A business under ${E.m(an)} can move from annual to quarterly or monthly, and one under ${E.m(qu)} can move to monthly, generally by filing form GST20 or using the online service. Frequent filing costs more work but speeds up refunds, which helps exporters and other businesses whose credits exceed the tax they collect.` },
    ],
    body: (h) => `
<h2>Which period is yours</h2>
<p>The ${h.src('rc4022', 'guide for registrants')} assigns a period from your annual taxable sales, including those of associated businesses.</p>
${h.table(['Annual taxable sales', 'Assigned', 'Options', 'Return and payment due'], [
  [`${h.m(an)} or less`, 'Annual', 'Quarterly, monthly', 'Three months after the fiscal year-end'],
  [`Over ${h.m(an)} up to ${h.m(qu)}`, 'Quarterly', 'Monthly', 'One month after the quarter'],
  [`Over ${h.m(qu)}`, 'Monthly', 'None', 'One month after the month'],
], 'Listed financial institutions with annual periods have six months.', ['l', 'l', 'l', 'l'])}
<p>A new registrant is assigned from its expected sales. The period can be moved up if you want refunds faster, which suits exporters and anyone whose credits usually pass their collections.</p>
<h2>GST/HST filing deadlines for a calendar year</h2>
${h.table(['Filer', 'Period', 'Due'], [
  ['Monthly', 'March', 'April 30'],
  ['Quarterly', 'January to March', 'April 30'],
  ['Quarterly', 'April to June', 'July 31'],
  ['Quarterly', 'July to September', 'October 31'],
  ['Quarterly', 'October to December', 'January 31'],
  ['Annual, business', 'Calendar year', 'March 31'],
  ['Annual, individual with business income', 'Calendar year', 'Pay April 30, file June 15'],
], 'If the date falls on a weekend or public holiday, the next business day is accepted.', ['l', 'l', 'l'])}
<p>The ${h.src('cra_deadlines', 'agency’s deadlines page')} lists these rules for each filing frequency. Fiscal years that are not the calendar year shift each date by the same logic, so a business with a June 30 year-end files its annual return by September 30.</p>
<h2>Instalments</h2>
<p>Annual filers with net tax of ${h.m(im)} or more in both the previous and current fiscal years pay four instalments, due one month after each fiscal quarter. The usual amount is a quarter of last year's net tax. A business with ${h.m(4800)} last year and ${h.m(5200)} expected this year pays ${h.c(inst.instalment)} each time and settles the rest with the return. With ${h.m(2500)} last year, the same business pays none, since both years must reach the mark. You may base them on an estimate of the current year, but if the estimate proves too low, instalment interest can apply.</p>
${h.mini('periode', { t: 'A business just past the annual limit', p: ['mt'], d: { mt: 1600000, in: 'non', pv: 90000, cu: 95000 } })}
<h2>Choosing a shorter period</h2>
<p>The assigned period is the longest you may have, not a duty to wait. A business that usually gets refunds, such as an exporter whose sales are zero-rated, gets its money sooner by filing monthly. A business that usually owes tax keeps the money longer on an annual period, though it must set the tax aside, since what it collects from customers is held in trust for the government. The extra returns are cheap with accounting software and costly by hand, so count that before moving.</p>
<h2>What happens if you are late</h2>
<p>Late returns and late payments can bring penalties and interest. File on time even if you cannot pay in full, because the failure-to-file penalty is a separate charge. If you owe nothing, a return is still due: registrants must file for each period, including a nil return.</p>
<h2>Quebec and records</h2>
<p>In Quebec, the GST and the QST usually use the same reporting period and are filed together with Revenu Québec, so the two taxes share their dates. Keep your records for six years, as the ${h.src('rc4058', 'agency’s guides')} ask, since the claim for ${h.a('cti', 'an input tax credit')} depends on them. See how the ${h.a('methode-rapide', 'Quick Method')} changes the calculation but not the dates.</p>
`,
  },
  fr: {
    slug: 'echeances-tps-tvh',
    nav: 'Échéances', card: `Annuelle, trimestrielle ou mensuelle : votre période et vos dates selon vos ventes, et les acomptes dès ${F.m(im)}.`,
    title: `Échéances TPS/TVH ${Y} : périodes, dates et acomptes`,
    description: `Échéances TPS/TVH ${Y} : votre période selon vos ventes annuelles, chaque date limite, la règle du 15 juin pour les particuliers et les acomptes dès ${F.m(im)}.`,
    h1: `Les échéances TPS/TVH en ${Y} : votre période, vos dates, vos acomptes`,
    intro: 'Les échéances de TPS/TVH dépendent de vos ventes annuelles. Entrez vos ventes et votre taxe nette de l’an dernier et de cette année : le calculateur donne votre période de déclaration et vos acomptes.',
    resume: `Votre période de déclaration de TPS/TVH dépend de vos ventes taxables annuelles. À ${F.m(an)} ou moins, on vous attribue une période annuelle, et vous pouvez choisir la période trimestrielle ou mensuelle. De là jusqu'à ${F.m(qu)}, la période attribuée est trimestrielle, avec l'option mensuelle. Au-delà de ${F.m(qu)}, vous déclarez chaque mois. Les déclarations et paiements mensuels ou trimestriels sont dus un mois après la fin de la période : le 31 mars mène au 30 avril. Les déclarants annuels ont en général trois mois après la fin de l'exercice. Les particuliers qui ont un revenu d'entreprise et un exercice se terminant le 31 décembre ont une date propre : la déclaration au 15 juin, mais tout paiement au 30 avril. Les institutions financières désignées ont six mois. Les déclarants annuels dont la taxe nette atteint ${F.m(im)} pour l'exercice précédent et l'exercice courant versent aussi des acomptes trimestriels, en général le quart de la taxe nette de l'an dernier. Avec ${F.m(4800)} l'an dernier, chacun est de ${F.c(inst.instalment)}.`,
    faqs: [
      { q: 'Quand la TPS/TVH est-elle due pour un travailleur autonome ?', a: `Avec un revenu d'entreprise dans sa déclaration personnelle et un exercice se terminant le 31 décembre, le déclarant annuel a jusqu'au 15 juin pour produire, mais jusqu'au 30 avril pour payer. Des intérêts s'appliquent au solde impayé après le 30 avril : la date de juin ne reporte donc pas le paiement. Si l'échéance tombe un jour férié ou une fin de semaine, l'agence accepte le jour ouvrable suivant.` },
      { q: 'Quelles sont les dates des acomptes de TPS/TVH ?', a: `Pour un exercice civil, le 30 avril, le 31 juillet, le 31 octobre et le 31 janvier de l'année suivante. En termes généraux, les acomptes sont dus un mois après la fin de chaque trimestre d'exercice. Seuls les déclarants annuels en versent, et seulement quand la taxe nette atteint ${F.m(im)} pour l'exercice précédent et l'exercice courant.` },
      { q: `Et si ma taxe nette finit sous ${F.m(im)} sans acomptes versés ?`, a: `Alors rien n'est dû, car le critère regarde les deux années. Le danger est dans l'autre sens : si vous estimez trop bas, sautez les acomptes et finissez au-dessus de ${F.m(im)}, des intérêts peuvent s'appliquer sur ce qui aurait dû être payé à chaque date. Dans le doute, payez à chaque fois le quart de la taxe nette de l'an dernier, la base habituelle du montant.` },
      { q: 'Peut-on changer sa période de déclaration de TPS/TVH ?', a: `Oui, dans certaines limites. Une entreprise sous ${F.m(an)} peut passer de l'annuelle à la trimestrielle ou à la mensuelle, et une entreprise sous ${F.m(qu)} peut passer à la mensuelle, en général avec le formulaire GST20 ou le service en ligne. Déclarer souvent demande plus de travail mais accélère les remboursements, ce qui aide les exportateurs et les entreprises dont les crédits dépassent la taxe perçue.` },
    ],
    body: (h) => `
<h2>Quelle est votre période</h2>
<p>Le ${h.src('rc4022', 'guide pour les inscrits')} attribue une période selon vos ventes taxables annuelles, y compris celles des entreprises associées.</p>
${h.table(['Ventes taxables annuelles', 'Période attribuée', 'Options', 'Déclaration et paiement dus'], [
  [`${h.m(an)} ou moins`, 'Annuelle', 'Trimestrielle, mensuelle', 'Trois mois après la fin de l’exercice'],
  [`Plus de ${h.m(an)}, jusqu’à ${h.m(qu)}`, 'Trimestrielle', 'Mensuelle', 'Un mois après le trimestre'],
  [`Plus de ${h.m(qu)}`, 'Mensuelle', 'Aucune', 'Un mois après le mois'],
], 'Les institutions financières désignées en période annuelle ont six mois.', ['l', 'l', 'l', 'l'])}
<p>Un nouvel inscrit reçoit une période d'après ses ventes prévues. Vous pouvez raccourcir la période pour être remboursé plus vite, ce qui convient aux exportateurs et à ceux dont les crédits dépassent habituellement la taxe perçue.</p>
<h2>Les échéances de TPS/TVH pour une année civile</h2>
${h.table(['Déclarant', 'Période', 'Échéance'], [
  ['Mensuel', 'Mars', '30 avril'],
  ['Trimestriel', 'Janvier à mars', '30 avril'],
  ['Trimestriel', 'Avril à juin', '31 juillet'],
  ['Trimestriel', 'Juillet à septembre', '31 octobre'],
  ['Trimestriel', 'Octobre à décembre', '31 janvier'],
  ['Annuel, entreprise', 'Année civile', '31 mars'],
  ['Annuel, particulier avec revenu d’entreprise', 'Année civile', 'Payer le 30 avril, produire le 15 juin'],
], 'Si la date tombe une fin de semaine ou un jour férié, le jour ouvrable suivant est accepté.', ['l', 'l', 'l'])}
<p>La ${h.src('cra_deadlines', 'page des échéances de l’agence')} donne ces règles pour chaque fréquence. Un exercice autre que l'année civile décale chaque date selon la même logique : une entreprise dont l'exercice se termine le 30 juin produit sa déclaration annuelle au plus tard le 30 septembre.</p>
<h2>Les acomptes</h2>
<p>Les déclarants annuels dont la taxe nette atteint ${h.m(im)} pour l'exercice précédent et l'exercice courant versent quatre acomptes, dus un mois après chaque trimestre d'exercice. Le montant habituel est le quart de la taxe nette de l'an dernier. Une entreprise qui a eu ${h.m(4800)} l'an dernier et prévoit ${h.m(5200)} cette année paie ${h.c(inst.instalment)} chaque fois et règle le reste avec sa déclaration. Avec ${h.m(2500)} l'an dernier, la même entreprise n'en paie aucun, car les deux années doivent atteindre le seuil. Vous pouvez aussi vous fonder sur une estimation de l'année en cours, mais si elle s'avère trop basse, des intérêts peuvent s'appliquer.</p>
${h.mini('periode', { t: 'Une entreprise juste au-dessus de la limite annuelle', p: ['mt'], d: { mt: 1600000, in: 'non', pv: 90000, cu: 95000 } })}
<h2>Choisir une période plus courte</h2>
<p>La période attribuée est un maximum, pas une obligation d'attendre. Une entreprise qui reçoit d'habitude des remboursements, comme un exportateur dont les ventes sont détaxées, touche son argent plus vite en déclarant chaque mois. Une entreprise qui doit d'habitude de la taxe garde l'argent plus longtemps en période annuelle, mais doit le mettre de côté, car ce qu'elle perçoit de ses clients est détenu en fiducie pour l'État. Les déclarations supplémentaires coûtent peu avec un logiciel comptable et beaucoup à la main : comptez-le avant de changer.</p>
<h2>En cas de retard</h2>
<p>Les déclarations et paiements en retard peuvent entraîner des pénalités et des intérêts. Produisez à temps même si vous ne pouvez pas tout payer, car la pénalité pour production tardive s'ajoute à part. Si vous ne devez rien, une déclaration reste due : les inscrits produisent pour chaque période, y compris une déclaration à zéro.</p>
<h2>Le Québec et les registres</h2>
<p>Au Québec, la TPS et la TVQ suivent en général la même période et se déclarent ensemble auprès de Revenu Québec : les deux taxes partagent donc leurs dates. Conservez vos registres six ans, comme le demandent les ${h.src('rc4058', 'guides de l’agence')}, car la demande d'un ${h.a('cti', 'crédit de taxe sur les intrants')} en dépend. La ${h.a('methode-rapide', 'méthode rapide')} change le calcul mais non les dates.</p>
`,
  },
});
