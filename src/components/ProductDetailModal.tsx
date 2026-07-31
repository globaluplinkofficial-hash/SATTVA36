import React, { useState } from 'react';
import { X, ShoppingBag, Thermometer, Clock, Mountain, Compass } from 'lucide-react';
import { TeaProduct } from '../data/teas';

interface ProductDetailModalProps {
  tea: TeaProduct | null;
  onClose: () => void;
  onAddToCart: (tea: TeaProduct, weightOption: string, customPrice: number) => void;
  onOpenSteepTimerForTea: (tea: TeaProduct) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  tea,
  onClose,
  onAddToCart,
  onOpenSteepTimerForTea
}) => {
  if (!tea) return null;

  const [selectedWeight, setSelectedWeight] = useState<'50g' | '100g'>('50g');
  const [added, setAdded] = useState(false);

  const priceMultiplier = selectedWeight === '100g' ? 1.85 : 1;
  const currentPrice = Math.round(tea.price * priceMultiplier);

  const handleAdd = () => {
    onAddToCart(tea, selectedWeight, currentPrice);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#2d2d24]/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-3xl bg-[#fdfcf8] border border-[#5a5a40]/30 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col md:flex-row">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-[#fdfcf8]/80 backdrop-blur-xs text-[#5a5a40] hover:text-[#2d2d24] rounded-full transition-colors border border-[#5a5a40]/20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="md:w-1/2 relative bg-[#f5f3e9] min-h-[300px] md:min-h-[500px]">
          <img
            src={tea.image}
            alt={tea.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2d2d24]/70 via-transparent to-transparent" />

          <div className="absolute top-6 left-6 px-3.5 py-1.5 bg-[#fdfcf8]/90 backdrop-blur-xs rounded-full text-xs font-semibold text-[#5a5a40] border border-[#5a5a40]/20 flex items-center gap-1.5">
            <Mountain className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>{tea.elevation}</span>
          </div>

          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="text-[10px] uppercase tracking-widest text-[#c5a059] font-bold block mb-1">
              {tea.flush} · {tea.harvestMonth}
            </span>
            <h3 className="font-serif text-3xl font-medium leading-tight">
              {tea.name}
            </h3>
            <p className="text-xs text-white/80 italic mt-1">
              {tea.estate} · {tea.region}
            </p>
          </div>
        </div>

        <div className="md:w-1/2 p-6 md:p-8 overflow-y-auto flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#c5a059] font-bold">
                {tea.type}
              </span>
              <span className="text-xs text-[#5a5a40] font-mono">Lot #2026-NP</span>
            </div>

            <p className="text-xs leading-relaxed text-[#2d2d24]/85 mb-6">
              {tea.description}
            </p>

            <div className="space-y-3 bg-[#f5f3e9] p-4 rounded-2xl border border-[#5a5a40]/15 mb-6">
              <span className="text-[10px] uppercase tracking-wider text-[#5a5a40] font-bold block mb-2">
                Flavor & Organoleptic Profile
              </span>

              {Object.entries(tea.flavorProfile).map(([key, val]) => (
                <div key={key} className="space-y-1">
                  <div className="flex justify-between text-[11px] uppercase tracking-wider text-[#2d2d24]">
                    <span>{key}</span>
                    <span className="font-semibold text-[#5a5a40]">{val}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#2d2d24]/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#c5a059] rounded-full transition-all duration-1000"
                      style={{ width: `${val}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3 bg-[#fdfcf8] border border-[#5a5a40]/20 rounded-xl flex items-center gap-3">
                <Thermometer className="w-4 h-4 text-[#c5a059]" />
                <div>
                  <span className="block text-[9px] uppercase tracking-widest text-[#5a5a40]">Water Temp</span>
                  <span className="text-xs font-semibold text-[#2d2d24]">{tea.steepTemp}</span>
                </div>
              </div>

              <div className="p-3 bg-[#fdfcf8] border border-[#5a5a40]/20 rounded-xl flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#c5a059]" />
                <div>
                  <span className="block text-[9px] uppercase tracking-widest text-[#5a5a40]">Steep Time</span>
                  <span className="text-xs font-semibold text-[#2d2d24]">{tea.steepTime}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pb-4 border-b border-[#5a5a40]/15">
              <span className="text-xs uppercase tracking-wider text-[#5a5a40] font-semibold">
                Select Tin Size:
              </span>
              <div className="flex items-center gap-2 bg-[#f5f3e9] p-1 rounded-full border border-[#5a5a40]/20">
                <button
                  onClick={() => setSelectedWeight('50g')}
                  className={`px-4 py-1 rounded-full text-xs uppercase font-semibold transition-all ${
                    selectedWeight === '50g'
                      ? 'bg-[#5a5a40] text-white shadow-xs'
                      : 'text-[#5a5a40] hover:text-[#2d2d24]'
                  }`}
                >
                  50g Tin
                </button>
                <button
                  onClick={() => setSelectedWeight('100g')}
                  className={`px-4 py-1 rounded-full text-xs uppercase font-semibold transition-all ${
                    selectedWeight === '100g'
                      ? 'bg-[#5a5a40] text-white shadow-xs'
                      : 'text-[#5a5a40] hover:text-[#2d2d24]'
                  }`}
                >
                  100g Tin
                </button>
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between gap-4">
            <div>
              <span className="font-serif text-3xl font-semibold text-[#2d2d24]">
                ${currentPrice}
              </span>
              <span className="text-[10px] text-[#5a5a40] block uppercase tracking-wider">
                Direct Estate Flight
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  onClose();
                  onOpenSteepTimerForTea(tea);
                }}
                className="p-3 border border-[#5a5a40]/30 rounded-full text-[#5a5a40] hover:border-[#c5a059] hover:text-[#c5a059]"
                title="Launch Timer"
              >
                <Compass className="w-4 h-4" />
              </button>

              <button
                onClick={handleAdd}
                className={`px-6 py-3 rounded-full text-xs uppercase tracking-widest font-semibold transition-all flex items-center gap-2 shadow-md ${
                  added
                    ? 'bg-[#c5a059] text-white scale-105'
                    : 'bg-[#5a5a40] text-[#fdfcf8] hover:bg-[#3a3a28]'
                }`}
              >
                <ShoppingBag className="w-4 h-4 text-[#c5a059]" />
                <span>{added ? 'Added to Satchel' : 'Add to Satchel'}</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
