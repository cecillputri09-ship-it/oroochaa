import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Layout } from './components/Layout';
import { CartProvider } from './contexts/CartContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { AboutPage } from './pages/About';
import { BundlesPage } from './pages/Bundles';
import { CartPage } from './pages/Cart';
import { CheckoutPage } from './pages/Checkout';
import { ContactPage } from './pages/Contact';
import { FaqPage } from './pages/Faq';
import { HomePage } from './pages/Home';
import { NotFoundPage } from './pages/NotFound';
import { OrderConfirmationPage } from './pages/OrderConfirmation';
import { ProductDetailPage } from './pages/ProductDetail';
import { ProductsPage } from './pages/Products';
import { ReviewsPage } from './pages/Reviews';
import { TrackOrderPage } from './pages/TrackOrder';

export function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/produk" element={<ProductsPage />} />
              <Route path="/produk/:id" element={<ProductDetailPage />} />
              <Route path="/paket" element={<BundlesPage />} />
              <Route path="/tentang" element={<AboutPage />} />
              <Route path="/review" element={<ReviewsPage />} />
              <Route path="/kontak" element={<ContactPage />} />
              <Route path="/keranjang" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/lacak" element={<TrackOrderPage />} />
              <Route path="/pesanan/berhasil" element={<OrderConfirmationPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
          <Toaster position="top-center" richColors />
        </BrowserRouter>
      </CartProvider>
    </LanguageProvider>);

}