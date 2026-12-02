import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { ratingDistribution, reviews } from '../data/reviews';
import { StarRating } from './StarRating';

export function Reviews() {
  const { t, l } = useLanguage();
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;

  return (
    <section id="ulasan" className="w-full bg-cream py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <p className="text-sm font-bold text-leaf-600">{t('nav.reviews')}</p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight text-ink">
            {t('reviews.title')}
          </h1>
          <div className="mt-8 flex items-end gap-4">
            <p className="font-display text-7xl font-semibold leading-none text-brand-600">{avg.toFixed(1)}</p>
            <div className="pb-1">
              <StarRating rating={avg} size="md" />
              <p className="mt-1 text-sm text-muted">{t('reviews.avg')}</p>
            </div>
          </div>
          <ul className="mt-6 space-y-2">
            {ratingDistribution.map((d) =>
            <li key={d.stars} className="flex items-center gap-3 text-sm text-muted">
                <span className="w-3 tabular-nums">{d.stars}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-line">
                  <span className="block h-full rounded-full bg-brand-500" style={{ width: `${d.percent}%` }} />
                </span>
                <span className="w-9 text-right tabular-nums">{d.percent}%</span>
              </li>
            )}
          </ul>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
          {reviews.map((r) =>
          <figure key={r.name} className="flex flex-col rounded-3xl bg-white p-6 ring-1 ring-line">
              <StarRating rating={r.rating} />
              <blockquote className="mb-6 mt-4 leading-relaxed text-ink">“{l(r.text)}”</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 border-t border-line pt-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-leaf-100 font-bold text-leaf-700">
                  {r.name.charAt(0)}
                </span>
                <span className="min-w-0">
                  <span className="block font-bold text-ink">{r.name}</span>
                  <span className="block truncate text-xs text-muted">
                    {l(r.role)} · {t('reviews.bought')} {l(r.product)}
                  </span>
                </span>
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>);

}