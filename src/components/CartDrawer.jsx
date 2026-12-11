import { X, Plus, Minus, Trash2, Sparkles, CheckCircle2, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function CartDrawer({ isOpen, onClose, items, onUpdateQty, onRemove, onClear }) {
  const [checkedOut, setCheckedOut] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const freeShippingThreshold = 45;
  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClear();
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#2F191E]/40 backdrop-blur-xs" onClick={onClose}>
      <div
        className="w-full max-w-md bg-[#FDF6F7] h-full shadow-2xl border-l border-[#EED9DD] flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[#EED9DD] flex items-center justify-between">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#2F191E]">Your Beauty Bag</h2>
            <p className="text-xs text-[#6E4E55]">100% Vegan &amp; Cruelty-Free</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setCheckedOut(false);
              onClose();
            }}
            className="p-2 rounded-full hover:bg-[#F8E3E7] text-[#2F191E] transition-colors cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {!checkedOut && items.length > 0 && (
          <div className="px-6 py-3 bg-[#F8E3E7]/60 border-b border-[#EED9DD]">
            <p className="text-xs text-[#2F191E] font-medium mb-1.5">
              {remaining === 0 ? (
                <span className="inline-flex items-center gap-1 text-[#9D4E5E]">
                  <Sparkles className="w-3.5 h-3.5" /> You unlocked complimentary shipping!
                </span>
              ) : (
                <>Add ${remaining.toFixed(0)} more for complimentary shipping</>
              )}
            </p>
            <div className="w-full h-1.5 rounded-full bg-white overflow-hidden">
              <div
                className="h-full bg-[#9D4E5E] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {checkedOut ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <CheckCircle2 className="w-14 h-14 text-[#9D4E5E] mb-4" />
              <h3 className="font-editorial text-3xl font-semibold text-[#2F191E]">
                Thank You, Gorgeous! 💗
              </h3>
              <p className="text-sm text-[#6E4E55] mt-2 leading-relaxed">
                Your AMA Beauty order request has been received. Get ready to feel confident every day!
              </p>
              <button
                type="button"
                onClick={() => {
                  setCheckedOut(false);
                  onClose();
                }}
                className="mt-6 px-6 py-3 rounded-full bg-[#9D4E5E] text-white text-sm font-medium hover:bg-[#7F3A48] transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <p className="font-editorial text-2xl text-[#2F191E]">Your bag is currently empty</p>
              <p className="text-sm text-[#6E4E55] mt-2">
                Explore our vegan palettes, velvety blushes, and nourishing matte lipsticks.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-6 py-2.5 rounded-full bg-[#9D4E5E] text-white text-sm font-medium hover:bg-[#7F3A48] transition-colors cursor-pointer"
              >
                Shop Collection
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.variantName}`}
                  className="flex gap-4 p-3 rounded-2xl bg-white border border-[#EED9DD]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-24 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-medium text-sm text-[#2F191E] truncate">{item.name}</h4>
                        <button
                          type="button"
                          onClick={() => onRemove(item.id, item.variantName)}
                          className="text-[#6E4E55] hover:text-[#9D4E5E] cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#6E4E55] mt-0.5">{item.variantName}</p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#EED9DD] px-2 py-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.variantName, -1)}
                          className="p-1 text-[#6E4E55] hover:text-[#9D4E5E] cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-semibold w-4 text-center">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.variantName, 1)}
                          className="p-1 text-[#6E4E55] hover:text-[#9D4E5E] cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#9D4E5E]">
                        ${(item.price * item.qty).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {!checkedOut && items.length > 0 && (
          <div className="p-6 border-t border-[#EED9DD] bg-white space-y-2.5">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-[#6E4E55]">Subtotal</span>
              <span className="text-lg font-semibold text-[#2F191E]">${subtotal.toFixed(2)}</span>
            </div>
            <a
              href={getWhatsAppUrl(
                `Hi AMA Beauty! 💗 I'd like to place an order:\n${items
                  .map((i) => `• ${i.qty}x ${i.name} (${i.variantName}) - $${(i.price * i.qty).toFixed(2)}`)
                  .join('\n')}\nTotal: $${subtotal.toFixed(2)}`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-medium text-sm transition-colors shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              Order via WhatsApp • ${subtotal.toFixed(2)}
            </a>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3 rounded-full bg-[#9D4E5E] hover:bg-[#7F3A48] text-white font-medium text-sm transition-colors cursor-pointer"
            >
              Complete Order Request
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
