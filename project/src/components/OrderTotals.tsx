import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { formatRupiah } from '../utils/currency';

interface OrderTotalsProps {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}

export function OrderTotals({ subtotal, discount, shipping, total }: OrderTotalsProps) {
  const { t } = useLanguage();
  return (
    <dl className="space-y-2 text-sm">
      <div className="flex justify-between gap-4 text-muted">
        <dt>{t('cart.subtotal')}</dt>
        <dd className="tabular-nums">{formatRupiah(subtotal)}</dd>
      </div>
      {discount > 0 &&
      <div className="flex justify-between gap-4 text-leaf-700">
          <dt>{t('cart.discount')}</dt>
          <dd className="tabular-nums">−{formatRupiah(discount)}</dd>
        </div>
      }
      <div className="flex justify-between gap-4 text-muted">
        <dt>{t('cart.shipping')}</dt>
        <dd className="tabular-nums">{shipping === 0 ? t('cart.free') : formatRupiah(shipping)}</dd>
      </div>
      <div className="flex justify-between gap-4 border-t border-line pt-3 text-lg font-bold text-ink">
        <dt>{t('cart.total')}</dt>
        <dd className="tabular-nums text-brand-600">{formatRupiah(total)}</dd>
      </div>
    </dl>);

}