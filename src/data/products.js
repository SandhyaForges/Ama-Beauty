export function formatOMR(amount) {
  const num = Number(amount);
  return `OMR ${Number.isInteger(num) ? num : num.toFixed(3)}`;
}

export const PRODUCTS = [
  {
    id: 'eyeshadow-palette',
    name: 'Eyeshadow Palette',
    subtitle: '9-Shade Rose Palette • Mattes & Shimmers',
    category: 'Eyes',
    price: 5,
    priceLabel: 'OMR 5',
    badge: 'Bestseller',
    image: '/images/products/IMG_2294.PNG',
    gallery: [
      '/images/products/IMG_2294.PNG',
      '/images/products/IMG_1613.jpg',
      '/images/products/IMG_1560.jpg',
    ],
    description:
      'Housed in our signature textured rose-pink mirrored case, this 9-pan vegan eyeshadow palette pairs buttery matte neutrals with luminous shimmers—Love, Gleamy, Light, Secret, Stars, Natural, Magic, Shiny, and Deep.',
    highlights: [
      '9 curated matte & shimmer pans',
      'Built-in vanity mirror',
      '100% Vegan & Cruelty-Free',
    ],
    variants: [
      { name: 'Shiny', hex: '#BA6D75', image: '/images/products/IMG_2294.PNG' },
      { name: 'Love', hex: '#8C5C4E', image: '/images/products/IMG_2294.PNG' },
      { name: 'Gleamy', hex: '#927971', image: '/images/products/IMG_1613.jpg' },
      { name: 'Light', hex: '#D4B699', image: '/images/products/IMG_1560.jpg' },
      { name: 'Secret', hex: '#8A4128', image: '/images/products/IMG_2294.PNG' },
      { name: 'Stars', hex: '#8B6B65', image: '/images/products/IMG_1613.jpg' },
      { name: 'Natural', hex: '#A76A3B', image: '/images/products/IMG_1560.jpg' },
      { name: 'Magic', hex: '#57282B', image: '/images/products/IMG_2294.PNG' },
      { name: 'Deep', hex: '#694025', image: '/images/products/IMG_1613.jpg' },
    ],
  },
  {
    id: 'lip-gloss',
    name: 'Lip Gloss',
    subtitle: 'Shea Butter & Vitamin E Infused',
    category: 'Lips',
    price: 3.5,
    priceLabel: 'OMR 3.500',
    badge: '3 Shades',
    image: '/images/products/IMG_2281.PNG',
    gallery: [
      '/images/products/IMG_2281.PNG',
      '/images/products/IMG_1550.jpg',
    ],
    description:
      'Cushiony, high-shine lip gloss in sleek blush-pink AMA Beauty packaging. Formulated with nourishing Shea Butter and Vitamin E so lips feel soft, plump, and hydrated all day.',
    highlights: [
      'Enriched with Shea Butter & Vitamin E',
      'Available in Crystal, Mocha & Sweet',
      '100% Vegan & Cruelty-Free',
    ],
    variants: [
      { name: 'Crystal', hex: '#E6B8C4', image: '/images/products/IMG_2281.PNG' },
      { name: 'Mocha', hex: '#94614F', image: '/images/products/IMG_2281.PNG' },
      { name: 'Sweet', hex: '#D66886', image: '/images/products/IMG_2281.PNG' },
    ],
  },
  {
    id: 'highlighter',
    name: 'Highlighter',
    subtitle: 'Luminous Pressed Glow Compact',
    category: 'Face',
    price: 3.5,
    priceLabel: 'OMR 3.500',
    badge: '2 Shades',
    image: '/images/products/IMG_2298.PNG',
    gallery: [
      '/images/products/IMG_2298.PNG',
      '/images/products/IMG_2292.PNG',
    ],
    description:
      'Micro-fine luminous pressed highlighter tucked inside a pocket-sized blush mirrored compact. Tap onto cheekbones, brow bones, or eyelids for an instant radiant glow.',
    highlights: [
      'Available in Rosy Shade (04) & Shimmer Shade (02)',
      'Built-in compact mirror',
      '100% Vegan & Cruelty-Free',
    ],
    variants: [
      { name: 'Rosy Shade – No. 04', hex: '#D86E9A', image: '/images/products/IMG_2298.PNG' },
      { name: 'Shimmer Shade – No. 02', hex: '#D88A74', image: '/images/products/IMG_2292.PNG' },
    ],
  },
  {
    id: 'lip-liner',
    name: 'Lip Liner',
    subtitle: 'Precision Velvet Contour',
    category: 'Lips',
    price: 2,
    priceLabel: 'OMR 2',
    badge: '3 Shades',
    image: '/images/products/IMG_3739.PNG',
    gallery: [
      '/images/products/IMG_3739.PNG',
      '/images/products/IMG_2290.PNG',
    ],
    description:
      'Ultra-creamy, long-wearing lip liner that glides on effortlessly without tugging. Shapes, defines, and pairs seamlessly with our Lip Gloss for fuller-looking lips.',
    highlights: [
      'Available in Dark Brown (16), Light Brown (11) & Red (08)',
      'Smooth, tug-free glide',
      '100% Vegan & Cruelty-Free',
    ],
    variants: [
      { name: 'Dark Brown – No. 16', hex: '#6D4031', image: '/images/products/IMG_3739.PNG' },
      { name: 'Light Brown – No. 11', hex: '#A85D3B', image: '/images/products/IMG_3739.PNG' },
      { name: 'Red – No. 08', hex: '#C81D32', image: '/images/products/IMG_3739.PNG' },
    ],
  },
  {
    id: 'blush',
    name: 'Blush',
    subtitle: 'Silky Pressed Cheek Compact',
    category: 'Cheeks',
    price: 3,
    priceLabel: 'OMR 3.000',
    badge: '2 Shades',
    image: '/images/products/IMG_2296.PNG',
    gallery: [
      '/images/products/IMG_2296.PNG',
      '/images/products/IMG_2310.PNG',
    ],
    description:
      'Silky pressed cheek blush in a travel-ready mirrored compact and signature silver AMA Beauty box. Finely milled vegan pigments blend effortlessly for a natural, healthy flush.',
    highlights: [
      'Available in Soft Pink (11) & Peach (07)',
      'Travel-friendly mirrored compact',
      '100% Vegan & Cruelty-Free',
    ],
    variants: [
      { name: 'Soft Pink – No. 11', hex: '#DC1C5E', image: '/images/products/IMG_2296.PNG' },
      { name: 'Peach – No. 07', hex: '#D4381E', image: '/images/products/IMG_2310.PNG' },
    ],
  },
];
