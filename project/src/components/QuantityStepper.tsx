import React from 'react';
import { MinusIcon, PlusIcon } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  size?: 'sm' | 'md';
}

export function QuantityStepper({ value, onChange, min = 1, size = 'md' }: QuantityStepperProps) {
  const { t } = useLanguage();
  const btn = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';
  const num = size === 'sm' ? 'w-8 text-sm' : 'w-10';
  return (
    <div className="inline-flex items-center rounded-xl border border-line bg-white">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={t('qty.decrease')}
        className={`flex ${btn} items-center justify-center text-ink disabled:text-line`}>
        
        <MinusIcon className="h-4 w-4" />
      </button>
      <span className={`${num} text-center font-bold tabular-nums`} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        aria-label={t('qty.increase')}
        className={`flex ${btn} items-center justify-center text-ink`}>
        
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>);

}