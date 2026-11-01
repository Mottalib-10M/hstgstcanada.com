/** llms.txt (RECETTE §21), généré à partir du registre des pages. */
import { GUIDES } from '../lib/pages';
import { SITE_URL, SITE_NAMES } from '../data/site-config';
import { route } from '../i18n/routes';
import { GROUPS } from '../i18n/nav';
import { KIT as K } from '../lib/kit';
export function GET() {
  const E = K.en;
  const lines = [
    `# ${SITE_NAMES.en}`, '',
    `> Bilingual sales tax calculators for Canada. Add or remove GST, HST, PST, RST and QST in all 13 provinces and territories, by item and by invoice date, from a dated table of rates since April 1, 2013. Today: ${K.PROVS.map((p) => `${p} ${E.r(K.rate(p))}`).join(', ')}. Rates read on ${K.P.retrieved_at}.`, '',
    ...GROUPS.flatMap((g) => [`## ${g.label.en} / ${g.label.fr}`, ...GUIDES.filter((p) => p.group === g.id).flatMap((p) => [`- [${p.en.nav}](${SITE_URL}${route(p.id, 'en')}): ${p.en.card}`, `- [${p.fr.nav}](${SITE_URL}${route(p.id, 'fr')}) : ${p.fr.card}`]), '']),
    '## About', `- [How we calculate](${SITE_URL}${route('method', 'en')})`, `- [Méthode de calcul](${SITE_URL}${route('method', 'fr')})`, `- [About](${SITE_URL}${route('about', 'en')})`, `- [À propos](${SITE_URL}${route('about', 'fr')})`,
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
