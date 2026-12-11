import { useState } from 'react';
import {
  Heart,
  Leaf,
  ShieldCheck,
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
import { PRODUCTS, PALETTE_SHADES, LIP_SHADES, formatOMR } from './data/products';
import { getWhatsAppUrl, WHATSAPP_DISPLAY } from './utils/whatsapp';

const CATEGORIES = ['All', 'Eyes', 'Lips', 'Face', 'Cheeks'];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProduct, setActiveProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [cardVariantIdx, setCardVariantIdx] = useState({});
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

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#FFFCFC] text-[#2F191E]">
      {/* Subtle ReactBits Silk Background (grain = 0) */}
      <div className="fixed inset-0 z-0 opacity-18">
        <Silk speed={3} scale={1.1} color="#F2C8D1" noiseIntensity={0} rotation={0.15} />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

        <main className="flex-1">
          {/* HERO SECTION — Airy Editorial Container */}
          <section className="pt-6 pb-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="relative overflow-hidden rounded-3xl bg-[#F8ECEF]/90 border border-[#F0DFE3] grid lg:grid-cols-12 items-center">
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
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#F8E3E7] text-[#2F191E] border border-[#EED9DD] font-medium text-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#25D366]" />
                      WhatsApp Us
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

              {/* Minimal Values Strip */}
              <div className="mt-6 flex flex-wrap items-center justify-center sm:justify-between gap-4 px-4 py-3 text-xs font-medium text-[#6E4E55]">
                <span className="inline-flex items-center gap-2">
                  <Leaf className="w-4 h-4 text-[#9D4E5E]" /> 100% Vegan
                </span>
                <span className="inline-flex items-center gap-2">
                  <Heart className="w-4 h-4 text-[#9D4E5E]" /> Cruelty-Free
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#9D4E5E]" /> Shea Butter &amp; Vitamin E
                </span>
                <span className="hidden md:inline-flex items-center gap-2">
                  Discover your beauty, feel confident every day 💗
                </span>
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
                    className="group bg-white/95 rounded-2xl border overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col"
                    style={{ borderColor: `${activeVariant.hex}35` }}
                  >
                    <div
                      onClick={() => setActiveProduct(product)}
                      className="relative aspect-[4/4.5] overflow-hidden bg-[#FDF6F7] cursor-pointer"
                    >
                      <img
                        src={cardImage}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {product.badge && (
                        <span
                          className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[11px] font-medium text-white transition-colors"
                          style={{ backgroundColor: activeVariant.hex }}
                        >
                          {product.badge}
                        </span>
                      )}
                      <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-full bg-white/95 text-[#2F191E] text-xs font-medium shadow-xs">
                          <Eye className="w-3.5 h-3.5" style={{ color: activeVariant.hex }} /> Quick View
                        </span>
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3
                            onClick={() => setActiveProduct(product)}
                            className="font-editorial text-xl font-semibold text-[#2F191E] hover:opacity-80 transition-colors cursor-pointer"
                          >
                            {product.name}
                          </h3>
                          <span
                            className="text-sm font-semibold shrink-0 transition-colors"
                            style={{ color: activeVariant.hex }}
                          >
                            {formatOMR(product.price)}
                          </span>
                        </div>
                        <p className="text-xs text-[#6E4E55] mt-0.5">{product.subtitle}</p>
                        <p
                          className="text-[11px] font-medium mt-1.5 transition-colors"
                          style={{ color: activeVariant.hex }}
                        >
                          Shade: {activeVariant.name}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#F6ECEE] flex items-center justify-between gap-3">
                        {/* Clickable Color Swatches */}
                        <div className="flex items-center gap-2">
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
                                className={`w-5 h-5 rounded-full transition-transform cursor-pointer ${
                                  selected ? 'scale-115 ring-2 ring-offset-1' : 'opacity-80 hover:opacity-100'
                                }`}
                                style={{
                                  backgroundColor: v.hex,
                                  ringColor: selected ? v.hex : undefined,
                                }}
                                aria-label={`Select shade ${v.name}`}
                              />
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAddToCart(product, activeVariant)}
                          style={{ backgroundColor: activeVariant.hex }}
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full hover:opacity-90 text-white text-xs font-medium transition-all cursor-pointer shadow-2xs"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Add
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* 9-PAN PALETTE & LIP SWATCHES — Polished Editorial Rows */}
          <section id="palette" className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {/* 9-Pan Palette Row */}
            <div
              className="rounded-3xl bg-white/95 border p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center transition-colors duration-300"
              style={{ borderColor: `${activeShade.hex}45` }}
            >
              <div className="lg:col-span-5">
                <div
                  className="rounded-2xl overflow-hidden border-2 transition-colors duration-300 aspect-square bg-[#FDF6F7]"
                  style={{ borderColor: `${activeShade.hex}40` }}
                >
                  <img
                    src="/images/products/IMG_1613.jpg"
                    alt="9-Shade Rose Palette"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                    style={{ color: activeShade.hex }}
                  >
                    9-Pan Shade Guide • {formatOMR(PRODUCTS[0].price)}
                  </p>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2F191E] mt-1">
                    Nine Shades of Glow
                  </h3>
                  <p className="text-sm text-[#6E4E55] mt-1">
                    Tap any shade below — the preview and accents transform to match its exact color.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {PALETTE_SHADES.map((shade) => {
                    const isSelected = activeShade.name === shade.name;
                    return (
                      <button
                        key={shade.name}
                        type="button"
                        onClick={() => setActiveShade(shade)}
                        style={
                          isSelected
                            ? {
                                backgroundColor: shade.hex,
                                borderColor: shade.hex,
                                color: '#FFFFFF',
                              }
                            : undefined
                        }
                        className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'shadow-sm scale-[1.02]'
                            : 'bg-white border-[#F0DFE3] text-[#2F191E] hover:border-[#D9B6BE]'
                        }`}
                      >
                        <span
                          className="w-5 h-5 rounded-full shrink-0 border border-white/70 shadow-2xs"
                          style={{ backgroundColor: shade.hex }}
                        />
                        <span className="text-xs font-medium truncate">{shade.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Color-reactive Selected Shade Card */}
                <div
                  className="p-4 rounded-2xl border flex items-center justify-between gap-4 flex-wrap transition-colors duration-300"
                  style={{
                    backgroundColor: `${activeShade.hex}18`,
                    borderColor: `${activeShade.hex}55`,
                  }}
                >
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <span
                      className="w-11 h-11 rounded-full shrink-0 border-2 border-white shadow-sm transition-colors"
                      style={{ backgroundColor: activeShade.hex }}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-editorial text-xl font-semibold text-[#2F191E]">
                          {activeShade.name}
                        </span>
                        <span
                          className="text-[11px] px-2.5 py-0.5 rounded-full text-white font-medium transition-colors"
                          style={{ backgroundColor: activeShade.hex }}
                        >
                          {activeShade.finish}
                        </span>
                      </div>
                      <p className="text-xs text-[#6E4E55] mt-0.5">{activeShade.description}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleAddToCart(PRODUCTS[0], {
                        name: `${activeShade.name} (${activeShade.finish})`,
                        hex: activeShade.hex,
                        image: PRODUCTS[0].image,
                      })
                    }
                    style={{ backgroundColor: activeShade.hex }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full hover:opacity-90 text-white text-xs font-medium transition-all cursor-pointer shrink-0 shadow-xs"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Add Palette — {formatOMR(PRODUCTS[0].price)}
                  </button>
                </div>
              </div>
            </div>

            {/* Lip Swatches Row — uses IMG_3739.PNG */}
            <div
              id="swatches"
              className="rounded-3xl bg-white/95 border p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center transition-colors duration-300"
              style={{ borderColor: `${activeLipShade.hex}45` }}
            >
              <div className="lg:col-span-7 space-y-5 order-2 lg:order-1">
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                    style={{ color: activeLipShade.hex }}
                  >
                    True-to-Skin Lip Swatches
                  </p>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2F191E] mt-1">
                    Lip Gloss &amp; Lip Liner
                  </h3>
                  <p className="text-sm text-[#6E4E55] mt-1">
                    Enriched with Shea Butter &amp; Vitamin E. Choose your shade below.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-2.5">
                  {LIP_SHADES.map((lip) => {
                    const selected = activeLipShade.name === lip.name;
                    return (
                      <button
                        key={lip.name}
                        type="button"
                        onClick={() => setActiveLipShade(lip)}
                        style={
                          selected
                            ? {
                                backgroundColor: `${lip.hex}18`,
                                borderColor: lip.hex,
                              }
                            : undefined
                        }
                        className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          selected
                            ? 'shadow-2xs'
                            : 'bg-white border-[#F0DFE3] hover:border-[#D9B6BE]'
                        }`}
                      >
                        <span
                          className="w-7 h-7 rounded-full shrink-0 border border-white shadow-2xs"
                          style={{ backgroundColor: lip.hex }}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-[#2F191E]">{lip.name}</p>
                          <p className="text-[11px] text-[#6E4E55] truncate">{lip.description}</p>
                        </div>
                        {selected && (
                          <Check className="w-4 h-4 shrink-0" style={{ color: lip.hex }} />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => handleAddToCart(PRODUCTS[1], activeLipShade)}
                    style={{ backgroundColor: activeLipShade.hex }}
                    className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full hover:opacity-90 text-white text-xs font-medium transition-all cursor-pointer shadow-sm"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Add {activeLipShade.name} Lip Gloss — {formatOMR(PRODUCTS[1].price)}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddToCart(PRODUCTS[3], activeLipShade)}
                    style={{ borderColor: activeLipShade.hex, color: activeLipShade.hex }}
                    className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-white border hover:opacity-80 text-xs font-semibold transition-all cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Add {activeLipShade.name} Lip Liner — {formatOMR(PRODUCTS[3].price)}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 order-1 lg:order-2">
                <div
                  className="rounded-2xl overflow-hidden border-2 transition-colors duration-300 aspect-square bg-[#FDF6F7]"
                  style={{ borderColor: `${activeLipShade.hex}40` }}
                >
                  <img
                    src="/images/products/IMG_3739.PNG"
                    onError={(e) => {
                      e.currentTarget.src = '/images/products/IMG_1550.jpg';
                    }}
                    alt="AMA Beauty Lip Swatches"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* STORY & NEWSLETTER */}
          <section id="story" className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="rounded-3xl bg-[#F8ECEF]/85 border border-[#F0DFE3] p-8 sm:p-12 space-y-5">
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2F191E] leading-tight">
                Discover your beauty, express your style, and feel confident every day with AMA
                Beauty 💗
              </h2>
              <p className="text-sm text-[#6E4E55] max-w-xl mx-auto">
                Join our list for new shade drops, or message us anytime on WhatsApp for shade
                recommendations and orders.
              </p>

              <div className="pt-2 max-w-md mx-auto">
                {subscribed ? (
                  <div className="p-3.5 rounded-2xl bg-white text-sm text-[#9D4E5E] font-medium">
                    You&apos;re on the list! Watch your inbox for new AMA Beauty drops 💗
                  </div>
                ) : (
                  <form onSubmit={handleNewsletter} className="flex gap-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="flex-1 px-4 py-2.5 rounded-full bg-white border border-[#EED9DD] text-sm text-[#2F191E] placeholder:text-[#9D7B82] focus:outline-none focus:border-[#9D4E5E]"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-full bg-[#9D4E5E] hover:bg-[#7F3A48] text-white text-sm font-medium transition-colors shrink-0 cursor-pointer"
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
        <footer className="bg-[#2F191E] text-[#F8E3E7] py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-editorial text-lg font-semibold tracking-wide text-white">
                AMA BEAUTY
              </span>
              <span className="text-[#C7A5AC]">• Beauty with a purpose</span>
            </div>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#25D366]/15 hover:bg-[#25D366] text-[#25D366] hover:text-white border border-[#25D366]/40 transition-colors font-medium"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp: {WHATSAPP_DISPLAY}
            </a>

            <p className="text-[#C7A5AC] text-center md:text-right">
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
