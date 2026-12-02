export const contact = {
  address: 'Jl. Ring Road Barat, Kelurahan Winongo, Kecamatan Manguharjo, Kota Madiun, Jawa Timur',
  phoneDisplay: '087819507411',
  whatsapp: '6287819507411',
  instagram: 'orocha.snack',
  mapsQuery: 'Jl. Ring Road Barat, Winongo, Manguharjo, Kota Madiun, Jawa Timur',
  // Opsional: tempel link "Bagikan" dari Google Maps (mis. https://maps.app.goo.gl/xxxx)
  // agar pin tepat di titik tokomu. Kosongkan untuk memakai pencarian alamat otomatis.
  mapsLink: ''
};

export const mapsUrl =
contact.mapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.mapsQuery)}`;

export const directionsUrl = contact.mapsLink ||
`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contact.mapsQuery)}`;

export const navLinks = [
{ to: '/', key: 'nav.home', end: true },
{ to: '/produk', key: 'nav.products', end: false },
{ to: '/paket', key: 'nav.bundles', end: false },
{ to: '/tentang', key: 'nav.about', end: false },
{ to: '/review', key: 'nav.reviews', end: false },
{ to: '/faq', key: 'nav.faq', end: false },
{ to: '/kontak', key: 'nav.contact', end: false },
{ to: '/lacak', key: 'nav.track', end: false }];