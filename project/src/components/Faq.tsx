import React from 'react';
import { ChevronDownIcon, MessageCircleIcon } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { contact } from '../data/contact';
import { FaqGroup, FaqItem, faqs } from '../data/faq';

export function FaqList({ items }: {items: FaqItem[];}) {
  const { l } = useLanguage();
  return (
    <div className="divide-y divide-line overflow-hidden rounded-3xl bg-white ring-1 ring-line">
      {items.map((f) =>
      <details key={f.id} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold text-ink transition-colors duration-150 hover:bg-brand-50 sm:px-6 [&::-webkit-details-marker]:hidden">
            <span>{l(f.q)}</span>
            <ChevronDownIcon className="h-5 w-5 shrink-0 text-brand-600 transition-transform duration-150 group-open:rotate-180" />
          </summary>
          <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6">{l(f.a)}</p>
        </details>
      )}
    </div>);

}

export function Faq() {
  const { t } = useLanguage();
  const groups: FaqGroup[] = ['produk', 'pesan'];
  const waHref = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent('Halo OroCha, saya ingin bertanya...')}`;

  return (
    <section className="w-full bg-cream py-12 lg:py-20">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink lg:text-5xl">{t('faq.title')}</h1>
        <p className="mt-3 text-muted">{t('faq.sub')}</p>

        {groups.map((g) =>
        <div key={g} className="mt-10">
            <h2 className="mb-3 text-sm font-bold text-leaf-700">{t(`faq.group.${g}`)}</h2>
            <FaqList items={faqs.filter((f) => f.group === g)} />
          </div>
        )}

        <div className="mt-12 rounded-3xl bg-leaf-900 p-6 text-center text-white sm:p-8">
          <h2 className="font-display text-2xl font-semibold">{t('faq.moreTitle')}</h2>
          <p className="mt-2 text-sm text-white/75">{t('faq.moreSub')}</p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-bold text-white transition-colors duration-150 hover:bg-brand-700">
            
            <MessageCircleIcon className="h-5 w-5" />
            {t('faq.ask')}
          </a>
        </div>
      </div>
    </section>);

}
