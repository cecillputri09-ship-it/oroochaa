import React from 'react';
import { CheckIcon } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function CheckoutSteps({ current }: {current: 0 | 1 | 2;}) {
  const { t } = useLanguage();
  const steps = [t('steps.cart'), t('steps.checkout'), t('steps.confirm')];
  return (
    <ol className="flex items-center gap-2 text-sm sm:gap-3">
      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={label} className="flex items-center gap-2 sm:gap-3">
            <span className="flex items-center gap-2">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                done ? 'bg-leaf-600 text-white' : active ? 'bg-brand-600 text-white' : 'bg-line text-muted'}`
                }>
                
                {done ? <CheckIcon className="h-4 w-4" /> : i + 1}
              </span>
              <span className={`whitespace-nowrap font-semibold ${active ? 'text-ink' : 'text-muted'}`}>{label}</span>
            </span>
            {i < steps.length - 1 && <span className="h-px w-6 bg-line sm:w-10" aria-hidden="true" />}
          </li>);

      })}
    </ol>);

}