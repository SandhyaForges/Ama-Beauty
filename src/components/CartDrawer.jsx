import {
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  ArrowLeft,
  ArrowRight,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import { useState } from 'react';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { formatOMR } from '../data/products';

export default function CartDrawer({ isOpen, onClose, items, onUpdateQty, onRemove, onClear }) {
  const [step, setStep] = useState('cart'); // 'cart' | 'address' | 'sent'
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    notes: '',
  });
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleClose = () => {
    setStep('cart');
    setError('');
    onClose();
  };

  const handleConfirmOrder = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim() || !form.city.trim() || !form.pincode.trim()) {
      setError('Please fill in all required delivery details.');
      return;
    }
    setError('');

    const itemLines = items
      .map(
        (i, idx) =>
          `${idx + 1}. ${i.name} (${i.variantName}) × ${i.qty} = ${formatOMR(i.price * i.qty)}`
      )
      .join('\n');

    const message = [
      '💗 *New AMA Beauty Order*',
      '',
      '*Order Items:*',
      itemLines,
      '',
      `*Total Amount:* ${formatOMR(subtotal)}`,
      '',
      '*Delivery Details:*',
      `• Name: ${form.name.trim()}`,
      `• Phone: ${form.phone.trim()}`,
      `• Address: ${form.address.trim()}`,
      `• City: ${form.city.trim()}`,
      `• Pincode: ${form.pincode.trim()}`,
      form.notes.trim() ? `• Notes: ${form.notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
    setStep('sent');
    onClear();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2F191E]/40 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md bg-[#FDF6F7] h-full shadow-2xl border-l border-[#EED9DD] flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[#EED9DD] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {step === 'address' && (
              <button
                type="button"
                onClick={() => {
                  setStep('cart');
                  setError('');
                }}
                className="p-1.5 rounded-full hover:bg-[#F8E3E7] text-[#2F191E] transition-colors cursor-pointer"
                aria-label="Back to bag"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#2F191E]">
                {step === 'address' ? 'Delivery Address' : 'Your Beauty Bag'}
              </h2>
              <p className="text-xs text-[#6E4E55]">
                {step === 'address'
                  ? 'Fill in your details to confirm via WhatsApp'
                  : '100% Vegan & Cruelty-Free'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="p-2 rounded-full hover:bg-[#F8E3E7] text-[#2F191E] transition-colors cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 'sent' ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <CheckCircle2 className="w-14 h-14 text-[#25D366] mb-4" />
              <h3 className="font-editorial text-3xl font-semibold text-[#2F191E]">
                Order Ready on WhatsApp! 💗
              </h3>
              <p className="text-sm text-[#6E4E55] mt-2 leading-relaxed">
                WhatsApp has been opened with your selected products and delivery address. Simply
                hit send to complete your order with AMA Beauty.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 px-6 py-3 rounded-full bg-[#9D4E5E] text-white text-sm font-medium hover:bg-[#7F3A48] transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <p className="font-editorial text-2xl text-[#2F191E]">Your bag is currently empty</p>
              <p className="text-sm text-[#6E4E55] mt-2">
                Add our Eyeshadow Palette, Lip Gloss, Highlighter, Lip Liner, or Blush to get
                started.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 px-6 py-2.5 rounded-full bg-[#9D4E5E] text-white text-sm font-medium hover:bg-[#7F3A48] transition-colors cursor-pointer"
              >
                Shop Collection
              </button>
            </div>
          ) : step === 'cart' ? (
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
                      <div className="flex items-center gap-1.5 mt-1">
                        {item.variantHex && (
                          <span
                            className="w-3 h-3 rounded-full border border-[#EED9DD] shrink-0"
                            style={{ backgroundColor: item.variantHex }}
                          />
                        )}
                        <p className="text-xs text-[#6E4E55] truncate">{item.variantName}</p>
                      </div>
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
                        {formatOMR(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form id="whatsapp-order-form" onSubmit={handleConfirmOrder} className="space-y-4">
              {/* Order Summary Box */}
              <div className="p-4 rounded-2xl bg-white border border-[#EED9DD] space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9D4E5E]">
                  Order Summary ({items.reduce((s, i) => s + i.qty, 0)} items)
                </p>
                <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div
                      key={`${item.id}-${item.variantName}`}
                      className="flex items-center justify-between text-xs text-[#2F191E]"
                    >
                      <span className="truncate pr-2">
                        {item.qty}× {item.name} ({item.variantName})
                      </span>
                      <span className="font-semibold shrink-0">
                        {formatOMR(item.price * item.qty)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-[#F4E6E9] flex items-center justify-between text-sm font-semibold">
                  <span>Total</span>
                  <span className="text-[#9D4E5E]">{formatOMR(subtotal)}</span>
                </div>
              </div>

              {/* Address Fields */}
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2F191E]">
                  <MapPin className="w-3.5 h-3.5 text-[#9D4E5E]" />
                  <span>Shipping Information</span>
                </div>

                {error && (
                  <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                    {error}
                  </p>
                )}

                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#EED9DD] text-sm text-[#2F191E] placeholder:text-[#9D7B82] focus:outline-none focus:border-[#9D4E5E]"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone / WhatsApp Number *"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#EED9DD] text-sm text-[#2F191E] placeholder:text-[#9D7B82] focus:outline-none focus:border-[#9D4E5E]"
                />
                <textarea
                  required
                  rows={2}
                  placeholder="House / Street Address / Area *"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#EED9DD] text-sm text-[#2F191E] placeholder:text-[#9D7B82] focus:outline-none focus:border-[#9D4E5E] resize-none"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="City / Wilayat *"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#EED9DD] text-sm text-[#2F191E] placeholder:text-[#9D7B82] focus:outline-none focus:border-[#9D4E5E]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Pincode / Postal *"
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#EED9DD] text-sm text-[#2F191E] placeholder:text-[#9D7B82] focus:outline-none focus:border-[#9D4E5E]"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Delivery Notes (optional)"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#EED9DD] text-sm text-[#2F191E] placeholder:text-[#9D7B82] focus:outline-none focus:border-[#9D4E5E]"
                />
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        {step !== 'sent' && items.length > 0 && (
          <div className="p-6 border-t border-[#EED9DD] bg-white space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6E4E55]">Total</span>
              <span className="text-lg font-semibold text-[#9D4E5E]">{formatOMR(subtotal)}</span>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('address')}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#9D4E5E] hover:bg-[#7F3A48] text-white font-medium text-sm transition-colors shadow-md cursor-pointer"
              >
                Continue to Place Order
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                form="whatsapp-order-form"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-medium text-sm transition-colors shadow-md cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                Confirm Order on WhatsApp • {formatOMR(subtotal)}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
