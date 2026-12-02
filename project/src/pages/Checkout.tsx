import React, { useState } from 'react';
import { ArrowLeftIcon, BanknoteIcon, LandmarkIcon, QrCodeIcon } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckoutSteps } from '../components/CheckoutSteps';
import { OrderLineItem } from '../components/OrderLineItem';
import { OrderTotals } from '../components/OrderTotals';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { PaymentMethod, PlacedOrder } from '../types/shop';
import { saveOrder } from '../utils/orderStore';

const banks = ['BCA', 'BRI', 'BNI', 'Mandiri'];

export function CheckoutPage() {
  const { t } = useLanguage();
  const cart = useCart();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState<PaymentMethod>('cod');
  const [bank, setBank] = useState('BCA');
  const [submitted, setSubmitted] = useState(false);

  const phoneValid = /^(\+?62|0)8\d{7,12}$/.test(phone.replace(/[\s-]/g, ''));
  const errors = { name: !name.trim(), phone: !phoneValid, address: !address.trim() };

  const methods = [
  { value: 'cod' as const, icon: BanknoteIcon, title: t('checkout.cod'), sub: t('checkout.codSub') },
  { value: 'qris' as const, icon: QrCodeIcon, title: t('checkout.qris'), sub: t('checkout.qrisSub') },
  { value: 'bank' as const, icon: LandmarkIcon, title: t('checkout.bank'), sub: t('checkout.bankSub') }];


  if (cart.items.length === 0) {
    return (
      <section className="w-full bg-cream py-10 lg:py-14">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <CheckoutSteps current={1} />
          <div className="mt-10 rounded-3xl bg-white px-6 py-16 text-center ring-1 ring-line">
            <h1 className="font-display text-3xl font-semibold text-ink">{t('checkout.emptyTitle')}</h1>
            <Link to="/produk" className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-700">
              {t('cart.browse')}
            </Link>
          </div>
        </div>
      </section>);

  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (errors.name || errors.phone || errors.address) return;
    const order: PlacedOrder = {
      id: `ORC-${Date.now().toString().slice(-6)}`,
      createdAt: Date.now(),
      items: cart.items,
      subtotal: cart.subtotal,
      discount: cart.discount,
      shipping: cart.shipping,
      total: cart.total,
      payment,
      bank: bank === 'other' ? t('checkout.otherBank') : bank,
      name,
      phone,
      address
    };
    saveOrder(order);
    navigate('/pesanan/berhasil', { state: { order } });
    cart.clear();
  };

  const fieldCls = (err: boolean) =>
  `mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm focus:outline-none ${
  submitted && err ? 'border-brand-600' : 'border-line focus:border-brand-500'}`;


  return (
    <section className="w-full bg-cream py-10 lg:py-14">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <CheckoutSteps current={1} />
        <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-ink">{t('checkout.title')}</h1>
          <Link to="/keranjang" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-brand-600">
            <ArrowLeftIcon className="h-4 w-4" />
            {t('checkout.backToCart')}
          </Link>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_400px]">
          <div className="space-y-6">
            <fieldset className="rounded-3xl bg-white p-6 ring-1 ring-line">
              <legend className="sr-only">{t('checkout.contact')}</legend>
              <p className="text-sm font-bold text-ink">{t('checkout.contact')}</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label={t('checkout.name')} error={submitted && errors.name ? t('checkout.required') : ''}>
                  <input value={name} onChange={(e) => setName(e.target.value)} className={fieldCls(errors.name)} autoComplete="name" />
                </Field>
                <Field
                  label={t('checkout.phone')}
                  error={submitted && errors.phone ? phone ? t('checkout.phoneInvalid') : t('checkout.required') : ''}>
                  
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={fieldCls(errors.phone)}
                    inputMode="tel"
                    placeholder="08xx xxxx xxxx"
                    autoComplete="tel" />
                  
                </Field>
                <div className="sm:col-span-2">
                  <Field label={t('checkout.address')} error={submitted && errors.address ? t('checkout.required') : ''}>
                    <textarea
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      rows={3}
                      className={fieldCls(errors.address)}
                      autoComplete="street-address" />
                    
                  </Field>
                </div>
              </div>
            </fieldset>

            <fieldset className="rounded-3xl bg-white p-6 ring-1 ring-line">
              <legend className="sr-only">{t('checkout.payment')}</legend>
              <p className="text-sm font-bold text-ink">{t('checkout.payment')}</p>
              <div className="mt-4 space-y-2">
                {methods.map((m) => {
                  const active = payment === m.value;
                  return (
                    <label
                      key={m.value}
                      className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-colors duration-150 ${
                      active ? 'border-brand-600 bg-brand-50' : 'border-line hover:border-brand-400'}`
                      }>
                      
                      <input
                        type="radio"
                        name="payment"
                        value={m.value}
                        checked={active}
                        onChange={() => setPayment(m.value)}
                        className="sr-only" />
                      
                      <m.icon className={`h-6 w-6 shrink-0 ${active ? 'text-brand-600' : 'text-muted'}`} />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold text-ink">{m.title}</span>
                        <span className="block text-xs text-muted">{m.sub}</span>
                      </span>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                        active ? 'border-brand-600' : 'border-line'}`
                        }>
                        
                        {active && <span className="h-2.5 w-2.5 rounded-full bg-brand-600" />}
                      </span>
                    </label>);

                })}
              </div>
              {payment === 'bank' &&
              <div className="mt-4">
                  <p className="text-xs font-bold text-muted">{t('checkout.chooseBank')}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[...banks, 'other'].map((b) =>
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBank(b)}
                    aria-pressed={bank === b}
                    className={`rounded-lg border px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                    bank === b ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-line text-ink'}`
                    }>
                    
                        {b === 'other' ? t('checkout.otherBank') : b}
                      </button>
                  )}
                  </div>
                </div>
              }
            </fieldset>
          </div>

          <aside className="rounded-3xl bg-white p-6 ring-1 ring-line lg:sticky lg:top-32">
            <h2 className="text-sm font-bold text-ink">{t('checkout.summary')}</h2>
            <ul className="divide-y divide-line">
              {cart.items.map((i) =>
              <OrderLineItem key={i.key} item={i} />
              )}
            </ul>
            <div className="border-t border-line pt-4">
              <OrderTotals subtotal={cart.subtotal} discount={cart.discount} shipping={cart.shipping} total={cart.total} />
            </div>
            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-brand-600 py-4 font-bold text-white transition-colors duration-150 hover:bg-brand-700">
              
              {t('checkout.place')}
            </button>
          </aside>
        </form>
      </div>
    </section>);

}

function Field({ label, error, children }: {label: string;error: string;children: React.ReactNode;}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-muted">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-semibold text-brand-700">{error}</span>}
    </label>);

}