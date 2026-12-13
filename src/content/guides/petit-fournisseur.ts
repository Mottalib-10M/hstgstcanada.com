import { defineGuide } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';

const F = K.fr, E = K.en, Y = K.YEAR;
const S = K.P.smallSupplier, th = S.general, psb = S.psb, days = S.registerDays;
const steady = K.small([6000, 7000, 8000, 6000], th), four = K.small([9000, 8000, 7000, 8000], th), one = K.small([2000, 3000, 2000, 35000], th);

export default defineGuide({
  id: 'petit-fournisseur', group: 'biz', order: 12, tool: 'petit',
  toolArg: { q1: 6000, q2: 7000, q3: 8000, q4: 6000 },
  related: ['facture', 'methode-rapide', 'cti', 'echeances', 'lieu'],
  sources: ['cra_register', 'rc4022'],
  en: {
    slug: 'small-supplier-threshold',
    nav: 'Small supplier threshold', card: `Have you passed ${E.m(th)}? Enter four quarters and see what changes, and from which date.`,
    title: `Small Supplier Threshold ${Y}: The ${E.m(th)} GST/HST Test`,
    description: `Small supplier threshold ${Y}: enter four calendar quarters to see if you passed ${E.m(th)}, the date you must charge GST/HST, and the ${days} days to register.`,
    h1: `Small supplier threshold in ${Y}: the ${E.m(th)} test, quarter by quarter`,
    intro: 'Enter your taxable sales for the last four calendar quarters. The calculator tells you whether you are still a small supplier and, if not, from when you must charge tax.',
    resume: `The rule: you only have to register for GST/HST once your taxable sales go over ${E.m(th)} in four consecutive calendar quarters. Until then you are a small supplier. Two tests apply, and they lead to different dates. If one single calendar quarter goes over ${E.m(th)}, you stop being a small supplier on the sale that takes you over, and that sale already carries the tax. If the last four quarters together pass ${E.m(th)} without any single quarter doing so, you stop at the end of the month after that quarter. In both cases you have ${days} days to register. Public service bodies that are neither charities nor public institutions use ${E.m(psb)}. Self-employed taxi and commercial ride-sharing drivers must register from their first fare, whatever their revenue. Below the threshold, registering is your choice, and it opens the door to input tax credits.`,
    faqs: [
      { q: `What happens when I go over ${E.m(th)} in sales?`, a: `It depends how you got there. Over ${E.m(th)} in one calendar quarter, you must charge tax on the sale that took you over and your registration takes effect no later than that day. Over ${E.m(th)} across four quarters without one big quarter, you remain a small supplier until the end of the following month. Either way, you must register within ${days} days.` },
      { q: `Is the ${E.m(th)} small supplier limit a calendar year?`, a: `No, and this catches many people. The test runs over four consecutive calendar quarters, re-checked each quarter, so it rolls forward rather than resetting on January 1. Someone with ${E.m(11000)} in each of the last three quarters of one year, and nothing in the first, passes the limit even if the next year starts slowly.` },
      { q: 'Do Uber drivers need a GST/HST number?', a: `Yes. The Canada Revenue Agency says self-employed taxi drivers and commercial ride-sharing drivers have to register, even if they would otherwise be small suppliers. Their registration takes effect on the day they start supplying taxable passenger transportation. The ${E.m(th)} threshold gives them no protection, so they charge tax from the first ride.` },
      { q: 'Should I register for GST/HST voluntarily under the threshold?', a: `It can pay when you buy a lot with tax or sell mostly to registered businesses, since those customers recover what you charge and you recover what you pay. It costs more when you sell to consumers, who bear the tax in full. Registration brings invoices, returns and deadlines with it, so weigh that work against the credits you would claim.` },
    ],
    body: (h) => `
<h2>Small supplier threshold: why two tests give two dates</h2>
<p>The ${h.src('cra_register', 'Canada Revenue Agency page on registering')} separates a sudden jump from a slow build-up, and the date you start charging depends on which one you are in.</p>
${h.table(['Four quarters', 'Total', 'Result', 'You must charge tax from'], [
  [[6000, 7000, 8000, 6000].map((x) => h.m(x)).join(', '), h.m(steady.sum), 'Still a small supplier', `No obligation; ${h.m(steady.room)} of room left`],
  [[9000, 8000, 7000, 8000].map((x) => h.m(x)).join(', '), h.m(four.sum), 'Passed over four quarters', 'After the end of the month following that quarter'],
  [[2000, 3000, 2000, 35000].map((x) => h.m(x)).join(', '), h.m(one.sum), 'Passed in one quarter', 'The sale that takes you over'],
], `Three businesses and the ${h.m(th)} test, in plain terms. The agency's page has the exact wording.`, ['l', 'r', 'l', 'l'])}
<p>The second case gives you a little time to prepare your prices and invoices. The third gives you none, so a business about to sign one large contract should work out the tax before it invoices. A ${h.m(35000)} contract signed by a small supplier in Ontario will carry ${h.c(K.add(35000, 'ON').tax)} of HST, and if that was not in the quote, it comes out of the margin.</p>
<h2>What counts toward the total</h2>
<p>Count your taxable sales worldwide, zero-rated ones included, before tax. Sales of associated businesses count too. Leave out exempt supplies such as long-term residential rent or most health services, since a business that makes only those has nothing to register for. If your sales are all exempt, the threshold simply does not apply to you. See ${h.a('articles', 'what is taxable, zero-rated or exempt')}.</p>
${h.mini('petit', { t: 'One big quarter after three quiet ones', p: ['q4'], d: { q1: 2000, q2: 3000, q3: 2000, q4: 35000 } })}
<h2>Charities, public bodies and drivers</h2>
<p>A public service body that is not a charity or public institution uses ${h.m(psb)} instead of ${h.m(th)}, with the same quarter and four-quarter logic. Charities and public institutions have two tests, one on gross revenue and one on taxable supplies. Self-employed taxi and commercial ride-sharing drivers have no threshold: registration starts the day they begin. This applies even to someone driving a few hours a week.</p>
<h2>Quebec</h2>
<p>A business located in Quebec deals with Revenu Québec for both the GST and the QST, rather than the federal agency, and registers for both taxes together. Revenu Québec applies the same ${h.m(th)} figure to determine small supplier status under its rules.</p>
<h2>What follows registration</h2>
<p>You charge tax at the rate of the ${h.a('lieu', 'place of supply')}, put your number on your ${h.a('facture', 'invoices')}, recover tax on your costs through ${h.a('cti', 'input tax credits')} and file on the ${h.a('echeances', 'schedule for your revenue')}. Under the ${h.m(K.P.quick.maxRevenue)} ceiling, the ${h.a('methode-rapide', 'Quick Method')} can replace much of that bookkeeping.</p>
`,
  },
  fr: {
    slug: 'seuil-petit-fournisseur',
    nav: 'Seuil du petit fournisseur', card: `Avez-vous passé ${F.m(th)} ? Entrez quatre trimestres et voyez ce qui change, et à partir de quand.`,
    title: `Seuil du petit fournisseur ${Y} : le test des ${F.m(th)}`,
    description: `Petit fournisseur ${Y} : entrez quatre trimestres civils pour voir si vous passez ${F.m(th)}, la date où percevoir la TPS/TVH et les ${days} jours pour vous inscrire.`,
    h1: `Le seuil du petit fournisseur en ${Y} : ${F.m(th)}, trimestre par trimestre`,
    intro: 'Entrez vos ventes taxables des quatre derniers trimestres civils. Le calculateur dit si vous restez petit fournisseur et, sinon, à partir de quand percevoir la taxe.',
    resume: `La règle : vous devez vous inscrire à la TPS/TVH seulement quand vos ventes taxables dépassent ${F.m(th)} sur quatre trimestres civils consécutifs. Avant, vous êtes petit fournisseur. Deux critères s'appliquent et mènent à des dates différentes. Si un seul trimestre civil dépasse ${F.m(th)}, vous cessez d'être petit fournisseur à la vente qui fait dépasser le seuil, et cette vente porte déjà la taxe. Si les quatre derniers trimestres ensemble passent ${F.m(th)} sans qu'aucun ne le fasse seul, vous cessez de l'être à la fin du mois qui suit ce trimestre. Dans les deux cas, vous avez ${days} jours pour vous inscrire. Les organismes de services publics qui ne sont ni des organismes de bienfaisance ni des institutions publiques ont un seuil de ${F.m(psb)}. Les chauffeurs de taxi et de covoiturage commercial indépendants s'inscrivent dès leur première course, quel que soit leur revenu. Sous le seuil, l'inscription est un choix, qui ouvre droit aux crédits de taxe sur les intrants.`,
    faqs: [
      { q: `Que se passe-t-il quand je dépasse ${F.m(th)} de ventes ?`, a: `Tout dépend du chemin. Au-delà de ${F.m(th)} en un trimestre civil, vous percevez la taxe sur la vente qui a fait dépasser le seuil, et l'inscription prend effet au plus tard ce jour-là. Au-delà de ${F.m(th)} sur quatre trimestres sans gros trimestre, vous restez petit fournisseur jusqu'à la fin du mois suivant. Dans les deux cas, vous vous inscrivez dans les ${days} jours.` },
      { q: `Le seuil de ${F.m(th)} se calcule-t-il sur l’année civile ?`, a: `Non, et c'est un piège fréquent. Le critère porte sur quatre trimestres civils consécutifs et se refait à chaque trimestre : il avance sans repartir à zéro le 1er janvier. Une personne qui a fait ${F.m(11000)} à chacun des trois derniers trimestres d'une année, et rien au premier, passe le seuil même si l'année suivante commence lentement.` },
      { q: 'Un chauffeur Uber doit-il avoir un numéro de TPS/TVH ?', a: `Oui. L'Agence du revenu du Canada précise que les chauffeurs de taxi et de covoiturage commercial indépendants doivent s'inscrire, même s'ils seraient autrement de petits fournisseurs. L'inscription prend effet le jour où ils commencent à fournir un transport de passagers taxable. Le seuil de ${F.m(th)} ne les protège pas : ils perçoivent la taxe dès la première course.` },
      { q: 'Faut-il s’inscrire volontairement à la TPS/TVH sous le seuil ?', a: `Cela peut être rentable si vous achetez beaucoup avec taxes ou vendez surtout à des entreprises inscrites : elles récupèrent ce que vous facturez et vous récupérez ce que vous payez. C'est plus coûteux si vous vendez à des particuliers, qui supportent toute la taxe. L'inscription entraîne factures, déclarations et échéances : pesez ce travail contre les crédits à réclamer.` },
    ],
    body: (h) => `
<h2>Petit fournisseur : pourquoi deux critères donnent deux dates</h2>
<p>La ${h.src('cra_register', 'page de l’Agence du revenu du Canada sur l’inscription')} distingue le saut brusque de la montée lente, et la date où vous commencez à percevoir la taxe dépend du cas.</p>
${h.table(['Quatre trimestres', 'Total', 'Résultat', 'Vous percevez la taxe à partir de'], [
  [[6000, 7000, 8000, 6000].map((x) => h.m(x)).join(', '), h.m(steady.sum), 'Encore petit fournisseur', `Aucune obligation ; il reste ${h.m(steady.room)} de marge`],
  [[9000, 8000, 7000, 8000].map((x) => h.m(x)).join(', '), h.m(four.sum), 'Dépassé sur quatre trimestres', 'Après la fin du mois qui suit ce trimestre'],
  [[2000, 3000, 2000, 35000].map((x) => h.m(x)).join(', '), h.m(one.sum), 'Dépassé en un trimestre', 'La vente qui fait dépasser'],
], `Trois entreprises et le seuil de ${h.m(th)}, en termes simples. La page de l'agence donne le libellé exact.`, ['l', 'r', 'l', 'l'])}
<p>Le deuxième cas laisse un peu de temps pour préparer vos prix et vos factures. Le premier n'en laisse aucun : une entreprise qui s'apprête à signer un gros contrat doit calculer la taxe avant de facturer. Un contrat de ${h.m(35000)} signé par un petit fournisseur de l'Ontario portera ${h.c(K.add(35000, 'ON').tax)} de TVH, et si la soumission ne les prévoyait pas, ils sortent de la marge.</p>
<h2>Ce qui compte dans le total</h2>
<p>Comptez vos ventes taxables dans le monde entier, ventes détaxées comprises, avant taxes. Les ventes des entreprises associées comptent aussi. Laissez de côté les fournitures exonérées, comme un loyer résidentiel de longue durée ou la plupart des services de santé : une entreprise qui ne fait que cela n'a rien à inscrire. Le seuil ne vous concerne alors tout simplement pas. Voir ${h.a('articles', 'ce qui est taxable, détaxé ou exonéré')}.</p>
${h.mini('petit', { t: 'Un gros trimestre après trois trimestres calmes', p: ['q4'], d: { q1: 2000, q2: 3000, q3: 2000, q4: 35000 } })}
<h2>Organismes de bienfaisance, organismes publics et chauffeurs</h2>
<p>Un organisme de services publics qui n'est ni un organisme de bienfaisance ni une institution publique retient ${h.m(psb)} au lieu de ${h.m(th)}, avec la même logique de trimestre et de quatre trimestres. Les organismes de bienfaisance et les institutions publiques ont deux critères, l'un sur les recettes brutes et l'autre sur les fournitures taxables. Les chauffeurs de taxi et de covoiturage commercial indépendants n'ont aucun seuil : l'inscription commence le jour où ils commencent. Cela vaut même pour quelques heures par semaine.</p>
<h2>Le Québec</h2>
<p>Une entreprise située au Québec traite avec Revenu Québec pour la TPS et la TVQ, plutôt qu'avec l'agence fédérale, et s'inscrit aux deux taxes ensemble. Revenu Québec applique le même montant de ${h.m(th)} pour déterminer le statut de petit fournisseur selon ses règles.</p>
<h2>Ce qui suit l'inscription</h2>
<p>Vous facturez la taxe au taux du ${h.a('lieu', 'lieu de fourniture')}, portez votre numéro sur vos ${h.a('facture', 'factures')}, récupérez la taxe sur vos coûts par les ${h.a('cti', 'crédits de taxe sur les intrants')} et déclarez selon le ${h.a('echeances', 'calendrier de vos ventes')}. Sous le plafond de ${h.m(K.P.quick.maxRevenue)}, la ${h.a('methode-rapide', 'méthode rapide')} peut remplacer une bonne partie de ce travail.</p>
`,
  },
});
