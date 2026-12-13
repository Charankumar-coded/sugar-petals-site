/**
 * ============================================================================
 * SUGAR PETALS BY LIKHI — CENTRAL EDITABLE BAKERY CONFIGURATION
 * ============================================================================
 * Update contact numbers, Instagram links, menu prices, and cake photos here.
 * To replace placeholder photos:
 *   1. Drop your cake photos inside `public/images/cakes/`
 *   2. Update the `image` paths in `CAKE_GALLERY` or `HERO_CAKE` below.
 * ============================================================================
 */

export const BUSINESS_INFO = {
  brandName: 'Sugar Petals by Likhi',
  tagline: 'Homemade with Love ♡',
  location: 'Vijayawada, Andhra Pradesh, India',
  serviceArea: 'Vijayawada & nearby areas',

  /**
   * WHATSAPP SETUP:
   * Enter digits only with country code, e.g. '919876543210'.
   * Leave empty ('') until the client provides their number — the WhatsApp
   * button will still open WhatsApp with the pre-filled enquiry message.
   */
  whatsappNumber: '917780226820',
  whatsappDisplay: '+91 77802 26820',

  /**
   * INSTAGRAM & CONTACT DETAILS
   */
  instagramHandle: '@sugarpetals.by.likhi',
  instagramUrl: 'https://www.instagram.com/sugarpetals.by.likhi?fqnt=MTVteDlnNTAyeGxxcQ==',
  phoneDisplay: '+91 77802 26820',
  emailDisplay: 'hello@sugarpetals-placeholder.in (editable)',

  preOrderTitle: 'Pre-orders Only',
  preOrderMessage:
    'All cakes are made fresh upon order. Please place your orders in advance.',
};

/**
 * Generates a WhatsApp link with a pre-filled cake order enquiry message.
 * Works immediately once `BUSINESS_INFO.whatsappNumber` is populated, and
 * falls back gracefully to WhatsApp's pre-filled composer when blank.
 */
export function buildWhatsAppUrl(customMessage) {
  const defaultMessage =
    `Hi Sugar Petals by Likhi! ♡\n` +
    `I would love to place a pre-order / enquire about a homemade cake in Vijayawada.\n` +
    `Could you please share availability and customization options?`;

  const text = encodeURIComponent(customMessage || defaultMessage);
  const digits = (BUSINESS_INFO.whatsappNumber || '').replace(/\D/g, '');

  if (digits.length >= 10) {
    return `https://wa.me/${digits}?text=${text}`;
  }
  return `https://api.whatsapp.com/send?text=${text}`;
}

export const HERO_SHOWCASE = {
  primaryImage: '/images/cakes/pastel-pink-cake.jpg',
  primaryAlt: 'Pastel floral buttercream homemade cake by Sugar Petals by Likhi',
  secondaryImage: '/images/cakes/signature-floral-cake.jpg',
  secondaryAlt: 'Hand-piped floral birthday cake baked fresh by Sugar Petals by Likhi',
};

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'homemade',
    title: 'Homemade with love',
    description:
      'Every sponge, frosting swirl, and floral garnish is crafted in small batches inside our home kitchen — never mass-produced.',
  },
  {
    id: 'fresh-order',
    title: 'Freshly prepared upon order',
    description:
      'No frozen sponges or display-case leftovers. We start baking only after your pre-order is confirmed.',
  },
  {
    id: 'presentation',
    title: 'Special attention to presentation',
    description:
      'Delicate piping, pastel palettes, neat cake boxes, and thoughtful finishing touches so unboxing feels magical.',
  },
  {
    id: 'celebrations',
    title: 'Made for memorable moments',
    description:
      'Thoughtfully designed for birthdays, intimate milestones, surprises, and heartfelt celebrations across Vijayawada.',
  },
];

/**
 * EDITABLE MENU & PRICING
 * Update prices, weights, or flavours anytime in this array.
 */
export const BIRTHDAY_MENU = {
  title: 'Birthday Cakes',
  weight: '500 gm',
  subtitle: 'Classic homemade sponges layered with fresh whipped cream & delicate piping',
  items: [
    {
      id: 'black-forest',
      name: 'Black Forest',
      price: 400,
      note: 'Rich chocolate sponge, light whipped cream & cherry chocolate shavings',
      badge: 'Classic',
    },
    {
      id: 'white-forest',
      name: 'White Forest',
      price: 450,
      note: 'Soft vanilla sponge, snowy white chocolate curls & sweet cream',
      badge: 'Favourite',
    },
    {
      id: 'red-velvet',
      name: 'Red Velvet',
      price: 400,
      note: 'Velvety crimson sponge paired with silky cream frosting swirls',
      badge: 'Popular',
    },
    {
      id: 'butterscotch',
      name: 'Butterscotch',
      price: 450,
      note: 'Golden caramel drizzle, crunchy praline & rich butterscotch cream',
      badge: 'Bestseller',
    },
    {
      id: 'pineapple',
      name: 'Pineapple',
      price: 450,
      note: 'Light, fruity sponge layered with refreshing pineapple cream',
      badge: 'Fresh',
    },
  ],
};

export const BENTO_MENU = {
  title: 'Bento Cakes',
  weight: '250 gm',
  price: 250,
  subtitle: 'Adorable Korean-style mini lunchbox cakes — sweet, personal & gift-ready',
  highlights: [
    'Perfect for 1–2 people, cute surprises & sweet milestones',
    'Custom pastel buttercream colour palette',
    'Personalised short handwritten message on top',
    'Packed neatly in a charming bento box with parchment liner',
  ],
  availableFlavours: [
    'Black Forest',
    'White Forest',
    'Red Velvet',
    'Butterscotch',
    'Pineapple',
    'Custom Pastel Theme',
  ],
};

export const GALLERY_CATEGORIES = [
  'All',
  'Birthday Cakes',
  'Bento Cakes',
  'Custom Cakes',
  'Special Occasion Cakes',
];

/**
 * CAKE COLLECTION GALLERY
 * Replace any `image` path below with your own photography inside `public/images/cakes/`.
 */
export const CAKE_GALLERY = [
  {
    id: 'blue-rosette-birthday',
    title: 'Floral Rosette Birthday Cake',
    category: 'Birthday Cakes',
    weight: '500 gm / Custom',
    description:
      'Hand-piped pastel blue buttercream rosettes with golden pearls and custom name lettering — baked fresh from our kitchen.',
    image: '/images/cakes/signature-floral-cake.jpg',
    isRealOrder: true,
    tag: 'Signature Homemade',
  },
  {
    id: 'pastel-blush-custom',
    title: 'Pastel Blush Buttercream Cake',
    category: 'Custom Cakes',
    weight: 'Custom Weight',
    description:
      'Dreamy soft-pink and lavender-inspired frosted layers finished with delicate romantic piping.',
    image: '/images/cakes/pastel-pink-cake.jpg',
    isRealOrder: false,
    tag: 'Custom Theme',
  },
  {
    id: 'mini-bento-sweetheart',
    title: 'Sweetheart Bento Box Cake',
    category: 'Bento Cakes',
    weight: '250 gm',
    description:
      'Cute pocket-sized celebration cake with dainty swirls, heart accents, and a sweet custom note.',
    image: '/images/cakes/bento-mini-cake.jpg',
    isRealOrder: false,
    tag: '₹250 • 250 gm',
  },
  {
    id: 'classic-black-forest',
    title: 'Artisan Black Forest Cake',
    category: 'Birthday Cakes',
    weight: '500 gm',
    description:
      'Moist cocoa layers with billowy cream, dark chocolate shavings, and juicy cherry accents.',
    image: '/images/cakes/birthday-chocolate-cake.jpg',
    isRealOrder: false,
    tag: '₹400 • 500 gm',
  },
  {
    id: 'crimson-red-velvet',
    title: 'Velvet Cream Birthday Cake',
    category: 'Birthday Cakes',
    weight: '500 gm',
    description:
      'Soft red velvet crumb topped with smooth cream swirls for birthdays and heartfelt surprises.',
    image: '/images/cakes/red-velvet-cake.jpg',
    isRealOrder: false,
    tag: '₹400 • 500 gm',
  },
  {
    id: 'golden-butterscotch',
    title: 'Golden Caramel Butterscotch',
    category: 'Birthday Cakes',
    weight: '500 gm',
    description:
      'Rich caramelised crunch folded into silky cream for a nostalgic homemade celebration treat.',
    image: '/images/cakes/butterscotch-caramel-cake.jpg',
    isRealOrder: false,
    tag: '₹450 • 500 gm',
  },
  {
    id: 'floral-occasion-tier',
    title: 'Botanical Celebration Cake',
    category: 'Special Occasion Cakes',
    weight: '1 kg / Custom',
    description:
      'Graceful floral-accented centerpiece crafted for anniversaries, engagements, and bridal showers.',
    image: '/images/cakes/floral-celebration-cake.jpg',
    isRealOrder: false,
    tag: 'Special Occasion',
  },
  {
    id: 'pineapple-sunshine',
    title: 'Fresh Pineapple Cream Cake',
    category: 'Special Occasion Cakes',
    weight: '500 gm / 1 kg',
    description:
      'Airy golden sponge infused with sweet pineapple notes and delicately whipped cream finish.',
    image: '/images/cakes/pineapple-cake.jpg',
    isRealOrder: false,
    tag: '₹450 • 500 gm',
  },
  {
    id: 'ribbon-milestone-cake',
    title: 'Ribbon & Pearl Milestone Cake',
    category: 'Custom Cakes',
    weight: 'Custom Order',
    description:
      'Bespoke pastel palette tailored to your celebration theme, colours, and handwritten message.',
    image: '/images/cakes/special-occasion-cake.jpg',
    isRealOrder: false,
    tag: 'Bespoke Design',
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'freshly-baked',
    title: 'Freshly baked cakes',
    description:
      'Every cake is baked close to your pickup or delivery time so the sponge stays soft, moist, and aromatic.',
    icon: 'sparkles',
  },
  {
    id: 'homemade-quality',
    title: 'Homemade quality',
    description:
      'Thoughtfully selected kitchen ingredients with clean preparation and zero commercial shortcuts.',
    icon: 'heart',
  },
  {
    id: 'beautiful-designs',
    title: 'Beautiful designs',
    description:
      'Feminine, pastel-inspired floral piping, pearls, and neat finishing crafted to photograph beautifully.',
    icon: 'palette',
  },
  {
    id: 'made-upon-order',
    title: 'Made fresh upon order',
    description:
      'Strict pre-order baking ensures every cake is made exclusively for your celebration — never pre-stocked.',
    icon: 'clock',
  },
  {
    id: 'personalised',
    title: 'Personalised cake options',
    description:
      'Custom names, colour themes, bento doodles, and celebration styles tailored to your loved ones.',
    icon: 'gift',
  },
];
