import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Lang } from '../types/shop';

const options: {value: Lang;label: string;}[] = [
{ value: 'id', label: 'ID' },
{ value: 'en', label: 'EN' }];


export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();
  return (
    <div role="group" aria-label={t('a11y.language')} className="flex rounded-full border border-line bg-white p-0.5">
      {options.map((o) =>
      <button
        key={o.value}
        type="button"
        onClick={() => setLang(o.value)}
        aria-pressed={lang === o.value}
        className={`rounded-full px-3 py-1 text-xs font-bold transition-colors duration-150 ${
        lang === o.value ? 'bg-leaf-600 text-white' : 'text-muted hover:text-ink'}`
        }>
        
          {o.label}
        </button>
      )}
    </div>);

}