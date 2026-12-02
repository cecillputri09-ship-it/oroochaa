import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

export function NotFoundPage() {
  const { t } = useLanguage();
  return (
    <section className="mx-auto max-w-xl px-5 py-24 text-center">
      <p className="font-display text-7xl font-semibold text-brand-600">404</p>
      <h1 className="mt-4 font-display text-3xl font-semibold text-ink">{t('notfound.title')}</h1>
      <Link to="/" className="mt-8 inline-block rounded-full bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-700">
        {t('notfound.back')}
      </Link>
    </section>);

}