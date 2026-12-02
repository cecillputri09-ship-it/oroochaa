import React from 'react';
import { AtSignIcon, MapPinIcon, MessageCircleIcon, NavigationIcon } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { contact, directionsUrl, mapsUrl } from '../data/contact';

export function Contact() {
  const { t } = useLanguage();
  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(contact.mapsQuery)}&z=15&output=embed`;

  return (
    <div className="w-full bg-cream">
      <section className="w-full py-16 lg:py-20" aria-labelledby="visit-title">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-sm font-bold text-leaf-600">{t('nav.contact')}</p>
            <h1 id="visit-title" className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink lg:text-5xl">
              {t('contact.visitTitle')}
            </h1>
            <p className="mt-4 max-w-md text-muted">{t('contact.visitSub')}</p>

            <ul className="mt-8 divide-y divide-line border-y border-line">
              <li>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t('contact.directions')}: ${contact.address}`}
                  className="group flex gap-4 py-5 transition-colors duration-150 hover:text-brand-600">
                  
                  <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  <span>
                    <span className="block text-xs font-bold text-muted">{t('contact.location')}</span>
                    <span className="mt-0.5 block font-semibold underline decoration-brand-200 underline-offset-4 group-hover:decoration-brand-600">{contact.address}</span>
                    <span className="mt-1 block text-xs font-bold text-brand-600">{t('contact.tapMaps')}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`https://instagram.com/${contact.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-4 py-5 transition-colors duration-150 hover:text-brand-600">
                  
                  <AtSignIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  <span>
                    <span className="block text-xs font-bold text-muted">{t('contact.ig')}</span>
                    <span className="mt-0.5 block font-semibold">@{contact.instagram}</span>
                  </span>
                </a>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-leaf-700 px-5 py-3 text-sm font-bold text-white transition-colors duration-150 hover:bg-leaf-600">
                
                <NavigationIcon className="h-4 w-4" />
                {t('contact.route')}
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-bold text-leaf-700 transition-colors duration-150 hover:bg-white">
                
                <MapPinIcon className="h-4 w-4" />
                {t('contact.directions')}
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] bg-brand-50 ring-1 ring-line lg:col-span-7">
            <iframe
              title={t('contact.mapTitle')}
              src={embedUrl}
              className="h-full min-h-[360px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" />
            
          </div>
        </div>
      </section>

      <section className="w-full pb-20" aria-labelledby="order-title">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col items-start gap-8 rounded-[2rem] bg-brand-600 p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-md text-white/90">{t('contact.orderSub')}</p>
            <div className="flex flex-col items-start lg:items-end">
              <h2 id="order-title" className="font-display text-4xl font-semibold tracking-tight">
                {t('contact.orderTitle')}
              </h2>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-bold text-leaf-700 transition-colors duration-150 hover:bg-leaf-50">
                
                <MessageCircleIcon className="h-5 w-5" />
                <span className="whitespace-nowrap">
                  {t('contact.wa')} · {contact.phoneDisplay}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>);

}