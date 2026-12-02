import React, { useEffect, useMemo, useState } from 'react';
import {
  ClipboardCheckIcon,
  CheckCircle2Icon,
  MessageCircleIcon,
  PackageIcon,
  ReceiptIcon,
  SearchIcon,
  TruckIcon,
  XCircleIcon } from
'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { OrderLineItem } from '../components/OrderLineItem';
import { OrderTotals } from '../components/OrderTotals';
import { useLanguage } from '../contexts/LanguageContext';
import { contact } from '../data/contact';
import { orderUpdates, statusSteps } from '../data/orderStatus';
import { OrderStatus, PlacedOrder } from '../types/shop';
import { loadOrders, normalizeCode } from '../utils/orderStore';

const stepIcons = {
  placed: ReceiptIcon,
  confirmed: ClipboardCheckIcon,
  packing: PackageIcon,
  shipped: TruckIcon,
  delivered: CheckCircle2Icon
};

export function TrackOrderPage() {
  const { t, l, lang } = useLanguage();
  const [params, setParams] = useSearchParams();
  const [input, setInput] = useState(params.get('kode') ?? '');
  const code = normalizeCode(params.get('kode') ?? '');
  const [localOrders, setLocalOrders] = useState<PlacedOrder[]>([]);

  useEffect(() => {
    setLocalOrders(loadOrders());
  }, []);

  useEffect(() => {
    setInput(params.get('kode') ?? '');
  }, [params]);

  const localOrder = useMemo(() => localOrders.find((o) => o.id === code), [localOrders, code]);
  const update = code ? orderUpdates[code] : undefined;
  const found = !!localOrder || !!update;
  const status: OrderStatus = update?.status ?? 'placed';

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = normalizeCode(input);
    if (v) setParams({ kode: v });
  };

  const statusLabel = (id: string) => {
    const st = orderUpdates[id]?.status ?? 'placed';
    return st === 'cancelled' ? t('track.cancelled') : l(statusSteps.find((x) => x.key === st)!.label);
  };

  const placedAt = localOrder?.createdAt ?
  new Date(localOrder.createdAt).toLocaleString(lang === 'id' ? 'id-ID' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' }) :
  undefined;
  const stepTime = (key: OrderStatus) => (key === 'placed' ? update?.history?.placed ?? placedAt : update?.history?.[key]);
  const currentIdx = statusSteps.findIndex((s) => s.key === status);

  const waHref = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    `Halo OroCha, saya ingin menanyakan status pesanan ${code || ''}`.trim()
  )}`;

  return (
    <section className="w-full bg-cream py-10 lg:py-16">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink lg:text-4xl">{t('track.title')}</h1>
        <p className="mt-2 text-muted">{t('track.sub')}</p>

        <form onSubmit={submit} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <label htmlFor="track-code" className="sr-only">{t('track.label')}</label>
          <input
            id="track-code"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="ORC-123456"
            autoComplete="off"
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm font-semibold uppercase tracking-wide focus:border-brand-500 focus:outline-none" />
          
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3 font-bold text-white transition-colors duration-150 hover:bg-brand-700">
            
            <SearchIcon className="h-4 w-4" />
            {t('track.button')}
          </button>
        </form>

        {code && !found &&
        <div className="mt-8 rounded-3xl bg-white p-6 text-center ring-1 ring-line" role="alert">
            <XCircleIcon className="mx-auto h-10 w-10 text-brand-600" />
            <h2 className="mt-3 font-display text-xl font-semibold text-ink">{t('track.notFoundTitle')}</h2>
            <p className="mx-auto mt-1 max-w-md text-sm text-muted">{t('track.notFoundSub')}</p>
            <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-leaf-600 px-5 py-3 text-sm font-bold text-white hover:bg-leaf-700">
            
              <MessageCircleIcon className="h-4 w-4" />
              {t('track.askWa')}
            </a>
          </div>
        }

        {code && found &&
        <div className="mt-8 rounded-3xl bg-white p-6 ring-1 ring-line sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm text-muted">{t('checkout.orderId')}</p>
                <p className="font-display text-2xl font-semibold text-ink">{code}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted">{t('track.status')}</p>
                <p className={`font-bold ${status === 'cancelled' ? 'text-brand-700' : 'text-leaf-700'}`}>
                  {status === 'cancelled' ? t('track.cancelled') : l(statusSteps[currentIdx].label)}
                </p>
              </div>
            </div>

            {(update?.courier || update?.resi) &&
          <dl className="mt-5 grid gap-3 rounded-2xl bg-cream p-4 text-sm sm:grid-cols-2">
                {update.courier &&
            <div>
                    <dt className="text-muted">{t('track.courier')}</dt>
                    <dd className="font-bold text-ink">{update.courier}</dd>
                  </div>
            }
                {update.resi &&
            <div>
                    <dt className="text-muted">{t('track.resi')}</dt>
                    <dd className="break-all font-bold text-ink">{update.resi}</dd>
                  </div>
            }
              </dl>
          }

            {update?.note &&
          <p className="mt-4 rounded-xl bg-leaf-50 p-3 text-sm text-leaf-700">{l(update.note)}</p>
          }

            {status !== 'cancelled' &&
          <ol className="mt-7">
                {statusSteps.map((step, i) => {
              const done = i <= currentIdx;
              const current = i === currentIdx;
              const Icon = stepIcons[step.key];
              const time = stepTime(step.key);
              return (
                <li key={step.key} className="relative flex gap-4 pb-7 last:pb-0">
                      {i < statusSteps.length - 1 &&
                  <span
                    aria-hidden="true"
                    className={`absolute left-5 top-10 h-[calc(100%-2.5rem)] w-0.5 -translate-x-1/2 ${
                    i < currentIdx ? 'bg-leaf-500' : 'bg-line'}`
                    } />

                  }
                      <span
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    done ? 'bg-leaf-600 text-white' : 'bg-line text-muted'} ${
                    current ? 'ring-4 ring-leaf-100' : ''}`
                    }>
                    
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 pt-1.5">
                        <p className={`font-bold ${done ? 'text-ink' : 'text-muted'}`}>
                          {l(step.label)}
                          {current && <span className="sr-only"> ({t('track.status')})</span>}
                        </p>
                        {done && <p className="text-sm text-muted">{l(step.hint)}</p>}
                        {done && time && <p className="mt-0.5 text-xs text-muted">{time}</p>}
                      </div>
                    </li>);

            })}
              </ol>
          }

            {!update &&
          <p className="mt-6 rounded-xl bg-cream p-3 text-xs text-muted">{t('track.localOnly')}</p>
          }

            {localOrder &&
          <>
                <h2 className="mt-8 text-sm font-bold text-ink">{t('track.items')}</h2>
                <ul className="divide-y divide-line">
                  {localOrder.items.map((i) => <OrderLineItem key={i.key} item={i} />)}
                </ul>
                <div className="border-t border-line pt-4">
                  <OrderTotals
                subtotal={localOrder.subtotal}
                discount={localOrder.discount}
                shipping={localOrder.shipping}
                total={localOrder.total} />
              
                </div>
              </>
          }

            <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-bold text-ink hover:bg-cream">
            
              <MessageCircleIcon className="h-4 w-4" />
              {t('track.askWa')}
            </a>
          </div>
        }

        {localOrders.length > 0 &&
        <div className="mt-10">
            <h2 className="text-sm font-bold text-ink">{t('track.mine')}</h2>
            <ul className="mt-3 grid gap-2">
              {localOrders.map((o) =>
            <li key={o.id}>
                  <button
                type="button"
                onClick={() => setParams({ kode: o.id })}
                className={`flex w-full items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-left text-sm ring-1 transition-colors duration-150 hover:bg-brand-50 ${
                o.id === code ? 'ring-2 ring-brand-600' : 'ring-line'}`
                }>
                
                    <span className="font-bold text-ink">{o.id}</span>
                    <span className="text-muted">
                      {statusLabel(o.id)}
                    </span>
                  </button>
                </li>
            )}
            </ul>
          </div>
        }
      </div>
    </section>);

}
