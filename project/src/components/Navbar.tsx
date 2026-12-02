import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MenuIcon, ShoppingBagIcon, XIcon } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { navLinks } from '../data/contact';
import { LanguageToggle } from './LanguageToggle';
import { Logo } from './Logo';

export function Navbar() {
  const { t } = useLanguage();
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="bg-leaf-700 px-4 py-2 text-center text-xs font-semibold text-white sm:text-sm">
        {t('promo.bar')}
      </div>
      <div className="border-b border-line bg-cream/90 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8" aria-label={t('a11y.main')}>
          <Link to="/" aria-label="OroCha" onClick={() => setMenuOpen(false)}>
            <Logo />
          </Link>
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) =>
            <li key={link.to}>
                <NavLink
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                `whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-150 ${
                isActive ? 'bg-brand-50 text-brand-600' : 'text-muted hover:bg-brand-50 hover:text-brand-600'}`

                }>
                
                  {t(link.key)}
                </NavLink>
              </li>
            )}
          </ul>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <Link
              to="/keranjang"
              onClick={() => setMenuOpen(false)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-white transition-colors duration-150 hover:bg-brand-700"
              aria-label={`${t('nav.cart')} (${count})`}>
              
              <ShoppingBagIcon className="h-5 w-5" />
              {count > 0 &&
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-leaf-600 px-1 text-[11px] font-bold text-white ring-2 ring-cream">
                  {count}
                </span>
              }
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-brand-50 lg:hidden"
              aria-label={t('nav.menu')}
              aria-expanded={menuOpen}>
              
              {menuOpen ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </nav>
        <AnimatePresence>
          {menuOpen &&
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="border-t border-line px-5 py-3 lg:hidden">
            
              {navLinks.map((link) =>
            <li key={link.to}>
                  <NavLink
                to={link.to}
                end={link.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                `block rounded-xl px-3 py-3 text-base font-semibold ${
                isActive ? 'bg-brand-50 text-brand-600' : 'text-ink hover:bg-brand-50'}`

                }>
                
                    {t(link.key)}
                  </NavLink>
                </li>
            )}
            </motion.ul>
          }
        </AnimatePresence>
      </div>
    </header>);

}