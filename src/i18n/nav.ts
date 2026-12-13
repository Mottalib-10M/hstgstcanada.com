import { route, type Locale } from './routes';
import { GUIDES, guideById } from '../lib/pages';
import type { Group } from '../lib/page-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; sub?: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  fr: { home: 'Calcul TPS, TVH, TVP, TVQ', method: 'Méthode de calcul', about: 'À propos', widget: 'Intégrer le calculateur', contact: 'Contact', editorial: 'Politique éditoriale', privacy: 'Confidentialité', terms: 'Mentions légales', cookies: 'Cookies' },
  en: { home: 'GST, HST, PST, QST calculator', method: 'How we calculate', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
export const GROUPS: Array<{ id: Group; label: Record<Locale, string>; sub?: Record<Locale, string> }> = [
  { id: 'calc', label: { fr: 'Calculs', en: 'Calculators' }, sub: { fr: 'Pour un achat, un reçu ou une facture', en: 'For a purchase, a receipt or a bill' } },
  { id: 'biz', label: { fr: 'Entreprises', en: 'Business' }, sub: { fr: 'Si vous vendez et facturez la taxe', en: 'If you sell and charge the tax' } },
  { id: 'prov', label: { fr: 'Provinces', en: 'Provinces' } },
];
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? guideById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
export const inGroup = (g: Group, lang: Locale): NavLink[] => GUIDES.filter((p) => p.group === g).map((p) => link(p.id, lang));
export function navCategories(lang: Locale): NavCategory[] {
  return GROUPS.filter((g) => g.id !== 'prov').map((g) => ({ label: g.label[lang], sub: g.sub?.[lang], links: inGroup(g.id, lang) })).filter((c) => c.links.length);
}
/** Les 13 provinces et territoires : un seul choix dans l'en-tête (MASTERFACTORY §17.9-11), pas une rubrique de 13 liens. */
export const navChoix = (lang: Locale) => ({ label: lang === 'fr' ? 'Votre province' : 'Your province', choisir: lang === 'fr' ? 'Votre province' : 'Your province', options: inGroup('prov', lang).sort((a, b) => a.label.localeCompare(b.label, lang)) });
export const navDirect = (lang: Locale): NavLink[] => [link('method', lang)];
export const footerColumns = (lang: Locale): NavCategory[] => [
  ...GROUPS.filter((g) => g.id !== 'prov').map((g) => ({ label: g.label[lang], links: inGroup(g.id, lang) })).filter((c) => c.links.length),
  { label: lang === 'fr' ? 'Ce site' : 'This site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) },
];
/** Les 13 pages par province, à un clic de toute page (RECETTE §18.2). */
export const popularLinks = (lang: Locale): NavLink[] => inGroup('prov', lang);
