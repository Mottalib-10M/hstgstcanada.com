import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const start = K.periods('ON')[0].from;
const budget = K.P.budget;
const rows = (l: 'en' | 'fr') => { const f = K.fmt(l); return K.PROVS.flatMap((p) => K.periods(p).map((x, i) => { const end = K.periodEnd(p, i); return [K.prov(p, l), f.day(x.from), end ? f.day(end) : (l === 'fr' ? 'en vigueur' : 'in force'), f.r(x.fed), f.r(x.prov), f.r(x.fed + x.prov)]; })).sort((a, b) => a[0].localeCompare(b[0], l)); };
const nsOld = K.add(1000, 'NS', 'standard', 0), nsNew = K.add(1000, 'NS');
const nbOld = K.add(1000, 'NB', 'standard', 0), nbNew = K.add(1000, 'NB');
const peOld = K.rateAt('PE', 0), peNew = K.rate('PE');
const mb8 = K.add(1000, 'MB', 'standard', 1), mb7 = K.add(1000, 'MB');
const sk5 = K.add(1000, 'SK', 'standard', 0), sk6 = K.add(1000, 'SK');
const back = K.remove(1150, 'NS', 'standard', 0);

export default defineGuide({
  id: 'historique', group: 'calc', order: 5, tool: 'taxe',
  toolArg: { pr: 'NS', pe: '0', mt: 1000 },
  related: ['hst', 'inverse', 'prov-ns', 'prov-mb', 'arrondi'],
  sources: ['cra_rates', 'notice342', 'rq_rates', 'mb_1901', 'mb_2013', 'sk_2017', 'bc_pst'],
  en: {
    slug: 'gst-hst-rates-history',
    nav: 'Rate history', card: `Every change in every province since ${E.day(start)}, with both dates, usable in the calculator.`,
    title: `GST HST Rates History ${Y}: Every Change Since April 2013`,
    description: `GST, HST, PST and QST rate history to ${Y}: every change in all 13 provinces and territories since April 2013, usable in the calculator to check an old invoice.`,
    h1: `GST, HST, PST and QST rates since 2013: every dated change`,
    intro: 'The GST and HST rates history tells you which rate an old invoice should carry. Choose the period: the calculator works out the bill at the rate of that time.',
    resume: `Since ${E.day(start)}, sales tax rates have changed in six provinces. Nova Scotia's HST fell from ${E.r(K.rateAt('NS', 0))} to ${E.r(K.rate('NS'))} on April 1, 2025. New Brunswick and Newfoundland and Labrador went from ${E.r(K.rateAt('NB', 0))} to ${E.r(K.rate('NB'))} on July 1, 2016, and Prince Edward Island from ${E.r(peOld)} to ${E.r(peNew)} on October 1, 2016. Manitoba's retail sales tax rose from ${E.r(K.periods('MB')[0].prov)} to ${E.r(K.periods('MB')[1].prov)} on July 1, 2013, then came back to ${E.r(K.periods('MB')[2].prov)} on July 1, 2019. Saskatchewan's PST went from ${E.r(K.periods('SK')[0].prov)} to ${E.r(K.periods('SK')[1].prov)} on March 23, 2017. Everything else has stayed still over the period: the GST at ${E.r(K.cur('AB').fed)}, Ontario at ${E.r(K.rate('ON'))}, British Columbia's PST at ${E.r(K.cur('BC').prov)} and Quebec's QST at ${E.r(K.cur('QC').prov)}. The table starts where the federal table does, and our calculator can apply any of these periods.`,
    faqs: [
      { q: 'When did the HST change in New Brunswick and Newfoundland?', a: `Both went from ${E.r(K.rateAt('NB', 0))} to ${E.r(K.rate('NB'))} on July 1, 2016. Prince Edward Island moved to the same rate three months later, on October 1, 2016, from ${E.r(peOld)}. Those three provinces have shared the rate ever since. Nova Scotia had the same rate until April 1, 2025, when it dropped one point.` },
      { q: 'Which rate applies to an invoice from before a change?', a: `Generally the rate in force for the sale, and each change comes with transition rules that look at when the tax became payable, when goods were delivered or when a service was done. Manitoba's 2019 notice, for example, splits billable-hour services on either side of the date. For a large or straddling contract, read the notice of that change.` },
      { q: 'What were the rates before April 2013?', a: `Our table starts on ${E.day(start)}, which is where the Canada Revenue Agency's own comparison table starts. For earlier years, the agency points to its GST/HST statistics tables, and each province keeps its own PST history. We prefer to show nothing rather than a rate we have not read at the source.` },
      { q: 'Did the 2026 federal budget change the GST rate?', a: `No. The federal budget of ${E.day(budget)} contains no change to the GST or HST rates. Its sales tax measures deal with massage therapy, a device used against cancer, and the credits of financial institutions. If a new rate comes one day, we will add it here as a new dated period, and the older periods will stay available for older invoices.` },
    ],
    body: (h) => `
<h2>GST and HST rates history: the full table</h2>
<p>Each line below is one period with one rate. Federal comes from the ${h.src('cra_rates', 'Canada Revenue Agency table')}, which also gives the HST by date. The separate provincial taxes come from each province: ${h.src('rq_rates', 'Revenu Québec')}, ${h.src('bc_pst', 'British Columbia')}, ${h.src('mb_2013', 'Manitoba in 2013')} and ${h.src('mb_1901', 'in 2019')}, and ${h.src('sk_2017', 'Saskatchewan')}.</p>
${h.table(['Province or territory', 'From', 'To', 'Federal', 'Provincial', 'Total'], rows('en'), `Rates on a regular good or service, from ${h.day(start)} to ${h.day(K.P.retrieved_at)}.`, ['l', 'l', 'l', 'r', 'r', 'r'])}
<h2>What each change did to a ${h.c(1000)} bill</h2>
<p>Nova Scotia is the most recent. ${h.c(1000)} carried ${h.c(nsOld.tax)} of HST until March 31, 2025, and carries ${h.c(nsNew.tax)} since. The agency's ${h.src('notice342', 'Notice 342')} covers the transition for goods and services. In 2016, the same bill in New Brunswick rose from ${h.c(nbOld.tax)} to ${h.c(nbNew.tax)}. In Manitoba, it paid ${h.c(mb8.provTax)} of retail sales tax between July 2013 and June 2019 and ${h.c(mb7.provTax)} now. In Saskatchewan, the PST rose from ${h.c(sk5.provTax)} to ${h.c(sk6.provTax)} in 2017, in a budget that also removed exemptions on children's clothing and restaurant meals.</p>
<p>Item rules do not get a history here. The calculator applies them to today's rate only: if you choose a past period, it uses the general rate of that period and says so. Reconstructing every old exemption would mean presenting rules we have not checked for those years.</p>
${h.mini('taxe', { t: 'Recompute a past invoice', p: ['pr', 'pe', 'mt'], d: { pr: 'MB', pe: '1', mt: 1000 } })}
<h2>Using a past rate</h2>
<p>Three cases come up in practice. A business correcting an old invoice needs the rate on that invoice's date. An accountant reviewing old claims needs to take tax out of a total: ${h.c(1150)} from Nova Scotia before the cut holds ${h.c(back.pre)} of price, which is what the ${h.a('inverse', 'reverse calculator')} finds when you choose that period. A contract spanning a change needs its transition rules, which a single rate cannot settle: Manitoba's ${h.src('mb_1901', 'Notice RST 19-01')} shows how detailed they can be, with goods bought on credit before the date staying at the old rate and billable hours split on either side of it.</p>
<h2>Where this table stops, and what comes next</h2>
<p>We stop at ${h.day(start)} on purpose, as the agency's table does. It sends earlier years to its statistics tables, which we have not reproduced. Going forward, every rate on this site lives in one dated file. A new rate means a new line, not an edited one, so older invoices keep working. The ${h.src('budget2026', 'federal budget')} of ${h.day(budget)} added no line: it changes no GST or HST rate.</p>
`,
  },
  fr: {
    slug: 'historique-taux-tps-tvh',
    nav: 'Historique des taux', card: `Chaque changement dans chaque province depuis le ${F.day(start)}, avec ses deux dates, utilisable dans le calculateur.`,
    title: `Historique TPS TVH ${Y} : tous les taux depuis avril 2013`,
    description: `Historique des taux de TPS, TVH, TVP et TVQ jusqu’en ${Y} : chaque changement daté des 13 juridictions depuis avril 2013, pour vérifier une ancienne facture.`,
    h1: `Les taux de TPS, TVH, TVP et TVQ depuis 2013 : chaque changement daté`,
    intro: 'L’historique de la TPS et de la TVH donne le taux d’une ancienne facture. Choisissez la période : le calculateur refait la facture au taux de l’époque.',
    resume: `Depuis le ${F.day(start)}, les taux ont changé dans six provinces. La TVH de la Nouvelle-Écosse est passée de ${F.r(K.rateAt('NS', 0))} à ${F.r(K.rate('NS'))} le 1er avril 2025. Le Nouveau-Brunswick et Terre-Neuve-et-Labrador sont passés de ${F.r(K.rateAt('NB', 0))} à ${F.r(K.rate('NB'))} le 1er juillet 2016, et l'Île-du-Prince-Édouard de ${F.r(peOld)} à ${F.r(peNew)} le 1er octobre 2016. La taxe sur les ventes au détail du Manitoba est montée de ${F.r(K.periods('MB')[0].prov)} à ${F.r(K.periods('MB')[1].prov)} le 1er juillet 2013, puis revenue à ${F.r(K.periods('MB')[2].prov)} le 1er juillet 2019. La TVP de la Saskatchewan est passée de ${F.r(K.periods('SK')[0].prov)} à ${F.r(K.periods('SK')[1].prov)} le 23 mars 2017. Le reste n'a pas bougé sur la période : la TPS à ${F.r(K.cur('AB').fed)}, l'Ontario à ${F.r(K.rate('ON'))}, la TVP de la Colombie-Britannique à ${F.r(K.cur('BC').prov)} et la TVQ à ${F.r(K.cur('QC').prov)}. Le tableau commence là où commence le tableau fédéral, et notre calculateur peut appliquer chacune de ces périodes.`,
    faqs: [
      { q: 'Quand la TVH a-t-elle changé au Nouveau-Brunswick et à Terre-Neuve ?', a: `Les deux sont passés de ${F.r(K.rateAt('NB', 0))} à ${F.r(K.rate('NB'))} le 1er juillet 2016. L'Île-du-Prince-Édouard a rejoint ce taux trois mois plus tard, le 1er octobre 2016, depuis ${F.r(peOld)}. Ces trois provinces partagent ce taux depuis. La Nouvelle-Écosse l'a eu aussi jusqu'au 1er avril 2025, date à laquelle elle a baissé d'un point.` },
      { q: 'Quel taux s’applique à une facture antérieure à un changement ?', a: `En général, le taux en vigueur pour la vente, et chaque changement vient avec des règles de transition qui regardent quand la taxe est devenue payable, quand le bien a été livré ou quand le service a été rendu. L'avis de 2019 du Manitoba, par exemple, sépare les services à l'heure de part et d'autre de la date. Pour un gros contrat à cheval, lisez l'avis de ce changement.` },
      { q: 'Quels étaient les taux avant avril 2013 ?', a: `Notre tableau commence le ${F.day(start)}, là où commence le tableau comparatif de l'Agence du revenu du Canada. Pour les années antérieures, l'agence renvoie à ses tableaux statistiques sur la TPS/TVH, et chaque province garde son propre historique de TVP. Nous préférons ne rien montrer plutôt qu'un taux non lu à la source.` },
      { q: 'Le budget fédéral de 2026 a-t-il changé le taux de la TPS ?', a: `Non. Le budget fédéral du ${F.day(budget)} ne contient aucun changement des taux de TPS ou de TVH. Ses mesures de taxe de vente portent sur la massothérapie, un appareil utilisé contre le cancer et les crédits des institutions financières. Si un nouveau taux arrive un jour, nous l'ajouterons ici comme une nouvelle période datée, et les anciennes périodes resteront disponibles pour les anciennes factures.` },
    ],
    body: (h) => `
<h2>Historique de la TPS et de la TVH : le tableau complet</h2>
<p>Chaque ligne ci-dessous est une période avec un taux. Le fédéral vient du ${h.src('cra_rates', 'tableau de l’Agence du revenu du Canada')}, qui donne aussi la TVH par date. Les taxes provinciales distinctes viennent de chaque province : ${h.src('rq_rates', 'Revenu Québec')}, la ${h.src('bc_pst', 'Colombie-Britannique')}, le ${h.src('mb_2013', 'Manitoba en 2013')} et ${h.src('mb_1901', 'en 2019')}, et la ${h.src('sk_2017', 'Saskatchewan')}.</p>
${h.table(['Province ou territoire', 'Du', 'Au', 'Fédéral', 'Provincial', 'Total'], rows('fr'), `Taux sur un bien ou un service courant, du ${h.day(start)} au ${h.day(K.P.retrieved_at)}.`, ['l', 'l', 'l', 'r', 'r', 'r'])}
<h2>Ce que chaque changement a fait à une facture de ${h.c(1000)}</h2>
<p>La Nouvelle-Écosse est le cas le plus récent. ${h.c(1000)} portaient ${h.c(nsOld.tax)} de TVH jusqu'au 31 mars 2025, et en portent ${h.c(nsNew.tax)} depuis. L'${h.src('notice342', 'avis 342')} de l'agence traite de la transition pour les biens et services. En 2016, la même facture au Nouveau-Brunswick est passée de ${h.c(nbOld.tax)} à ${h.c(nbNew.tax)}. Au Manitoba, elle a payé ${h.c(mb8.provTax)} de taxe sur les ventes au détail entre juillet 2013 et juin 2019, et ${h.c(mb7.provTax)} aujourd'hui. En Saskatchewan, la TVP est montée de ${h.c(sk5.provTax)} à ${h.c(sk6.provTax)} en 2017, dans un budget qui a aussi retiré les exemptions sur les vêtements d'enfants et les repas au restaurant.</p>
<p>Les règles par article n'ont pas d'historique ici. Le calculateur ne les applique qu'au taux d'aujourd'hui : si vous choisissez une période passée, il prend le taux général de cette période et le signale. Reconstituer chaque ancienne exemption reviendrait à présenter des règles que nous n'avons pas vérifiées pour ces années.</p>
${h.mini('taxe', { t: 'Recalculez une ancienne facture', p: ['pr', 'pe', 'mt'], d: { pr: 'MB', pe: '1', mt: 1000 } })}
<h2>Se servir d'un ancien taux</h2>
<p>Trois cas reviennent en pratique. Une entreprise qui corrige une ancienne facture a besoin du taux à la date de cette facture. Un comptable qui revoit d'anciennes demandes doit sortir la taxe d'un total : ${h.c(1150)} de Nouvelle-Écosse avant la baisse contiennent ${h.c(back.pre)} de prix, ce que le ${h.a('inverse', 'calcul inverse')} trouve quand vous choisissez cette période. Un contrat à cheval sur un changement a besoin de ses règles de transition, qu'un seul taux ne peut trancher : l'${h.src('mb_1901', 'avis RST 19-01')} du Manitoba montre leur niveau de détail, avec les biens achetés à crédit avant la date qui gardent l'ancien taux et les heures facturées séparées de part et d'autre.</p>
<h2>Où s'arrête ce tableau, et ce qui vient ensuite</h2>
<p>Nous nous arrêtons exprès au ${h.day(start)}, comme le tableau de l'agence. Celle-ci renvoie les années antérieures à ses tableaux statistiques, que nous n'avons pas repris. Pour la suite, chaque taux du site vit dans un seul fichier daté. Un nouveau taux veut dire une nouvelle ligne, pas une ligne modifiée : les anciennes factures continuent de fonctionner. Le ${h.src('budget2026', 'budget fédéral')} du ${h.day(budget)} n'a ajouté aucune ligne : il ne change aucun taux de TPS ou de TVH.</p>
`,
  },
});
