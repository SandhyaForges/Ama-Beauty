import { useState } from 'react';
import {
  Heart,
  Leaf,
  ShieldCheck,
  ArrowRight,
  ShoppingBag,
  Eye,
  MessageCircle,
  Sparkles,
  Award,
} from 'lucide-react';
import Navbar from './components/Navbar';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import Silk from './components/Silk';
import { PRODUCTS, formatOMR } from './data/products';
import { getWhatsAppUrl } from './utils/whatsapp';

const CATEGORIES = ['All', 'Eyes', 'Lips', 'Face', 'Cheeks'];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProduct, setActiveProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [cardVariantIdx, setCardVariantIdx] = useState({});

  const filteredProducts =
    selectedCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleAddToCart = (product, variant) => {
    const chosen = variant || product.variants[0];
    const variantName = chosen?.name || 'Standard';
    const variantHex = chosen?.hex || '#9D4E5E';
    const itemImage = chosen?.image || product.image;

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
          image: itemImage,
          variantName,
          variantHex,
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

  return (
    <div className="relative min-h-screen flex flex-col bg-[#FDF6F7]/30 text-[#2F191E]">
      {/* ReactBits Silk WebGL Background (grain = 0) */}
      <div className="fixed inset-0 z-0 opacity-50">
        <Silk speed={3} scale={1.1} color="#F2C4CE" noiseIntensity={0} rotation={0.15} />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

        <main className="flex-1">
          {/* HERO SECTION — Airy Editorial Container */}
          <section className="pt-6 pb-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="relative overflow-hidden rounded-3xl bg-[#F8ECEF]/75 backdrop-blur-md border border-[#F0DFE3] grid lg:grid-cols-12 items-center">
                {/* Left Copy */}
                <div className="lg:col-span-6 p-8 sm:p-12 space-y-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9D4E5E]">
                    Welcome to AMA Beauty
                  </p>

                  <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#2F191E] leading-[1.08] tracking-tight">
                    Beauty With a Purpose
                    <span className="block text-xl sm:text-2xl italic font-normal text-[#9D4E5E] mt-1.5">
                      Confidence with every touch.
                    </span>
                  </h1>

                  <p className="text-sm sm:text-base text-[#6E4E55] leading-relaxed max-w-md">
                    Kind to you and the world around you. Our products are{' '}
                    <strong className="font-medium text-[#2F191E]">vegan</strong>,{' '}
                    <strong className="font-medium text-[#2F191E]">cruelty-free</strong>, and
                    designed to bring out your natural beauty.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href="#shop"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#9D4E5E] hover:bg-[#7F3A48] text-white font-medium text-sm transition-colors"
                    >
                      Shop Collection
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Right Hero Image */}
                <div className="lg:col-span-6 h-full">
                  <img
                    src="/images/hero-launch.jpg"
                    alt="AMA Beauty Collection"
                    className="w-full h-[300px] sm:h-[380px] lg:h-[430px] object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* SHOP COLLECTION */}
          <section id="shop" className="py-10 sm:py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9D4E5E]">
                  The Collection
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2F191E] mt-1">
                  Curated for Natural Radiance
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#9D4E5E] text-white'
                        : 'bg-white/80 text-[#6E4E55] border border-[#EED9DD] hover:border-[#9D4E5E]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => {
                const vIdx = cardVariantIdx[product.id] ?? 0;
                const activeVariant = product.variants[vIdx] || product.variants[0];
                const cardImage = activeVariant?.image || product.image;

                return (
                  <article
                    key={product.id}
                    className="group backdrop-blur-md rounded-3xl border-2 overflow-hidden transition-all duration-300 flex flex-col hover:-translate-y-1"
                    style={{
                      borderColor: activeVariant.hex,
                      background: `linear-gradient(165deg, ${activeVariant.hex}2E 0%, ${activeVariant.hex}52 100%)`,
                      boxShadow: `0 14px 32px -10px ${activeVariant.hex}55`,
                    }}
                  >
                    <div
                      onClick={() => setActiveProduct(product)}
                      className="relative aspect-[4/4.3] m-2.5 mb-0 rounded-2xl overflow-hidden bg-white cursor-pointer border"
                      style={{ borderColor: `${activeVariant.hex}40` }}
                    >
                      <img
                        src={cardImage}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {product.badge && (
                        <span
                          className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide text-white shadow-sm transition-colors"
                          style={{ backgroundColor: activeVariant.hex }}
                        >
                          {product.badge}
                        </span>
                      )}
                      <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-full bg-white/95 text-[#2F191E] text-xs font-semibold shadow-sm">
                          <Eye className="w-3.5 h-3.5" style={{ color: activeVariant.hex }} /> Quick View
                        </span>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                      <div className="rounded-2xl bg-white/85 backdrop-blur-xs p-3.5 border border-white/80 shadow-2xs">
                        <div className="flex items-start justify-between gap-2">
                          <h3
                            onClick={() => setActiveProduct(product)}
                            className="font-editorial text-xl font-semibold text-[#2F191E] hover:opacity-80 transition-colors cursor-pointer"
                          >
                            {product.name}
                          </h3>
                          <span
                            className="text-sm font-bold shrink-0 px-2.5 py-0.5 rounded-full text-white transition-colors"
                            style={{ backgroundColor: activeVariant.hex }}
                          >
                            {product.priceLabel || formatOMR(product.price)}
                          </span>
                        </div>
                        <p className="text-xs text-[#6E4E55] mt-1">{product.subtitle}</p>
                        <p
                          className="text-xs font-semibold mt-1.5 transition-colors"
                          style={{ color: activeVariant.hex }}
                        >
                          Shade: {activeVariant.name}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3 px-1">
                        {/* Clickable Color Swatches */}
                        <div className="flex flex-wrap items-center gap-2">
                          {product.variants.map((v, idx) => {
                            const selected = vIdx === idx;
                            return (
                              <button
                                key={v.name}
                                type="button"
                                title={v.name}
                                onClick={() =>
                                  setCardVariantIdx((prev) => ({ ...prev, [product.id]: idx }))
                                }
                                className={`w-6 h-6 rounded-full transition-all cursor-pointer border-2 border-white ${
                                  selected ? 'scale-115' : 'opacity-85 hover:opacity-100 hover:scale-110'
                                }`}
                                style={{
                                  backgroundColor: v.hex,
                                  boxShadow: selected
                                    ? `0 0 0 2px ${v.hex}, 0 4px 10px ${v.hex}66`
                                    : '0 2px 4px rgba(0,0,0,0.14)',
                                }}
                                aria-label={`Select ${v.name}`}
                              />
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAddToCart(product, activeVariant)}
                          style={{ backgroundColor: activeVariant.hex }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full hover:opacity-90 text-white text-xs font-semibold transition-all cursor-pointer shadow-md shrink-0"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Add to Bag
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* WHY AMA BEAUTY — Clean 3-Card Brand Promise */}
          <section id="why-ama" className="py-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                {
                  icon: Leaf,
                  title: '100% Vegan',
                  desc: 'Crafted with plant-derived pigments and zero animal ingredients.',
                },
                {
                  icon: Heart,
                  title: 'Cruelty-Free',
                  desc: 'Never tested on animals—beauty that stays kind to the world.',
                },
                {
                  icon: Sparkles,
                  title: 'Skin-Loving Care',
                  desc: 'Enriched with Shea Butter and Vitamin E for comfortable, everyday wear.',
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-white/70 backdrop-blur-md border border-[#F0DFE3] p-6 flex items-start gap-4"
                >
                  <div className="p-3 rounded-2xl bg-[#F8E3E7] text-[#9D4E5E] shrink-0">
                    <pillar.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#2F191E]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#6E4E55] mt-1 leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* OUR PROMISE */}
          <section id="story" className="py-12 pb-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="rounded-3xl bg-[#F8ECEF]/70 backdrop-blur-md border border-[#F0DFE3] p-8 sm:p-12 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9D4E5E]">
                <ShieldCheck className="w-4 h-4" />
                Our Promise
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2F191E] leading-tight">
                Discover your beauty, express your style, and feel confident every day with AMA
                Beauty 💗
              </h2>
              <p className="text-sm text-[#6E4E55] max-w-xl mx-auto leading-relaxed">
                Every AMA Beauty formula is thoughtfully crafted to be kind to your skin and kind to
                the world—delivering rich, effortless color with zero compromise.
              </p>

              <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
                {[
                  { icon: Heart, label: 'Cruelty-Free', sub: 'Never tested on animals' },
                  { icon: Award, label: 'Best Quality', sub: 'Rich, blendable pigments' },
                  { icon: Leaf, label: '100% Vegan', sub: 'Clean, plant-derived care' },
                  { icon: Sparkles, label: 'Skin-Loving', sub: 'Shea Butter & Vitamin E' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-3.5 rounded-2xl bg-white/75 backdrop-blur-xs border border-[#EED9DD] space-y-1"
                  >
                    <item.icon className="w-4 h-4 text-[#9D4E5E]" />
                    <p className="text-xs font-semibold text-[#2F191E]">{item.label}</p>
                    <p className="text-[11px] text-[#6E4E55] leading-snug">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="bg-[#2F191E] text-[#F8E3E7] py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-editorial text-lg font-semibold tracking-wide text-white">
                AMA BEAUTY <span className="italic font-normal text-[#F8E3E7]">by Amani</span>
              </span>
              <span className="text-[#C7A5AC]">• Beauty with a purpose</span>
            </div>

            <p className="text-[#C7A5AC] text-center sm:text-right">
              © {new Date().getFullYear()} AMA Beauty. All rights reserved.
            </p>
          </div>
        </footer>

        {/* Floating WhatsApp Chat Button */}
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-lg hover:scale-105 transition-all text-sm font-semibold"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="hidden sm:inline">WhatsApp</span>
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
