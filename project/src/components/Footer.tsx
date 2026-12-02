import React, { useState } from 'react';
import { AtSignIcon, CheckIcon, LeafIcon, MapPinIcon, MessageCircleIcon, WheatOffIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { contact, mapsUrl, navLinks } from '../data/contact';
import { products } from '../data/products';
import { Logo } from './Logo';

export function Footer() {
  const { t, l } = useLanguage();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  const socials = [
  { href: `https://instagram.com/${contact.instagram}`, icon: AtSignIcon, label: 'Instagram' },
  { href: `https://wa.me/${contact.whatsapp}`, icon: MessageCircleIcon, label: 'WhatsApp' }];


  const payments = ['COD', 'QRIS', t('footer.bank')];

  return (
    <footer className="w-full bg-leaf-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:px-8">
        <div>
          <Logo inverted className="h-20" />
          <p className="mt-3 font-display text-lg italic text-brand-200">{t('footer.slogan')}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">{t('footer.description')}</p>
        </div>

        <nav aria-label={t('footer.quick')}>
          <h2 className="text-sm font-bold text-brand-200">{t('footer.quick')}</h2>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) =>
            <li key={link.to}>
                <Link to={link.to} className="text-sm text-white/80 transition-colors duration-150 hover:text-white">
                  {t(link.key)}
                </Link>
              </li>
            )}
          </ul>
        </nav>

        <nav aria-label={t('footer.categories')}>
          <h2 className="text-sm font-bold text-brand-200">{t('footer.categories')}</h2>
          <ul className="mt-4 space-y-2.5">
            {products.map((p) =>
            <li key={p.id}>
                <Link to={`/produk/${p.id}`} className="text-sm text-white/80 transition-colors duration-150 hover:text-white">
                  {l(p.name)}
                </Link>
              </li>
            )}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold text-brand-200">{t('footer.contactCol')}</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t('contact.directions')}: ${contact.address}`}
                className="flex gap-2.5 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white">
                
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>{contact.address}</span>
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex gap-2.5 hover:text-white">
                <MessageCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noopener noreferrer" className="flex gap-2.5 hover:text-white">
                <AtSignIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />@{contact.instagram}
              </a>
            </li>
          </ul>
          <div className="mt-5 flex gap-2">
            {socials.map((s) =>
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors duration-150 hover:bg-brand-600">
              
                <s.icon className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 lg:grid-cols-[1fr_auto_1.2fr] lg:items-center lg:gap-12 lg:px-8">
          <div>
            <p className="text-xs font-bold text-white/60">{t('footer.payments')}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {payments.map((p) =>
              <li key={p} className="rounded-md bg-white px-3 py-1 text-xs font-bold text-leaf-900">
                  {p}
                </li>
              )}
            </ul>
          </div>

          <ul className="flex flex-wrap gap-2">
            <li className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3 py-1.5 text-xs font-semibold">
              <WheatOffIcon className="h-3.5 w-3.5 text-brand-400" />
              {t('footer.badgeGluten')}
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3 py-1.5 text-xs font-semibold">
              <LeafIcon className="h-3.5 w-3.5 text-brand-400" />
              {t('footer.badgeNatural')}
            </li>
          </ul>

          <form onSubmit={handleSubscribe} noValidate>
            <label htmlFor="newsletter" className="text-xs font-bold text-white/60">
              {t('footer.newsTitle')}
            </label>
            {status === 'success' ?
            <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-white">
                <CheckIcon className="h-4 w-4 text-brand-400" />
                {t('footer.subscribed')}
              </p> :

            <>
                <div className="mt-2 flex gap-2">
                  <input
                  id="newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setStatus('idle');
                  }}
                  placeholder={t('footer.newsPlaceholder')}
                  className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-brand-400 focus:outline-none" />
                
                  <button
                  type="submit"
                  className="whitespace-nowrap rounded-xl bg-brand-600 px-4 text-sm font-bold text-white transition-colors duration-150 hover:bg-brand-700">
                  
                    {t('footer.subscribe')}
                  </button>
                </div>
                {status === 'error' && <p className="mt-1.5 text-xs font-semibold text-brand-200">{t('footer.emailInvalid')}</p>}
              </>
            }
          </form>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-white/60 lg:px-8">{t('footer.rights')}</p>
      </div>
    </footer>);

}