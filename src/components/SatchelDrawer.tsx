import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { TeaProduct } from '../data/teas';

export interface CartItem {
  id: string;
  tea: TeaProduct;
  weight: string;
  price: number;
  quantity: number;
}

interface SatchelDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, weight: string, delta: number) => void;
  onRemoveItem: (id: string, weight: string) => void;
  onClearCart: () => void;
}

export const SatchelDrawer: React.FC<SatchelDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [giftNote, setGiftNote] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  if (!isOpen) return null;

  const rawSubtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountAmount = discountApplied ? Math.round(rawSubtotal * 0.1) : 0;
  const subtotal = rawSubtotal - discountAmount;
  const freeShippingThreshold = 50;
  const progressToFreeShipping = Math.min((rawSubtotal / freeShippingThreshold) * 100, 100);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'HIMALAYA10' || promoCode.trim().toUpperCase() === 'SANGRILA10') {
      setDiscountApplied(true);
    } else {
      alert('Invalid code. Try "HIMALAYA10" for 10% off!');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setOrderComplete(true);
      onClearCart();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#2d2d24]/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#fdfcf8] border-l border-[#5a5a40]/20 shadow-2xl flex flex-col justify-between">
          
          <div className="p-6 border-b border-[#5a5a40]/15 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#c5a059]" />
              <h3 className="font-serif text-2xl text-[#2d2d24] font-medium">Your Satchel</h3>
              <span className="text-xs bg-[#f5f3e9] px-2.5 py-0.5 rounded-full font-semibold text-[#5a5a40]">
                {cartItems.reduce((a, b) => a + b.quantity, 0)} lots
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-[#5a5a40] hover:text-[#2d2d24] hover:bg-[#f5f3e9] rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {rawSubtotal > 0 && (
            <div className="px-6 py-3 bg-[#f5f3e9] border-b border-[#5a5a40]/15">
              <div className="flex items-center justify-between text-xs text-[#5a5a40] mb-1.5 font-medium">
                <span>
                  {rawSubtotal >= freeShippingThreshold
                    ? '🎉 Complimentary High-Altitude Shipping Unlocked!'
                    : `Add $${freeShippingThreshold - rawSubtotal} more for free shipping`}
                </span>
                <span>{Math.round(progressToFreeShipping)}%</span>
              </div>
              <div className="h-1.5 w-full bg-[#5a5a40]/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#c5a059] transition-all duration-500 rounded-full"
                  style={{ width: `${progressToFreeShipping}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {orderComplete ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-[#c5a059]/20 text-[#c5a059] rounded-full flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-3xl text-[#2d2d24] font-medium">Satchel Dispatched</h4>
                <p className="text-xs text-[#5a5a40] leading-relaxed max-w-xs mx-auto">
                  Payment received — your high-altitude tea is on its descent from the Nepali Himalaya. Tracking updates will be dispatched to your email.
                </p>
                <button
                  onClick={() => {
                    setOrderComplete(false);
                    onClose();
                  }}
                  className="px-6 py-2.5 bg-[#5a5a40] text-[#fdfcf8] rounded-full text-xs uppercase tracking-widest"
                >
                  Return to Harvest
                </button>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                <ShoppingBag className="w-12 h-12 text-[#5a5a40]/40 mx-auto" />
                <h4 className="font-serif text-2xl text-[#2d2d24]">Your Satchel is Empty</h4>
                <p className="text-xs text-[#5a5a40] max-w-xs mx-auto">
                  Explore our high-altitude single-origin teas gathered from Ilam, Taplejung, and Dhankuta.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={`${item.id}-${item.weight}`}
                    className="p-4 bg-[#f5f3e9]/60 border border-[#5a5a40]/15 rounded-2xl flex items-center gap-4"
                  >
                    <img
                      src={item.tea.image}
                      alt={item.tea.name}
                      className="w-16 h-16 object-cover rounded-xl border border-[#5a5a40]/15"
                    />

                    <div className="flex-1 min-w-0">
                      <h5 className="font-serif text-lg font-medium text-[#2d2d24] truncate">
                        {item.tea.name}
                      </h5>
                      <span className="text-[10px] uppercase tracking-wider text-[#5a5a40] block">
                        {item.weight} Tin · {item.tea.elevation}
                      </span>
                      <span className="font-serif font-semibold text-[#2d2d24] text-sm">
                        ${item.price}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5 bg-[#fdfcf8] px-2 py-1 rounded-full border border-[#5a5a40]/20">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.weight, -1)}
                          className="p-1 text-[#5a5a40] hover:text-[#2d2d24]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-semibold px-1">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.weight, 1)}
                          className="p-1 text-[#5a5a40] hover:text-[#2d2d24]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id, item.weight)}
                        className="p-1.5 text-rose-700/60 hover:text-rose-700 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}

                <form onSubmit={handleApplyPromo} className="pt-2 flex items-center gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promo Code (e.g. HIMALAYA10)"
                    className="flex-1 px-3.5 py-2 text-xs bg-[#f5f3e9] border border-[#5a5a40]/20 rounded-xl focus:outline-none focus:border-[#c5a059]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#5a5a40] text-white rounded-xl text-xs uppercase tracking-wider font-semibold hover:bg-[#3a3a28]"
                  >
                    Apply
                  </button>
                </form>

                {discountApplied && (
                  <p className="text-[11px] text-emerald-700 font-medium">
                    ✓ 10% Himalayan Harvest Discount Applied (-${discountAmount})
                  </p>
                )}

                <div className="pt-2">
                  <label className="block text-[10px] uppercase tracking-wider text-[#5a5a40] font-bold mb-1">
                    Add Complimentary Gift Satchel Note:
                  </label>
                  <textarea
                    rows={2}
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Inscribe a personalized message for the recipient..."
                    className="w-full p-2.5 text-xs bg-[#f5f3e9] border border-[#5a5a40]/20 rounded-xl focus:outline-none focus:border-[#c5a059]"
                  />
                </div>
              </div>
            )}

          </div>

          {cartItems.length > 0 && !orderComplete && (
            <div className="p-6 bg-[#f5f3e9] border-t border-[#5a5a40]/15 space-y-4">
              <div className="space-y-1.5 text-xs text-[#2d2d24]">
                <div className="flex justify-between text-[#5a5a40]">
                  <span>Subtotal</span>
                  <span>${rawSubtotal}</span>
                </div>

                {discountApplied && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount (10%)</span>
                    <span>-${discountAmount}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#5a5a40]">
                  <span>High-Altitude Cold-Chain Freight</span>
                  <span>{rawSubtotal >= freeShippingThreshold ? 'FREE' : '$8'}</span>
                </div>

                <div className="flex justify-between font-serif text-xl font-semibold pt-2 border-t border-[#5a5a40]/15 text-[#2d2d24]">
                  <span>Total</span>
                  <span>${subtotal + (rawSubtotal >= freeShippingThreshold ? 0 : 8)}</span>
                </div>
              </div>

              <form onSubmit={handleCheckoutSubmit}>
                <button
                  type="submit"
                  disabled={isCheckingOut}
                  className="w-full py-3.5 bg-[#5a5a40] text-[#fdfcf8] rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#3a3a28] transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
                >
                  {isCheckingOut ? (
                    <span>Dispatching Satchel...</span>
                  ) : (
                    <>
                      <span>Proceed to Direct Dispatch</span>
                      <ArrowRight className="w-4 h-4 text-[#c5a059]" />
                    </>
                  )}
                </button>
              </form>

              <div className="flex items-center justify-center gap-2 text-[10px] text-[#5a5a40] uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Encrypted Direct Estate Dispatch</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
