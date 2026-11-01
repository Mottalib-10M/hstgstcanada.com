import type { Locale } from './routes';
const fr = {
  updatedOn: 'Taux vérifiés le', editorialPolicy: 'Politique éditoriale', contactLabel: 'Contact', reviewedBy: 'Préparé par',
  skipToContent: 'Aller au contenu', mainNav: 'Navigation principale', breadcrumbLabel: 'Fil d’Ariane', breadcrumbHome: 'Accueil', menuOpen: 'Ouvrir le menu',
  faqTitle: 'Questions fréquentes', relatedCalculators: 'Pour aller plus loin', sourcesTitle: 'Sources officielles de cette page', writtenBy: 'Préparé par',
  asOf: 'Année', lastUpdated: 'Mis à jour, taux relus le', footerValidated: 'Sources : Agence du revenu du Canada, Revenu Québec, ministères des Finances de la Colombie-Britannique, de la Saskatchewan et du Manitoba',
  footerBrowser: 'Tous les calculs se font dans votre navigateur · aucun nom, aucun courriel, rien à vendre',
  footerDisclaimer: 'Site indépendant publié par Radif Partners. Sans lien avec l’Agence du revenu du Canada, Revenu Québec ni aucun gouvernement. Estimations à titre d’information, pas un conseil fiscal.',
  footerPopular: 'Taxes par province',
  notFound: 'Aucune page à cette adresse. Le calculateur de la page d’accueil ajoute ou enlève la TPS, la TVH, la TVP et la TVQ dans chaque province.',
  readMore: 'Lire la réponse complète',
  estimate: 'Les taux reprennent ceux publiés par l’Agence du revenu du Canada, Revenu Québec et les provinces. Les résultats sont des estimations : le traitement exact d’une vente dépend de sa nature et de son lieu de fourniture. Information générale, pas un conseil fiscal.',
  moreOptions: 'Plus d’options', copyLink: 'Copier le lien', copied: 'Lien copié', print: 'Imprimer', howComputed: 'Comment c’est calculé', openFull: 'Ouvrir le calculateur complet',
};
const en: typeof fr = {
  updatedOn: 'Rates checked on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Prepared by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Common questions', relatedCalculators: 'Keep going', sourcesTitle: 'Official sources for this page', writtenBy: 'Prepared by',
  asOf: 'Year', lastUpdated: 'Last updated, rates read on', footerValidated: 'Sources: Canada Revenue Agency, Revenu Québec, finance ministries of British Columbia, Saskatchewan and Manitoba',
  footerBrowser: 'Every figure is computed in your browser · no name, no email, nothing for sale',
  footerDisclaimer: 'Independent site published by Radif Partners. Not affiliated with the Canada Revenue Agency, Revenu Québec or any government. Estimates for information only, not tax advice.',
  footerPopular: 'Tax by province',
  notFound: 'Nothing lives at this address. The calculator on the home page adds or removes GST, HST, PST and QST in every province.',
  readMore: 'Read the full answer',
  estimate: 'Rates reproduce those published by the Canada Revenue Agency, Revenu Québec and the provinces. Results are estimates: how a sale is taxed depends on what it is and where it is supplied. General information, not tax advice.',
  moreOptions: 'More options', copyLink: 'Copy share link', copied: 'Link copied', print: 'Print', howComputed: 'How this is computed', openFull: 'Open the full calculator',
};
export function t(lang: Locale) { return lang === 'en' ? en : fr; }
