import React from 'react';
import { CheckCircle2Icon, CopyIcon, MessageCircleIcon, TruckIcon } from 'lucide-react';
import { toast } from 'sonner';
import { Link, useLocation } from 'react-router-dom';
import { CheckoutSteps } from '../components/CheckoutSteps';
import { OrderLineItem } from '../components/OrderLineItem';
import { OrderTotals } from '../components/OrderTotals';
import { useLanguage } from '../contexts/LanguageContext';
import { PlacedOrder } from '../types/shop';
import { paymentLabel, whatsappOrderLink } from '../utils/order';

export function OrderConfirmationPage() {
  const { t, lang } = useLanguage();
  const location = useLocation();
  const order = (location.state as {order?: PlacedOrder;} | null)?.order;

  if (!order) {
    return (
      <section className="mx-auto max-w-xl px-5 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold text-ink">{t('confirm.emptyTitle')}</h1>
        <p className="mt-2 text-muted">{t('confirm.emptySub')}</p>
        <Link to="/produk" className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-700">
          {t('cart.browse')}
        </Link>
      </section>);

  }

  const info =
  order.payment === 'cod' ?
  t('checkout.infoCod') :
  order.payment === 'qris' ?
  t('checkout.infoQris') :
  t('checkout.infoBank').replace('{bank}', order.bank);

  return (
    <section className="w-full bg-cream py-10 lg:py-14">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <CheckoutSteps current={2} />
        <div className="mt-8 rounded-3xl bg-white p-6 ring-1 ring-line sm:p-10">
          <div className="text-center">
            <CheckCircle2Icon className="mx-auto h-14 w-14 text-leaf-600" />
            <h1 className="mt-4 font-display text-3xl font-semibold text-ink">{t('checkout.successTitle')}</h1>
            <p className="mx-auto mt-2 max-w-md text-muted">{t('checkout.successSub')}</p>
          </div>

          <dl className="mt-8 grid gap-3 rounded-2xl bg-cream p-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted">{t('checkout.orderId')}</dt>
              <dd className="flex items-center gap-2 font-bold text-ink">
                {order.id}
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(order.id).then(() => toast.success(t('track.copied')), () => undefined);
                  }}
                  aria-label={t('track.copy')}
                  className="rounded-md p-1 text-muted hover:bg-white hover:text-ink">
                  
                  <CopyIcon className="h-4 w-4" />
                </button>
              </dd>
              <dd className="mt-1 text-xs font-normal text-muted">{t('track.saveHint')}</dd>
            </div>
            <div>
              <dt className="text-muted">{t('checkout.payment')}</dt>
              <dd className="font-bold text-ink">{paymentLabel(order, lang)}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-muted">{t('checkout.address')}</dt>
              <dd className="break-words font-semibold text-ink">
                {order.name} · {order.phone} — {order.address}
              </dd>
            </div>
            <p className="border-t border-line pt-3 text-xs text-muted sm:col-span-2">{info}</p>
          </dl>

          <h2 className="mt-8 text-sm font-bold text-ink">{t('checkout.summary')}</h2>
          <ul className="divide-y divide-line">
            {order.items.map((i) =>
            <OrderLineItem key={i.key} item={i} />
            )}
          </ul>
          <div className="border-t border-line pt-4">
            <OrderTotals subtotal={order.subtotal} discount={order.discount} shipping={order.shipping} total={order.total} />
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={whatsappOrderLink(order)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-leaf-600 px-6 py-3.5 font-bold text-white hover:bg-leaf-700">
              
              <MessageCircleIcon className="h-5 w-5" />
              {t('checkout.sendWa')}
            </a>
            <Link
              to={`/lacak?kode=${order.id}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 font-bold text-white hover:bg-brand-700">
              
              <TruckIcon className="h-5 w-5" />
              {t('track.cta')}
            </Link>
            <Link to="/produk" className="rounded-full border border-line px-6 py-3.5 text-center font-bold text-ink hover:bg-cream">
              {t('checkout.done')}
            </Link>
          </div>
        </div>
      </div>
    </section>);

}