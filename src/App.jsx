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
  Phone,
  MapPin,
  Clock,
  Send,
} from 'lucide-react';
import Navbar from './components/Navbar';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import Silk from './components/Silk';
import { PRODUCTS, formatOMR } from './data/products';
import { getWhatsAppUrl, WHATSAPP_DISPLAY } from './utils/whatsapp';

const CATEGORIES = ['All', 'Eyes', 'Lips', 'Face', 'Cheeks'];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProduct, setActiveProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [cardVariantIdx, setCardVariantIdx] = useState({});
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', phone: '', message: '' });
  const [contactSent, setContactSent] = useState(false);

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
                            {product.priceLabel || formatOMR(product.price)}
                          </span>
                        </div>
                        <p className="text-xs text-[#6E4E55] mt-0.5">{product.subtitle}</p>
                        {product.variants.length > 1 && (
                          <p
                            className="text-[11px] font-medium mt-1.5 transition-colors"
                            style={{ color: activeVariant.hex }}
                          >
                            Shade: {activeVariant.name}
                          </p>
                        )}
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
                                  selected
                                    ? 'scale-115 ring-2 ring-offset-1'
                                    : 'opacity-80 hover:opacity-100'
                                }`}
                                style={{
                                  backgroundColor: v.hex,
                                  ringColor: selected ? v.hex : undefined,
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
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full hover:opacity-90 text-white text-xs font-medium transition-all cursor-pointer shadow-2xs"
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
                  className="rounded-2xl bg-white/90 border border-[#F0DFE3] p-6 flex items-start gap-4"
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

          {/* STORY & NEWSLETTER */}
          <section id="story" className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="rounded-3xl bg-[#F8ECEF]/85 border border-[#F0DFE3] p-8 sm:p-12 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9D4E5E]">
                <ShieldCheck className="w-4 h-4" />
                Our Promise
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2F191E] leading-tight">
                Discover your beauty, express your style, and feel confident every day with AMA
                Beauty 💗
              </h2>
              <p className="text-sm text-[#6E4E55] max-w-xl mx-auto">
                Join our list for new shade drops, or message us anytime on WhatsApp for product
                details and quick orders.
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

          {/* CONTACT SECTION */}
          <section id="contact" className="pb-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-white/95 border border-[#F0DFE3] p-8 sm:p-10 grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9D4E5E]">
                  Get in Touch
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2F191E]">
                  Contact AMA Beauty
                </h2>
                <p className="text-sm text-[#6E4E55] leading-relaxed">
                  Have a question about our shades or your order? Reach out anytime—we&apos;re happy
                  to help.
                </p>

                <div className="pt-2 space-y-3 text-sm text-[#2F191E]">
                  <div className="flex items-center gap-3">
                    <span className="p-2 rounded-full bg-[#F8E3E7] text-[#9D4E5E]">
                      <Phone className="w-4 h-4" />
                    </span>
                    <a
                      href={`tel:+96892263319`}
                      className="font-medium hover:text-[#9D4E5E] transition-colors"
                    >
                      {WHATSAPP_DISPLAY}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="p-2 rounded-full bg-[#F8E3E7] text-[#9D4E5E]">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <span className="text-[#6E4E55]">Sultanate of Oman</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="p-2 rounded-full bg-[#F8E3E7] text-[#9D4E5E]">
                      <Clock className="w-4 h-4" />
                    </span>
                    <span className="text-[#6E4E55]">Daily • 9:00 AM – 9:00 PM</span>
                  </div>
                </div>
              </div>

              <div className="md:col-span-7">
                {contactSent ? (
                  <div className="p-6 rounded-2xl bg-[#FDF6F7] border border-[#EED9DD] text-center space-y-2">
                    <p className="font-editorial text-2xl font-semibold text-[#2F191E]">
                      Message Sent! 💗
                    </p>
                    <p className="text-xs text-[#6E4E55]">
                      Thank you for reaching out to AMA Beauty. We&apos;ll get back to you soon!
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setContactSent(false);
                        setContactForm({ name: '', phone: '', message: '' });
                      }}
                      className="mt-2 px-4 py-1.5 rounded-full bg-[#9D4E5E] text-white text-xs font-medium cursor-pointer"
                    >
                      Send Another
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setContactSent(true);
                    }}
                    className="space-y-3"
                  >
                    <div className="grid sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FDF6F7] border border-[#EED9DD] text-sm text-[#2F191E] placeholder:text-[#9D7B82] focus:outline-none focus:border-[#9D4E5E]"
                      />
                      <input
                        type="tel"
                        required
                        placeholder="Phone Number"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FDF6F7] border border-[#EED9DD] text-sm text-[#2F191E] placeholder:text-[#9D7B82] focus:outline-none focus:border-[#9D4E5E]"
                      />
                    </div>
                    <textarea
                      required
                      rows={3}
                      placeholder="How can we help you?"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FDF6F7] border border-[#EED9DD] text-sm text-[#2F191E] placeholder:text-[#9D7B82] focus:outline-none focus:border-[#9D4E5E] resize-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#9D4E5E] hover:bg-[#7F3A48] text-white text-sm font-medium transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                )}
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
