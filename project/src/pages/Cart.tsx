import React, { useState } from 'react';
import { ShoppingBagIcon, TicketIcon, XIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CheckoutSteps } from '../components/CheckoutSteps';
import { OrderLineItem } from '../components/OrderLineItem';
import { OrderTotals } from '../components/OrderTotals';
import { FREE_SHIPPING_MIN, useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { formatRupiah } from '../utils/currency';

export function CartPage() {
  const { t } = useLanguage();
  const cart = useCart();
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const afterDiscount = cart.subtotal - cart.discount;
  const remaining = Math.max(0, FREE_SHIPPING_MIN - afterDiscount);
  const progress = Math.min(100, afterDiscount / FREE_SHIPPING_MIN * 100);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = cart.applyPromo(code);
    setError(!ok);
    if (ok) setCode('');
  };

  return (
    <section className="w-full bg-cream py-10 lg:py-14">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <CheckoutSteps current={0} />
        <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-ink">
          {t('cart.title')} <span className="text-xl text-muted">({cart.count})</span>
        </h1>

        {cart.items.length === 0 ?
        <div className="mt-10 flex flex-col items-center rounded-3xl bg-white px-6 py-16 text-center ring-1 ring-line">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <ShoppingBagIcon className="h-7 w-7" />
            </span>
            <p className="mt-5 text-lg font-bold text-ink">{t('cart.empty')}</p>
            <p className="mt-1 text-sm text-muted">{t('cart.emptySub')}</p>
            <Link to="/produk" className="mt-6 rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white hover:bg-brand-700">
              {t('cart.browse')}
            </Link>
          </div> :

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
            <div className="rounded-3xl bg-white px-5 ring-1 ring-line sm:px-6">
              <div className="border-b border-line py-4">
                <p className="text-sm font-semibold text-leaf-700">
                  {remaining > 0 ? t('cart.freeHint').replace('{amount}', formatRupiah(remaining)) : t('cart.freeOk')}
                </p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-leaf-100">
                  <div className="h-full rounded-full bg-leaf-600 transition-[width] duration-300" style={{ width: `${progress}%` }} />
                </div>
              </div>
              <ul className="divide-y divide-line">
                {cart.items.map((item) =>
              <OrderLineItem
                key={item.key}
                item={item}
                onQtyChange={(q) => cart.updateQty(item.key, q)}
                onRemove={() => cart.removeItem(item.key)} />

              )}
              </ul>
            </div>

            <aside className="rounded-3xl bg-white p-6 ring-1 ring-line lg:sticky lg:top-32">
              {cart.promoApplied ?
            <div className="flex items-center justify-between gap-3 rounded-xl bg-leaf-50 px-4 py-3 text-sm">
                  <span className="flex items-center gap-2 font-semibold text-leaf-700">
                    <TicketIcon className="h-4 w-4 shrink-0" />
                    {t('cart.promoOk')}
                  </span>
                  <button type="button" onClick={cart.removePromo} aria-label={t('cart.remove')} className="text-leaf-700">
                    <XIcon className="h-4 w-4" />
                  </button>
                </div> :

            <form onSubmit={handleApply}>
                  <label htmlFor="promo" className="text-sm font-bold text-ink">
                    {t('cart.promo')}
                  </label>
                  <div className="mt-2 flex gap-2">
                    <input
                  id="promo"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    setError(false);
                  }}
                  placeholder="JATUHCINTA"
                  className="min-w-0 flex-1 rounded-xl border border-line px-4 py-2.5 text-sm uppercase focus:border-brand-500 focus:outline-none" />
                
                    <button
                  type="submit"
                  disabled={!code.trim()}
                  className="rounded-xl bg-leaf-600 px-4 text-sm font-bold text-white hover:bg-leaf-700 disabled:bg-line disabled:text-muted">
                  
                      {t('cart.apply')}
                    </button>
                  </div>
                  {error && <p className="mt-1.5 text-xs font-semibold text-brand-700">{t('cart.promoErr')}</p>}
                </form>
            }

              <div className="mt-5">
                <OrderTotals subtotal={cart.subtotal} discount={cart.discount} shipping={cart.shipping} total={cart.total} />
              </div>
              <Link
              to="/checkout"
              className="mt-5 block w-full rounded-xl bg-brand-600 py-4 text-center font-bold text-white transition-colors duration-150 hover:bg-brand-700">
              
                {t('cart.checkout')} ({cart.count})
              </Link>
              <Link to="/produk" className="mt-3 block text-center text-sm font-semibold text-muted hover:text-brand-600">
                {t('cart.continue')}
              </Link>
            </aside>
          </div>
        }
      </div>
    </section>);

}