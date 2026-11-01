/** Toutes les pages prévues (id = nom du fichier de src/content/guides). Les tests de contenu acceptent un lien
 *  vers ces ids pendant la rédaction ; le test « toutes les pages existent » échoue tant qu'il manque un fichier. */
export const PLANNED_GUIDES = [
  // Calculs
  'hst', 'gst', 'inverse', 'articles', 'historique', 'arrondi',
  // Entreprises
  'lieu', 'petit-fournisseur', 'facture', 'methode-rapide', 'cti', 'echeances', 'habitation-neuve',
  // Provinces et territoires
  'prov-on', 'prov-qc', 'prov-bc', 'prov-ab', 'prov-sk', 'prov-mb', 'prov-ns', 'prov-nb', 'prov-nl', 'prov-pe', 'prov-yt', 'prov-nt', 'prov-nu',
];
export const PLANNED_IDS = new Set<string>([...PLANNED_GUIDES, 'home', 'method', 'about', 'widget', 'contact', 'editorial', 'privacy', 'terms', 'cookies']);
