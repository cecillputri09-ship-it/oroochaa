import React, { useState } from 'react';
import { CheckIcon, InfoIcon, PlusIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Bundle } from '../types/shop';
import { formatRupiah } from '../utils/currency';

export function BundleCard({ bundle }: {bundle: Bundle;}) {
  const { t, l } = useLanguage();
  const { addItem } = useCart();
  const [choiceIdx, setChoiceIdx] = useState(0);
  const choice = bundle.choice;
  const savePct = Math.round((bundle.originalPrice - bundle.price) / bundle.originalPrice * 100);

  const handleAdd = () => {
    const picked = choice?.options[choiceIdx];
    addItem(
      {
        key: picked ? `bundle-${bundle.id}-${choiceIdx}` : `bundle-${bundle.id}`,
        name: bundle.name,
        variant: picked ?
        { id: `Paket · ${picked.id}`, en: `Bundle · ${picked.en}` } :
        { id: 'Paket', en: 'Bundle' },
        image: bundle.image,
        price: bundle.price
      },
      1
    );
    toast.success(t('modal.added'), { description: l(bundle.name) });
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-[2rem] bg-white ring-1 ring-line">
      <div className="relative">
        <img src={bundle.image} alt={l(bundle.name)} className="h-56 w-full object-cover" />
        {bundle.tag &&
        <span className="absolute left-4 top-4 rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white">
            {l(bundle.tag)}
          </span>
        }
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-semibold text-ink">{l(bundle.name)}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{l(bundle.description)}</p>

        <p className="mt-5 text-xs font-bold uppercase tracking-wide text-leaf-700">{t('bundles.includes')}</p>
        <ul className="mt-2 space-y-1.5">
          {bundle.items.map((it) =>
          <li key={it.id} className="flex gap-2 text-sm text-ink">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600" />
              {l(it)}
            </li>
          )}
        </ul>

        {choice &&
        <fieldset className="mt-4">
            <legend className="text-xs font-bold text-ink">{l(choice.label)}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {choice.options.map((o, i) =>
            <button
              key={o.en}
              type="button"
              aria-pressed={i === choiceIdx}
              onClick={() => setChoiceIdx(i)}
              className={`rounded-lg border px-3 py-1.5 text-sm font-semibold transition-colors duration-150 ${
              i === choiceIdx ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-line text-ink hover:border-brand-400'}`
              }>
              
                  {l(o)}
                </button>
            )}
            </div>
          </fieldset>
        }

        {bundle.note &&
        <p className="mt-4 flex gap-2 rounded-xl bg-leaf-50 p-3 text-xs leading-relaxed text-leaf-700">
            <InfoIcon className="mt-0.5 h-4 w-4 shrink-0" />
            {l(bundle.note)}
          </p>
        }

        <div className="mt-auto pt-6">
          <p className="text-sm text-muted line-through">{formatRupiah(bundle.originalPrice)}</p>
          <div className="flex items-baseline gap-3">
            <p className="font-display text-3xl font-semibold text-brand-600">{formatRupiah(bundle.price)}</p>
            <span className="rounded-md bg-leaf-50 px-2 py-0.5 text-xs font-bold text-leaf-700">
              {t('bundles.save')} {savePct}%
            </span>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3.5 font-bold text-white transition-colors duration-150 hover:bg-brand-700">
            
            <PlusIcon className="h-4 w-4" />
            {t('bundles.add')}
          </button>
        </div>
      </div>
    </article>);

}
