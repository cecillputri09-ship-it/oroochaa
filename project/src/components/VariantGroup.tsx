import React from 'react';
import { CheckIcon } from 'lucide-react';

interface VariantGroupProps {
  label: string;
  options: string[];
  sublabels?: string[];
  selected: number;
  onSelect: (i: number) => void;
}

export function VariantGroup({ label, options, sublabels, selected, onSelect }: VariantGroupProps) {
  return (
    <fieldset className="mt-6">
      <legend className="text-sm font-bold text-ink">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((opt, i) => {
          const active = i === selected;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onSelect(i)}
              aria-pressed={active}
              className={`relative overflow-hidden rounded-lg border px-4 py-2 text-left text-sm transition-colors duration-150 ${
              active ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-line bg-white text-ink hover:border-brand-400'}`
              }>
              
              <span className="block font-semibold">{opt}</span>
              {sublabels && <span className="block text-xs text-muted">{sublabels[i]}</span>}
              {active &&
              <span className="absolute bottom-0 right-0 flex h-4 w-4 items-center justify-center rounded-tl-md bg-brand-600">
                  <CheckIcon className="h-3 w-3 text-white" />
                </span>
              }
            </button>);

        })}
      </div>
    </fieldset>);

}