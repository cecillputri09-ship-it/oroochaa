import { Bundle, Localized } from '../types/shop';
import { products } from './products';
import { images } from './images';

export const bundles: Bundle[] = [
{
  id: 'keluarga',
  category: 'hemat',
  name: { id: 'Paket Keluarga', en: 'Family Pack' },
  description: {
    id: 'Semua rasa keripik ukuran besar plus eggroll dan stik. Cukup untuk camilan seminggu satu rumah.',
    en: 'Every chip flavor in the big size plus egg rolls and sticks. Enough snacks for the whole house all week.'
  },
  items: [
  { id: '3× Keripik Waluh 250 g (Jagung Bakar, Barbeque, Balado)', en: '3× Pumpkin Chips 250 g (Grilled Corn, Barbecue, Balado)' },
  { id: 'Eggroll Waluh 250 g', en: 'Pumpkin Egg Rolls 250 g' },
  { id: 'Stik Waluh 250 g', en: 'Pumpkin Sticks 250 g' }],

  price: 95000,
  originalPrice: 118000,
  image: images.family,
  featured: true
},
{
  id: 'kenalan',
  category: 'hemat',
  name: { id: 'Paket Kenalan', en: 'Starter Pack' },
  description: {
    id: 'Baru pertama coba? Rasakan tiga favorit kami sekaligus.',
    en: 'First time? Taste three of our favorites at once.'
  },
  items: [
  { id: 'Keripik Waluh 125 g Jagung Bakar', en: 'Pumpkin Chips 125 g Grilled Corn' },
  { id: 'Stik Waluh 125 g', en: 'Pumpkin Sticks 125 g' },
  { id: 'Granola Waluh 50 g', en: 'Pumpkin Granola 50 g' }],

  price: 29000,
  originalPrice: 35000,
  image: images.friends
},
{
  id: 'sehat',
  category: 'hemat',
  name: { id: 'Paket Sehat Harian', en: 'Daily Wellness Pack' },
  description: {
    id: 'Kombinasi camilan bernutrisi untuk sarapan dan teman kerja.',
    en: 'A nutritious combo for breakfast and desk snacking.'
  },
  items: [
  { id: 'Granola Waluh 100 g', en: 'Pumpkin Granola 100 g' },
  { id: 'Brownies Crispy Waluh 100 g', en: 'Crispy Pumpkin Brownies 100 g' },
  { id: 'Pumpkin Seed Panggang 100 g', en: 'Roasted Pumpkin Seeds 100 g' }],

  price: 52000,
  originalPrice: 61000,
  image: images.granola
},
{
  id: 'diet-mingguan',
  category: 'diet',
  name: { id: 'Paket Diet Mingguan', en: 'Weekly Diet Pack' },
  tag: { id: 'Untuk 7 hari', en: 'For 7 days' },
  description: {
    id: 'Camilan waluh berporsi kecil untuk menemani satu minggu makan sehatmu. Granola untuk sarapan, biji labu dan stik untuk jeda siang.',
    en: 'Small-portion pumpkin snacks to go with a week of healthier eating. Granola for breakfast, seeds and sticks for the afternoon gap.'
  },
  items: [
  { id: '2× Granola Waluh 100 g', en: '2× Pumpkin Granola 100 g' },
  { id: '2× Pumpkin Seed Panggang 50 g', en: '2× Roasted Pumpkin Seeds 50 g' },
  { id: 'Stik Waluh 125 g', en: 'Pumpkin Sticks 125 g' }],

  price: 64000,
  originalPrice: 76000,
  image: images.seeds,
  note: {
    id: 'Pendamping program makan sehat, bukan pengganti makan utama.',
    en: 'A companion to a healthy eating plan, not a meal replacement.'
  }
},
{
  id: 'diet-bulanan',
  category: 'diet',
  name: { id: 'Paket Diet Bulanan', en: 'Monthly Diet Pack' },
  tag: { id: 'Untuk 4 minggu', en: 'For 4 weeks' },
  description: {
    id: 'Empat kali Paket Diet Mingguan dalam sekali pesan, lebih hemat dan tidak perlu pesan ulang tiap minggu.',
    en: 'Four Weekly Diet Packs in one order. Better value, and no need to reorder every week.'
  },
  items: [
  { id: '8× Granola Waluh 100 g', en: '8× Pumpkin Granola 100 g' },
  { id: '8× Pumpkin Seed Panggang 50 g', en: '8× Roasted Pumpkin Seeds 50 g' },
  { id: '4× Stik Waluh 125 g', en: '4× Pumpkin Sticks 125 g' }],

  price: 245000,
  originalPrice: 304000,
  image: images.granola,
  note: {
    id: 'Pendamping program makan sehat, bukan pengganti makan utama.',
    en: 'A companion to a healthy eating plan, not a meal replacement.'
  }
},
{
  id: 'pedas-gurih',
  category: 'tema',
  name: { id: 'Pedas & Gurih Nagih', en: 'Spicy & Savory Fix' },
  tag: { id: 'Pecinta gurih', en: 'Savory lovers' },
  description: {
    id: 'Untuk kamu yang ngemil asin dan pedas. Rasanya kuat, jadi tidak cepat bosan, dan tanpa tepung terigu.',
    en: 'For salty and spicy snackers. Bold flavors so you do not get bored, and wheat-free.'
  },
  items: [
  { id: 'Keripik Waluh 125 g Balado', en: 'Pumpkin Chips 125 g Balado' },
  { id: 'Keripik Waluh 125 g (pilih Barbeque atau Jagung Bakar)', en: 'Pumpkin Chips 125 g (choose Barbecue or Grilled Corn)' },
  { id: 'Stik Waluh 125 g', en: 'Pumpkin Sticks 125 g' }],

  choice: {
    label: { id: 'Pilih rasa keripik kedua', en: 'Choose the second chip flavor' },
    options: [
    { id: 'Barbeque', en: 'Barbecue' },
    { id: 'Jagung Bakar', en: 'Grilled Corn' }]

  },
  price: 34000,
  originalPrice: 40000,
  image: images.keripik
},
{
  id: 'kantor',
  category: 'tema',
  name: { id: 'Kantor Anti-Ngantuk', en: 'Office Afternoon Pack' },
  tag: { id: 'Teman kerja', en: 'Desk snacks' },
  description: {
    id: 'Camilan praktis dan tidak berminyak di tangan untuk menemani kerja sore. Cocok dengan kopi hitam atau teh.',
    en: 'Easy, mess-free snacks to get through the afternoon at your desk. Pairs well with black coffee or tea.'
  },
  items: [
  { id: 'Brownies Crispy Waluh 50 g', en: 'Crispy Pumpkin Brownies 50 g' },
  { id: 'Pumpkin Seed Panggang 50 g', en: 'Roasted Pumpkin Seeds 50 g' },
  { id: 'Eggroll Waluh 125 g', en: 'Pumpkin Egg Rolls 125 g' }],

  price: 34000,
  originalPrice: 40000,
  image: images.brownies
},
{
  id: 'trial',
  category: 'tema',
  name: { id: 'Trial / Starter Pack', en: 'Trial Pack' },
  tag: { id: 'Coba semua', en: 'Try them all' },
  description: {
    id: 'Belum tahu rasa favoritmu? Coba empat varian dalam ukuran terkecil, harga ramah untuk pembeli pertama.',
    en: 'Not sure what you like yet? Try four products in the smallest size at a friendly first-time price.'
  },
  items: [
  { id: 'Granola Waluh 50 g', en: 'Pumpkin Granola 50 g' },
  { id: 'Brownies Crispy Waluh 50 g', en: 'Crispy Pumpkin Brownies 50 g' },
  { id: 'Pumpkin Seed Panggang 50 g', en: 'Roasted Pumpkin Seeds 50 g' },
  { id: 'Stik Waluh 125 g', en: 'Pumpkin Sticks 125 g' }],

  price: 37000,
  originalPrice: 45000,
  image: images.pumpkin
},
{
  id: 'sarapan',
  category: 'tema',
  name: { id: 'Sarapan Sehat & Energi', en: 'Healthy Breakfast Pack' },
  tag: { id: 'Sarapan praktis', en: 'Quick breakfast' },
  description: {
    id: 'Untuk pagi yang sibuk. Tuang granola ke susu atau yoghurt, taburi biji labu, tutup dengan eggroll.',
    en: 'For busy mornings. Pour granola over milk or yoghurt, top with pumpkin seeds, finish with an egg roll.'
  },
  items: [
  { id: 'Granola Waluh 100 g', en: 'Pumpkin Granola 100 g' },
  { id: 'Pumpkin Seed Panggang 100 g', en: 'Roasted Pumpkin Seeds 100 g' },
  { id: 'Eggroll Waluh 125 g', en: 'Pumpkin Egg Rolls 125 g' }],

  price: 49000,
  originalPrice: 58000,
  image: images.granola
},
{
  id: 'self-reward',
  category: 'hampers',
  name: { id: 'Self-Reward Box', en: 'Self-Reward Box' },
  tag: { id: 'Untuk diri sendiri', en: 'For yourself' },
  description: {
    id: 'Hadiah kecil setelah minggu yang melelahkan. Manis, gurih, dan pedas dalam satu box.',
    en: 'A small treat after a tiring week. Sweet, savory, and spicy in one box.'
  },
  items: [
  { id: 'Brownies Crispy Waluh 100 g', en: 'Crispy Pumpkin Brownies 100 g' },
  { id: 'Eggroll Waluh 125 g', en: 'Pumpkin Egg Rolls 125 g' },
  { id: 'Keripik Waluh 125 g Balado', en: 'Pumpkin Chips 125 g Balado' },
  { id: 'Box kemasan', en: 'Gift box packaging' }],

  price: 45000,
  originalPrice: 48000,
  image: images.hero
},
{
  id: 'hampers-hangat',
  category: 'hampers',
  name: { id: 'Hampers Hangat', en: 'Warm Hampers' },
  tag: { id: 'Untuk hadiah', en: 'As a gift' },
  description: {
    id: 'Hampers siap kirim untuk keluarga, rekan kerja, atau sahabat. Sudah termasuk box dan kartu ucapan.',
    en: 'A ready-to-send hamper for family, colleagues, or friends. Box and greeting card included.'
  },
  items: [
  { id: 'Eggroll Waluh 250 g', en: 'Pumpkin Egg Rolls 250 g' },
  { id: 'Keripik Waluh 250 g Jagung Bakar', en: 'Pumpkin Chips 250 g Grilled Corn' },
  { id: 'Brownies Crispy Waluh 100 g', en: 'Crispy Pumpkin Brownies 100 g' },
  { id: 'Granola Waluh 100 g', en: 'Pumpkin Granola 100 g' },
  { id: 'Pumpkin Seed Panggang 50 g', en: 'Roasted Pumpkin Seeds 50 g' },
  { id: 'Box hampers + kartu ucapan', en: 'Hamper box + greeting card' }],

  price: 95000,
  originalPrice: 101000,
  image: images.eggroll,
  featured: false
}];


export const promos = [
{
  code: 'JATUHCINTA',
  title: { id: 'Diskon 10% pesanan pertama', en: '10% off your first order' },
  text: { id: 'Masukkan kode JATUHCINTA di keranjang.', en: 'Enter code JATUHCINTA in your cart.' }
},
{
  code: 'ONGKIR',
  title: { id: 'Gratis ongkir Kota Madiun', en: 'Free delivery in Madiun City' },
  text: { id: 'Otomatis untuk belanja minimal Rp75.000.', en: 'Applied automatically on orders from Rp75,000.' }
},
{
  code: 'PAKET',
  title: { id: 'Hemat hingga 20% lewat paket', en: 'Save up to 20% with bundles' },
  text: { id: 'Harga paket sudah lebih murah dari beli satuan.', en: 'Bundle prices beat buying items separately.' }
}];

/* ---------- Mix & Match ---------- */

export interface MixOption {
  key: string;
  productId: string;
  name: Localized;
  size: string;
  price: number;
  image: string;
}

export interface MixTier {
  slots: number;
  discount: number;
}

// Ubah angka diskon di sini bila perlu.
export const mixTiers: MixTier[] = [
{ slots: 3, discount: 0.1 },
{ slots: 5, discount: 0.15 },
{ slots: 7, discount: 0.2 }];


// Setiap rasa/jenis menjadi satu pilihan, selalu memakai ukuran terkecil tiap produk.
export const mixOptions: MixOption[] = products.flatMap((p) => {
  const size = p.sizes[0];
  if (p.flavors) {
    return p.flavors.map((f) => ({
      key: `${p.id}-${f.en.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '')}`,
      productId: p.id,
      name: { id: `${p.name.id} ${f.id}`, en: `${p.name.en} ${f.en}` },
      size: size.label,
      price: size.price,
      image: p.image
    }));
  }
  return [{ key: p.id, productId: p.id, name: p.name, size: size.label, price: size.price, image: p.image }];
});
