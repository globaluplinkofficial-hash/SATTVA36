import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface NepaliHeritageBannerProps {
  currency: 'USD' | 'NPR';
  onToggleCurrency: (currency: 'USD' | 'NPR') => void;
}

export const NepaliHeritageBanner: React.FC<NepaliHeritageBannerProps> = ({
  currency,
  onToggleCurrency,
}) => {
  // 5 Sacred Himalayan Prayer Flag Colors
  const flags = [
    { color: '#10529d', label: 'Blue · Space (आकाश)' },
    { color: '#ffffff', label: 'White · Air (हावा)' },
    { color: '#e52b31', label: 'Red · Fire (आगो)' },
    { color: '#138e3a', label: 'Green · Water (पानी)' },
    { color: '#f7b928', label: 'Yellow · Earth (पृथ्वी)' },
  ];

  return (
    <div className="bg-[#1a1a18] text-[#fafaf7] py-2 px-4 relative overflow-hidden border-b border-[#d4af37]/30 z-30">
      
      {/* Animated Prayer Flags String */}
      <div className="absolute top-0 inset-x-0 flex justify-between items-center opacity-70 pointer-events-none overflow-hidden h-1.5">
        {Array.from({ length: 30 }).map((_, i) => {
          const flag = flags[i % 5];
          return (
            <motion.div
              key={i}
              animate={{ y: [0, -2, 1, 0], rotate: [0, 2, -2, 0] }}
              transition={{
                duration: 2 + (i % 3),
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.1,
              }}
              style={{ backgroundColor: flag.color }}
              className="w-4 h-2.5 rounded-b-xs shrink-0 mx-0.5 shadow-2xs"
            />
          );
        })}
      </div>

      <div className="max-w-7xl mx-auto flex items-center justify-between text-[11px] font-sans">
        
        {/* Left Subtitle & Nepali Devanagari Script */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/40 text-[9px] font-bold uppercase tracking-widest">
            <Sparkles className="w-3 h-3 text-[#d4af37]" />
            Single-Origin Nepal
          </span>
          <span className="font-serif italic text-[#d4af37] text-xs">
            नेपालको उच्च हिमालको अर्गानिक चिया
          </span>
          <span className="hidden md:inline text-white/60">
            · Hand-Harvested at Extreme Altitude (1,850m - 2,400m)
          </span>
        </div>

        {/* Right Currency Switcher & Free Shipping Badge */}
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline text-white/70 text-[10px] uppercase tracking-wider">
            Complimentary Global Express Over $75
          </span>

          {/* Currency Toggle Button */}
          <div className="flex items-center bg-white/10 rounded-full p-0.5 border border-white/20">
            <button
              onClick={() => onToggleCurrency('USD')}
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-all ${
                currency === 'USD'
                  ? 'bg-[#d4af37] text-[#1a1a18] shadow-xs'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              $ USD
            </button>
            <button
              onClick={() => onToggleCurrency('NPR')}
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-all ${
                currency === 'NPR'
                  ? 'bg-[#d4af37] text-[#1a1a18] shadow-xs'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              रू NPR
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
