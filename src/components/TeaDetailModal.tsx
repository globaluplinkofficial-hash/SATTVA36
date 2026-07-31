import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TeaProduct } from '../data/teas';
import { X, Mountain, Thermometer, Clock, Droplets, ShoppingBag, ShieldCheck, Compass } from 'lucide-react';

interface TeaDetailModalProps {
  tea: TeaProduct | null;
  onClose: () => void;
  onAddToCart: (tea: TeaProduct) => void;
  onStartSteep?: (tea: TeaProduct) => void;
}

export const TeaDetailModal: React.FC<TeaDetailModalProps> = ({
  tea,
  onClose,
  onAddToCart,
  onStartSteep,
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'brewing' | 'origin'>('profile');

  if (!tea) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#2d2d24]/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0"
          onClick={onClose}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-[#fdfcf8] rounded-3xl overflow-hidden shadow-2xl border border-[#5a5a40]/20 z-10 max-h-[90vh] flex flex-col md:flex-row"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 z-20 p-2.5 rounded-full bg-[#fdfcf8]/80 text-[#5a5a40] hover:text-[#2d2d24] hover:bg-[#f5f3e9] transition-all border border-[#5a5a40]/20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Column Image */}
          <div className="md:w-5/12 bg-[#f5f3e9] p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#5a5a40]/15 relative">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-[#fdfcf8] border border-[#c5a059]/40 text-[10px] uppercase tracking-widest text-[#c5a059] font-semibold flex items-center gap-1.5 shadow-xs">
                  <Mountain className="w-3 h-3" />
                  {tea.elevation}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#5a5a40] font-medium">
                  {tea.harvestSeason}
                </span>
              </div>

              <div className="relative w-full h-[260px] md:h-[320px] rounded-t-[140px] rounded-b-2xl overflow-hidden shadow-lg border border-[#5a5a40]/20 my-2">
                <img
                  src={tea.image}
                  alt={tea.name}
                  className="w-full h-full object-cover object-center"
                />

                <div className="absolute bottom-4 left-4 bg-[#fdfcf8]/90 backdrop-blur-md p-2 rounded-xl border border-[#5a5a40]/20 flex items-center gap-2 shadow-sm">
                  <div
                    className="w-5 h-5 rounded-full border border-black/10"
                    style={{ backgroundColor: tea.liquor }}
                  />
                  <span className="text-[10px] uppercase tracking-wider text-[#2d2d24] font-medium">
                    Liquor Hue
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#5a5a40]/15 grid grid-cols-2 gap-4">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#5a5a40] font-semibold">
                  Estate
                </span>
                <p className="font-serif text-lg text-[#2d2d24]">{tea.estate}</p>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#5a5a40] font-semibold">
                  Weight
                </span>
                <p className="font-serif text-lg text-[#2d2d24]">{tea.weight}</p>
              </div>
            </div>
          </div>

          {/* Right Column Details */}
          <div className="md:w-7/12 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="mb-6">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#c5a059] font-bold">
                  Single Estate Micro-Lot
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#2d2d24] font-normal mt-1">
                  {tea.name}
                </h2>
                <p className="text-xs italic font-serif text-[#5a5a40] mt-1">
                  Notes: {tea.notes}
                </p>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-[#5a5a40]/15 mb-6 space-x-6">
                {(['profile', 'brewing', 'origin'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 text-xs uppercase tracking-widest font-medium transition-all relative ${
                      activeTab === tab
                        ? 'text-[#2d2d24]'
                        : 'text-[#5a5a40]/60 hover:text-[#5a5a40]'
                    }`}
                  >
                    {tab === 'profile' && 'Flavor Profile'}
                    {tab === 'brewing' && 'Steep Guide'}
                    {tab === 'origin' && 'Highland Story'}
                    {activeTab === tab && (
                      <motion.div
                        layoutId="modalTabIndicator"
                        className="absolute bottom-0 inset-x-0 h-[2px] bg-[#c5a059]"
                      />
                    )}
                  </button>
                ))}
              </div>

              {activeTab === 'profile' && (
                <div className="space-y-4 text-xs text-[#2d2d24]/80 leading-relaxed font-sans">
                  <p>{tea.description}</p>
                  <div className="p-4 rounded-xl bg-[#f5f3e9] border border-[#5a5a40]/15 space-y-2">
                    <div className="flex justify-between">
                      <span className="font-semibold text-[#5a5a40]">Aroma Intensity</span>
                      <span className="text-[#c5a059] font-bold">High</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold text-[#5a5a40]">Sweetness</span>
                      <span className="text-[#c5a059] font-bold">Floral & Dewy</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'brewing' && (
                <div className="space-y-6">
                  <div className="p-4 rounded-2xl bg-[#f5f3e9] border border-[#5a5a40]/15 grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-full bg-[#fdfcf8] text-[#c5a059]">
                        <Thermometer className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase text-[#5a5a40]">Temp</span>
                        <p className="font-serif text-2xl font-medium text-[#2d2d24]">{tea.steepTemp}°C</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-full bg-[#fdfcf8] text-[#c5a059]">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase text-[#5a5a40]">Time</span>
                        <p className="font-serif text-2xl font-medium text-[#2d2d24]">
                          {Math.floor(tea.steepTimeSeconds / 60)}m
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'origin' && (
                <div className="space-y-4 text-xs text-[#2d2d24]/85 leading-relaxed">
                  <div className="p-4 rounded-xl bg-[#f5f3e9] border border-[#5a5a40]/15 flex items-center gap-3">
                    <Compass className="w-6 h-6 text-[#c5a059] shrink-0" />
                    <div>
                      <div className="font-medium text-[#2d2d24]">{tea.estate} Regional Garden</div>
                      <div className="text-[10px] text-[#5a5a40]">Highland Terraces in Nepal</div>
                    </div>
                  </div>
                  <p>
                    Cultivated on steep ridges where morning mists shield buds before midday sunshine, yielding distinct floral complexity.
                  </p>
                  <div className="flex items-center gap-2 text-[11px] text-[#5a5a40] italic font-serif">
                    <ShieldCheck className="w-4 h-4 text-[#c5a059]" />
                    <span>100% Organically Grown • Single Origin</span>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 mt-6 border-t border-[#5a5a40]/15 flex items-center justify-between gap-4">
              <div>
                <span className="font-serif text-3xl font-medium text-[#2d2d24]">${tea.price}</span>
                <span className="text-[10px] text-[#2d2d24]/60 ml-1">/ {tea.weight}</span>
              </div>

              <div className="flex items-center gap-3">
                {onStartSteep && (
                  <button
                    onClick={() => {
                      onClose();
                      onStartSteep(tea);
                    }}
                    className="px-4 py-3 rounded-full border border-[#5a5a40]/30 text-[#5a5a40] hover:text-[#c5a059] hover:border-[#c5a059] text-xs uppercase tracking-widest font-semibold flex items-center gap-2"
                  >
                    <Droplets className="w-4 h-4 text-[#c5a059]" />
                    <span>Steep Ritual</span>
                  </button>
                )}

                <button
                  onClick={() => {
                    onAddToCart(tea);
                  }}
                  className="px-6 py-3 rounded-full bg-[#5a5a40] text-[#fdfcf8] hover:bg-[#3a3a28] transition-all text-xs uppercase tracking-widest font-semibold shadow-md flex items-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Satchel</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
