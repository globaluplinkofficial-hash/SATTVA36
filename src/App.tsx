import React, { useState } from 'react';
import { TEAS, TeaProduct } from './data/teas';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NepaliHeritageBanner } from './components/NepaliHeritageBanner';
import { AltitudeAscentExplorer } from './components/AltitudeAscentExplorer';
import { TeaCollection } from './components/TeaCollection';
import { RitualSteepTimer } from './components/RitualSteepTimer';
import { LiveBasecamp } from './components/LiveBasecamp';
import { FounderSection } from './components/FounderSection';
import { NepaliHarvestGallery } from './components/NepaliHarvestGallery';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { TeaDetailModal } from './components/TeaDetailModal';
import { AISommelierModal } from './components/AISommelierModal';
import { AIDealFinderModal } from './components/AIDealFinderModal';
import { PurchaseCheckoutPage } from './components/PurchaseCheckoutPage';
import { FreeHostingGuideModal } from './components/FreeHostingGuideModal';
import { IOS27LiquidDock } from './components/iOS27LiquidDock';
import { Footer } from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Sparkles } from 'lucide-react';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { tea: TEAS[0], quantity: 1 },
    { tea: TEAS[1], quantity: 1 }
  ]);

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isSommelierOpen, setIsSommelierOpen] = useState<boolean>(false);
  const [isAIDealsOpen, setIsAIDealsOpen] = useState<boolean>(false);
  const [isCheckoutView, setIsCheckoutView] = useState<boolean>(false);
  const [isHostingGuideOpen, setIsHostingGuideOpen] = useState<boolean>(false);
  const [selectedTea, setSelectedTea] = useState<TeaProduct | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedAltitude, setSelectedAltitude] = useState<number | null>(null);
  const [currency, setCurrency] = useState<'USD' | 'NPR'>('USD');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handleAddToCart = (tea: TeaProduct) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.tea.id === tea.id);
      if (existing) {
        return prev.map((item) =>
          item.tea.id === tea.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { tea, quantity: 1 }];
    });
    showToast(`Added ${tea.name} (${tea.elevation}) to Satchel`);
  };

  const handleAddBundleToCart = (teas: TeaProduct[], couponCode: string, discountPercent: number) => {
    setCartItems((prev) => {
      let updated = [...prev];
      teas.forEach((tea) => {
        const existing = updated.find((item) => item.tea.id === tea.id);
        if (existing) {
          updated = updated.map((item) =>
            item.tea.id === tea.id ? { ...item, quantity: item.quantity + 1 } : item
          );
        } else {
          updated.push({ tea, quantity: 1 });
        }
      });
      return updated;
    });
    showToast(`Bundle added with ${discountPercent}% discount! (Code: ${couponCode})`);
  };

  const handleUpdateQuantity = (teaId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.tea.id === teaId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (teaId: string) => {
    setCartItems((prev) => prev.filter((item) => item.tea.id !== teaId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);
  const totalCartValue = cartItems.reduce((acc, curr) => acc + curr.tea.price * curr.quantity, 0);

  const handleScrollToHarvest = () => {
    const el = document.getElementById('harvest');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToRitual = () => {
    const el = document.getElementById('ritual');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#fafaf7] text-[#1a1a18] flex flex-col font-sans selection:bg-[#d4af37]/20 relative">
      
      {/* Top Heritage Banner with Currency Switcher & Prayer Flags */}
      <NepaliHeritageBanner
        currency={currency}
        onToggleCurrency={(c) => {
          setCurrency(c);
          showToast(`Currency changed to ${c === 'USD' ? '$ US Dollars' : 'रू Nepali Rupees'}`);
        }}
      />

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 liquid-glass text-[#1a1a18] px-6 py-3 rounded-full shadow-2xl border border-white flex items-center gap-2 text-xs font-semibold"
          >
            <CheckCircle2 className="w-4 h-4 text-[#138e3a]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Liquid Glass Header */}
      <Header
        cartCount={totalCartCount}
        cartTotal={totalCartValue}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSommelier={() => setIsSommelierOpen(true)}
        onOpenSteepTimer={handleScrollToRitual}
        onOpenAIDeals={() => setIsAIDealsOpen(true)}
        onOpenCheckout={() => setIsCheckoutView(true)}
        onOpenHostingGuide={() => setIsHostingGuideOpen(true)}
        currency={currency}
      />

      {/* Main Content Body or Purchase Page */}
      <main className="flex-1">
        {isCheckoutView ? (
          <PurchaseCheckoutPage
            items={cartItems}
            onBackToStore={() => setIsCheckoutView(false)}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            currency={currency}
          />
        ) : (
          <>
            <Hero
              onExploreClick={handleScrollToHarvest}
              onOpenSommelier={() => setIsSommelierOpen(true)}
              onOpenAIDeals={() => setIsAIDealsOpen(true)}
              onOpenCheckout={() => setIsCheckoutView(true)}
              selectedAltitude={selectedAltitude}
              onSelectAltitude={(alt) => {
                setSelectedAltitude(alt);
                handleScrollToHarvest();
              }}
            />

            {/* 0m to 8884m Vertical Altitude Explorer Component */}
            <AltitudeAscentExplorer
              onAddToCart={handleAddToCart}
              onSelectTea={(tea) => setSelectedTea(tea)}
            />

            {/* Authentic Nepali Tea & Harvest Photo Story Gallery */}
            <NepaliHarvestGallery />

            <TeaCollection
              onAddToCart={handleAddToCart}
              onSelectTea={(tea) => setSelectedTea(tea)}
              searchQuery={searchQuery}
              currency={currency}
            />

            <RitualSteepTimer />

            <LiveBasecamp />

            <FounderSection />
          </>
        )}
      </main>

      <Footer onOpenHostingGuide={() => setIsHostingGuideOpen(true)} />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutView(true);
        }}
      />

      {/* Tea Product Detail Modal */}
      <TeaDetailModal
        tea={selectedTea}
        onClose={() => setSelectedTea(null)}
        onAddToCart={handleAddToCart}
      />

      {/* AI Sommelier Voice / Chat Modal */}
      <AISommelierModal
        isOpen={isSommelierOpen}
        onClose={() => setIsSommelierOpen(false)}
      />

      {/* AI Deal Finder Modal */}
      <AIDealFinderModal
        isOpen={isAIDealsOpen}
        onClose={() => setIsAIDealsOpen(false)}
        onAddBundleToCart={handleAddBundleToCart}
      />

      {/* Free Hosting & Deployment Guide Modal */}
      <FreeHostingGuideModal
        isOpen={isHostingGuideOpen}
        onClose={() => setIsHostingGuideOpen(false)}
      />

      {/* iOS 27 Floating Liquid Control Dock */}
      <IOS27LiquidDock
        cartCount={totalCartCount}
        cartTotal={totalCartValue}
        currency={currency}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSommelier={() => setIsSommelierOpen(true)}
        onOpenAIDeals={() => setIsAIDealsOpen(true)}
        onOpenSteepTimer={handleScrollToRitual}
        onOpenCheckout={() => setIsCheckoutView(true)}
        onOpenHostingGuide={() => setIsHostingGuideOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
    </div>
  );
}

