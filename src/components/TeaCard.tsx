import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Thermometer, Clock, Compass, Check } from 'lucide-react';
import { TeaProduct } from '../data/teas';

interface TeaCardProps {
  tea: TeaProduct;
  onAddToCart: (tea: TeaProduct, weightOption: string, customPrice: number) => void;
  onOpenDetail: (tea: TeaProduct) => void;
  onOpenSteepTimerForTea: (tea: TeaProduct) => void;
  currency?: 'USD' | 'NPR';
}

export const TeaCard: React.FC<TeaCardProps> = ({
  tea,
  onAddToCart,
  onOpenDetail,
  onOpenSteepTimerForTea,
  currency = 'USD'
}) => {
  const [selectedWeight, setSelectedWeight] = useState<'50g' | '100g'>('50g');
  const [isHovered, setIsHovered] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const priceMultiplier = selectedWeight === '100g' ? 1.85 : 1;
  const currentPriceUSD = Math.round(tea.price * priceMultiplier);
  const rate = currency === 'NPR' ? 135 : 1;
  const symbol = currency === 'NPR' ? 'रू' : '$';
  const displayPrice = (currentPriceUSD * rate).toFixed(currency === 'NPR' ? 0 : 0);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(tea, selectedWeight, currentPriceUSD);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1200);
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      onClick={() => onOpenDetail(tea)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative rounded-3xl overflow-hidden liquid-glass-card border border-white/80 transition-all duration-500 cursor-pointer flex flex-col justify-between ${tea.span || 'md:col-span-4'} min-h-[460px] shadow-lg hover:shadow-2xl`}
      style={{
        backgroundColor: isHovered ? `rgba(${tea.liquorColor}, 0.18)` : 'rgba(255, 255, 255, 0.75)',
      }}
    >
      <div
        className="absolute inset-0 transition-opacity duration-700 pointer-events-none"
        style={{
          background: isHovered
            ? `radial-gradient(circle at 50% 30%, rgba(${tea.liquorColor}, 0.35), transparent 70%)`
            : 'none',
          opacity: isHovered ? 1 : 0
        }}
      />

      {/* Card Header */}
      <div className="relative z-10 p-6 flex items-start justify-between">
        <div>
          <span className="inline-block px-3 py-1 bg-white/80 border border-white rounded-full text-[10px] uppercase tracking-widest text-[#4a4a35] font-bold mb-2 shadow-2xs">
            {tea.type}
          </span>
          <h3 className="font-serif text-2xl md:text-3xl text-[#1a1a18] font-medium leading-tight group-hover:text-[#d4af37] transition-colors">
            {tea.name}
          </h3>
        </div>

        <div className="flex flex-col items-end">
          <span className="vertical-rl text-[10px] uppercase tracking-[0.25em] font-bold text-[#d4af37] bg-white/90 px-1.5 py-2 rounded-md border border-[#d4af37]/30 shadow-2xs">
            {tea.elevation}
          </span>
        </div>
      </div>

      {/* Card Image */}
      <div className="relative z-10 px-6 py-2 flex items-center justify-center flex-1">
        <div className="relative w-full max-w-[280px] h-52 md:h-60 rounded-2xl overflow-hidden shadow-md group-hover:shadow-2xl transition-all duration-700 border border-white">
          <img
            src={tea.image}
            alt={tea.name}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-108"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a18]/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
          
          <div className="absolute bottom-3 left-3 right-3 text-white text-[11px] font-medium italic drop-shadow-sm truncate">
            {tea.estate} · {tea.region}
          </div>
        </div>
      </div>

      {/* Card Footer Details */}
      <div className="relative z-10 p-6 bg-white/80 backdrop-blur-md border-t border-white/60 flex flex-col justify-between gap-4">
        <div>
          <p className="text-[10px] text-[#4a4a35] font-bold uppercase tracking-wider mb-1">
            Flavor Aroma Profile
          </p>
          <p className="text-sm font-serif italic text-[#1a1a18] font-medium">
            {tea.notes}
          </p>
        </div>

        <div className="flex items-center justify-between text-xs text-[#4a4a35] border-y border-black/5 py-2.5">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 font-semibold" title="Steep Temperature">
              <Thermometer className="w-3.5 h-3.5 text-[#d4af37]" />
              {tea.steepTemp.split('/')[0]}
            </span>
            <span className="flex items-center gap-1 font-semibold" title="Steep Time">
              <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
              {tea.steepTime}
            </span>
          </div>

          <div className="flex items-center gap-1 bg-white p-1 rounded-full border border-black/10 shadow-2xs" onClick={(e) => e.stopPropagation()}>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedWeight('50g')}
              className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold transition-all ${
                selectedWeight === '50g'
                  ? 'bg-[#4a4a35] text-white shadow-xs'
                  : 'text-[#4a4a35] hover:text-[#1a1a18]'
              }`}
            >
              50g
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedWeight('100g')}
              className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold transition-all ${
                selectedWeight === '100g'
                  ? 'bg-[#4a4a35] text-white shadow-xs'
                  : 'text-[#4a4a35] hover:text-[#1a1a18]'
              }`}
            >
              100g
            </motion.button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <div>
            <span className="font-serif text-2xl font-bold text-[#1a1a18]">
              {symbol}{displayPrice}
            </span>
            <span className="text-[10px] text-[#4a4a35] ml-1 uppercase font-semibold">
              / {selectedWeight}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                onOpenSteepTimerForTea(tea);
              }}
              className="p-2 border border-black/10 bg-white/80 rounded-full text-[#4a4a35] hover:border-[#d4af37] hover:text-[#d4af37] transition-colors shadow-2xs"
              title="Interactive Steep Timer"
            >
              <Compass className="w-4 h-4" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAdd}
              className={`px-4 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold transition-all flex items-center gap-2 shadow-md liquid-button ${
                addedAnimation
                  ? 'bg-[#138e3a] text-white'
                  : 'bg-[#4a4a35] text-white hover:bg-[#2c2c20]'
              }`}
            >
              {addedAnimation ? <Check className="w-3.5 h-3.5" /> : <ShoppingBag className="w-3.5 h-3.5 text-[#d4af37]" />}
              <span>{addedAnimation ? 'In Satchel ✓' : 'Add to Satchel'}</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

