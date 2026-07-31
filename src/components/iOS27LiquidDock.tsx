import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Compass, Tag, ShoppingBag, Volume2, VolumeX, CreditCard, Flame, ChevronUp, Mountain, Search, Globe } from 'lucide-react';
import { TeaProduct } from '../data/teas';

interface iOS27LiquidDockProps {
  cartCount: number;
  cartTotal: number;
  currency: 'USD' | 'NPR';
  onOpenCart: () => void;
  onOpenSommelier: () => void;
  onOpenAIDeals: () => void;
  onOpenSteepTimer: () => void;
  onOpenCheckout: () => void;
  onOpenHostingGuide?: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export const IOS27LiquidDock: React.FC<iOS27LiquidDockProps> = ({
  cartCount,
  cartTotal,
  currency,
  onOpenCart,
  onOpenSommelier,
  onOpenAIDeals,
  onOpenSteepTimer,
  onOpenCheckout,
  onOpenHostingGuide,
  searchQuery,
  onSearchChange,
}) => {
  const [expanded, setExpanded] = useState<boolean>(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);

  const rate = currency === 'NPR' ? 135 : 1;
  const symbol = currency === 'NPR' ? 'रू' : '$';
  const displayTotal = (cartTotal * rate).toFixed(0);

  // Synthesize Ambient Himalayan Mist Wind/Chime Soundscape
  const toggleAmbientSound = () => {
    if (isPlayingAudio) {
      if (audioCtx) {
        audioCtx.close();
        setAudioCtx(null);
      }
      setIsPlayingAudio(false);
    } else {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();

        // White noise node for wind
        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(320, ctx.currentTime);

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.08, ctx.currentTime);

        whiteNoise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        whiteNoise.start();
        setAudioCtx(ctx);
        setIsPlayingAudio(true);
      } catch (err) {
        console.error('Audio initialization error:', err);
      }
    }
  };

  return (
    <div className="fixed bottom-6 inset-x-0 z-50 pointer-events-none flex flex-col items-center justify-end px-4">
      
      {/* Expanded Quick Search & Controls Drawer */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ type: 'spring', damping: 22, stiffness: 300 }}
            className="pointer-events-auto w-full max-w-lg mb-3 liquid-glass-card rounded-3xl p-5 border border-white/90 shadow-2xl relative overflow-hidden"
          >
            {/* Glossy Refraction Sheen */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-80" />

            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#d4af37]" />
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#d4af37] font-bold">
                  iOS 27 Spatial Control Island
                </span>
              </div>

              <button
                onClick={() => setExpanded(false)}
                className="text-[10px] font-bold uppercase tracking-wider text-[#4a4a35] hover:text-[#1a1a18]"
              >
                Close ✕
              </button>
            </div>

            {/* Quick Live Search Bar */}
            <div className="relative mb-4">
              <Search className="w-4 h-4 text-[#4a4a35] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search single-origin teas, estate altitudes, flavor notes..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/90 text-xs text-[#1a1a18] border border-black/10 focus:outline-none focus:border-[#d4af37] font-medium shadow-2xs"
              />
            </div>

            {/* Spatial Quick Shortcuts */}
            <div className="grid grid-cols-5 gap-1.5">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setExpanded(false);
                  if (onOpenHostingGuide) onOpenHostingGuide();
                }}
                className="p-2.5 rounded-2xl bg-[#138e3a]/15 border border-[#138e3a]/30 flex flex-col items-center justify-center text-center shadow-xs group"
              >
                <Globe className="w-4 h-4 text-[#138e3a] group-hover:scale-110 transition-transform mb-1" />
                <span className="text-[8px] font-bold uppercase tracking-wider text-[#138e3a]">Free Host</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setExpanded(false);
                  onOpenAIDeals();
                }}
                className="p-2.5 rounded-2xl bg-white/80 border border-white flex flex-col items-center justify-center text-center shadow-xs group"
              >
                <Tag className="w-4 h-4 text-[#d4af37] group-hover:scale-110 transition-transform mb-1" />
                <span className="text-[8px] font-bold uppercase tracking-wider text-[#1a1a18]">AI Deals</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setExpanded(false);
                  onOpenSommelier();
                }}
                className="p-2.5 rounded-2xl bg-white/80 border border-white flex flex-col items-center justify-center text-center shadow-xs group"
              >
                <Sparkles className="w-4 h-4 text-[#d4af37] group-hover:scale-110 transition-transform mb-1" />
                <span className="text-[8px] font-bold uppercase tracking-wider text-[#1a1a18]">Sommelier</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setExpanded(false);
                  onOpenSteepTimer();
                }}
                className="p-2.5 rounded-2xl bg-white/80 border border-white flex flex-col items-center justify-center text-center shadow-xs group"
              >
                <Compass className="w-4 h-4 text-[#d4af37] group-hover:scale-110 transition-transform mb-1" />
                <span className="text-[8px] font-bold uppercase tracking-wider text-[#1a1a18]">Ritual</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setExpanded(false);
                  onOpenCheckout();
                }}
                className="p-2.5 rounded-2xl bg-[#138e3a] text-white flex flex-col items-center justify-center text-center shadow-xs group"
              >
                <CreditCard className="w-4 h-4 text-white group-hover:scale-110 transition-transform mb-1" />
                <span className="text-[8px] font-bold uppercase tracking-wider">Purchase</span>
              </motion.button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Floating Liquid Glass Dock Bar */}
      <motion.div
        layout
        className="pointer-events-auto liquid-glass px-3.5 py-2 rounded-full border border-white/90 shadow-2xl flex items-center gap-2 max-w-lg relative overflow-hidden backdrop-blur-3xl"
      >
        {/* Top Gloss Refraction Line */}
        <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />

        {/* Ambient Himalaya Soundscape Toggle */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleAmbientSound}
          className={`p-2 rounded-full transition-all border ${
            isPlayingAudio
              ? 'bg-[#d4af37] text-white border-[#d4af37] shadow-xs'
              : 'bg-white/80 text-[#4a4a35] border-black/5 hover:border-[#d4af37]'
          }`}
          title={isPlayingAudio ? 'Pause Himalayan Mist Soundscape' : 'Play Ambient Himalayan Mist Soundscape'}
        >
          {isPlayingAudio ? (
            <Volume2 className="w-4 h-4 animate-pulse" />
          ) : (
            <VolumeX className="w-4 h-4 opacity-60" />
          )}
        </motion.button>

        <div className="h-4 w-px bg-black/10" />

        {/* Expand / Search Drawer Switcher */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 hover:bg-white text-[#1a1a18] text-xs font-bold uppercase tracking-wider border border-black/5 shadow-2xs"
        >
          <Search className="w-3.5 h-3.5 text-[#d4af37]" />
          <span className="hidden sm:inline">Search Lot</span>
          <ChevronUp className={`w-3.5 h-3.5 text-[#4a4a35] transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </motion.button>

        {/* AI Sommelier Quick Trigger */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenSommelier}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#4a4a35] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#2c2c20] transition-all shadow-md liquid-button"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37] animate-pulse" />
          <span className="hidden sm:inline">AI Master</span>
        </motion.button>

        {/* Direct Purchase Checkout Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenCheckout}
          className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#138e3a] text-white text-xs font-bold uppercase tracking-wider shadow-md hover:bg-[#0e6d2c] transition-all"
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Purchase</span>
        </motion.button>

        {/* Floating Satchel Cart Button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={onOpenCart}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#1a1a18] text-xs font-extrabold uppercase tracking-wider border border-black/10 shadow-md group"
        >
          <ShoppingBag className="w-4 h-4 text-[#d4af37]" />
          <span>{cartCount > 0 ? `${symbol}${displayTotal}` : 'Satchel'}</span>
          {cartCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-[#d4af37] text-white text-[9px] font-black flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </motion.button>

      </motion.div>
    </div>
  );
};
