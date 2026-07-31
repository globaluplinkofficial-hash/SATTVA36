import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Sparkles, Menu, X, Tag, Compass, CreditCard, Globe } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  onOpenSommelier: () => void;
  onOpenSteepTimer: () => void;
  onOpenAIDeals: () => void;
  onOpenCheckout: () => void;
  onOpenHostingGuide?: () => void;
  currency: 'USD' | 'NPR';
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  cartTotal,
  onOpenCart,
  onOpenSommelier,
  onOpenSteepTimer,
  onOpenAIDeals,
  onOpenCheckout,
  onOpenHostingGuide,
  currency,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const rate = currency === 'NPR' ? 135 : 1;
  const symbol = currency === 'NPR' ? 'रू' : '$';
  const displayTotal = (cartTotal * rate).toFixed(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Ascent', href: '#ascent' },
    { label: 'Culture & Harvest', href: '#culture' },
    { label: 'The Teas', href: '#harvest' },
    { label: 'Steep Ritual', href: '#ritual' },
    { label: 'Founder Story', href: '#about' },
  ];

  return (
    <header
      className={`fixed top-8 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-xl border-b border-white shadow-md py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <motion.a
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          href="#ascent"
          className="group flex items-center gap-3"
        >
          <span className="w-3 h-3 rounded-full bg-[#d4af37] transition-transform duration-500 group-hover:scale-150 shadow-xs" />
          <div className="flex flex-col">
            <span className="font-serif text-2xl md:text-3xl font-normal tracking-tight text-[#1a1a18]">
              SATTVA
            </span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-[#4a4a35] font-bold -mt-1">
              Tea · Nepal
            </span>
          </div>
        </motion.a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-7">
          {navLinks.map((link) => (
            <motion.a
              key={link.label}
              whileHover={{ y: -1 }}
              href={link.href}
              className="nav-link text-[11px] font-semibold tracking-[0.18em] uppercase text-[#4a4a35] hover:text-[#d4af37] transition-colors"
            >
              {link.label}
            </motion.a>
          ))}
        </nav>

        {/* Right Actions Header */}
        <div className="flex items-center space-x-2 md:space-x-3">
          
          {/* Free Host Guide Button */}
          {onOpenHostingGuide && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenHostingGuide}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#138e3a]/15 text-[#138e3a] border border-[#138e3a]/30 text-xs font-bold uppercase tracking-wider hover:bg-[#138e3a] hover:text-white transition-all shadow-2xs"
              title="Free Hosting & Deployment Instructions"
            >
              <Globe className="w-3.5 h-3.5 text-[#138e3a]" />
              <span>Free Host</span>
            </motion.button>
          )}

          {/* AI Deals Trigger Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenAIDeals}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#d4af37]/15 text-[#1a1a18] border border-[#d4af37]/40 text-xs font-bold uppercase tracking-wider hover:bg-[#d4af37] hover:text-white transition-all shadow-2xs"
          >
            <Tag className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>AI Deals</span>
          </motion.button>

          {/* Steep Guide Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenSteepTimer}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#4a4a35] border border-black/15 bg-white/70 rounded-full hover:border-[#d4af37] hover:text-[#d4af37] transition-all shadow-2xs"
            title="Open Interactive Steep Timer"
          >
            <Compass className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Steep Ritual</span>
          </motion.button>

          {/* AI Sommelier Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenSommelier}
            className="flex items-center gap-2 px-3.5 py-1.5 bg-[#4a4a35] text-white rounded-full text-xs font-semibold uppercase tracking-widest hover:bg-[#2c2c20] transition-all shadow-md liquid-button"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#d4af37] animate-pulse" />
            <span className="hidden md:inline">Sommelier</span>
          </motion.button>

          {/* Direct Purchase Checkout Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenCheckout}
            className="hidden xl:flex items-center gap-1.5 px-3.5 py-1.5 bg-[#138e3a] text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-md hover:bg-[#0e6d2c] transition-all"
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Purchase</span>
          </motion.button>

          {/* Satchel Cart Drawer Trigger */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenCart}
            className="relative flex items-center gap-2 px-4 py-1.5 bg-white border border-black/15 rounded-full text-xs font-bold uppercase tracking-wider text-[#1a1a18] hover:border-[#d4af37] transition-all shadow-xs group"
          >
            <ShoppingBag className="w-4 h-4 text-[#4a4a35] group-hover:text-[#d4af37] transition-colors" />
            <span className="font-bold">{cartTotal > 0 ? `${symbol}${displayTotal}` : 'Satchel'}</span>
            {cartCount > 0 && (
              <span className="ml-1 w-5 h-5 bg-[#d4af37] text-white text-[10px] font-extrabold rounded-full flex items-center justify-center shadow-xs">
                {cartCount}
              </span>
            )}
          </motion.button>

          {/* Mobile Menu Toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#4a4a35] hover:text-[#1a1a18]"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-black/10 px-6 py-6 space-y-4 shadow-xl animate-in slide-in-from-top-4 duration-300">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs uppercase tracking-[0.2em] font-bold text-[#4a4a35] hover:text-[#d4af37] py-1 border-b border-black/5"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-2 flex flex-col gap-2">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAIDeals();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#d4af37]/20 text-[#1a1a18] text-xs font-bold uppercase tracking-widest border border-[#d4af37]/40"
            >
              <Tag className="w-4 h-4 text-[#d4af37]" />
              <span>AI Deals & Bundles</span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCheckout();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#138e3a] text-white text-xs font-bold uppercase tracking-widest"
            >
              <CreditCard className="w-4 h-4" />
              <span>Purchase Page Checkout</span>
            </motion.button>
          </div>
        </div>
      )}
    </header>
  );
};

