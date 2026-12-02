import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { images } from '../data/images';

export function Lifestyle() {
  const { t } = useLanguage();
  return (
    <section className="w-full bg-white py-20 lg:py-24" aria-labelledby="life-title">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 lg:grid-cols-12 lg:px-8">
        <div className="flex flex-col justify-end lg:col-span-4 lg:pb-6">
          <h2 id="life-title" className="font-display text-4xl font-semibold leading-tight tracking-tight text-ink">
            {t('life.title')}
          </h2>
          <p className="mt-4 text-muted">{t('life.sub')}</p>
        </div>
        <img
          src={images.friends}
          alt={t('alt.life1')}
          className="aspect-[3/2] w-full rounded-[2rem] object-cover lg:col-span-5 lg:aspect-auto lg:h-full" />
        
        <img
          src={images.family}
          alt={t('alt.life2')}
          className="aspect-[4/5] w-full rounded-[2rem] object-cover lg:col-span-3" />
        
      </div>
    </section>);

}