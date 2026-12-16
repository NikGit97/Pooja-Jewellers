// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE: shop details, collections and images
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Pooja Jewellers',
  owner: 'Monish Soni',
  tagline: 'Gold, diamond and silver jewellery for every celebration',
  url: 'https://www.poojajewellers.example',
  description:
    'Pooja Jewellers on MG Road, Dahod: gold, diamond and silver jewellery, bridal sets and custom designs. Visit the shop or enquire on WhatsApp.',

  phoneDisplay: '+91 98765 43210',      // TODO: replace
  phoneHref: '+919876543210',           // TODO: replace
  whatsappNumber: '919876543210',       // country code + number, digits only
  email: 'poojajewellers@example.com',  // TODO: replace

  address: 'MG Road, Dahod, Gujarat',
  mapQuery: 'Pooja Jewellers, MG Road, Dahod, Gujarat', // TODO: use exact Google Maps listing name
  hours: [
    { day: 'Monday to Saturday', time: '10:30 AM to 8:30 PM' },
    { day: 'Sunday', time: '11:00 AM to 7:00 PM' },
  ],

  social: { instagram: 'https://instagram.com/', facebook: 'https://facebook.com/' },
  ogImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80',
};

const u = (id, w = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// Replace with your own shop photos later (put in /public/images and use '/images/name.jpg')
export const heroImage = u('photo-1515562141207-7a88fb7ce338', 1800);

export const collections = [
  { name: 'Gold jewellery', text: 'Necklaces, chains, bangles and everyday pieces in 22K and 18K gold.', image: u('photo-1573408301185-9146fe634ad0') },
  { name: 'Diamond jewellery', text: 'Rings, pendants and earrings with certified diamonds.', image: u('photo-1605100804763-247f67b3557e') },
  { name: 'Bridal sets', text: 'Complete wedding sets: haar, earrings, maang tikka and bangles.', image: u('photo-1599643478518-a784e5dc4c8f') },
  { name: 'Silver & gifting', text: 'Silver articles, coins and gifts for festivals and weddings.', image: u('photo-1535632066927-ab7c9ab60908') },
];

export const gallery = [
  { src: u('photo-1611591437281-460bfbe1220a'), alt: 'Gold necklace', span: 'tall' },
  { src: u('photo-1602751584552-8ba73aad10e1'), alt: 'Gold and diamond rings', span: '' },
  { src: u('photo-1588444837495-c6cfeb53f32d'), alt: 'Earrings', span: '' },
  { src: u('photo-1601121141461-9d6647bef0a0'), alt: 'Bangles', span: 'wide' },
  { src: u('photo-1506630448388-4e683c67ddb0'), alt: 'Jewellery display', span: '' },
  { src: u('photo-1573408301185-9146fe634ad0'), alt: 'Gold jewellery set', span: 'tall' },
];

export const reasons = [
  { title: 'Transparent pricing', text: 'Weight, purity and making charges explained clearly on every bill.' },
  { title: 'Hallmarked gold', text: 'BIS hallmarked gold jewellery with a proper invoice.' },
  { title: 'Custom designs', text: 'Bring a picture or an idea and we will make it for you.' },
  { title: 'Exchange and repair', text: 'Old gold exchange, polishing and repairs at the shop.' },
];

export const waLink = (message) => `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
