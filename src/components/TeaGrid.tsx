import React, { useState } from 'react';
import { TEA_COLLECTION, TeaProduct } from '../data/teas';
import { TeaCard } from './TeaCard';
import { Mountain } from 'lucide-react';

interface TeaGridProps {
  onAddToCart: (tea: TeaProduct, weightOption: string, customPrice: number) => void;
  onOpenDetail: (tea: TeaProduct) => void;
  onOpenSteepTimerForTea: (tea: TeaProduct) => void;
  selectedAltitude: number | null;
  onClearAltitudeFilter: () => void;
}

export const TeaGrid: React.FC<TeaGridProps> = ({
  onAddToCart,
  onOpenDetail,
  onOpenSteepTimerForTea,
  selectedAltitude,
  onClearAltitudeFilter
}) => {
  const [selectedType, setSelectedType] = useState<string>('All');

  const categories = ['All', 'White Tea', 'Oolong', 'Black Tea', 'Green Tea', 'Reserve Flight'];

  const filteredTeas = TEA_COLLECTION.filter((tea) => {
    const matchesCategory = selectedType === 'All' || tea.type === selectedType;
    const matchesAltitude = selectedAltitude === null || tea.altitudeMeters === selectedAltitude;
    return matchesCategory && matchesAltitude;
  });

  return (
    <section id="harvest" className="py-20 md:py-28 bg-[#fdfcf8] relative border-t border-[#5a5a40]/15">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs uppercase tracking-[0.3em] text-[#c5a059] font-semibold">
                Single-Origin Lots
              </span>
              <span className="h-px w-8 bg-[#c5a059]/40" />
            </div>
            <h2 className="font-serif text-4xl md:text-6xl text-[#2d2d24] font-light tracking-tight">
              A Collection Gathered by <br />
              <i className="italic text-[#5a5a40]">Altitude & Mist.</i>
            </h2>
          </div>

          <p className="text-sm text-[#2d2d24]/70 max-w-md leading-relaxed font-normal">
            At these high Himalayan elevations, frigid nights and fierce mountain light concentrate volatile aromatic oils, yielding a liquor of unmatched clarity and nectar sweetness.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12 pb-6 border-b border-[#5a5a40]/15">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedType(cat)}
                className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition-all ${
                  selectedType === cat
                    ? 'bg-[#5a5a40] text-[#fdfcf8] shadow-xs'
                    : 'bg-[#f5f3e9] text-[#5a5a40] hover:border-[#c5a059] hover:text-[#2d2d24] border border-[#5a5a40]/15'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {selectedAltitude !== null && (
            <div className="flex items-center gap-2 bg-[#c5a059]/15 border border-[#c5a059]/30 px-4 py-1.5 rounded-full text-xs text-[#2d2d24]">
              <Mountain className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Filtering Altitude: <strong>{selectedAltitude} m</strong></span>
              <button
                onClick={onClearAltitudeFilter}
                className="ml-2 text-[#5a5a40] hover:text-[#2d2d24] underline text-[10px] uppercase font-bold"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        {filteredTeas.length === 0 ? (
          <div className="text-center py-16 bg-[#f5f3e9] rounded-2xl border border-[#5a5a40]/15">
            <Mountain className="w-10 h-10 text-[#c5a059] mx-auto mb-3" />
            <h3 className="font-serif text-2xl text-[#2d2d24] mb-2">No teas found at this specific altitude</h3>
            <p className="text-sm text-[#5a5a40] mb-6">Try clearing altitude or category filters to view the full harvest collection.</p>
            <button
              onClick={() => {
                setSelectedType('All');
                onClearAltitudeFilter();
              }}
              className="px-6 py-2.5 bg-[#5a5a40] text-[#fdfcf8] rounded-full text-xs uppercase tracking-widest"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {filteredTeas.map((tea) => (
              <TeaCard
                key={tea.id}
                tea={tea}
                onAddToCart={onAddToCart}
                onOpenDetail={onOpenDetail}
                onOpenSteepTimerForTea={onOpenSteepTimerForTea}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
