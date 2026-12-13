/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://hstgstcanada.com";
export const SITE_NAMES: Record<string, string> = {"en": "HST GST Canada", "fr": "HST GST Canada"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "Canada";
export const LANG_TAGS: Record<string, string> = {"en": "en-CA", "fr": "fr-CA"};
export const OG_LOCALES: Record<string, string> = {"en": "en_CA", "fr": "fr_CA"};
export const LOCALE_TAG = 'en-CA';
export const CURRENCY = 'CAD';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026';
/** Date du dernier vrai changement du contenu, écrite par scripts/date-maj.mjs avant chaque build (IV.8.2). Jamais à la main. */
export { date as LAST_UPDATED } from './date-maj.json';
/** Variante de squelette 1-3 (place de la FAQ et des sources) : accueils ≤ 30 % de blocs communs (check-regles). */
export const TRAME_VARIANTE = 1;
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"en": "Independent publisher of Canadian sales tax calculators built on the rates published by the Canada Revenue Agency, Revenu Québec and the provinces", "fr": "Éditeur indépendant de calculateurs de taxes de vente canadiennes construits sur les taux publiés par l'Agence du revenu du Canada, Revenu Québec et les provinces"};
export const AUTHOR_DESC: Record<string, string> = {"en": "Radif Partners maintains one dated table of GST, HST, PST, RST and QST rates for all thirteen provinces and territories, back to April 1, 2013, and runs every calculator on this site from it: adding tax, removing tax from a total, the rate for an out-of-province sale, the small supplier test and the Quick Method. Each rate is checked against the Canada Revenue Agency, Revenu Québec and provincial finance pages. Nothing is sold and no e-mail is asked for.", "fr": "Radif Partners tient un seul tableau daté des taux de TPS, TVH, TVP, TVD et TVQ pour les treize provinces et territoires, depuis le 1er avril 2013, et en tire tous les calculateurs du site : ajouter la taxe, l'enlever d'un total, le taux d'une vente hors province, le critère du petit fournisseur et la méthode rapide. Chaque taux est vérifié auprès de l'Agence du revenu du Canada, de Revenu Québec et des ministères provinciaux des Finances. Rien n'est vendu et aucun courriel n'est demandé."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"en": ["Goods and Services Tax (GST)", "Harmonized Sales Tax (HST)", "Provincial Sales Tax (PST)", "Quebec Sales Tax (QST)", "Manitoba Retail Sales Tax (RST)", "GST/HST place of supply rules", "Small supplier threshold", "Quick Method of accounting", "Input tax credits"], "fr": ["Taxe sur les produits et services (TPS)", "Taxe de vente harmonisée (TVH)", "Taxe de vente provinciale (TVP)", "Taxe de vente du Québec (TVQ)", "Taxe sur les ventes au détail du Manitoba (TVD)", "Règles du lieu de fourniture", "Seuil du petit fournisseur", "Méthode rapide", "Crédits de taxe sur les intrants"]};
export const CONTACT_EMAIL = "contact@hstgstcanada.com";
export const THEME_COLOR = '#B3122B';
export const LOGO_SYMBOL = 'TAX';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-KBR1C4FM8E';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zsmtkydhf5';
export const INDEXNOW_KEY = '3603003408c5ec001f1227419887735d';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: 'Radif Partners',  // éditeur de tous les sites du portefeuille (RECETTE §8)
  legalForm: '',  // vide : comme sur les autres sites du portefeuille
  street: '49 rue du Ressort',
  postalCode: '63000',
  city: 'Clermont-Ferrand',
  country: "France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "TVA",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city'];

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
