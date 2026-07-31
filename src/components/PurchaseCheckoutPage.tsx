import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, ArrowLeft, Truck, CreditCard, ShieldCheck, CheckCircle2, Copy, Printer, Sparkles, MapPin, Tag } from 'lucide-react';
import { CartItem } from './CartDrawer';

interface PurchaseCheckoutPageProps {
  items: CartItem[];
  onBackToStore: () => void;
  onUpdateQuantity: (teaId: string, delta: number) => void;
  onRemoveItem: (teaId: string) => void;
  onClearCart: () => void;
  currency: 'USD' | 'NPR';
}

export const PurchaseCheckoutPage: React.FC<PurchaseCheckoutPageProps> = ({
  items,
  onBackToStore,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  currency,
}) => {
  const currencyRate = currency === 'NPR' ? 135 : 1;
  const currencySymbol = currency === 'NPR' ? 'रू' : '$';

  // Shipping details state
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'esewa' | 'khalti' | 'card' | 'alpine'>('khalti');
  
  // Form fields
  const [fullName, setFullName] = useState('Anil Gurung');
  const [email, setEmail] = useState('anil.gurung@himalaya.np');
  const [address, setAddress] = useState('Thamel Marg, Ward 26');
  const [city, setCity] = useState('Kathmandu');
  const [district, setDistrict] = useState('Kathmandu District');
  const [country, setCountry] = useState('Nepal');
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [appliedPromoMsg, setAppliedPromoMsg] = useState<string | null>(null);

  // Order state
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderInvoice, setOrderInvoice] = useState<any | null>(null);

  // Math
  const subtotalUSD = items.reduce((sum, item) => sum + item.tea.price * item.quantity, 0);
  const discountAmountUSD = (subtotalUSD * discountPercent) / 100;
  const shippingFeeUSD = subtotalUSD > 75 || shippingMethod === 'standard' ? 0 : 15;
  const finalTotalUSD = Math.max(0, subtotalUSD - discountAmountUSD + shippingFeeUSD);

  const subtotal = subtotalUSD * currencyRate;
  const discountAmount = discountAmountUSD * currencyRate;
  const shippingFee = shippingFeeUSD * currencyRate;
  const finalTotal = finalTotalUSD * currencyRate;

  const handleApplyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (code === 'NEPAL2026' || code === 'NEPAL20') {
      setDiscountPercent(20);
      setAppliedPromoMsg('20% Nepali Heritage Discount Applied!');
    } else if (code === 'EVEREST25') {
      setDiscountPercent(25);
      setAppliedPromoMsg('25% Everest Peak Bundle Discount Applied!');
    } else if (code === 'SOLSTICE20') {
      setDiscountPercent(20);
      setAppliedPromoMsg('20% Solstice Reserve Discount Applied!');
    } else if (code === 'FREEALPINE') {
      setDiscountPercent(15);
      setAppliedPromoMsg('15% Off + Express Alpine Shipping Unlocked!');
    } else {
      setAppliedPromoMsg('Invalid promo code. Try "NEPAL2026" or "EVEREST25"');
    }
  };

  const handleCompletePurchase = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const generatedId = 'HIM-8884-' + Math.floor(100000 + Math.random() * 900000);
      const invoiceData = {
        orderId: generatedId,
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        items: [...items],
        fullName,
        email,
        address: `${address}, ${city}, ${district}, ${country}`,
        paymentMethod: paymentMethod.toUpperCase(),
        totalPaid: `${currencySymbol}${finalTotal.toFixed(2)}`,
        dispatchStation: 'Ilam High Altitude Cold-Chain Logistics, Nepal',
        estDelivery: '3 - 5 Alpine Express Business Days'
      };
      setOrderInvoice(invoiceData);
      setIsProcessing(false);
      setOrderConfirmed(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 md:px-12 bg-[#fafaf7] text-[#1a1a18]">
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation Top Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-black/10">
          <button
            onClick={onBackToStore}
            className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#4a4a35] hover:text-[#d4af37] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Storefront</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#d4af37]/15 text-[#d4af37] border border-[#d4af37]/30 text-[10px] font-bold uppercase tracking-widest">
              Secure Checkout · 128-bit Encrypted
            </span>
            <span className="font-serif italic text-xs text-[#4a4a35]">नेपाल खरिद पृष्ठ</span>
          </div>
        </div>

        {orderConfirmed && orderInvoice ? (
          /* Order Confirmation Invoice View */
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-3xl mx-auto liquid-glass rounded-3xl p-8 shadow-2xl border border-white text-center relative overflow-hidden"
          >
            <div className="w-16 h-16 rounded-full bg-[#138e3a]/10 text-[#138e3a] border border-[#138e3a]/30 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <span className="text-[10px] uppercase tracking-[0.3em] text-[#d4af37] font-bold block mb-1">
              PAYMENT VERIFIED & SATTER DISPATCHED
            </span>
            <h2 className="font-serif text-4xl font-normal text-[#1a1a18] mb-2">
              Order Confirmed #{orderInvoice.orderId}
            </h2>
            <p className="text-xs text-[#1a1a18]/70 max-w-md mx-auto leading-relaxed mb-6 font-sans">
              Thank you for supporting single-origin high-altitude farmers in Nepal. Your teas are being sealed under cold-chain mountain protection at our Ilam station.
            </p>

            {/* Printable Invoice Card */}
            <div className="p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-white shadow-xs text-left mb-6 space-y-4">
              <div className="flex justify-between items-center border-b border-black/5 pb-3">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-bold">Dispatch Tracking</div>
                  <div className="font-mono text-sm font-bold text-[#1a1a18]">{orderInvoice.orderId}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-bold">Estimated Arrival</div>
                  <div className="text-xs font-semibold text-[#138e3a]">{orderInvoice.estDelivery}</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-bold">Items Purchased</div>
                {orderInvoice.items.map((item: CartItem) => (
                  <div key={item.tea.id} className="flex justify-between text-xs py-1 border-b border-black/5">
                    <span>{item.quantity}x {item.tea.name} ({item.tea.elevation})</span>
                    <span className="font-serif font-medium">{currencySymbol}{(item.tea.price * item.quantity * currencyRate).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex justify-between items-center font-bold text-sm">
                <span>Total Amount Paid ({orderInvoice.paymentMethod})</span>
                <span className="font-serif text-xl text-[#d4af37]">{orderInvoice.totalPaid}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => window.print()}
                className="px-6 py-3 rounded-full border border-[#4a4a35]/30 text-xs uppercase tracking-widest font-semibold flex items-center gap-2 hover:border-[#d4af37] hover:text-[#d4af37]"
              >
                <Printer className="w-4 h-4" />
                <span>Print Invoice</span>
              </button>

              <button
                onClick={() => {
                  onClearCart();
                  onBackToStore();
                }}
                className="px-8 py-3.5 rounded-full bg-[#4a4a35] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#2c2c20] shadow-md liquid-button"
              >
                Return to Exploration
              </button>
            </div>
          </motion.div>
        ) : (
          /* Checkout Grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Form & Payment Selection */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Shipping Address Section */}
              <div className="liquid-glass-card rounded-3xl p-6 md:p-8 space-y-4">
                <div className="flex items-center justify-between border-b border-black/5 pb-3">
                  <h3 className="font-serif text-2xl font-normal text-[#1a1a18] flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[#d4af37]" />
                    <span>Shipping & Dispatch Address</span>
                  </h3>
                  <span className="text-[10px] uppercase tracking-wider text-[#4a4a35] font-semibold">Step 1 of 2</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-bold block mb-1">Full Name</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-white/80 border border-black/10 rounded-xl p-3 font-medium focus:ring-1 focus:ring-[#d4af37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-bold block mb-1">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white/80 border border-black/10 rounded-xl p-3 font-medium focus:ring-1 focus:ring-[#d4af37] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-bold block mb-1">Street Address / Tole</label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-white/80 border border-black/10 rounded-xl p-3 font-medium focus:ring-1 focus:ring-[#d4af37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-bold block mb-1">City / Municipality</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-white/80 border border-black/10 rounded-xl p-3 font-medium focus:ring-1 focus:ring-[#d4af37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-bold block mb-1">District / Region</label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full bg-white/80 border border-black/10 rounded-xl p-3 font-medium focus:ring-1 focus:ring-[#d4af37] focus:outline-none"
                    >
                      <option value="Kathmandu District">Kathmandu District (काठमाडौँ)</option>
                      <option value="Lalitpur District">Lalitpur District (ललितपुर)</option>
                      <option value="Bhaktapur District">Bhaktapur District (भक्तपुर)</option>
                      <option value="Pokhara Kaski">Kaski / Pokhara (कास्की)</option>
                      <option value="Ilam District">Ilam District (इलाम)</option>
                      <option value="International Standard">International Express Region</option>
                    </select>
                  </div>
                </div>

                {/* Shipping Method Option */}
                <div className="pt-2">
                  <label className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-bold block mb-2">Carrier Dispatch Speed</label>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() => setShippingMethod('standard')}
                      className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                        shippingMethod === 'standard'
                          ? 'bg-white border-[#d4af37] shadow-xs'
                          : 'bg-white/50 border-black/10'
                      }`}
                    >
                      <div className="font-semibold text-[#1a1a18]">Alpine Cold-Chain Standard</div>
                      <div className="text-[10px] text-[#4a4a35]">3-5 Days · Free</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShippingMethod('express')}
                      className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                        shippingMethod === 'express'
                          ? 'bg-white border-[#d4af37] shadow-xs'
                          : 'bg-white/50 border-black/10'
                      }`}
                    >
                      <div className="font-semibold text-[#1a1a18]">Mountain Summit Express</div>
                      <div className="text-[10px] text-[#4a4a35]">24-48 Hours · {currencySymbol}{(15 * currencyRate).toFixed(2)}</div>
                    </button>
                  </div>
                </div>

              </div>

              {/* Payment Methods Section */}
              <div className="liquid-glass-card rounded-3xl p-6 md:p-8 space-y-4">
                <div className="flex items-center justify-between border-b border-black/5 pb-3">
                  <h3 className="font-serif text-2xl font-normal text-[#1a1a18] flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-[#d4af37]" />
                    <span>Select Payment Gateway</span>
                  </h3>
                  <span className="text-[10px] uppercase tracking-wider text-[#4a4a35] font-semibold">Step 2 of 2</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: 'khalti', name: 'Khalti Wallet', icon: '🟣', badge: 'Nepal Instant' },
                    { id: 'esewa', name: 'eSewa Pay', icon: '🟢', badge: 'Nepal Direct' },
                    { id: 'alpine', name: 'Alpine Pay', icon: '🏔️', badge: 'Zero Fee' },
                    { id: 'card', name: 'Credit Card', icon: '💳', badge: 'Global Visa/MC' },
                  ].map((gateway) => (
                    <button
                      key={gateway.id}
                      type="button"
                      onClick={() => setPaymentMethod(gateway.id as any)}
                      className={`p-3.5 rounded-2xl border text-center flex flex-col items-center justify-center transition-all ${
                        paymentMethod === gateway.id
                          ? 'bg-white border-[#d4af37] ring-2 ring-[#d4af37]/30 shadow-md'
                          : 'bg-white/60 border-black/10 hover:bg-white'
                      }`}
                    >
                      <span className="text-2xl mb-1">{gateway.icon}</span>
                      <span className="text-xs font-semibold text-[#1a1a18]">{gateway.name}</span>
                      <span className="text-[9px] uppercase tracking-widest text-[#4a4a35] mt-0.5">{gateway.badge}</span>
                    </button>
                  ))}
                </div>

                <div className="p-3.5 rounded-xl bg-white/80 border border-black/5 text-xs text-[#4a4a35] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#138e3a] shrink-0" />
                  <span>Payments processed securely in real-time with automatic cold-chain dispatch confirmation.</span>
                </div>

              </div>

            </div>

            {/* Right Column: Order Summary & Checkout Action */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="liquid-glass-card rounded-3xl p-6 md:p-8 space-y-6 sticky top-28">
                <div className="flex items-center justify-between border-b border-black/5 pb-3">
                  <h3 className="font-serif text-2xl font-normal text-[#1a1a18] flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-[#d4af37]" />
                    <span>Satchel Summary</span>
                  </h3>
                  <span className="text-xs font-semibold text-[#4a4a35]">{items.length} items</span>
                </div>

                {/* Items List */}
                <div className="space-y-3 max-h-[30vh] overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div key={item.tea.id} className="flex items-center justify-between p-3 rounded-2xl bg-white/80 border border-black/5">
                      <div className="flex items-center gap-3">
                        <img src={item.tea.image} alt={item.tea.name} className="w-12 h-12 rounded-xl object-cover border border-black/10" />
                        <div>
                          <div className="font-serif font-medium text-sm text-[#1a1a18]">{item.tea.name}</div>
                          <div className="text-[10px] text-[#4a4a35]">
                            {currencySymbol}{(item.tea.price * currencyRate).toFixed(2)} • {item.tea.weight}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onUpdateQuantity(item.tea.id, -1)}
                          className="w-6 h-6 rounded-full bg-[#fafaf7] border border-black/10 text-xs font-bold"
                        >
                          -
                        </button>
                        <span className="text-xs font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.tea.id, 1)}
                          className="w-6 h-6 rounded-full bg-[#fafaf7] border border-black/10 text-xs font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Promo Code Input Box */}
                <div className="pt-2 border-t border-black/5 space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-bold block">
                    Promo or AI Deal Coupon
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. NEPAL2026 or EVEREST25"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 bg-white/90 border border-black/10 rounded-xl px-3 py-2 text-xs font-mono uppercase focus:outline-none focus:ring-1 focus:ring-[#d4af37]"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="px-4 py-2 rounded-xl bg-[#4a4a35] text-white text-xs font-semibold hover:bg-[#2c2c20]"
                    >
                      Apply
                    </button>
                  </div>
                  {appliedPromoMsg && (
                    <p className={`text-[11px] font-semibold ${discountPercent > 0 ? 'text-[#138e3a]' : 'text-red-600'}`}>
                      {appliedPromoMsg}
                    </p>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="pt-4 border-t border-black/5 space-y-2 text-xs text-[#4a4a35]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#1a1a18]">{currencySymbol}{subtotal.toFixed(2)}</span>
                  </div>

                  {discountPercent > 0 && (
                    <div className="flex justify-between text-[#138e3a] font-semibold">
                      <span>Promo Discount ({discountPercent}%)</span>
                      <span>-{currencySymbol}{discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Mountain Shipping</span>
                    <span>{shippingFee === 0 ? 'COMPLIMENTARY' : `${currencySymbol}${shippingFee.toFixed(2)}`}</span>
                  </div>

                  <div className="pt-3 border-t border-black/10 flex justify-between items-baseline">
                    <span className="font-bold text-sm text-[#1a1a18]">Final Total</span>
                    <span className="font-serif text-3xl font-bold text-[#1a1a18]">
                      {currencySymbol}{finalTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Purchase Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isProcessing || items.length === 0}
                  onClick={handleCompletePurchase}
                  className="w-full py-4 rounded-full bg-[#4a4a35] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#2c2c20] shadow-lg flex items-center justify-center gap-2 liquid-button"
                >
                  {isProcessing ? (
                    <span className="animate-pulse">Authorizing Himalayan Dispatch...</span>
                  ) : (
                    <>
                      <span>Complete Purchase ({currencySymbol}{finalTotal.toFixed(2)})</span>
                      <Sparkles className="w-4 h-4 text-[#d4af37]" />
                    </>
                  )}
                </motion.button>

              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
