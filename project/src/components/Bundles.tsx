import React from 'react';
import { CheckIcon, PlusIcon, TagIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { bundles, promos } from '../data/bundles';
import { Bundle } from '../types/shop';
import { BundleCard } from './BundleCard';
import { MixMatchBuilder } from './MixMatchBuilder';
import { formatRupiah } from '../utils/currency';

export function Bundles() {
  const { t, l } = useLanguage();
  const { addItem } = useCart();
  const hemat = bundles.filter((b) => b.category === 'hemat');
  const diet = bundles.filter((b) => b.category === 'diet');
  const tema = bundles.filter((b) => b.category === 'tema');
  const hampers = bundles.filter((b) => b.category === 'hampers');
  const featured = hemat.find((b) => b.featured) ?? hemat[0];
  const others = hemat.filter((b) => b.id !== featured.id);

  const tabs = [
  { href: '#paket-hemat', label: t('bundles.tab.hemat') },
  { href: '#diet-mingguan', label: t('bundles.tab.diet') },
  { href: '#sesuai-kebutuhan', label: t('bundles.tab.tema') },
  { href: '#mix-match', label: t('bundles.tab.mix') },
  { href: '#hampers', label: t('bundles.tab.hampers') }];


  const handleAdd = (b: Bundle) => {
    addItem(
      { key: `bundle-${b.id}`, name: b.name, variant: { id: 'Paket', en: 'Bundle' }, image: b.image, price: b.price },
      1
    );
    toast.success(t('modal.added'), { description: l(b.name) });
  };

  const savePct = (b: Bundle) => Math.round((b.originalPrice - b.price) / b.originalPrice * 100);

  return (
    <>
    <section id="paket" className="w-full bg-leaf-900 pb-20 pt-20 text-white lg:pb-28 lg:pt-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-brand-400">{t('nav.bundles')}</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight lg:text-5xl">{t('bundles.title')}</h1>
          <p className="mt-4 text-white/75">{t('bundles.sub')}</p>
        </div>

        <nav aria-label={t('bundles.tabsLabel')} className="mt-8 flex flex-wrap gap-2">
          {tabs.map((tab) =>
          <a
            key={tab.href}
            href={tab.href}
            className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/20 transition-colors duration-150 hover:bg-white hover:text-leaf-900">
            
              {tab.label}
            </a>
          )}
        </nav>

        <div id="paket-hemat" className="mt-12 grid scroll-mt-24 gap-6 lg:grid-cols-12">
          <article className="grid overflow-hidden rounded-[2rem] bg-white text-ink md:grid-cols-2 lg:col-span-7">
            <div className="relative">
              <img src={featured.image} alt={l(featured.name)} className="h-full min-h-[16rem] w-full object-cover" />
              <span className="absolute left-4 top-4 rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white">
                {t('bundles.featured')}
              </span>
            </div>
            <div className="flex flex-col p-7">
              <h3 className="font-display text-3xl font-semibold">{l(featured.name)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{l(featured.description)}</p>
              <ul className="mt-5 space-y-2">
                {featured.items.map((it) =>
                <li key={it.id} className="flex gap-2 text-sm">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600" />
                    {l(it)}
                  </li>
                )}
              </ul>
              <div className="mt-auto pt-6">
                <p className="text-sm text-muted line-through">{formatRupiah(featured.originalPrice)}</p>
                <div className="flex items-baseline gap-3">
                  <p className="font-display text-4xl font-semibold text-brand-600">{formatRupiah(featured.price)}</p>
                  <span className="rounded-md bg-leaf-50 px-2 py-0.5 text-xs font-bold text-leaf-700">
                    {t('bundles.save')} {savePct(featured)}%
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleAdd(featured)}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3.5 font-bold text-white transition-colors duration-150 hover:bg-brand-700">
                  
                  <PlusIcon className="h-4 w-4" />
                  {t('bundles.add')}
                </button>
              </div>
            </div>
          </article>

          <div className="grid gap-6 lg:col-span-5">
            {others.map((b) =>
            <article key={b.id} className="flex gap-5 rounded-[1.5rem] bg-white/[0.06] p-5 ring-1 ring-white/10">
                <img src={b.image} alt={l(b.name)} className="h-28 w-28 shrink-0 rounded-2xl object-cover sm:h-32 sm:w-32" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <h3 className="text-lg font-bold">{l(b.name)}</h3>
                  <ul className="mt-1.5 space-y-0.5 text-sm text-white/70">
                    {b.items.map((it) =>
                  <li key={it.id}>• {l(it)}</li>
                  )}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
                    <div>
                      <p className="text-xs text-white/50 line-through">{formatRupiah(b.originalPrice)}</p>
                      <p className="font-display text-2xl font-semibold text-brand-400">{formatRupiah(b.price)}</p>
                    </div>
                    <button
                    type="button"
                    onClick={() => handleAdd(b)}
                    className="whitespace-nowrap rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-leaf-900 transition-colors duration-150 hover:bg-brand-50">
                    
                      {t('bundles.add')}
                    </button>
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>

      </div>
    </section>

    <section id="diet-mingguan" className="w-full scroll-mt-16 bg-cream py-20 lg:py-24" aria-labelledby="diet-title">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="diet-title" className="font-display text-3xl font-semibold tracking-tight text-ink lg:text-4xl">{t('diet.title')}</h2>
          <p className="mt-3 text-muted">{t('diet.sub')}</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {diet.map((b) => <BundleCard key={b.id} bundle={b} />)}
        </div>
      </div>
    </section>

    <section id="sesuai-kebutuhan" className="w-full scroll-mt-16 bg-white py-20 lg:py-24" aria-labelledby="tema-title">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="tema-title" className="font-display text-3xl font-semibold tracking-tight text-ink lg:text-4xl">{t('tema.title')}</h2>
          <p className="mt-3 text-muted">{t('tema.sub')}</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {tema.map((b) => <BundleCard key={b.id} bundle={b} />)}
        </div>
      </div>
    </section>

    <section id="mix-match" className="w-full scroll-mt-16 bg-cream py-20 lg:py-24" aria-labelledby="mix-title">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="mix-title" className="font-display text-3xl font-semibold tracking-tight text-ink lg:text-4xl">{t('mix.title')}</h2>
          <p className="mt-3 text-muted">{t('mix.sub')}</p>
        </div>
        <MixMatchBuilder />
      </div>
    </section>

    <section id="hampers" className="w-full scroll-mt-16 bg-leaf-900 py-20 text-white lg:py-24" aria-labelledby="hampers-title">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="hampers-title" className="font-display text-3xl font-semibold tracking-tight lg:text-4xl">{t('hampers.title')}</h2>
          <p className="mt-3 text-white/75">{t('hampers.sub')}</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {hampers.map((b) => <BundleCard key={b.id} bundle={b} />)}
        </div>

        <div className="mt-14 border-t border-white/15 pt-10">
          <h3 className="text-sm font-bold text-brand-400">{t('bundles.promoTitle')}</h3>
          <ul className="mt-5 grid gap-6 md:grid-cols-3">
            {promos.map((p) =>
            <li key={p.code} className="flex gap-3">
                <TagIcon className="mt-1 h-5 w-5 shrink-0 text-brand-400" />
                <div>
                  <p className="font-bold">{l(p.title)}</p>
                  <p className="mt-1 text-sm text-white/70">{l(p.text)}</p>
                </div>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
    </>);

}