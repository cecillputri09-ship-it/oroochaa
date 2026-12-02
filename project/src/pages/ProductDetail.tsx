import React, { useEffect, useState } from 'react';
import { ChevronRightIcon, ShoppingCartIcon, StarIcon, TruckIcon, WheatOffIcon } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { ProductCard } from '../components/ProductCard';
import { QuantityStepper } from '../components/QuantityStepper';
import { VariantGroup } from '../components/VariantGroup';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { products } from '../data/products';
import { CartItem, Product } from '../types/shop';
import { formatRupiah } from '../utils/currency';

export function ProductDetailPage() {
  const { id } = useParams();
  const { t, l } = useLanguage();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const product = products.find((p) => p.id === id);
  const [sizeIdx, setSizeIdx] = useState(0);
  const [flavorIdx, setFlavorIdx] = useState(0);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setSizeIdx(0);
    setFlavorIdx(0);
    setQty(1);
  }, [id]);

  if (!product) {
    return (
      <section className="mx-auto max-w-xl px-5 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold text-ink">{t('detail.notFound')}</h1>
        <p className="mt-2 text-muted">{t('detail.notFoundSub')}</p>
        <Link to="/produk" className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-700">
          {t('detail.backToProducts')}
        </Link>
      </section>);

  }

  const buildItem = (p: Product): Omit<CartItem, 'qty'> => {
    const size = p.sizes[sizeIdx];
    const flavor = p.flavors?.[flavorIdx];
    return {
      key: `${p.id}-${size.label}-${flavor?.en ?? 'plain'}`,
      name: p.name,
      variant: flavor ?
      { id: `${flavor.id} · ${size.label}`, en: `${flavor.en} · ${size.label}` } :
      { id: size.label, en: size.label },
      image: p.image,
      price: size.price
    };
  };

  const handleAdd = () => {
    addItem(buildItem(product), qty);
    toast.success(t('modal.added'), { description: `${l(product.name)} × ${qty}` });
  };

  const handleBuyNow = () => {
    addItem(buildItem(product), qty);
    navigate('/checkout');
  };

  const price = product.sizes[sizeIdx].price;
  const related = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <>
      <section className="w-full bg-cream pb-28 pt-8 md:pb-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <nav aria-label={t('nav.breadcrumb')}>
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
              <li>
                <Link to="/" className="hover:text-brand-600">{t('nav.home')}</Link>
              </li>
              <li aria-hidden="true">
                <ChevronRightIcon className="h-4 w-4" />
              </li>
              <li>
                <Link to="/produk" className="hover:text-brand-600">{t('nav.products')}</Link>
              </li>
              <li aria-hidden="true">
                <ChevronRightIcon className="h-4 w-4" />
              </li>
              <li className="font-semibold text-ink" aria-current="page">{l(product.name)}</li>
            </ol>
          </nav>

          <div className="mt-6 grid gap-8 md:grid-cols-2 lg:gap-14">
            <div className="overflow-hidden rounded-[2rem] bg-brand-50">
              <img src={product.image} alt={l(product.name)} className="aspect-square w-full object-cover" />
            </div>

            <div>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-ink">{l(product.name)}</h1>
              <div className="mt-2 flex items-center gap-3 text-sm text-muted">
                <span className="flex items-center gap-1 font-semibold text-ink">
                  <StarIcon className="h-4 w-4 fill-brand-500 text-brand-500" />
                  {product.rating}
                </span>
                <span className="h-3.5 w-px bg-line" />
                <span>
                  {l(product.sold)} {t('products.sold')}
                </span>
              </div>

              <div className="mt-5 rounded-2xl bg-brand-50 px-5 py-4">
                <p className="font-display text-4xl font-semibold text-brand-600">{formatRupiah(price)}</p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-leaf-700">
                  <span className="flex items-center gap-1">
                    <WheatOffIcon className="h-3.5 w-3.5" />
                    {t('modal.glutenFree')}
                  </span>
                  <span className="flex items-center gap-1">
                    <TruckIcon className="h-3.5 w-3.5" />
                    {t('modal.cod')}
                  </span>
                </div>
              </div>

              {product.flavors && product.flavorLabel &&
              <VariantGroup
                label={l(product.flavorLabel)}
                options={product.flavors.map((f) => l(f))}
                selected={flavorIdx}
                onSelect={setFlavorIdx} />

              }
              <VariantGroup
                label={t('modal.size')}
                options={product.sizes.map((s) => s.label)}
                sublabels={product.sizes.map((s) => formatRupiah(s.price))}
                selected={sizeIdx}
                onSelect={setSizeIdx} />
              

              <div className="mt-6 flex items-center justify-between">
                <p className="text-sm font-bold text-ink">{t('modal.qty')}</p>
                <QuantityStepper value={qty} onChange={setQty} />
              </div>

              <p className="mt-6 border-t border-line pt-5 leading-relaxed text-muted">{l(product.description)}</p>

              <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-3 border-t border-line bg-white p-4 md:static md:mt-8 md:border-0 md:bg-transparent md:p-0">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex items-center justify-center gap-2 rounded-xl border-2 border-leaf-600 bg-leaf-50 px-3 py-3.5 text-sm font-bold text-leaf-700 transition-colors duration-150 hover:bg-leaf-100">
                  
                  <ShoppingCartIcon className="h-4 w-4 shrink-0" />
                  <span className="whitespace-nowrap">{t('modal.addCart')}</span>
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="whitespace-nowrap rounded-xl bg-brand-600 px-3 py-3.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-brand-700">
                  
                  {t('modal.buyNow')} · {formatRupiah(price * qty)}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-16" aria-labelledby="related">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <h2 id="related" className="font-display text-3xl font-semibold text-ink">{t('detail.related')}</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) =>
            <ProductCard key={p.id} product={p} />
            )}
          </div>
        </div>
      </section>
    </>);

}