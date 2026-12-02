import { SizeOption } from '../types/shop';

export function formatRupiah(value: number): string {
  return 'Rp' + value.toLocaleString('id-ID');
}

export function priceRange(sizes: SizeOption[]): {min: number;max: number;} {
  const prices = sizes.map((s) => s.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}