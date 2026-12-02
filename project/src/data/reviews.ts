import { Review } from '../types/shop';

export const reviews: Review[] = [
{
  name: 'Nadia P.',
  role: { id: 'Mahasiswi, Madiun', en: 'University student, Madiun' },
  text: {
    id: 'Awalnya ragu keripik dari waluh, ternyata renyah banget dan rasa jagung bakarnya juara. Bener-bener sekali coba langsung jatuh cinta!',
    en: 'I doubted chips made from pumpkin, but they are so crispy and the grilled corn flavor is a winner. Truly love at first bite!'
  },
  rating: 5,
  product: { id: 'Keripik Waluh Jagung Bakar', en: 'Pumpkin Chips Grilled Corn' }
},
{
  name: 'Bu Rini S.',
  role: { id: 'Ibu rumah tangga', en: 'Homemaker' },
  text: {
    id: 'Anak saya susah makan sayur, tapi eggroll waluh ini habis terus. Senang karena tanpa terigu.',
    en: 'My kid rarely eats vegetables, but these pumpkin egg rolls disappear fast. Love that they are wheat-free.'
  },
  rating: 5,
  product: { id: 'Eggroll Waluh 250 g', en: 'Pumpkin Egg Rolls 250 g' }
},
{
  name: 'Dimas A.',
  role: { id: 'Pekerja kantoran', en: 'Office worker' },
  text: {
    id: 'Granola-nya pas buat sarapan cepat sebelum berangkat kerja. Tidak terlalu manis dan biji labunya banyak.',
    en: 'The granola is perfect for a quick breakfast before work. Not too sweet and loaded with pumpkin seeds.'
  },
  rating: 5,
  product: { id: 'Granola Waluh 100 g', en: 'Pumpkin Granola 100 g' }
},
{
  name: 'Salsa K.',
  role: { id: 'Pelajar SMA', en: 'High school student' },
  text: {
    id: 'Balado-nya pedes gurih, cocok buat nonton drakor. Harganya juga ramah kantong pelajar.',
    en: 'The balado is spicy and savory, great for K-drama nights. Price is student-friendly too.'
  },
  rating: 5,
  product: { id: 'Keripik Waluh Balado', en: 'Pumpkin Chips Balado' }
},
{
  name: 'Arif W.',
  role: { id: 'Pegiat gaya hidup sehat', en: 'Health enthusiast' },
  text: {
    id: 'Pumpkin seed kupasnya gurih dan bersih. Jadi camilan wajib di meja kerja saya.',
    en: 'The shelled pumpkin seeds are savory and clean. Now a must-have on my desk.'
  },
  rating: 4,
  product: { id: 'Pumpkin Seed Kupas', en: 'Shelled Pumpkin Seeds' }
},
{
  name: 'Maya L.',
  role: { id: 'Pemilik kafe', en: 'Café owner' },
  text: {
    id: 'Brownies crispy-nya laris jadi pendamping kopi di kafe saya. Pengiriman COD juga cepat.',
    en: 'The crispy brownies sell well alongside coffee at my café. COD delivery was quick too.'
  },
  rating: 5,
  product: { id: 'Brownies Crispy Waluh', en: 'Crispy Pumpkin Brownies' }
}];


export const ratingDistribution = [
{ stars: 5, percent: 88 },
{ stars: 4, percent: 9 },
{ stars: 3, percent: 2 },
{ stars: 2, percent: 1 },
{ stars: 1, percent: 0 }];