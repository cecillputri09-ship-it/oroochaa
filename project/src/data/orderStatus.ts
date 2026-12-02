import { Localized, OrderStatus } from '../types/shop';

export const statusSteps: {key: Exclude<OrderStatus, 'cancelled'>;label: Localized;hint: Localized;}[] = [
{
  key: 'placed',
  label: { id: 'Pesanan dibuat', en: 'Order placed' },
  hint: { id: 'Pesananmu sudah kami terima.', en: 'We have received your order.' }
},
{
  key: 'confirmed',
  label: { id: 'Dikonfirmasi', en: 'Confirmed' },
  hint: { id: 'Pesanan dan pembayaran sudah dikonfirmasi.', en: 'Order and payment are confirmed.' }
},
{
  key: 'packing',
  label: { id: 'Sedang dikemas', en: 'Being packed' },
  hint: { id: 'Camilanmu sedang disiapkan dan dikemas.', en: 'Your snacks are being prepared and packed.' }
},
{
  key: 'shipped',
  label: { id: 'Dalam pengiriman', en: 'Out for delivery' },
  hint: { id: 'Pesanan sedang dalam perjalanan ke alamatmu.', en: 'Your order is on its way.' }
},
{
  key: 'delivered',
  label: { id: 'Selesai', en: 'Delivered' },
  hint: { id: 'Pesanan sudah diterima. Selamat menikmati!', en: 'Order received. Enjoy!' }
}];


export interface OrderUpdate {
  status: OrderStatus;
  /** Catatan singkat untuk pembeli, mis. "Diantar kurir toko, estimasi sore ini". */
  note?: Localized;
  /** Opsional: nama kurir dan nomor resi bila memakai ekspedisi. */
  courier?: string;
  resi?: string;
  /** Opsional: waktu tiap tahap, format bebas, mis. '25 Nov 2026, 09.10'. */
  history?: Partial<Record<OrderStatus, string>>;
}

/**
 * CARA UPDATE STATUS PESANAN
 * Situs ini belum punya server, jadi status diisi manual oleh pemilik toko:
 * tambahkan/ubah baris di bawah (kunci = kode pesanan), lalu publish ulang situs.
 * Data di sini bisa dilihat siapa pun yang tahu kode pesanannya, jadi JANGAN isi
 * nama, nomor HP, atau alamat pembeli.
 *
 * Contoh:
 * 'ORC-123456': {
 *   status: 'shipped',
 *   note: { id: 'Diantar kurir toko, estimasi sore ini.', en: 'Delivered by our courier, ETA this afternoon.' },
 *   history: { confirmed: '25 Nov 2026, 09.10', packing: '25 Nov 2026, 10.30', shipped: '25 Nov 2026, 13.00' }
 * }
 */
export const orderUpdates: Record<string, OrderUpdate> = {};
