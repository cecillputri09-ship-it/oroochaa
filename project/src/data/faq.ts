import { FREE_SHIPPING_MIN, SHIPPING_FEE } from '../contexts/CartContext';
import { Localized } from '../types/shop';
import { formatRupiah } from '../utils/currency';

export type FaqGroup = 'produk' | 'pesan';

export interface FaqItem {
  id: string;
  group: FaqGroup;
  q: Localized;
  a: Localized;
  /** Tampil juga di Beranda. */
  home?: boolean;
}

const fee = formatRupiah(SHIPPING_FEE);
const free = formatRupiah(FREE_SHIPPING_MIN);

export const faqs: FaqItem[] = [
{
  id: 'keto',
  group: 'produk',
  home: true,
  q: {
    id: 'Apakah produk OroCha aman untuk diet Keto atau rendah karbo?',
    en: 'Are OroCha products suitable for a keto or low-carb diet?'
  },
  a: {
    id: 'Pilihan terbaik kami untuk diet Keto atau rendah karbo adalah Pumpkin Seed Panggang. Biji labu kaya lemak baik dan protein, serta rendah karbohidrat bersih. Produk lain seperti keripik, eggroll, brownies, dan granola mengandung lebih banyak karbohidrat, jadi kurang cocok untuk keto yang ketat. Kebutuhan tiap orang berbeda, jadi untuk info gizi lengkap hubungi kami lewat WhatsApp, dan konsultasikan dengan dokter atau ahli gizi bila kamu menjalani program diet khusus.',
    en: 'Our best pick for keto or low-carb eating is the Roasted Pumpkin Seeds. They are rich in healthy fats and protein and low in net carbs. Our other products such as chips, egg rolls, brownies, and granola contain more carbohydrates, so they are not ideal for strict keto. Everyone’s needs differ, so message us on WhatsApp for full nutrition details, and talk to a doctor or dietitian if you follow a specific diet program.'
  }
},
{
  id: 'granola',
  group: 'produk',
  q: {
    id: 'Bagaimana cara terbaik menikmati Granola Waluh?',
    en: 'What is the best way to enjoy the Pumpkin Granola?'
  },
  a: {
    id: 'Granola kami sangat fleksibel. Kamu bisa memakannya langsung sebagai camilan, menjadikannya sereal dengan susu low-fat, atau menaburkannya di atas yoghurt rendah kalori.',
    en: 'Our granola is very versatile. Eat it straight from the pack as a snack, have it as cereal with low-fat milk, or sprinkle it over low-calorie yoghurt.'
  }
},
{
  id: 'waluh',
  group: 'produk',
  home: true,
  q: {
    id: 'Mengapa memilih waluh (labu kuning) sebagai bahan utama?',
    en: 'Why pumpkin (waluh) as the main ingredient?'
  },
  a: {
    id: 'Waluh adalah bahan lokal yang kaya beta-karoten (yang diubah tubuh menjadi vitamin A), serta mengandung vitamin C dan antioksidan. Kami ingin mengangkat bahan lokal Madiun menjadi camilan modern berkelas yang enak dan lebih menyenangkan untuk dikonsumsi sehari-hari.',
    en: 'Pumpkin is a local ingredient rich in beta-carotene (which the body converts into vitamin A), and it also contains vitamin C and antioxidants. We want to turn local Madiun produce into a modern, premium snack that is tasty and easy to enjoy every day.'
  }
},
{
  id: 'terigu',
  group: 'produk',
  home: true,
  q: {
    id: 'Apakah produk OroCha mengandung tepung terigu?',
    en: 'Do OroCha products contain wheat flour?'
  },
  a: {
    id: 'Keripik Waluh kami dibuat tanpa tepung terigu. Untuk produk lain atau bila kamu punya alergi tertentu, tanyakan komposisi lengkapnya lewat WhatsApp sebelum memesan.',
    en: 'Our Pumpkin Chips are made without wheat flour. For other products, or if you have a specific allergy, ask us for the full ingredient list on WhatsApp before ordering.'
  }
},
{
  id: 'varian',
  group: 'produk',
  q: {
    id: 'Apa saja pilihan rasa dan ukuran?',
    en: 'What flavors and sizes are available?'
  },
  a: {
    id: 'Keripik Waluh tersedia dalam tiga rasa (Jagung Bakar, Barbeque, Balado) dengan ukuran 125 g dan 250 g. Pumpkin Seed tersedia versi panggang dan kupas. Stik dan Eggroll tersedia 125 g dan 250 g, sedangkan Granola dan Brownies Crispy tersedia 50 g dan 100 g.',
    en: 'Pumpkin Chips come in three flavors (Grilled Corn, Barbecue, Balado) in 125 g and 250 g. Pumpkin Seeds come roasted or shelled. Sticks and Egg Rolls come in 125 g and 250 g, while Granola and Crispy Brownies come in 50 g and 100 g.'
  }
},
// Pertanyaan ini belum dijawab karena metode penggorengannya belum dikonfirmasi.
// Isi jawabannya (digoreng biasa atau vacuum frying), lalu hapus tanda // di bawah.
// {
//   id: 'goreng',
//   group: 'produk',
//   q: {
//     id: 'Apakah keripik waluh digoreng biasa atau memakai teknik vacuum frying?',
//     en: 'Are the pumpkin chips deep-fried or vacuum-fried?'
//   },
//   a: { id: '...', en: '...' }
// },
{
  id: 'cara-pesan',
  group: 'pesan',
  home: true,
  q: {
    id: 'Bagaimana cara memesan?',
    en: 'How do I place an order?'
  },
  a: {
    id: 'Pilih produk atau paket, masukkan ke keranjang, lalu isi data pengiriman di halaman checkout. Setelah pesanan dibuat, kamu mendapat kode pesanan dan bisa mengirim konfirmasi ke WhatsApp kami.',
    en: 'Pick a product or bundle, add it to your cart, then fill in your delivery details at checkout. Once the order is placed you get an order code and can send a confirmation to our WhatsApp.'
  }
},
{
  id: 'bayar',
  group: 'pesan',
  q: {
    id: 'Metode pembayaran apa yang tersedia?',
    en: 'Which payment methods are available?'
  },
  a: {
    id: 'Kamu bisa membayar dengan COD (bayar di tempat), QRIS, atau transfer bank (BCA, BRI, BNI, Mandiri, atau bank lain).',
    en: 'You can pay by COD (cash on delivery), QRIS, or bank transfer (BCA, BRI, BNI, Mandiri, or another bank).'
  }
},
{
  id: 'ongkir',
  group: 'pesan',
  home: true,
  q: {
    id: 'Berapa ongkos kirim dan ke mana saja bisa dikirim?',
    en: 'How much is delivery and where do you deliver?'
  },
  a: {
    id: `Ongkir untuk Kota Madiun adalah ${fee}, dan gratis untuk belanja minimal ${free}. Untuk pengiriman ke luar Kota Madiun, silakan tanyakan dulu lewat WhatsApp.`,
    en: `Delivery within Madiun City is ${fee}, and free for orders of ${free} or more. For delivery outside Madiun City, please ask us on WhatsApp first.`
  }
},
{
  id: 'promo',
  group: 'pesan',
  q: {
    id: 'Bagaimana cara memakai kode promo?',
    en: 'How do I use a promo code?'
  },
  a: {
    id: 'Masukkan kode JATUHCINTA di halaman keranjang untuk diskon 10% pada pesanan pertamamu. Harga paket juga sudah lebih murah dibanding membeli satuan.',
    en: 'Enter the code JATUHCINTA in your cart for 10% off your first order. Bundle prices are also lower than buying items separately.'
  }
},
{
  id: 'mix-match',
  group: 'pesan',
  q: {
    id: 'Bagaimana cara kerja Paket Mix & Match?',
    en: 'How does the Mix & Match Pack work?'
  },
  a: {
    id: 'Pilih jumlah item (3, 5, atau 7), lalu pilih camilan favoritmu sampai slotnya penuh. Makin banyak item, makin besar diskonnya, sampai 20%. Semua item memakai ukuran terkecil dari tiap produk.',
    en: 'Choose how many items (3, 5, or 7), then pick your favorite snacks until all slots are filled. The more items, the bigger the discount, up to 20%. Every item uses the smallest size of its product.'
  }
},
{
  id: 'hampers',
  group: 'pesan',
  q: {
    id: 'Bisakah Hampers dikirim langsung ke penerima?',
    en: 'Can a hamper be sent straight to the recipient?'
  },
  a: {
    id: 'Bisa. Isi alamat penerima pada kolom alamat di checkout, lalu tulis pesan ucapanmu saat konfirmasi lewat WhatsApp agar kami tuliskan di kartu ucapan.',
    en: 'Yes. Enter the recipient’s address in the address field at checkout, then send your greeting message when you confirm on WhatsApp so we can write it on the card.'
  }
},
{
  id: 'lacak',
  group: 'pesan',
  q: {
    id: 'Bagaimana cara melacak pesanan?',
    en: 'How can I track my order?'
  },
  a: {
    id: 'Buka menu Lacak Pesanan lalu masukkan kode pesananmu (contoh: ORC-123456) untuk melihat statusnya. Kode itu muncul di halaman konfirmasi setelah kamu memesan.',
    en: 'Open the Track Order page and enter your order code (e.g. ORC-123456) to see its status. The code is shown on the confirmation page after you order.'
  }
}];
