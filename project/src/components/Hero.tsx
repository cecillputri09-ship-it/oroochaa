import React from 'react';
import { ArrowRightIcon, LeafIcon, PackageIcon, TruckIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { images } from '../data/images';
import { products } from '../data/products';
import { formatRupiah } from '../utils/currency';

export function Hero() {
  const { t, l } = useLanguage();
  const featured = products[0];

  const facts = [
  { icon: LeafIcon, label: t('hero.f1') },
  { icon: PackageIcon, label: t('hero.f2') },
  { icon: TruckIcon, label: t('hero.f3') }];


  return (
    <section className="relative w-full overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="lg:col-span-7">
          <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-[5.25rem]">
            {t('hero.title1')}
            <br />
            <span className="italic text-brand-600">{t('hero.title2')}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t('hero.sub')}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/produk"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-4 text-base font-bold text-white transition-colors duration-150 hover:bg-brand-700">
              
              {t('hero.shop')}
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
            <Link
              to="/paket"
              className="inline-flex items-center rounded-full border-2 border-leaf-600 px-7 py-4 text-base font-bold text-leaf-700 transition-colors duration-150 hover:bg-leaf-50">
              
              {t('hero.bundles')}
            </Link>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6">
            {facts.map((f) =>
            <li key={f.label} className="flex items-center gap-2 text-sm font-semibold text-ink">
                <f.icon className="h-4 w-4 text-leaf-600" />
                {f.label}
              </li>
            )}
          </ul>
        </div>

        <div className="relative lg:col-span-5">
          <div className="overflow-hidden rounded-[2rem] bg-brand-100">
            <img
              src={images.hero}
              alt={t('alt.hero')}
              className="aspect-[4/5] w-full object-cover" />
            
          </div>
          <Link
            to={`/produk/${featured.id}`}
            className="group absolute -bottom-6 left-4 right-4 flex items-center gap-3 rounded-2xl bg-white p-3 text-left shadow-xl shadow-ink/10 transition-transform duration-150 hover:-translate-y-0.5 sm:left-auto sm:right-6 sm:w-80">
            
            <img src={featured.image} alt="" className="h-14 w-14 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-leaf-600">{t('hero.tag')}</p>
              <p className="truncate font-semibold text-ink">{l(featured.name)}</p>
              <p className="text-sm font-bold text-brand-600">{formatRupiah(featured.sizes[0].price)}</p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-white transition-colors duration-150 group-hover:bg-brand-700">
              <ArrowRightIcon className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>);

}