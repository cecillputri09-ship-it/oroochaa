import React from 'react';
import { StarIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Product } from '../types/shop';
import { formatRupiah, priceRange } from '../utils/currency';

export function ProductCard({ product }: {product: Product;}) {
  const { t, l } = useLanguage();
  const { min, max } = priceRange(product.sizes);

  return (
    <Link
      to={`/produk/${product.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white text-left ring-1 ring-line transition-shadow duration-200 hover:shadow-xl hover:shadow-brand-600/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">
      
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={l(product.name)}
          className="aspect-square w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]" />
        
        {product.badge &&
        <span className="absolute left-3 top-3 rounded-full bg-leaf-600 px-3 py-1 text-xs font-bold text-white">
            {l(product.badge)}
          </span>
        }
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-1.5">
          {product.sizes.map((s) =>
          <span key={s.label} className="rounded-md border border-line px-2 py-0.5 text-xs font-semibold text-muted">
              {s.label}
            </span>
          )}
          {product.flavors &&
          <span className="rounded-md bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700">
              {product.flavors.length} {product.flavorLabel ? l(product.flavorLabel).toLowerCase() : t('products.flavors')}
            </span>
          }
        </div>
        <h3 className="mt-3 text-lg font-bold text-ink">{l(product.name)}</h3>
        <p className="mt-0.5 text-sm text-muted">{l(product.tagline)}</p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <p className="font-display text-xl font-semibold text-brand-600">
            {formatRupiah(min)}
            <span className="text-base text-muted"> – {formatRupiah(max)}</span>
          </p>
          <p className="flex shrink-0 items-center gap-1 text-xs font-semibold text-muted">
            <StarIcon className="h-3.5 w-3.5 fill-brand-500 text-brand-500" />
            {product.rating} · {l(product.sold)} {t('products.sold')}
          </p>
        </div>
      </div>
    </Link>);

}