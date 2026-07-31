import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TEAS, TeaProduct } from '../data/teas';
import { ShoppingBag, Eye, Mountain, SlidersHorizontal, Check } from 'lucide-react';

interface TeaCollectionProps {
  onAddToCart: (tea: TeaProduct) => void;
  onSelectTea: (tea: TeaProduct) => void;
  searchQuery: string;
  currency?: 'USD' | 'NPR';
}

export const TeaCollection: React.FC<TeaCollectionProps> = ({
  onAddToCart,
  onSelectTea,
  searchQuery,
  currency = 'USD',
}) => {
  const [selectedType, setSelectedType] = useState<string>('All');
  const [maxElevation, setMaxElevation] = useState<number>(2500);
  const [addedMap, setAddedMap] = useState<Record<string, boolean>>({});

  const rate = currency === 'NPR' ? 135 : 1;
  const symbol = currency === 'NPR' ? 'रू' : '$';

  const teaTypes = ['All', 'White Tea', 'Green Tea', 'Oolong', 'Black Tea', 'Aged Reserve'];

  const filteredTeas = useMemo(() => {
    return TEAS.filter((tea) => {
      const matchesType = selectedType === 'All' || tea.type === selectedType;
      const matchesElevation = tea.elevationMeters <= maxElevation;
      const matchesSearch =
        searchQuery === '' ||
        tea.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tea.estate.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tea.notes.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesType && matchesElevation && matchesSearch;
    });
  }, [selectedType, maxElevation, searchQuery]);

  const handleAdd = (tea: TeaProduct) => {
    onAddToCart(tea);
    setAddedMap((prev) => ({ ...prev, [tea.id]: true }));
    setTimeout(() => {
      setAddedMap((prev) => ({ ...prev, [tea.id]: false }));
    }, 1200);
  };

  return (
    <section id="harvest" className="py-24 px-6 md:px-12 bg-[#fafaf7] relative border-t border-black/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#d4af37]/15 text-[#d4af37] border border-[#d4af37]/30 text-[10px] uppercase tracking-widest font-bold mb-3">
            <Mountain className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Single Origin Himalayan Micro-Lots</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1a1a18] font-normal tracking-tight mb-4">
            A Collection Gathered by <span className="italic font-serif text-[#4a4a35]">Altitude.</span>
          </h2>
          <p className="text-xs md:text-sm text-[#1a1a18]/75 leading-relaxed font-sans max-w-xl mx-auto">
            Small family estates scattered across Nepal’s high terraces. At these extreme elevations, cold glacier nights concentrate delicate floral aromatics.
          </p>
        </div>

        {/* Filter Toolbar with Liquid Glass */}
        <div className="liquid-glass p-5 rounded-2xl border border-white/80 mb-12 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {teaTypes.map((type) => (
                <motion.button
                  key={type}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedType(type)}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest transition-all font-bold ${
                    selectedType === type
                      ? 'bg-[#4a4a35] text-white shadow-xs'
                      : 'bg-white/80 text-[#4a4a35] hover:text-[#1a1a18] hover:bg-white border border-black/5'
                  }`}
                >
                  {type}
                </motion.button>
              ))}
            </div>

            {/* Elevation Slider */}
            <div className="flex items-center gap-4 min-w-[240px]">
              <SlidersHorizontal className="w-4 h-4 text-[#d4af37]" />
              <div className="flex-1">
                <div className="flex justify-between text-[10px] uppercase tracking-wider text-[#4a4a35] font-bold mb-1">
                  <span>Max Elevation Filter</span>
                  <span className="text-[#d4af37] font-serif text-sm">{maxElevation.toLocaleString()} m</span>
                </div>
                <input
                  type="range"
                  min="1800"
                  max="2500"
                  step="50"
                  value={maxElevation}
                  onChange={(e) => setMaxElevation(Number(e.target.value))}
                  className="w-full accent-[#d4af37] bg-white h-2 rounded-lg cursor-pointer border border-black/10"
                />
              </div>
            </div>

          </div>
        </div>

        {/* Grid of Tea Cards */}
        {filteredTeas.length === 0 ? (
          <div className="text-center py-16 liquid-glass rounded-3xl border border-white">
            <p className="font-serif text-2xl text-[#1a1a18] mb-2">No teas match your criteria</p>
            <p className="text-xs text-[#4a4a35]">Try clearing filters or adjusting max elevation slider.</p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredTeas.map((tea, idx) => {
                const isAdded = !!addedMap[tea.id];
                const displayPrice = (tea.price * rate).toFixed(0);

                return (
                  <motion.div
                    key={tea.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="group relative liquid-glass-card border border-white/80 rounded-t-[180px] rounded-b-3xl p-6 shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col justify-between"
                  >
                    {/* Top Image Frame */}
                    <div className="relative w-full h-[270px] rounded-t-[160px] overflow-hidden bg-white/50 mb-6 border border-white">
                      <img
                        src={tea.image}
                        alt={tea.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700"
                      />

                      {/* Liquor Color Ring */}
                      <div
                        className="absolute top-4 left-4 w-7 h-7 rounded-full border-2 border-white shadow-md flex items-center justify-center"
                        style={{ backgroundColor: tea.liquor }}
                        title={`Steep Liquor Hue: ${tea.name}`}
                      />

                      {/* Elevation Badge */}
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-white text-[10px] uppercase tracking-widest font-bold text-[#4a4a35] flex items-center gap-1 shadow-xs">
                        <Mountain className="w-3 h-3 text-[#d4af37]" />
                        {tea.elevation}
                      </div>

                      {/* Quick Inspect Button Overlay */}
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectTea(tea)}
                        className="absolute inset-0 bg-[#1a1a18]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white text-xs uppercase tracking-widest font-semibold"
                      >
                        <div className="px-5 py-2.5 rounded-full bg-[#4a4a35] shadow-lg flex items-center gap-2 hover:bg-[#2c2c20] transition-colors liquid-button">
                          <Eye className="w-4 h-4 text-[#d4af37]" />
                          <span>Inspect Leaf</span>
                        </div>
                      </motion.button>
                    </div>

                    {/* Body Details */}
                    <div>
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-[#d4af37] font-bold mb-1">
                        <span>{tea.type}</span>
                        <span>{tea.estate}</span>
                      </div>

                      <h3 className="font-serif text-2xl font-normal text-[#1a1a18] group-hover:text-[#d4af37] transition-colors mb-2">
                        {tea.name}
                      </h3>

                      <p className="text-xs text-[#1a1a18]/75 line-clamp-2 leading-relaxed mb-4 font-sans">
                        {tea.description}
                      </p>

                      <div className="inline-block px-3 py-1 rounded-lg bg-white/80 text-[11px] text-[#4a4a35] italic font-serif mb-6 border border-black/5">
                        {tea.notes}
                      </div>
                    </div>

                    {/* Footer Price & Satchel Add Button */}
                    <div className="pt-4 border-t border-black/5 flex items-center justify-between">
                      <div>
                        <span className="font-serif text-2xl font-bold text-[#1a1a18]">
                          {symbol}{displayPrice}
                        </span>
                        <span className="text-[10px] text-[#4a4a35] ml-1 font-semibold">/ {tea.weight}</span>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleAdd(tea)}
                        className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest font-bold flex items-center gap-1.5 shadow-md liquid-button ${
                          isAdded
                            ? 'bg-[#138e3a] text-white'
                            : 'bg-[#4a4a35] text-white hover:bg-[#2c2c20]'
                        }`}
                      >
                        {isAdded ? <Check className="w-3.5 h-3.5" /> : <ShoppingBag className="w-3.5 h-3.5 text-[#d4af37]" />}
                        <span>{isAdded ? 'Added ✓' : 'Satchel'}</span>
                      </motion.button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

      </div>
    </section>
  );
};

