import React from 'react';
import { ProductCard } from '../components/ProductCard';
import { useLanguage } from '../contexts/LanguageContext';
import { products } from '../data/products';

export function ProductsPage() {
  const { t } = useLanguage();
  return (
    <section className="w-full bg-cream py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-ink lg:text-5xl">{t('products.title')}</h1>
          <p className="max-w-md text-muted">{t('products.sub')}</p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) =>
          <ProductCard key={p.id} product={p} />
          )}
        </div>
      </div>
    </section>);

}