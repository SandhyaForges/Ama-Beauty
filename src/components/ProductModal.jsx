import { X, Check, ShoppingBag, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { formatOMR } from '../data/products';

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setSelectedVariant(0);
    setActiveImage(0);
  }, [product]);

  if (!product) return null;

  const variant = product.variants[selectedVariant] || product.variants[0];
  const displayImage =
    variant?.image || product.gallery[activeImage] || product.image;

  const handleSelectVariant = (idx) => {
    setSelectedVariant(idx);
    const chosen = product.variants[idx];
    if (chosen?.image) {
      const galleryIdx = product.gallery.indexOf(chosen.image);
      if (galleryIdx >= 0) setActiveImage(galleryIdx);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2F191E]/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FDF6F7] rounded-3xl shadow-2xl border border-[#EED9DD] overflow-hidden grid md:grid-cols-2 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 hover:bg-[#9D4E5E] text-[#2F191E] hover:text-white transition-colors shadow-sm cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Image Gallery */}
        <div
          className="p-6 flex flex-col justify-between gap-4 transition-colors duration-300"
          style={{ backgroundColor: `${variant.hex}18` }}
        >
          <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-white shadow-sm">
            <img
              src={product.gallery[activeImage] || displayImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.gallery.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {product.gallery.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                    activeImage === idx
                      ? 'scale-105'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                  style={activeImage === idx ? { borderColor: variant.hex } : undefined}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Details */}
        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className="text-xs font-semibold uppercase tracking-widest transition-colors"
                style={{ color: variant.hex }}
              >
                {product.category}
              </span>
              {product.badge && (
                <span
                  className="text-[11px] px-2.5 py-0.5 rounded-full font-medium text-white transition-colors"
                  style={{ backgroundColor: variant.hex }}
                >
                  {product.badge}
                </span>
              )}
            </div>

            <h3 className="font-editorial text-3xl font-semibold text-[#2F191E] leading-tight">
              {product.name}
            </h3>
            <p className="text-sm text-[#6E4E55] mt-1">{product.subtitle}</p>
            <p
              className="text-2xl font-semibold mt-4 transition-colors"
              style={{ color: variant.hex }}
            >
              {product.priceLabel || formatOMR(product.price)}
            </p>

            <p className="text-sm text-[#6E4E55] leading-relaxed mt-4">{product.description}</p>

            {/* Shade / Variant Selector — color-reactive */}
            {product.variants.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2F191E] mb-2.5">
                  Shade:{' '}
                  <span style={{ color: variant.hex }} className="transition-colors">
                    {variant.name}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.variants.map((v, idx) => {
                    const isSelected = selectedVariant === idx;
                    return (
                      <button
                        key={v.name}
                        type="button"
                        onClick={() => handleSelectVariant(idx)}
                        style={
                          isSelected
                            ? { backgroundColor: v.hex, borderColor: v.hex, color: '#FFFFFF' }
                            : undefined
                        }
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition-all cursor-pointer ${
                          isSelected
                            ? 'shadow-sm'
                            : 'border-[#EED9DD] bg-white text-[#2F191E] hover:border-[#9D4E5E]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-white/60 shadow-inner"
                          style={{ backgroundColor: v.hex }}
                        />
                        {v.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Highlights */}
            <ul className="mt-6 space-y-2">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2 text-xs text-[#6E4E55]">
                  <Check className="w-4 h-4 shrink-0" style={{ color: variant.hex }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 pt-5 border-t border-[#EED9DD] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product, variant);
                onClose();
              }}
              style={{ backgroundColor: variant.hex }}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full hover:opacity-90 text-white font-medium text-sm transition-all shadow-md cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Bag — {product.priceLabel || formatOMR(product.price)}
            </button>
            <a
              href={getWhatsAppUrl(
                `Hi AMA Beauty! 💗 I'd like to order "${product.name}" (Shade: ${variant.name}) — ${product.priceLabel || formatOMR(product.price)}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-medium text-sm transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
