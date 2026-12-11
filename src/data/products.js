export function formatOMR(amount) {
  const num = Number(amount);
  return `${Number.isInteger(num) ? num : num.toFixed(1)} OMR`;
}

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
    description: 'Bold, confidence-boosting classic red with a weightless finish.',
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
  {
    name: 'Petal Pink',
    hex: '#D46A84',
    description: 'Soft rosy-pink tint for fresh, everyday natural radiance.',
  },
];

export const PRODUCTS = [
  {
    id: 'eyeshadow-palette',
    name: 'Eyeshadow Palette',
    subtitle: '9-Shade Rose Palette • Mattes & Shimmers',
    category: 'Eyes',
    price: 5,
    badge: 'Bestseller',
    image: '/images/products/IMG_1560.jpg',
    gallery: [
      '/images/products/IMG_1560.jpg',
      '/images/products/IMG_1613.jpg',
      '/images/products/IMG_1561.jpg',
      '/images/products/IMG_1575.jpg',
    ],
    description:
      'Housed in our signature textured rose-pink mirrored case, this 9-pan vegan eyeshadow palette pairs buttery matte neutrals with high-impact rose and bronze shimmers—Love, Gleamy, Light, Secret, Stars, Natural, Magic, Shiny, and Deep.',
    highlights: [
      '9 curated matte & shimmer pans',
      'Built-in vanity mirror',
      '100% Vegan & Cruelty-Free',
    ],
    variants: [
      { name: 'Shiny (Rose Shimmer)', hex: '#BA6D75', image: '/images/products/IMG_1560.jpg' },
      { name: 'Love (Rosy Cocoa)', hex: '#8C5C4E', image: '/images/products/IMG_1613.jpg' },
      { name: 'Secret (Terracotta)', hex: '#8A4128', image: '/images/products/IMG_1561.jpg' },
      { name: 'Magic (Deep Plum)', hex: '#57282B', image: '/images/products/IMG_1575.jpg' },
    ],
  },
  {
    id: 'lip-gloss',
    name: 'Lip Gloss',
    subtitle: 'Shea Butter & Vitamin E Infused',
    category: 'Lips',
    price: 3.5,
    badge: 'Vegan Formula',
    image: '/images/products/IMG_1557.jpg',
    gallery: [
      '/images/products/IMG_1557.jpg',
      '/images/products/IMG_1550.jpg',
      '/images/products/IMG_1576.jpg',
    ],
    description:
      'Cushiony, high-shine lip gloss in sleek blush-pink and gold packaging. Formulated with nourishing Shea Butter (Butyrospermum Parkii) and Tocopherol (Vitamin E) so lips feel soft, plump, and hydrated all day.',
    highlights: [
      'Enriched with Shea Butter & Vitamin E',
      'Non-sticky luminous shine',
      '100% Vegan & Cruelty-Free',
    ],
    variants: [
      { name: 'Petal Pink', hex: '#D46A84', image: '/images/products/IMG_1557.jpg' },
      { name: 'Crimson Touch', hex: '#C41E30', image: '/images/products/IMG_1550.jpg' },
      { name: 'Warm Nude', hex: '#A66E4E', image: '/images/products/IMG_1576.jpg' },
    ],
  },
  {
    id: 'highlighter',
    name: 'Highlighter',
    subtitle: 'Petal Shimmer Pressed Glow Compact',
    category: 'Face',
    price: 3.5,
    badge: 'Luminous Glow',
    image: '/images/products/IMG_1530.jpg',
    gallery: ['/images/products/IMG_1530.jpg'],
    description:
      'A sparkling pink-lilac pressed highlighter tucked inside a pocket-sized blush mirrored compact. Tap onto cheekbones, brow bones, or eyelids for an instant glass-petal glow.',
    highlights: [
      'Micro-fine luminous pearl',
      'Built-in compact mirror',
      '100% Vegan & Cruelty-Free',
    ],
    variants: [
      { name: 'Petal Lilac Glow', hex: '#D08BAE', image: '/images/products/IMG_1530.jpg' },
      { name: 'Champagne Rose', hex: '#E3B4BD', image: '/images/products/IMG_1530.jpg' },
    ],
  },
  {
    id: 'lip-liner',
    name: 'Lip Liner',
    subtitle: 'Precision Velvet Contour',
    category: 'Lips',
    price: 2,
    badge: 'Everyday Essential',
    image: '/images/products/IMG_1576.jpg',
    gallery: [
      '/images/products/IMG_1576.jpg',
      '/images/products/IMG_1550.jpg',
    ],
    description:
      'Ultra-creamy, long-wearing lip liner that glides on effortlessly without tugging. Shapes, defines, and pairs seamlessly with our Lip Gloss for fuller-looking lips.',
    highlights: [
      'Smooth, tug-free glide',
      'Long-wearing rich pigment',
      '100% Vegan & Cruelty-Free',
    ],
    variants: [
      { name: 'Rich Cocoa', hex: '#7C4D3A', image: '/images/products/IMG_1576.jpg' },
      { name: 'Warm Nude', hex: '#A66E4E', image: '/images/products/IMG_1550.jpg' },
      { name: 'Crimson Touch', hex: '#C41E30', image: '/images/products/IMG_1576.jpg' },
    ],
  },
  {
    id: 'blush',
    name: 'Blush',
    subtitle: 'Lovestruck 211 Silky Cheek Compact',
    category: 'Cheeks',
    price: 3,
    badge: 'Fan Favorite',
    image: '/images/products/IMG_1553.jpg',
    gallery: [
      '/images/products/IMG_1553.jpg',
      '/images/products/IMG_1552.jpg',
    ],
    description:
      'Our Lovestruck 211 pressed cheek blush in a travel-ready mirrored compact and signature silver AMA Beauty box. Finely milled vegan pigments blend effortlessly for a natural, healthy flush.',
    highlights: [
      'Buildable, blendable pigment',
      'Travel-friendly mirrored compact',
      '100% Vegan & Cruelty-Free',
    ],
    variants: [
      { name: 'Berry Rose (211)', hex: '#B02E5C', image: '/images/products/IMG_1553.jpg' },
      { name: 'Terracotta Glow (211)', hex: '#B44327', image: '/images/products/IMG_1552.jpg' },
    ],
  },
];
