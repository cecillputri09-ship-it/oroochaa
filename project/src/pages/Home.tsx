import React from 'react';
import { ArrowRightIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FaqList } from '../components/Faq';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { StarRating } from '../components/StarRating';
import { useLanguage } from '../contexts/LanguageContext';
import { bundles } from '../data/bundles';
import { faqs } from '../data/faq';
import { products } from '../data/products';
import { reviews } from '../data/reviews';
import { formatRupiah } from '../utils/currency';

export function HomePage() {
  const { t, l } = useLanguage();
  const featuredBundle = bundles.find((b) => b.featured) ?? bundles[0];
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;

  return (
    <>
      <Hero />

      <section className="w-full bg-white py-20" aria-labelledby="home-products">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="home-products" className="font-display text-3xl font-semibold tracking-tight text-ink lg:text-4xl">
              {t('home.featuredTitle')}
            </h2>
            <SeeAll to="/produk" label={t('home.seeAllProducts')} />
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 3).map((p) =>
            <ProductCard key={p.id} product={p} />
            )}
          </div>
        </div>
      </section>

      <section className="w-full bg-leaf-900 py-16 text-white" aria-labelledby="home-bundles">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 id="home-bundles" className="font-display text-3xl font-semibold tracking-tight lg:text-4xl">
              {t('home.bundleTitle')}
            </h2>
            <p className="mt-4 max-w-md text-white/75">{t('home.bundleSub')}</p>
            <Link
              to="/paket"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 font-bold text-white transition-colors duration-150 hover:bg-brand-700">
              
              {t('home.seeBundles')}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <Link
            to="/paket"
            className="group flex items-center gap-5 rounded-[1.75rem] bg-white p-4 text-ink transition-transform duration-150 hover:-translate-y-0.5">
            
            <img src={featuredBundle.image} alt="" className="h-28 w-28 shrink-0 rounded-2xl object-cover sm:h-36 sm:w-36" />
            <div className="min-w-0">
              <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700">
                {t('bundles.featured')}
              </span>
              <p className="mt-2 font-display text-2xl font-semibold">{l(featuredBundle.name)}</p>
              <p className="mt-1 text-sm text-muted line-through">{formatRupiah(featuredBundle.originalPrice)}</p>
              <p className="font-display text-2xl font-semibold text-brand-600">{formatRupiah(featuredBundle.price)}</p>
            </div>
          </Link>
        </div>
      </section>

      <section className="w-full bg-cream py-20" aria-labelledby="home-reviews">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="home-reviews" className="font-display text-3xl font-semibold tracking-tight text-ink lg:text-4xl">
                {t('home.reviewsTitle')}
              </h2>
              <div className="mt-3 flex items-center gap-3">
                <span className="font-display text-2xl font-semibold text-brand-600">{avg.toFixed(1)}</span>
                <StarRating rating={avg} size="md" />
              </div>
            </div>
            <SeeAll to="/review" label={t('home.seeReviews')} />
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {reviews.slice(0, 3).map((r) =>
            <figure key={r.name} className="flex flex-col rounded-3xl bg-white p-6 ring-1 ring-line">
                <StarRating rating={r.rating} />
                <blockquote className="mb-6 mt-4 leading-relaxed text-ink">“{l(r.text)}”</blockquote>
                <figcaption className="mt-auto border-t border-line pt-4">
                  <span className="block font-bold text-ink">{r.name}</span>
                  <span className="block text-xs text-muted">{l(r.role)}</span>
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-20" aria-labelledby="home-faq">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="home-faq" className="font-display text-3xl font-semibold tracking-tight text-ink lg:text-4xl">
              {t('faq.homeTitle')}
            </h2>
            <SeeAll to="/faq" label={t('faq.seeAll')} />
          </div>
          <div className="mt-8">
            <FaqList items={faqs.filter((f) => f.home)} />
          </div>
        </div>
      </section>
    </>);

}

function SeeAll({ to, label }: {to: string;label: string;}) {
  return (
    <Link to={to} className="inline-flex items-center gap-1.5 font-bold text-brand-600 hover:text-brand-700">
      {label}
      <ArrowRightIcon className="h-4 w-4" />
    </Link>);

}