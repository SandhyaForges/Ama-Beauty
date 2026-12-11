import { useState } from 'react';
import {
  Sparkles,
  Heart,
  Leaf,
  ShieldCheck,
  Globe,
  ArrowRight,
  ShoppingBag,
  Eye,
  Check,
  MessageCircle,
} from 'lucide-react';
import Navbar from './components/Navbar';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import Silk from './components/Silk';
import { PRODUCTS, PALETTE_SHADES, LIP_SHADES } from './data/products';
import { getWhatsAppUrl, WHATSAPP_DISPLAY } from './utils/whatsapp';

const CATEGORIES = ['All', 'Eyes', 'Cheeks', 'Lips'];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProduct, setActiveProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [activeShade, setActiveShade] = useState(PALETTE_SHADES[7]); // Shiny default
  const [activeLipShade, setActiveLipShade] = useState(LIP_SHADES[0]);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const filteredProducts =
    selectedCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleAddToCart = (product, variant) => {
    const variantName = variant?.name || product.variants[0]?.name || 'Standard';
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.variantName === variantName
      );
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.variantName === variantName
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          variantName,
          qty: 1,
        },
      ];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (id, variantName, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.variantName === variantName
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (id, variantName) => {
    setCart((prev) =>
      prev.filter((item) => !(item.id === id && item.variantName === variantName))
    );
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#FDF6F7] text-[#2F191E]">
      {/* ReactBits Silk WebGL Background (grain = 0) */}
      <div className="fixed inset-0 z-0 opacity-35">
        <Silk speed={3.5} scale={1.1} color="#E9B4C0" noiseIntensity={0} rotation={0.15} />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

        <main className="flex-1">
          {/* HERO SECTION */}
          <section className="relative overflow-hidden bg-gradient-to-b from-[#FBE9EC]/80 via-[#FDF6F7]/75 to-transparent pt-10 pb-16 sm:pt-16 sm:pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-[#EED9DD] text-xs font-semibold uppercase tracking-[0.2em] text-[#9D4E5E] shadow-2xs">
                <Sparkles className="w-3.5 h-3.5" />
                Welcome to AMA Beauty
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#2F191E] leading-[1.08] tracking-tight">
                Beauty with a purpose,{' '}
                <span className="italic font-normal text-[#9D4E5E]">
                  confidence with every touch.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#6E4E55] leading-relaxed max-w-xl">
                At AMA Beauty, we believe that beauty should be kind to you and the world around
                you. Our products are{' '}
                <strong className="font-semibold text-[#2F191E]">vegan</strong>,{' '}
                <strong className="font-semibold text-[#2F191E]">cruelty-free</strong>, and
                designed to bring out your natural beauty.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#shop"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#9D4E5E] hover:bg-[#7F3A48] text-white font-medium text-sm transition-all shadow-md hover:shadow-lg"
                >
                  Shop Collection
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-medium text-sm transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
                <a
                  href="#palette"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/90 hover:bg-[#F8E3E7] text-[#2F191E] border border-[#EED9DD] font-medium text-sm transition-colors"
                >
                  Explore 9-Pan Palette
                </a>
              </div>

              {/* Trust Badges */}
              <div className="pt-4 flex flex-wrap items-center gap-6 text-xs font-medium text-[#6E4E55]">
                <span className="inline-flex items-center gap-2">
                  <Leaf className="w-4 h-4 text-[#9D4E5E]" /> 100% Vegan
                </span>
                <span className="inline-flex items-center gap-2">
                  <Heart className="w-4 h-4 text-[#9D4E5E]" /> Cruelty-Free
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#9D4E5E]" /> Shea &amp; Vitamin E
                </span>
              </div>
            </div>

            {/* Right Visual Collage */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg">
                {/* Main Hero Product Flatlay */}
                <div className="rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-white aspect-[4/5]">
                  <img
                    src="/images/products/IMG_1557.jpg"
                    alt="AMA Beauty 9-Shade Rose Palette and Velvet Matte Lipstick"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Top-Right Vegan Pill */}
                <div className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 backdrop-blur-md shadow-lg border border-[#EED9DD] absolute -top-4 -right-4 text-xs font-semibold text-[#9D4E5E]">
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  Vegan &amp; Cruelty-Free
                </div>

                {/* Floating Product Spotlight Card */}
                <button
                  type="button"
                  onClick={() => setActiveProduct(PRODUCTS[3])}
                  className="hidden sm:flex items-center gap-3.5 p-3 pr-5 rounded-2xl bg-white/95 backdrop-blur-md shadow-xl border border-[#EED9DD] absolute -bottom-6 -left-6 hover:scale-[1.02] transition-transform cursor-pointer text-left"
                >
                  <img
                    src="/images/products/IMG_1553.jpg"
                    alt="Lovestruck 211 Blush — Berry Rose"
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9D4E5E]">
                      Fan Favorite
                    </p>
                    <p className="font-editorial text-lg font-semibold text-[#2F191E]">
                      Lovestruck 211 Blush
                    </p>
                    <p className="text-xs text-[#6E4E55]">$26 • Tap to explore</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* VALUES STRIP */}
        <section className="border-y border-[#EED9DD] bg-white/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Leaf,
                title: '100% Vegan',
                desc: 'Plant-derived pigments & rich botanical emollients.',
              },
              {
                icon: Heart,
                title: 'Cruelty-Free',
                desc: 'Kind to you and the world around you—always.',
              },
              {
                icon: Sparkles,
                title: 'Skin-Loving Care',
                desc: 'Enriched with Shea Butter & Vitamin E (Tocopherol).',
              },
              {
                icon: ShieldCheck,
                title: 'Everyday Confidence',
                desc: 'Designed to bring out your natural beauty.',
              },
            ].map((pillar) => (
              <div key={pillar.title} className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-2xl bg-[#F8E3E7] text-[#9D4E5E] shrink-0">
                  <pillar.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-[#2F191E]">{pillar.title}</h3>
                  <p className="text-xs text-[#6E4E55] mt-1 leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SHOP COLLECTION */}
        <section id="shop" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9D4E5E]">
                The Collection
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#2F191E] mt-2">
                Curated for Natural Radiance
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#9D4E5E] text-white shadow-sm'
                      : 'bg-white text-[#6E4E55] border border-[#EED9DD] hover:border-[#9D4E5E] hover:text-[#9D4E5E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group bg-white rounded-3xl border border-[#EED9DD] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Product Image */}
                <div
                  onClick={() => setActiveProduct(product)}
                  className="relative aspect-[4/5] overflow-hidden bg-[#F8E3E7]/40 cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {product.badge && (
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[11px] font-semibold uppercase tracking-wider text-[#9D4E5E] shadow-xs">
                      {product.badge}
                    </span>
                  )}
                  <div className="absolute inset-x-4 bottom-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <span className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-white/95 text-[#2F191E] text-xs font-semibold shadow-md">
                      <Eye className="w-3.5 h-3.5 text-[#9D4E5E]" /> Quick View
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3
                        onClick={() => setActiveProduct(product)}
                        className="font-editorial text-2xl font-semibold text-[#2F191E] hover:text-[#9D4E5E] transition-colors cursor-pointer leading-snug"
                      >
                        {product.name}
                      </h3>
                      <span className="text-base font-semibold text-[#9D4E5E] shrink-0">
                        ${product.price}
                      </span>
                    </div>
                    <p className="text-xs text-[#6E4E55] mt-1">{product.subtitle}</p>
                  </div>

                  {/* Swatch Dots + Add Button */}
                  <div className="mt-5 pt-4 border-t border-[#F4E6E9] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5">
                      {product.variants.map((v) => (
                        <span
                          key={v.name}
                          title={v.name}
                          className="w-4 h-4 rounded-full border border-[#EED9DD] shadow-2xs"
                          style={{ backgroundColor: v.hex }}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(product, product.variants[0])}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F8E3E7] hover:bg-[#9D4E5E] text-[#2F191E] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Add to Bag
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* INTERACTIVE 9-PAN PALETTE EXPLORER */}
        <section id="palette" className="py-16 sm:py-24 bg-[#F8E3E7]/50 border-y border-[#EED9DD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-[2rem] overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="/images/products/IMG_1613.jpg"
                  alt="AMA Beauty 9-Shade Rose Palette Close-Up"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9D4E5E]">
                Interactive Shade Guide
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#2F191E] leading-tight">
                Nine Shades of{' '}
                <span className="italic font-normal text-[#9D4E5E]">Effortless Glow</span>
              </h2>
              <p className="text-sm sm:text-base text-[#6E4E55] leading-relaxed">
                Tap any pan below to explore the exact 9 shades inside our signature rose-pink
                palette—crafted for seamless blending from soft daytime warmth to luminous evening
                glam.
              </p>

              {/* 3x3 Interactive Pan Grid */}
              <div className="grid grid-cols-3 gap-3 max-w-md pt-2">
                {PALETTE_SHADES.map((shade) => {
                  const isSelected = activeShade.name === shade.name;
                  return (
                    <button
                      key={shade.name}
                      type="button"
                      onClick={() => setActiveShade(shade)}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-white border-[#9D4E5E] shadow-md scale-[1.03]'
                          : 'bg-white/70 border-[#EED9DD] hover:bg-white'
                      }`}
                    >
                      <div
                        className="w-9 h-9 rounded-full mx-auto mb-2 shadow-inner border border-white/60"
                        style={{ backgroundColor: shade.hex }}
                      />
                      <p className="text-xs font-semibold text-center text-[#2F191E]">
                        {shade.name}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Selected Shade Detail Card */}
              <div className="p-5 rounded-2xl bg-white border border-[#EED9DD] shadow-xs flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-full shrink-0 shadow-md border-2 border-[#F8E3E7]"
                  style={{ backgroundColor: activeShade.hex }}
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-editorial text-2xl font-semibold text-[#2F191E]">
                      {activeShade.name}
                    </h4>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#F8E3E7] text-[#9D4E5E] font-medium">
                      {activeShade.finish}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#6E4E55] mt-1">
                    {activeShade.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* REAL LIP SWATCHES & PACKAGING */}
        <section id="swatches" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9D4E5E]">
                True-to-Skin Pigment
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#2F191E] leading-tight">
                Velvet Matte Lips,{' '}
                <span className="italic font-normal text-[#9D4E5E]">Kind Formula</span>
              </h2>
              <p className="text-sm sm:text-base text-[#6E4E55] leading-relaxed">
                Real swatches in natural daylight. Infused with{' '}
                <strong className="font-semibold text-[#2F191E]">Shea Butter</strong> and{' '}
                <strong className="font-semibold text-[#2F191E]">Vitamin E</strong> for rich,
                non-drying color that moves with you.
              </p>

              <div className="space-y-3">
                {LIP_SHADES.map((lip) => {
                  const selected = activeLipShade.name === lip.name;
                  return (
                    <button
                      key={lip.name}
                      type="button"
                      onClick={() => setActiveLipShade(lip)}
                      className={`w-full flex items-center gap-4 p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        selected
                          ? 'bg-white border-[#9D4E5E] shadow-md'
                          : 'bg-white/60 border-[#EED9DD] hover:bg-white'
                      }`}
                    >
                      <span
                        className="w-10 h-10 rounded-full shrink-0 border-2 border-white shadow-sm"
                        style={{ backgroundColor: lip.hex }}
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-sm text-[#2F191E]">{lip.name}</p>
                        <p className="text-xs text-[#6E4E55] mt-0.5">{lip.description}</p>
                      </div>
                      {selected && <Check className="w-4 h-4 text-[#9D4E5E]" />}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handleAddToCart(PRODUCTS[1], activeLipShade)}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#9D4E5E] hover:bg-[#7F3A48] text-white font-medium text-sm transition-colors shadow-md cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                Add {activeLipShade.name} to Bag — $22
              </button>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4 order-1 lg:order-2">
              <div className="rounded-3xl overflow-hidden shadow-lg border-2 border-white">
                <img
                  src="/images/products/IMG_1503.jpg"
                  alt="AMA Beauty Lipstick Swatches"
                  className="w-full h-full object-cover aspect-[3/4]"
                />
              </div>
              <div className="rounded-3xl overflow-hidden shadow-lg border-2 border-white mt-8">
                <img
                  src="/images/products/IMG_1550.jpg"
                  alt="AMA Beauty Lipstick Packaging"
                  className="w-full h-full object-cover aspect-[3/4]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* BRAND STORY & ONLINE EXPANSION */}
        <section
          id="story"
          className="py-16 sm:py-24 bg-gradient-to-br from-[#F8E3E7] via-[#FDF6F7] to-[#FBE9EC] border-t border-[#EED9DD]"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <img
              src="/images/logo.png"
              alt="AMA Beauty"
              className="h-20 w-auto mx-auto object-contain"
            />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9D4E5E]">
              Beauty, Now Closer to You
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#2F191E] leading-tight">
              Discover your beauty, express your style, and feel confident every day with AMA
              Beauty 💗
            </h2>
            <p className="text-base text-[#6E4E55] max-w-2xl mx-auto leading-relaxed">
              We&apos;re expanding our presence online so you can experience AMA Beauty from
              anywhere—thoughtfully formulated, 100% vegan, and always cruelty-free.
            </p>

            {/* 3 Campaign Pillars from Poster */}
            <div className="pt-6 grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
              {[
                { icon: Globe, label: 'Shop Online' },
                { icon: Sparkles, label: 'Discover More' },
                { icon: Heart, label: 'Be Beautiful' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="py-4 px-5 rounded-2xl bg-white/85 border border-[#EED9DD] flex items-center justify-center gap-2.5 shadow-2xs"
                >
                  <item.icon className="w-4 h-4 text-[#9D4E5E]" />
                  <span className="text-sm font-semibold text-[#2F191E]">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Stay Tuned Newsletter */}
            <div className="pt-8 max-w-md mx-auto">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9D4E5E] mb-3">
                Stay Tuned ♥
              </p>
              {subscribed ? (
                <div className="p-4 rounded-2xl bg-white border border-[#9D4E5E]/30 text-sm text-[#9D4E5E] font-medium">
                  You&apos;re on the list! Watch your inbox for new AMA Beauty drops 💗
                </div>
              ) : (
                <form onSubmit={handleNewsletter} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email for new drops"
                    className="flex-1 px-4 py-3 rounded-full bg-white border border-[#EED9DD] text-sm text-[#2F191E] placeholder:text-[#9D7B82] focus:outline-none focus:border-[#9D4E5E]"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-full bg-[#9D4E5E] hover:bg-[#7F3A48] text-white text-sm font-medium transition-colors shrink-0 cursor-pointer"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#2F191E] text-[#F8E3E7] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <span className="font-editorial text-xl font-semibold tracking-wide text-white">
              AMA BEAUTY
            </span>
            <span className="text-[#C7A5AC]">• Beauty with a purpose</span>
          </div>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366]/15 hover:bg-[#25D366] text-[#25D366] hover:text-white border border-[#25D366]/40 transition-colors font-medium"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp: {WHATSAPP_DISPLAY}
          </a>

          <p className="text-[#C7A5AC] text-center md:text-right">
            © {new Date().getFullYear()} AMA Beauty. All rights reserved. • 100% Vegan &amp; Cruelty-Free 💗
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Chat Button */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-xl hover:scale-105 transition-all text-sm font-semibold"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClear={() => setCart([])}
      />
      </div>
    </div>
  );
}
