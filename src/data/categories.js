export const STORE_CATEGORIES = [
  'Footwear & Shoes',
  'Fashion & Apparel',
  'Beauty, Cosmetics & Skincare',
  'Electronics & Home Appliances',
  'Phones, Computers & Accessories',
  'Home, Furniture & Living',
  'Supermarket, Groceries & Foodstuffs',
  'Health, Wellness & Pharmacy',
  'Restaurants, Bakery & Catering',
  'Hardware, Electrical & Tools',
  'Automotive & Motor Spare Parts',
  'Jewelry, Watches & Luxury Accessories',
  'Baby, Kids & Maternity',
  'Books, Stationery & Office Supplies',
  'Art, Crafts & Handcrafted Gifts',
  'Sports, Fitness & Outdoor Gear',
  'Agriculture, Farm Produce & Poultry',
  'Professional Services & Bookings',
  'General Retail & Wholesale'
];

export const DEFAULT_DELIVERY_ZONES = [
  { id: 'zone-central', name: 'Central Kampala (CBD, Nakasero, Kololo, Kamwokya, Old Kla)', fee: 3000, time: '30-45 mins' },
  { id: 'zone-east', name: 'Kampala East (Ntinda, Kisaasi, Kiwatule, Naalya, Bukoto, Kyanja)', fee: 4500, time: '40-60 mins' },
  { id: 'zone-wakiso', name: 'Wakiso Outer (Kira, Najeera, Bweyogerere, Seeta, Namugongo)', fee: 6000, time: '45-75 mins' },
  { id: 'zone-south', name: 'Kampala South (Munyonyo, Kansanga, Ggaba, Makindye, Muyenga)', fee: 5000, time: '45-60 mins' },
  { id: 'zone-west', name: 'Kampala West (Rubaga, Mengo, Kasubi, Nansana, Lungujja)', fee: 5000, time: '45-60 mins' },
  { id: 'zone-upcountry', name: 'Regional Express (Entebbe, Jinja, Mukono, Mbarara Courier)', fee: 12000, time: 'Same Day / 24 hrs' },
  { id: 'zone-pickup', name: 'Store Pickup / Stage Collection (Free)', fee: 0, time: 'Instant / Ready' },
];

export const INITIAL_MERCHANT_STORE = {
  id: 'store-rickicks',
  name: 'Ric Kicks ⛸️',
  handle: 'rickicks',
  tagline: '100% Original Legit Sneakers, Wallabees & High-Top Boots in Kampala. Daily Boda drops.',
  category: 'Footwear & Shoes',
  logoText: 'RK',
  logoBg: '#1E293B',
  logoUrl: '/extracted_shoes/avatar_ric_kicks.png',
  bannerUrl: '',
  whatsappNumber: '256756676801',
  contactEmail: 'kaweesiabdul5@gmail.com',
  momoNumber: '0756676801',
  momoAccountName: 'KAWEESI ABDUL (RIC KICKS)',
  momoNetwork: 'Airtel',
  physicalAddress: 'Kampala CBD Sneaker Arcade, Kampala, Uganda',
  pickupLocation: 'Shop Front / Central Stage, Kampala',
  currency: 'UGX',
  instagram: '@kaweesiabdul5',
  tiktok: '@kaweesiabdul5',
  verified: true,
  published: true,
};

export const INITIAL_MERCHANT_PRODUCTS = [
  {
    id: 'prod-rk-1',
    storeId: 'store-rickicks',
    title: 'Original Suede Wallabee Casual Slip-on Loafers (Cream / Gum Sole)',
    category: 'Footwear & Shoes',
    price: 120000,
    originalPrice: 150000,
    stock: 12,
    badge: '🔥 45K Views on TikTok',
    image: '/extracted_shoes/shoe1_cream_wallabees.png',
    zoomImages: [
      '/extracted_shoes/shoe1_cream_wallabees.png',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1200&auto=format&fit=crop&q=85'
    ],
    sizes: ['40', '41', '42', '43', '44', '45'],
    description: 'Premium soft brushed suede upper with thick contrast hand-stitching and classic natural crepe gum sole. Perfect for smart casual Kampala drip.',
    isActive: true,
  },
  {
    id: 'prod-rk-2',
    storeId: 'store-rickicks',
    title: 'Ric Kicks Tactical Ankle High-Top Sneaker Boot (Steel Blue / Gum)',
    category: 'Footwear & Shoes',
    price: 140000,
    originalPrice: 175000,
    stock: 8,
    badge: 'Ric Kicks Custom',
    image: '/extracted_shoes/shoe2_tactical_hightop.png',
    zoomImages: [
      '/extracted_shoes/shoe2_tactical_hightop.png'
    ],
    sizes: ['40', '41', '42', '43', '44', '45'],
    description: 'Heavy-duty textured nubuck leather with ankle lockdown strap, cushioned collar, and rugged reinforced grip sole for daily all-weather durability.',
    isActive: true,
  },
  {
    id: 'prod-rk-3',
    storeId: 'store-rickicks',
    title: 'Salomon Speedcross All-Terrain Trail Kicks (Stealth Black)',
    category: 'Footwear & Shoes',
    price: 135000,
    originalPrice: 165000,
    stock: 10,
    badge: 'Top Seller',
    image: '/extracted_shoes/avatar_ric_kicks.png',
    zoomImages: [
      '/extracted_shoes/avatar_ric_kicks.png'
    ],
    sizes: ['40', '41', '42', '43', '44'],
    description: 'Lightweight aggressive lug grip with Quicklace one-pull tightening system and water-resistant mesh upper. 100% legit quality.',
    isActive: true,
  },
  {
    id: 'prod-rk-4',
    storeId: 'store-rickicks',
    title: 'Retro White Court High-Top Basketball Kicks',
    category: 'Footwear & Shoes',
    price: 130000,
    originalPrice: 160000,
    stock: 6,
    badge: 'Limited Drop',
    image: '/extracted_shoes/shoe3_white_basketball.png',
    zoomImages: [
      '/extracted_shoes/shoe3_white_basketball.png'
    ],
    sizes: ['41', '42', '43', '44', '45'],
    description: 'Classic vintage white high-top leather silhouette with padded collar and perforated toe box for all-day breathability.',
    isActive: true,
  }
];
