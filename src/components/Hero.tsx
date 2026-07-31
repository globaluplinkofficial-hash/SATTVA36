import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Compass, Sparkles, Tag, Mountain, CreditCard } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onOpenSommelier: () => void;
  onOpenAIDeals: () => void;
  onOpenCheckout: () => void;
  selectedAltitude: number | null;
  onSelectAltitude: (altitude: number | null) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreClick,
  onOpenSommelier,
  onOpenAIDeals,
  onOpenCheckout,
  selectedAltitude,
  onSelectAltitude,
}) => {
  const altitudes = [
    { label: 'All Peaks', meters: null },
    { label: '1,850 m', meters: 1850, estate: 'Dhankuta' },
    { label: '2,050 m', meters: 2050, estate: 'Panchthar' },
    { label: '2,100 m', meters: 2100, estate: 'Taplejung' },
    { label: '2,200 m', meters: 2200, estate: 'Mustang' },
    { label: '2,400 m', meters: 2400, estate: 'Ilam' },
  ];

  return (
    <section id="ascent" className="relative pt-36 pb-16 md:pt-44 md:pb-24 overflow-hidden bg-[#fafaf7]">
      {/* Liquid Ambient Glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none animate-float-slow" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#4a4a35]/10 rounded-full blur-3xl pointer-events-none animate-float-slow" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Vertical RL Altitude Bar (Desktop) */}
          <div className="hidden lg:flex lg:col-span-1 items-end pb-8 h-full">
            <div className="vertical-text text-[10px] uppercase tracking-[0.25em] text-[#4a4a35] font-bold flex items-center gap-4">
              <span>Sacred Peaks</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />
              <span>0m to 8884m</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />
              <span>Nepal Himalaya</span>
            </div>
          </div>

          {/* Left Text Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-[#d4af37]/15 text-[#d4af37] border border-[#d4af37]/30 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
                <Mountain className="w-3.5 h-3.5 text-[#d4af37]" />
                0m to 8,884m Ascent
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-semibold">
                100% ORGANIC DIRECT HARVEST
              </span>
            </div>

            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-normal text-[#1a1a18] leading-[0.92] tracking-tight mb-6">
              The Soul of the <br />
              <i className="font-serif italic text-[#4a4a35]">Himalayan Peak.</i>
            </h1>

            <p className="text-xs md:text-sm leading-relaxed text-[#1a1a18]/80 max-w-lg mb-8 font-sans">
              Single-origin teas cultivated at extreme altitudes in Nepal. An atmospheric ascent through mist, leaf, and ritual — gathered where thin alpine air forces leaves to store delicate floral sugars.
            </p>

            {/* Action Buttons Row */}
            <div className="flex flex-wrap items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onExploreClick}
                className="px-6 py-3.5 bg-[#4a4a35] text-white rounded-full text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#2c2c20] shadow-md flex items-center gap-2.5"
              >
                <span>Shop Harvest</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#d4af37]" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  const el = document.getElementById('culture');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-3.5 bg-white/80 border border-black/10 text-[#1a1a18] rounded-full text-xs uppercase tracking-[0.18em] font-semibold hover:border-[#d4af37] transition-all flex items-center gap-2"
              >
                <Mountain className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Culture & Harvest</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onOpenCheckout}
                className="px-5 py-3.5 bg-[#138e3a] text-white rounded-full text-xs uppercase tracking-[0.18em] font-bold shadow-sm hover:bg-[#0e6d2c] transition-all flex items-center gap-2"
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span>Purchase</span>
              </motion.button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="mt-10 pt-6 border-t border-black/10 grid grid-cols-3 gap-4">
              <div>
                <span className="block font-serif text-2xl md:text-3xl font-bold text-[#1a1a18]">2,400m</span>
                <span className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-semibold">Peak Tea Terrace</span>
              </div>
              <div>
                <span className="block font-serif text-2xl md:text-3xl font-bold text-[#1a1a18]">8,884m</span>
                <span className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-semibold">Sagarmatha Peak</span>
              </div>
              <div>
                <span className="block font-serif text-2xl md:text-3xl font-bold text-[#1a1a18]">Dawn</span>
                <span className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-semibold">Hand Plucked</span>
              </div>
            </div>
          </div>

          {/* Right Arch Image Column in Liquid Glass */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto w-full max-w-md h-[480px] md:h-[540px] shadow-2xl arch-image overflow-hidden bg-white/60 border border-white p-2 group">
              <div className="w-full h-full arch-image overflow-hidden relative">
                <img
                  src="https://media.base44.com/images/public/6a6a1ee817c3737983c7373b/4da9130ba_generated_828819eb.png"
                  alt="Silver Mist high-altitude Himalayan tea estate"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a18]/60 via-transparent to-transparent" />
                
                <div className="absolute top-6 right-6 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest text-[#4a4a35] font-bold border border-white shadow-xs">
                  Ilam Cloud Peak · 2,400 m
                </div>

                {/* Floating Liquid Glass Accent Card */}
                <div className="absolute bottom-6 left-6 right-6 liquid-glass p-5 shadow-2xl rounded-2xl border border-white">
                  <div className="accent-line mb-2" />
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl text-[#1a1a18] font-medium">Silver Mist First Flush</h3>
                    <span className="text-sm font-serif font-bold text-[#d4af37]">$32</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-[#4a4a35] mt-1 italic font-serif">
                    Honeysuckle · Snow Pear · White Orchid
                  </p>
                  <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-wider text-[#4a4a35] pt-2 border-t border-black/5 font-semibold">
                    <span>Dawn Harvest · 80°C</span>
                    <span className="text-[#138e3a]">In Satchel Stock ✓</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Altitude Quick Navigation Bar */}
        <div className="mt-14 pt-8 border-t border-black/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#4a4a35] font-bold">
            <Compass className="w-4 h-4 text-[#d4af37]" />
            <span>Select Elevation Terraces:</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {altitudes.map((alt) => {
              const active = selectedAltitude === alt.meters;
              return (
                <motion.button
                  key={alt.label}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onSelectAltitude(alt.meters)}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider transition-all border font-semibold ${
                    active
                      ? 'bg-[#4a4a35] text-white border-[#4a4a35] shadow-xs'
                      : 'bg-white/80 text-[#1a1a18] border-black/10 hover:border-[#d4af37]'
                  }`}
                >
                  {alt.label} {alt.estate ? `· ${alt.estate}` : ''}
                </motion.button>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

