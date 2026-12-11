export const PALETTE_SHADES = [
  {
    name: 'Love',
    finish: 'Velvet Matte',
    hex: '#8C5C4E',
    description: 'Warm rosy-cocoa transition shade for soft everyday definition.',
  },
  {
    name: 'Gleamy',
    finish: 'Metallic Shimmer',
    hex: '#927971',
    description: 'Reflective taupe-bronze sparkle that catches light with one swipe.',
  },
  {
    name: 'Light',
    finish: 'Silky Matte',
    hex: '#D4B699',
    description: 'Creamy champagne-bisque base for effortless blending and browbone lift.',
  },
  {
    name: 'Secret',
    finish: 'Velvet Matte',
    hex: '#8A4128',
    description: 'Rich spiced terracotta-auburn for sultry warmth and depth.',
  },
  {
    name: 'Stars',
    finish: 'Metallic Shimmer',
    hex: '#8B6B65',
    description: 'Luminous rose-taupe shimmer infused with multidimensional pearl.',
  },
  {
    name: 'Natural',
    finish: 'Velvet Matte',
    hex: '#A76A3B',
    description: 'Sunlit caramel-ochre that sculpts and warms the crease.',
  },
  {
    name: 'Magic',
    finish: 'Deep Matte',
    hex: '#57282B',
    description: 'Intense plum-espresso for smoky liner looks and dramatic outer corners.',
  },
  {
    name: 'Shiny',
    finish: 'Metallic Shimmer',
    hex: '#BA6D75',
    description: 'Signature dusty-rose petal shimmer with a plush foil finish.',
  },
  {
    name: 'Deep',
    finish: 'Velvet Matte',
    hex: '#694025',
    description: 'Grounding rich chocolate brown for timeless definition.',
  },
];

export const LIP_SHADES = [
  {
    name: 'Crimson Touch',
    hex: '#C41E30',
    description: 'Bold, confidence-boosting classic red with a weightless matte finish.',
  },
  {
    name: 'Rich Cocoa',
    hex: '#7C4D3A',
    description: 'Deep espresso-brown nude crafted for effortless day-to-night wear.',
  },
  {
    name: 'Warm Nude',
    hex: '#A66E4E',
    description: 'Soft caramel-nude that enhances your natural lip tone.',
  },
];

export const PRODUCTS = [
  {
    id: 'rose-eyeshadow-palette',
    name: 'AMA 9-Shade Rose Palette',
    subtitle: 'Velvet Mattes & Luminous Shimmers',
    category: 'Eyes',
    price: 34,
    badge: 'Bestseller',
    image: '/images/products/IMG_1560.jpg',
    gallery: [
      '/images/products/IMG_1560.jpg',
      '/images/products/IMG_1613.jpg',
      '/images/products/IMG_1561.jpg',
      '/images/products/IMG_1575.jpg',
    ],
    description:
      'Housed in our signature textured rose-pink mirrored case, this 9-pan vegan eyeshadow palette pairs buttery matte neutrals with high-impact rose and bronze shimmers—from Love and Light to Magic and Shiny.',
    highlights: ['9 curated matte & shimmer pans', 'Built-in vanity mirror', '100% Vegan & Cruelty-Free'],
    variants: [
      { name: 'Full 9-Pan Palette', hex: '#BA6D75' },
    ],
  },
  {
    id: 'velvet-matte-lipstick',
    name: 'Velvet Matte Lipstick',
    subtitle: 'Shea Butter & Vitamin E Infused',
    category: 'Lips',
    price: 22,
    badge: 'Vegan Formula',
    image: '/images/products/IMG_1557.jpg',
    gallery: [
      '/images/products/IMG_1557.jpg',
      '/images/products/IMG_1550.jpg',
      '/images/products/IMG_1576.jpg',
      '/images/products/IMG_1503.jpg',
    ],
    description:
      'Creamy, high-pigment color in sleek blush-pink and gold packaging. Formulated with nourishing Shea Butter (Butyrospermum Parkii) and Tocopherol (Vitamin E) so lips feel soft, conditioned, and confident all day.',
    highlights: ['Enriched with Shea Butter & Vitamin E', 'One-swipe rich pigment', 'Weightless comfort matte'],
    variants: LIP_SHADES,
  },
  {
    id: 'lovestruck-terracotta-blush',
    name: 'Lovestruck 211 Blush — Terracotta Glow',
    subtitle: 'Silky Pressed Cheek Color',
    category: 'Cheeks',
    price: 26,
    badge: 'Fan Favorite',
    image: '/images/products/IMG_1552.jpg',
    gallery: [
      '/images/products/IMG_1552.jpg',
      '/images/products/IMG_1553.jpg',
    ],
    description:
      'A sun-kissed terracotta-coral pressed blush in a travel-ready mirrored compact and signature silver AMA Beauty box. Blends seamlessly for a natural, healthy flush.',
    highlights: ['Buildable, blendable pigment', 'Travel-friendly mirrored compact', '100% Vegan & Cruelty-Free'],
    variants: [
      { name: 'Terracotta Glow (211)', hex: '#B44327' },
      { name: 'Berry Rose (211)', hex: '#B02E5C' },
    ],
  },
  {
    id: 'lovestruck-berry-blush',
    name: 'Lovestruck 211 Blush — Berry Rose',
    subtitle: 'Radiant Satin-Matte Cheek Compact',
    category: 'Cheeks',
    price: 26,
    badge: 'New Shade',
    image: '/images/products/IMG_1553.jpg',
    gallery: [
      '/images/products/IMG_1553.jpg',
      '/images/products/IMG_1552.jpg',
    ],
    description:
      'A vibrant berry-rose flush that brings instant life to every complexion. Finely milled, cruelty-free pigments melt effortlessly into bare skin or foundation.',
    highlights: ['Soft-focus blurring finish', 'Built-in compact mirror', 'Kind to sensitive skin'],
    variants: [
      { name: 'Berry Rose (211)', hex: '#B02E5C' },
      { name: 'Terracotta Glow (211)', hex: '#B44327' },
    ],
  },
  {
    id: 'petal-shimmer-single',
    name: 'Petal Shimmer Eyeshadow Compact',
    subtitle: 'Luminous Pressed Pearl',
    category: 'Eyes',
    price: 18,
    badge: 'Limited Drop',
    image: '/images/products/IMG_1530.jpg',
    gallery: [
      '/images/products/IMG_1530.jpg',
    ],
    description:
      'A sparkling pink-lilac pressed shimmer single tucked inside a pocket-sized blush mirrored compact. Tap onto eyelids or inner corners for an instant glass-petal glow.',
    highlights: ['Micro-fine luminous pearl', 'Zero fallout cream-powder feel', '100% Vegan & Cruelty-Free'],
    variants: [
      { name: 'Petal Lilac Shimmer', hex: '#D08BAE' },
    ],
  },
];
