import React from 'react';
import { HeartHandshakeIcon, SproutIcon, WheatOffIcon } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { images } from '../data/images';

export function About() {
  const { t } = useLanguage();

  const values = [
  { icon: WheatOffIcon, title: t('about.v1Title'), text: t('about.v1Text') },
  { icon: SproutIcon, title: t('about.v2Title'), text: t('about.v2Text') },
  { icon: HeartHandshakeIcon, title: t('about.v3Title'), text: t('about.v3Text') }];


  return (
    <section id="tentang" className="w-full bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <img
              src={images.pumpkin}
              alt={t('alt.about')}
              className="aspect-[4/5] w-full rounded-[2rem] object-cover lg:sticky lg:top-28" />
            
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm font-bold text-leaf-600">{t('nav.about')} OroCha</p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight text-ink lg:text-5xl">
              {t('about.title')}
            </h1>
            <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-muted">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
              <p>{t('about.p3')}</p>
            </div>

            <h3 className="mt-14 font-display text-2xl font-semibold text-ink">{t('about.whyTitle')}</h3>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {values.map((v) =>
              <li key={v.title} className="flex gap-5 py-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-lg font-bold text-ink">{v.title}</p>
                    <p className="mt-1 leading-relaxed text-muted">{v.text}</p>
                  </div>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>);

}