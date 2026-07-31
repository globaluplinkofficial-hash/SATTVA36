import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Tag, Check, ShoppingBag, ArrowRight, Mountain, Compass, RefreshCw } from 'lucide-react';
import { TEAS, TeaProduct } from '../data/teas';

interface AIDealFinderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddBundleToCart: (teas: TeaProduct[], couponCode: string, discountPercent: number) => void;
}

interface AIDeal {
  id: string;
  title: string;
  nepaliTitle: string;
  discountPercent: number;
  originalPrice: number;
  dealPrice: number;
  teaIds: string[];
  badge: string;
  reasoning: string;
  couponCode: string;
}

export const AIDealFinderModal: React.FC<AIDealFinderModalProps> = ({
  isOpen,
  onClose,
  onAddBundleToCart,
}) => {
  const [budget, setBudget] = useState<number>(75);
  const [preference, setPreference] = useState<string>('Floral & White Teas');
  const [altitude, setAltitude] = useState<string>('Highest Altitude (2,400m)');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [deals, setDeals] = useState<AIDeal[]>([
    {
      id: 'deal-everest-trio',
      title: 'Everest Peak Elevation Trio',
      nepaliTitle: 'सगरमाथा शिखर त्रिवेणी',
      discountPercent: 25,
      originalPrice: 98,
      dealPrice: 73.5,
      teaIds: ['silver-mist', 'amber-oolong', 'everest-green'],
      badge: '25% OFF · AI Peak Pick',
      reasoning: 'Curated for high-altitude floral clarity combining 2,400m Ilam Silver Mist with 2,100m Amber Oolong and 2,200m Mustang Green.',
      couponCode: 'EVEREST25'
    },
    {
      id: 'deal-solstice-duo',
      title: 'Highland Solstice Duo',
      nepaliTitle: 'उच्च पहाडी सोल्स्टिस जोडी',
      discountPercent: 20,
      originalPrice: 73,
      dealPrice: 58.4,
      teaIds: ['annapurna-gold', 'ruby-dablam'],
      badge: '20% OFF · Collector Reserve',
      reasoning: 'Pairing rare winter micro-lot Annapurna Gold (2,050m) with rich malted Ruby Dablam (1,850m) for deep mountain warmth.',
      couponCode: 'SOLSTICE20'
    }
  ]);
  const [aiNotes, setAiNotes] = useState<string>(
    "Gemini AI has evaluated current micro-lot harvests from Ilam, Taplejung, and Dhankuta to form highest-value high-altitude bundles."
  );
  const [appliedDealId, setAppliedDealId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFetchAIDeals = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/ai-deals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ budget, preference, altitudePreference: altitude })
      });
      const data = await res.json();
      if (data.deals && Array.isArray(data.deals)) {
        setDeals(data.deals);
      }
      if (data.aiNotes) {
        setAiNotes(data.aiNotes);
      }
    } catch (e) {
      console.error("AI Deals fetch error:", e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApplyBundle = (deal: AIDeal) => {
    const bundledTeas = deal.teaIds
      .map((id) => TEAS.find((t) => t.id === id))
      .filter(Boolean) as TeaProduct[];

    onAddBundleToCart(bundledTeas, deal.couponCode, deal.discountPercent);
    setAppliedDealId(deal.id);
    setTimeout(() => {
      onClose();
      setAppliedDealId(null);
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1a1a18]/70 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-3xl liquid-glass rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/80 my-8 overflow-hidden"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/80 text-[#4a4a35] hover:text-[#1a1a18] hover:bg-white transition-all shadow-xs"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/40 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#d4af37] animate-pulse" />
              AI Deal Finder & Curator
            </span>
            <span className="text-xs font-serif italic text-[#4a4a35]">नेपाल विशेष अफर</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl text-[#1a1a18] font-normal">
            Himalayan <i className="font-serif italic text-[#4a4a35]">Smart Deals</i>
          </h2>
          <p className="text-xs text-[#1a1a18]/70 mt-1 mb-6">
            Gemini AI analyzes real-time micro-lot stocks from Ilam, Taplejung, and Mustang to build custom discounted bundles tailored to your budget.
          </p>

          {/* Controls: Budget & Preferences */}
          <div className="p-5 rounded-2xl bg-white/80 backdrop-blur-md border border-white shadow-xs mb-6 space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Budget Slider */}
              <div>
                <label className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-bold block mb-1">
                  Budget Limit: <span className="text-[#d4af37] font-serif text-sm">${budget}</span>
                </label>
                <input
                  type="range"
                  min="30"
                  max="150"
                  step="5"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full h-2 bg-[#fafaf7] rounded-lg appearance-none cursor-pointer accent-[#d4af37] border border-black/10"
                />
              </div>

              {/* Flavor Preference Select */}
              <div>
                <label className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-bold block mb-1">
                  Flavor Profile
                </label>
                <select
                  value={preference}
                  onChange={(e) => setPreference(e.target.value)}
                  className="w-full text-xs bg-[#fafaf7] border border-black/10 rounded-xl p-2 font-medium text-[#1a1a18] focus:outline-none focus:ring-1 focus:ring-[#d4af37]"
                >
                  <option value="Floral & White Teas">Floral & White Teas</option>
                  <option value="Smoky & Dark Malts">Smoky & Dark Malts</option>
                  <option value="Crisp Alpine Greens">Crisp Alpine Greens</option>
                  <option value="Collector Solstice Reserve">Collector Solstice Reserve</option>
                </select>
              </div>

              {/* Altitude Range Select */}
              <div>
                <label className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-bold block mb-1">
                  Target Altitude
                </label>
                <select
                  value={altitude}
                  onChange={(e) => setAltitude(e.target.value)}
                  className="w-full text-xs bg-[#fafaf7] border border-black/10 rounded-xl p-2 font-medium text-[#1a1a18] focus:outline-none focus:ring-1 focus:ring-[#d4af37]"
                >
                  <option value="Highest Altitude (2,400m)">Highest Altitude (2,400m)</option>
                  <option value="Mid-Slope Terraces (2,000m+)">Mid-Slope Terraces (2,000m+)</option>
                  <option value="All Himalayan Ranges">All Himalayan Ranges</option>
                </select>
              </div>

            </div>

            {/* Generate AI Deals Button */}
            <div className="flex justify-end pt-2">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                disabled={isLoading}
                onClick={handleFetchAIDeals}
                className="px-5 py-2.5 rounded-full bg-[#4a4a35] text-white text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-md hover:bg-[#2c2c20] liquid-button"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 text-[#d4af37] animate-spin" />
                    <span>Gemini Curating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#d4af37]" />
                    <span>Recalculate AI Deals</span>
                  </>
                )}
              </motion.button>
            </div>

          </div>

          {/* AI Curator Note Banner */}
          <div className="mb-6 p-3.5 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/30 text-xs text-[#1a1a18] flex items-start gap-2.5">
            <Compass className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
            <p className="italic font-serif leading-relaxed">{aiNotes}</p>
          </div>

          {/* Deals Cards Grid */}
          <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
            {deals.map((deal) => {
              const teasInDeal = deal.teaIds
                .map((id) => TEAS.find((t) => t.id === id))
                .filter(Boolean) as TeaProduct[];

              const isApplied = appliedDealId === deal.id;

              return (
                <motion.div
                  key={deal.id}
                  whileHover={{ y: -2 }}
                  className="liquid-glass-card rounded-2xl p-5 border border-white relative overflow-hidden"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/5 pb-3 mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#d4af37] text-white text-[9px] font-bold uppercase tracking-wider shadow-2xs">
                          {deal.badge}
                        </span>
                        <span className="text-xs font-serif text-[#d4af37] italic">
                          {deal.nepaliTitle}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-medium text-[#1a1a18]">
                        {deal.title}
                      </h3>
                    </div>

                    <div className="text-right flex sm:flex-col items-center sm:items-end justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs text-[#4a4a35] line-through">${deal.originalPrice}</span>
                        <span className="font-serif text-2xl font-bold text-[#1a1a18]">${deal.dealPrice.toFixed(2)}</span>
                      </div>
                      <span className="text-[10px] font-mono font-semibold text-[#d4af37] bg-white/80 px-2 py-0.5 rounded border border-[#d4af37]/30">
                        Code: {deal.couponCode}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[#1a1a18]/75 mb-4 leading-relaxed font-sans">
                    {deal.reasoning}
                  </p>

                  {/* Included Teas Thumbnail Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex items-center gap-2">
                      {teasInDeal.map((tea) => (
                        <div key={tea.id} className="flex items-center gap-1.5 bg-white/80 px-2.5 py-1 rounded-xl border border-black/5 text-[10px]">
                          <img src={tea.image} alt={tea.name} className="w-5 h-5 rounded-full object-cover" />
                          <span className="font-medium text-[#1a1a18]">{tea.name}</span>
                          <span className="text-[#d4af37] font-semibold">({tea.elevation})</span>
                        </div>
                      ))}
                    </div>

                    {/* Action Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      disabled={isApplied}
                      onClick={() => handleApplyBundle(deal)}
                      className={`px-5 py-2 rounded-full text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-md transition-all ${
                        isApplied
                          ? 'bg-[#138e3a] text-white'
                          : 'bg-[#4a4a35] text-white hover:bg-[#2c2c20] liquid-button'
                      }`}
                    >
                      {isApplied ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Bundle Added!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4 text-[#d4af37]" />
                          <span>Claim AI Bundle</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
