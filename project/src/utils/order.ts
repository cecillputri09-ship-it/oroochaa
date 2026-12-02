import { contact } from '../data/contact';
import { Lang, PlacedOrder } from '../types/shop';
import { formatRupiah } from './currency';

export function paymentLabel(order: PlacedOrder, lang: Lang = 'id'): string {
  if (order.payment === 'cod') return 'COD';
  if (order.payment === 'qris') return 'QRIS';
  return lang === 'id' ? `Transfer ${order.bank}` : `Bank transfer ${order.bank}`;
}

export function whatsappOrderLink(order: PlacedOrder): string {
  const lines = [
  `Halo OroCha, saya ingin konfirmasi pesanan ${order.id}:`,
  ...order.items.map((i) => `- ${i.name.id} (${i.variant.id}) x${i.qty} = ${formatRupiah(i.price * i.qty)}`),
  `Total: ${formatRupiah(order.total)}`,
  `Pembayaran: ${paymentLabel(order)}`,
  `Nama: ${order.name}`,
  `No. HP: ${order.phone}`,
  `Alamat: ${order.address}`];

  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
}