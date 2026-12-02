import React from 'react';
import { Trash2Icon } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { CartItem } from '../types/shop';
import { formatRupiah } from '../utils/currency';
import { QuantityStepper } from './QuantityStepper';

interface OrderLineItemProps {
  item: CartItem;
  onQtyChange?: (qty: number) => void;
  onRemove?: () => void;
}

export function OrderLineItem({ item, onQtyChange, onRemove }: OrderLineItemProps) {
  const { t, l } = useLanguage();
  const editable = !!onQtyChange;

  return (
    <li className="grid grid-cols-[80px_minmax(0,1fr)] gap-4 py-5 sm:grid-cols-[96px_minmax(0,1fr)]">
      <div className="aspect-square w-full overflow-hidden rounded-2xl bg-brand-50">
        <img src={item.image} alt={l(item.name)} className="h-full w-full object-cover" />
      </div>
      <div className="flex min-w-0 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="break-words font-bold leading-snug text-ink">{l(item.name)}</p>
            <p className="mt-1 break-words text-sm text-muted">{l(item.variant)}</p>
            <p className="mt-1 text-sm text-muted">
              {formatRupiah(item.price)} × {item.qty}
            </p>
          </div>
          <p className="shrink-0 text-right font-bold text-brand-600">{formatRupiah(item.price * item.qty)}</p>
        </div>
        {editable &&
        <div className="mt-3 flex items-center justify-between gap-3">
            <QuantityStepper value={item.qty} onChange={onQtyChange} size="sm" />
            {onRemove &&
          <button
            type="button"
            onClick={onRemove}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors duration-150 hover:text-brand-700">
            
                <Trash2Icon className="h-4 w-4" />
                {t('cart.remove')}
              </button>
          }
          </div>
        }
      </div>
    </li>);

}