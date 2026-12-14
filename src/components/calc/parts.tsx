/** Pièces propres aux simulateurs du site : choix, lien de partage (cadre, chiffre clé et lignes : kit.tsx). */
import { lienPartage } from '../../lib/url-state';
import { useState } from 'react';

/** Deux à quatre options qui remplissent tout le cadre (RECETTE §10.3). */
export function Choice<T extends string>({ id, label, value, options, onChange }: { id: string; label: string; value: T; options: Array<{ value: T; label: string }>; onChange: (v: T) => void }) {
  return (
    <div className="grid grid-rows-subgrid row-span-3 content-start gap-y-0">
      <span id={`${id}-l`} className="mb-1 block text-sm font-medium text-navy-700">{label}</span>
      <div role="group" aria-labelledby={`${id}-l`} className="grid h-12 grid-flow-col auto-cols-fr overflow-hidden rounded-lg border border-navy-300">
        {options.map((o) => (
          <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}
            className={`h-full px-2 text-sm font-medium ${value === o.value ? 'bg-accent-700 text-white' : 'bg-white text-navy-700 hover:bg-navy-50'}`}>{o.label}</button>
        ))}
      </div>
    </div>
  );
}

export function ShareRow({ methodHref, labels }: { methodHref?: string; labels: { copyLink: string; copied: string; print: string; howComputed: string } }) {
  const [copied, setCopied] = useState(false);
  const copy = () => { try { navigator.clipboard?.writeText(lienPartage()); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* pas de presse-papiers */ } };
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-navy-700">
      <button type="button" onClick={copy} className="underline hover:text-navy-900">{copied ? labels.copied : labels.copyLink}</button>
      <button type="button" onClick={() => window.print()} className="underline hover:text-navy-900">{labels.print}</button>
      {methodHref && <a href={methodHref} className="underline hover:text-navy-900">{labels.howComputed}</a>}
    </div>
  );
}
