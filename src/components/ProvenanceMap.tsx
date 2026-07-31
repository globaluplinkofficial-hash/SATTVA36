import React, { useState } from 'react';
import { ESTATES, EstateLocation } from '../data/teas';
import { MapPin, Mountain, Wind, Thermometer, Droplets } from 'lucide-react';

export const ProvenanceMap: React.FC = () => {
  const [selectedEstate, setSelectedEstate] = useState<EstateLocation>(ESTATES[0]);

  return (
    <section id="provenance" className="py-20 md:py-28 bg-[#f5f3e9] relative border-t border-[#5a5a40]/15">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs uppercase tracking-[0.3em] text-[#c5a059] font-semibold">
              Terroir & Geographic Origin
            </span>
            <span className="h-px w-8 bg-[#c5a059]/40" />
          </div>
          <h2 className="font-serif text-4xl md:text-6xl text-[#2d2d24] font-light tracking-tight">
            Provenance of the <br />
            <i className="italic text-[#5a5a40]">Nepali Himalaya.</i>
          </h2>
          <p className="mt-4 text-sm md:text-base text-[#2d2d24]/80 leading-relaxed font-normal">
            We partner directly with twelve family micro-estates clinging to the high ridges of Nepal — from the emerald terraces of Ilam to the windswept slopes of Dhankuta and Taplejung.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-5 space-y-3">
            {ESTATES.map((estate) => {
              const active = selectedEstate.id === estate.id;
              return (
                <div
                  key={estate.id}
                  onClick={() => setSelectedEstate(estate)}
                  className={`p-6 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    active
                      ? 'bg-[#5a5a40] text-[#fdfcf8] border-[#5a5a40] shadow-md scale-[1.01]'
                      : 'bg-[#fdfcf8] text-[#2d2d24] border-[#5a5a40]/15 hover:border-[#c5a059]'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-2.5 rounded-full ${active ? 'bg-[#c5a059] text-white' : 'bg-[#f5f3e9] text-[#5a5a40]'}`}>
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-medium">{estate.name}</h3>
                      <p className={`text-xs uppercase tracking-wider mt-1 ${active ? 'text-[#c5a059]' : 'text-[#5a5a40]'}`}>
                        {estate.region} · {estate.elevation}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className={`font-serif text-lg ${active ? 'text-white' : 'text-[#2d2d24]'}`}>
                      {estate.baseTemp}°C
                    </span>
                    <span className={`block text-[10px] uppercase tracking-widest ${active ? 'text-white/70' : 'text-[#5a5a40]'}`}>
                      {estate.condition.split('·')[0]}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-[#fdfcf8] border border-[#5a5a40]/20 rounded-2xl p-6 md:p-10 shadow-lg relative overflow-hidden">
            
            <div className="flex items-center justify-between pb-6 border-b border-[#5a5a40]/15 mb-6">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#c5a059] font-bold">
                  Estate Coordinates
                </span>
                <h3 className="font-serif text-3xl text-[#2d2d24] font-medium mt-1">
                  {selectedEstate.name}
                </h3>
              </div>
              <span className="text-xs font-mono text-[#5a5a40] bg-[#f5f3e9] px-3 py-1.5 rounded-md border border-[#5a5a40]/15">
                {selectedEstate.coordinates}
              </span>
            </div>

            <p className="text-sm md:text-base leading-relaxed text-[#2d2d24]/85 mb-8">
              {selectedEstate.description}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-[#5a5a40]/15">
              <div className="p-4 bg-[#f5f3e9] rounded-xl">
                <Mountain className="w-4 h-4 text-[#c5a059] mb-2" />
                <span className="block text-[10px] uppercase tracking-wider text-[#5a5a40]">Elevation</span>
                <span className="font-serif text-xl font-semibold text-[#2d2d24]">{selectedEstate.elevation}</span>
              </div>

              <div className="p-4 bg-[#f5f3e9] rounded-xl">
                <Droplets className="w-4 h-4 text-[#c5a059] mb-2" />
                <span className="block text-[10px] uppercase tracking-wider text-[#5a5a40]">Mist Density</span>
                <span className="font-serif text-sm font-semibold text-[#2d2d24] truncate">{selectedEstate.mistDensity}</span>
              </div>

              <div className="p-4 bg-[#f5f3e9] rounded-xl">
                <Thermometer className="w-4 h-4 text-[#c5a059] mb-2" />
                <span className="block text-[10px] uppercase tracking-wider text-[#5a5a40]">Base Climate</span>
                <span className="font-serif text-xl font-semibold text-[#2d2d24]">{selectedEstate.baseTemp}°C</span>
              </div>

              <div className="p-4 bg-[#f5f3e9] rounded-xl">
                <Wind className="w-4 h-4 text-[#c5a059] mb-2" />
                <span className="block text-[10px] uppercase tracking-wider text-[#5a5a40]">Mountain Wind</span>
                <span className="font-serif text-xl font-semibold text-[#2d2d24]">{selectedEstate.windSpeed} km/h</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-[#5a5a40]/10 border border-[#5a5a40]/20 rounded-xl flex items-center justify-between text-xs text-[#2d2d24]">
              <span className="font-semibold text-[#5a5a40] uppercase tracking-wider">Soil Profile:</span>
              <span className="italic font-serif text-sm">{selectedEstate.soil}</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
