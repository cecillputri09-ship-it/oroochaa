import React, { useMemo, useState } from 'react';
import { MinusIcon, PlusIcon, RotateCcwIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { images } from '../data/images';
import { mixOptions, mixTiers } from '../data/bundles';
import { translations } from '../data/translations';
import { formatRupiah } from '../utils/currency';

const fmt = (text: string, vars: Record<string, string | number>) =>
text.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));

export function MixMatchBuilder() {
  const { t, l, lang } = useLanguage();
  const { addItem } = useCart();
  const [tierIdx, setTierIdx] = useState(1);
  const [counts, setCounts] = useState<Record<string, number>>({});

  const tier = mixTiers[tierIdx];
  const picked = Object.values(counts).reduce((a, b) => a + b, 0);
  const remaining = tier.slots - picked;
  const isFull = remaining === 0;

  const chosen = useMemo(
    () => mixOptions.filter((o) => (counts[o.key] ?? 0) > 0).map((o) => ({ ...o, qty: counts[o.key] })),
    [counts]
  );

  const subtotal = chosen.reduce((sum, o) => sum + o.price * o.qty, 0);
  const total = Math.round(subtotal * (1 - tier.discount) / 100) * 100;
  const saved = subtotal - total;

  const changeTier = (idx: number) => {
    const slots = mixTiers[idx].slots;
    setTierIdx(idx);
    // Jika jumlah terpilih melebihi batas baru, kurangi dari pilihan paling akhir.
    setCounts((prev) => {
      const next = { ...prev };
      let over = Object.values(next).reduce((a, b) => a + b, 0) - slots;
      for (const o of [...mixOptions].reverse()) {
        if (over <= 0) break;
        const take = Math.min(next[o.key] ?? 0, over);
        if (take > 0) {
          next[o.key] -= take;
          over -= take;
        }
      }
      return next;
    });
  };

  const change = (key: string, delta: number) => {
    setCounts((prev) => {
      const cur = prev[key] ?? 0;
      const sum = Object.values(prev).reduce((a, b) => a + b, 0);
      if (delta > 0 && sum >= tier.slots) return prev;
      return { ...prev, [key]: Math.max(0, cur + delta) };
    });
  };

  const handleAdd = () => {
    if (!isFull) return;
    const signature = chosen.map((o) => `${o.key}x${o.qty}`).join('_');
    const name = {
      id: fmt(translations['mix.cartName'].id, { n: tier.slots }),
      en: fmt(translations['mix.cartName'].en, { n: tier.slots })
    };
    const variant = {
      id: chosen.map((o) => `${o.qty}× ${o.name.id} ${o.size}`).join(', '),
      en: chosen.map((o) => `${o.qty}× ${o.name.en} ${o.size}`).join(', ')
    };
    addItem({ key: `mix-${signature}`, name, variant, image: images.friends, price: total }, 1);
    toast.success(t('modal.added'), { description: name[lang] });
    setCounts({});
  };

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <h3 className="text-sm font-bold text-ink">{t('mix.step1')}</h3>
        <div className="mt-3 grid grid-cols-3 gap-3" role="group" aria-label={t('mix.step1')}>
          {mixTiers.map((tr, i) =>
          <button
            key={tr.slots}
            type="button"
            aria-pressed={i === tierIdx}
            onClick={() => changeTier(i)}
            className={`rounded-2xl border-2 px-3 py-3 text-center transition-colors duration-150 ${
            i === tierIdx ? 'border-brand-600 bg-brand-50' : 'border-line bg-white hover:border-brand-200'}`
            }>
            
              <span className="block font-display text-xl font-semibold text-ink">
                {fmt(t('mix.tier'), { n: tr.slots })}
              </span>
              <span className="block text-xs font-bold text-leaf-700">
                {fmt(t('mix.tierOff'), { pct: Math.round(tr.discount * 100) })}
              </span>
            </button>
          )}
        </div>

        <h3 className="mt-8 text-sm font-bold text-ink">{t('mix.step2')}</h3>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {mixOptions.map((o) => {
            const qty = counts[o.key] ?? 0;
            return (
              <li
                key={o.key}
                className={`flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 transition-colors duration-150 ${
                qty > 0 ? 'ring-2 ring-brand-600' : 'ring-line'}`
                }>
                
                <img src={o.image} alt="" className="h-14 w-14 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold leading-snug text-ink">{l(o.name)}</p>
                  <p className="text-xs text-muted">
                    {o.size} · {formatRupiah(o.price)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {qty > 0 &&
                  <>
                      <button
                      type="button"
                      onClick={() => change(o.key, -1)}
                      aria-label={`${t('mix.remove1')} ${l(o.name)}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink hover:bg-brand-50">
                      
                        <MinusIcon className="h-4 w-4" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold tabular-nums" aria-live="polite">{qty}</span>
                    </>
                  }
                  <button
                    type="button"
                    onClick={() => change(o.key, 1)}
                    disabled={isFull}
                    aria-label={`${t('mix.add1')} ${l(o.name)}`}
                    title={isFull ? t('mix.full') : undefined}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white transition-colors duration-150 hover:bg-brand-700 disabled:bg-line disabled:text-muted">
                    
                    <PlusIcon className="h-4 w-4" />
                  </button>
                </div>
              </li>);

          })}
        </ul>
      </div>

      <aside className="lg:col-span-5">
        <div className="rounded-[2rem] bg-white p-6 ring-1 ring-line lg:sticky lg:top-24">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-display text-xl font-semibold text-ink">{t('mix.summary')}</h3>
            {picked > 0 &&
            <button
              type="button"
              onClick={() => setCounts({})}
              className="inline-flex items-center gap-1 text-xs font-bold text-muted hover:text-ink">
              
                <RotateCcwIcon className="h-3.5 w-3.5" />
                {t('mix.reset')}
              </button>
            }
          </div>

          <div className="mt-4" aria-live="polite">
            <div className="h-2 overflow-hidden rounded-full bg-line">
              <div
                className="h-full rounded-full bg-leaf-500 transition-all duration-200"
                style={{ width: `${picked / tier.slots * 100}%` }} />
              
            </div>
            <p className="mt-2 text-sm font-bold text-ink">
              {fmt(t('mix.progress'), { picked, n: tier.slots })}
            </p>
          </div>

          {chosen.length === 0 ?
          <p className="mt-5 text-sm text-muted">{t('mix.empty')}</p> :

          <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
              {chosen.map((o) =>
            <li key={o.key} className="flex justify-between gap-3">
                  <span className="text-ink">
                    {o.qty}× {l(o.name)} <span className="text-muted">{o.size}</span>
                  </span>
                  <span className="shrink-0 tabular-nums text-muted">{formatRupiah(o.price * o.qty)}</span>
                </li>
            )}
            </ul>
          }

          <dl className="mt-5 space-y-1.5 border-t border-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">{t('mix.original')}</dt>
              <dd className="tabular-nums text-muted">{formatRupiah(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-leaf-700">{t('mix.discount')} ({Math.round(tier.discount * 100)}%)</dt>
              <dd className="tabular-nums font-bold text-leaf-700">− {formatRupiah(saved)}</dd>
            </div>
            <div className="flex items-baseline justify-between pt-2">
              <dt className="font-bold text-ink">{t('mix.total')}</dt>
              <dd className="font-display text-3xl font-semibold tabular-nums text-brand-600">{formatRupiah(total)}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={handleAdd}
            disabled={!isFull}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3.5 font-bold text-white transition-colors duration-150 hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-line disabled:text-muted">
            
            <PlusIcon className="h-4 w-4" />
            {isFull ? t('mix.add') : fmt(t('mix.needMore'), { n: remaining })}
          </button>
        </div>
      </aside>
    </div>);

}
