import { Product } from '../types/shop';
import { images } from './images';

export const products: Product[] = [
{
  id: 'keripik',
  name: { id: 'Keripik Waluh', en: 'Pumpkin Chips' },
  tagline: { id: 'Tipis, renyah, bumbu meresap', en: 'Thin, crispy, fully seasoned' },
  description: {
    id: 'Irisan waluh pilihan yang digoreng hingga renyah sempurna, dibalut bumbu khas OroCha. Tanpa tepung terigu, cocok untuk teman belajar, kerja, maupun nonton bareng keluarga.',
    en: 'Hand-picked pumpkin slices fried to perfect crispness and coated in OroCha signature seasoning. Wheat-free, perfect for studying, working, or family movie nights.'
  },
  image: images.keripik,
  sizes: [
  { label: '125 g', price: 15000 },
  { label: '250 g', price: 25000 }],

  flavors: [
  { id: 'Jagung Bakar', en: 'Grilled Corn' },
  { id: 'Barbeque', en: 'Barbecue' },
  { id: 'Balado', en: 'Balado (Spicy)' }],

  flavorLabel: { id: 'Rasa', en: 'Flavor' },
  rating: 4.9,
  sold: { id: '1,2 rb', en: '1.2K' },
  badge: { id: 'Terlaris', en: 'Best seller' }
},
{
  id: 'stik',
  name: { id: 'Stik Waluh', en: 'Pumpkin Sticks' },
  tagline: { id: 'Gurih, garing, bikin nagih', en: 'Savory, crunchy, addictive' },
  description: {
    id: 'Stik waluh gurih dengan tekstur garing yang pas. Ukuran praktis untuk dibawa ke sekolah, kampus, atau kantor.',
    en: 'Savory pumpkin sticks with just-right crunch. A handy size for school, campus, or the office.'
  },
  image: images.stik,
  sizes: [
  { label: '125 g', price: 10000 },
  { label: '250 g', price: 18000 }],

  rating: 4.8,
  sold: { id: '860', en: '860' }
},
{
  id: 'eggroll',
  name: { id: 'Eggroll Waluh', en: 'Pumpkin Egg Rolls' },
  tagline: { id: 'Gulungan renyah, manis lembut', en: 'Crisp rolls, gently sweet' },
  description: {
    id: 'Eggroll renyah dengan aroma waluh yang lembut dan manis pas. Teman ngeteh sore yang sempurna dan disukai anak-anak.',
    en: 'Crispy egg rolls with a soft pumpkin aroma and balanced sweetness. Perfect with afternoon tea and loved by kids.'
  },
  image: images.eggroll,
  sizes: [
  { label: '125 g', price: 15000 },
  { label: '250 g', price: 25000 }],

  rating: 4.9,
  sold: { id: '640', en: '640' },
  badge: { id: 'Favorit keluarga', en: 'Family favorite' }
},
{
  id: 'granola',
  name: { id: 'Granola Waluh', en: 'Pumpkin Granola' },
  tagline: { id: 'Sarapan sehat, energi seharian', en: 'Healthy breakfast, all-day energy' },
  description: {
    id: 'Granola renyah dengan waluh dan biji labu, nikmat disantap dengan susu, yoghurt, atau langsung sebagai camilan sehat.',
    en: 'Crunchy granola with pumpkin and pumpkin seeds. Enjoy with milk, yoghurt, or straight from the pack as a healthy snack.'
  },
  image: images.granola,
  sizes: [
  { label: '50 g', price: 10000 },
  { label: '100 g', price: 18000 }],

  rating: 4.8,
  sold: { id: '420', en: '420' }
},
{
  id: 'brownies',
  name: { id: 'Brownies Crispy Waluh', en: 'Crispy Pumpkin Brownies' },
  tagline: { id: 'Cokelat pekat, super crispy', en: 'Rich chocolate, extra crispy' },
  description: {
    id: 'Brownies tipis super crispy dengan cokelat pekat dan sentuhan waluh. Manisnya pas, cocok untuk pencinta cokelat.',
    en: 'Thin, extra-crispy brownies with deep chocolate and a touch of pumpkin. Perfectly sweet for chocolate lovers.'
  },
  image: images.brownies,
  sizes: [
  { label: '50 g', price: 10000 },
  { label: '100 g', price: 18000 }],

  rating: 4.9,
  sold: { id: '510', en: '510' }
},
{
  id: 'seeds',
  name: { id: 'Pumpkin Seed', en: 'Pumpkin Seeds' },
  tagline: { id: 'Biji labu panggang & kupas', en: 'Roasted & shelled seeds' },
  description: {
    id: 'Biji labu pilihan yang dipanggang hingga gurih. Tersedia versi panggang dan kupas, camilan padat nutrisi untuk menemani aktivitas.',
    en: 'Selected pumpkin seeds roasted until savory. Available roasted or shelled, a nutrient-dense snack for busy days.'
  },
  image: images.seeds,
  sizes: [
  { label: '50 g', price: 15000 },
  { label: '100 g', price: 25000 }],

  flavors: [
  { id: 'Panggang', en: 'Roasted' },
  { id: 'Kupas', en: 'Shelled' }],

  flavorLabel: { id: 'Jenis', en: 'Type' },
  rating: 4.8,
  sold: { id: '380', en: '380' }
}];