/**
 * Rend un simulateur déclaratif (src/lib/tool-specs.ts) dans le cadre de la trame (`Shell` de kit.tsx) : champs, carte
 * du résultat, mention d'exemple, étape suivante, lien de partage écrit seulement après une action du lecteur.
 * Premier rendu = valeurs par défaut du build ; un lien partagé est lu après le montage (RECETTE §17.5).
 * Un champ `choisir` que la page ne donne pas (la province, sur l'accueil) part vide : une invite et des boutons à la
 * place du résultat (MASTERFACTORY §17.9-11, jamais de province imposée).
 */
import { useEffect, useMemo, useState } from 'react';
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import { Choice, ShareRow } from './parts';
import { EtapeSuivante, Head, Note, Rows, Shell } from './kit';
import { readParams, updateURL } from '../../lib/url-state';
import { getTool, suppose } from '../../lib/tool-specs';
import { libellesTrame } from '../../lib/libelles-trame';
import { optsOf, resolve, type Input, type SelectIn, type V } from '../../lib/tool-types';
import { t } from '../../i18n/ui';
import type { Lang } from '../../lib/format';

interface Props { kind: string; lang: Lang; arg?: string; methodHref?: string; idPrefix?: string }

export default function SpecTool({ kind, lang, arg, methodHref, idPrefix = 't' }: Props) {
  const ui = t(lang), lib = libellesTrame(lang);
  const donnes = useMemo(() => (arg ? JSON.parse(arg) : {}) as Record<string, number | string>, [arg]);
  const spec = useMemo(() => getTool(kind, lang, donnes), [kind, lang, donnes]);
  const vide = spec.inputs.find((i): i is SelectIn => i.kind === 'select' && !!i.choisir && donnes[i.id] === undefined);
  const defaults = useMemo(() => Object.fromEntries(spec.inputs.map((i) => [i.id, i === vide ? '' : i.def])) as V, [spec]);
  const [v, setV] = useState<V>(defaults);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  useEffect(() => {
    const u = readParams(window.location.search);
    const next: V = { ...defaults }, lus: Record<string, boolean> = {};
    for (const i of spec.inputs) {
      const x = u.get(i.id);
      if (x === null) continue;
      if (i.kind === 'choice') { if (!i.options.some((o) => o.value === x)) continue; next[i.id] = x; }
      else if (i.kind === 'select') { if (!optsOf(i, next).some((o) => o.value === x)) continue; next[i.id] = x; }
      else { const f = parseFloat(x); if (isNaN(f)) continue; next[i.id] = Math.max(0, Math.min(f, i.max ?? Infinity)); }
      lus[i.id] = true;
    }
    if (Object.keys(lus).length) { setV(next); setTouched(lus); }
  }, []);
  const attente = vide && !v[vide.id] ? vide : undefined;
  const rv = useMemo(() => resolve(spec.inputs, v), [v, spec]);
  useEffect(() => updateURL((attente ? { ...rv, [attente.id]: '' } : rv) as Record<string, string | number>), [rv, attente]);
  const out = useMemo(() => spec.run(rv), [rv, spec]);
  // Choisir le champ parti vide ne compte pas comme une saisie : il n'avait pas de valeur d'exemple.
  const set = (id: string) => (x: number | string) => { if (id !== vide?.id) setTouched((o) => ({ ...o, [id]: true })); setV((o) => ({ ...o, [id]: x })); };
  const field = (i: Input) => {
    const id = `${idPrefix}-${i.id}`, cls = i.wide ? 'sm:col-span-2' : '';
    if (i.kind === 'choice') return <div key={i.id} className={`grid grid-rows-subgrid row-span-3 ${cls}`}><Choice id={id} label={i.label} value={String(rv[i.id])} options={i.options} onChange={set(i.id)} /></div>;
    if (i.kind === 'select') return <SelectField key={i.id} id={id} label={i.label} value={i === attente ? '' : String(rv[i.id])} onChange={set(i.id)} options={i === attente ? [{ value: '', label: i.choisir! }, ...optsOf(i, rv)] : optsOf(i, rv)} help={i.help} className={cls} />;
    return <NumberField key={i.id} id={id} label={i.labelDe?.(rv) ?? i.label} value={Number(rv[i.id])} onChange={set(i.id)} unit={i.unit} max={i.max} decimals={i.decimals} help={i.help} className={cls} lang={lang} />;
  };
  const main = spec.inputs.filter((i) => !i.adv && !(attente && i.kind === 'select' && typeof i.options === 'function')), adv = spec.inputs.filter((i) => i.adv);
  const form = (
    <div className="grid content-start grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
      {main.map(field)}
      {adv.length > 0 && (
        <details className="sm:col-span-2 rounded-lg border border-navy-200 px-3 py-2">
          <summary className="cursor-pointer text-sm font-medium text-navy-700">{ui.moreOptions}</summary>
          <div className="mt-3 grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">{adv.map(field)}</div>
        </details>
      )}
    </div>
  );
  const result = attente ? (
    <div data-attente className="rounded-lg border border-dashed border-navy-300 bg-white px-4 py-5 text-center text-sm text-navy-700">
      <p className="font-semibold text-navy-900">{attente.choisir}</p>
      <p className="mt-1">{lib.invite}</p>
      <p className="mt-3 flex flex-wrap justify-center gap-2">{attente.rapides?.map((r) => <button key={r} type="button" data-rapide={r} onClick={() => set(attente.id)(r)} className="min-h-10 rounded-full border border-navy-300 bg-white px-3 py-1 text-sm font-medium text-accent-700 hover:border-accent-500">{optsOf(attente, rv).find((o) => o.value === r)?.label}</button>)}</p>
    </div>
  ) : (
    <>
      <Head label={out.label} value={out.value} reponse={out.reponse} ton={out.ton} sub={out.sub} />
      <Rows rows={out.rows.map(([l, x]) => [l, x] as [string, string])} />
      {out.note && <Note>{out.note}</Note>}
      {out.next && <EtapeSuivante texte={out.next} lien={out.nextLien} />}
      <ShareRow methodHref={methodHref} labels={ui} />
    </>
  );
  const after = out.table && !attente && (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full text-sm">
        {out.table.caption && <caption className="mb-2 text-left text-sm text-navy-700">{out.table.caption}</caption>}
        <thead><tr>{out.table.headers.map((h, i) => <th key={h} scope="col" className={`border-b border-navy-300 px-2 py-1.5 font-semibold text-navy-900 ${out.table!.align?.[i] === 'r' ? 'text-right' : 'text-left'}`}>{h}</th>)}</tr></thead>
        <tbody>{out.table.rows.map((r, k) => <tr key={k}>{r.map((c, i) => <td key={i} className={`tabular-nums border-b border-navy-100 px-2 py-1.5 text-navy-800 ${out.table!.align?.[i] === 'r' ? 'text-right' : 'text-left'}`}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
  const champs = main.filter((i) => i !== vide).map((i) => (i.kind === 'choice' || i.kind === 'select' ? { options: [] } : {}));
  return <Shell id={`${idPrefix}-${kind}`} lang={lang} form={form} result={result} after={after} exemple={attente ? undefined : { touched, suppose: suppose(spec, rv, lang), champs }} />;
}
