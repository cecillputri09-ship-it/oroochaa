export type Lang = 'id' | 'en';

export interface Localized {
  id: string;
  en: string;
}

export interface SizeOption {
  label: string;
  price: number;
}

export interface Product {
  id: string;
  name: Localized;
  tagline: Localized;
  description: Localized;
  image: string;
  sizes: SizeOption[];
  flavors?: Localized[];
  flavorLabel?: Localized;
  rating: number;
  sold: Localized;
  badge?: Localized;
}

export type BundleCategory = 'hemat' | 'diet' | 'tema' | 'hampers';

export interface Bundle {
  id: string;
  category: BundleCategory;
  name: Localized;
  description: Localized;
  items: Localized[];
  price: number;
  originalPrice: number;
  image: string;
  featured?: boolean;
  tag?: Localized;
  note?: Localized;
  choice?: {label: Localized;options: Localized[];};
}

export interface Review {
  name: string;
  role: Localized;
  text: Localized;
  rating: number;
  product: Localized;
}

export interface CartItem {
  key: string;
  name: Localized;
  variant: Localized;
  image: string;
  price: number;
  qty: number;
}

export type PaymentMethod = 'cod' | 'qris' | 'bank';

export type OrderStatus = 'placed' | 'confirmed' | 'packing' | 'shipped' | 'delivered' | 'cancelled';

export interface PlacedOrder {
  id: string;
  createdAt?: number;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  payment: PaymentMethod;
  bank: string;
  name: string;
  phone: string;
  address: string;
}