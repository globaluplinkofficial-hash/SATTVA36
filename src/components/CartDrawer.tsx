import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X, ArrowRight, Check, Droplets, Truck } from 'lucide-react';
import { TeaProduct } from '../data/teas';

export interface CartItem {
  tea: TeaProduct;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (teaId: string, delta: number) => void;
  onRemoveItem: (teaId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onClearCart,
}) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [dispatchId, setDispatchId] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.tea.price * item.quantity, 0);
  const freeShippingThreshold = 75;
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      const generatedId = 'HIM-' + Math.floor(100000 + Math.random() * 900000);
      setDispatchId(generatedId);
      setIsCheckingOut(false);
      setOrderComplete(true);
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end bg-[#2d2d24]/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0"
          onClick={onClose}
        />

        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 250 }}
          className="relative w-full max-w-md bg-[#fdfcf8] h-full shadow-2xl p-6 sm:p-8 flex flex-col justify-between border-l border-[#5a5a40]/20 z-10"
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#5a5a40]/15 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#5a5a40]" />
                <h3 className="font-serif text-2xl font-normal text-[#2d2d24]">Your Satchel</h3>
              </div>
              <button onClick={onClose} className="p-2 text-[#5a5a40] hover:text-[#2d2d24]">
                <X className="w-5 h-5" />
              </button>
            </div>

            {items.length > 0 && !orderComplete && (
              <div className="bg-[#f5f3e9] p-4 rounded-2xl border border-[#5a5a40]/10 mb-6">
                <div className="flex justify-between items-center text-[10px] uppercase tracking-wider text-[#5a5a40] font-semibold mb-1.5">
                  <span className="flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#c5a059]" />
                    {subtotal >= freeShippingThreshold
                      ? 'Complimentary Alpine Shipping Unlocked!'
                      : `Add $${freeShippingThreshold - subtotal} for Free Shipping`}
                  </span>
                  <span>{Math.round(freeShippingProgress)}%</span>
                </div>
                <div className="w-full bg-[#5a5a40]/15 h-1.5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${freeShippingProgress}%` }}
                    className="bg-[#c5a059] h-full rounded-full"
                  />
                </div>
              </div>
            )}

            {orderComplete ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#c5a059]/20 text-[#c5a059] border border-[#c5a059] flex items-center justify-center mx-auto mb-2">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-3xl text-[#2d2d24]">Satchel Dispatched</h4>
                <div className="inline-block px-3 py-1 rounded-full bg-[#f5f3e9] text-xs font-mono text-[#5a5a40] border border-[#5a5a40]/20">
                  Tracking ID: {dispatchId}
                </div>
                <p className="text-xs text-[#2d2d24]/75 leading-relaxed max-w-xs mx-auto">
                  Your teas are being prepared with cold-chain mountain protection at our Nepal hub.
                </p>
                <button
                  onClick={() => {
                    onClearCart();
                    setOrderComplete(false);
                    onClose();
                  }}
                  className="mt-6 w-full py-3.5 rounded-full bg-[#5a5a40] text-[#fdfcf8] text-xs uppercase tracking-widest font-semibold hover:bg-[#3a3a28]"
                >
                  Return to Exploration
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="text-center py-16">
                <Droplets className="w-12 h-12 text-[#c5a059] mx-auto mb-4 opacity-50" />
                <p className="font-serif text-2xl text-[#5a5a40]">Your satchel is empty.</p>
                <p className="text-xs text-[#2d2d24]/60 mt-2">
                  Explore our single-origin harvests from the Himalayan ridges.
                </p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[48vh] overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={item.tea.id}
                    className="flex items-center justify-between p-4 bg-[#f5f3e9] rounded-2xl border border-[#5a5a40]/10"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.tea.image}
                        alt={item.tea.name}
                        className="w-14 h-14 object-cover rounded-xl border border-[#5a5a40]/15"
                      />
                      <div>
                        <h4 className="font-serif text-lg font-medium text-[#2d2d24]">
                          {item.tea.name}
                        </h4>
                        <p className="text-[10px] text-[#5a5a40]">
                          ${item.tea.price} • {item.tea.weight}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateQuantity(item.tea.id, -1)}
                        className="w-7 h-7 rounded-full bg-[#fdfcf8] border border-[#5a5a40]/20 flex items-center justify-center text-xs font-bold hover:bg-[#5a5a40] hover:text-white"
                      >
                        -
                      </button>
                      <span className="text-xs font-semibold w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.tea.id, 1)}
                        className="w-7 h-7 rounded-full bg-[#fdfcf8] border border-[#5a5a40]/20 flex items-center justify-center text-xs font-bold hover:bg-[#5a5a40] hover:text-white"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {items.length > 0 && !orderComplete && (
            <div className="border-t border-[#5a5a40]/15 pt-6 mt-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-wider text-[#5a5a40]">Subtotal</span>
                <span className="font-serif text-3xl font-medium text-[#2d2d24]">${subtotal}</span>
              </div>

              <button
                disabled={isCheckingOut}
                onClick={handleCheckout}
                className="w-full py-4 rounded-full bg-[#5a5a40] text-[#fdfcf8] text-xs uppercase tracking-widest font-semibold hover:bg-[#3a3a28] transition-all shadow-md flex items-center justify-center gap-2"
              >
                {isCheckingOut ? (
                  <span className="animate-pulse">Preparing Dispatch...</span>
                ) : (
                  <>
                    <span>Dispatch Satchel Order</span>
                    <ArrowRight className="w-4 h-4 text-[#c5a059]" />
                  </>
                )}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
