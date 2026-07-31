import React, { useState, useEffect } from 'react';
import { ESTATES } from '../data/teas';
import { Wind, CloudFog } from 'lucide-react';

export const BasecampWeather: React.FC = () => {
  const [timeIndex, setTimeIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeIndex((prev) => (prev + 1) % 100);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="basecamp" className="py-20 md:py-28 bg-[#2d2d24] text-[#fdfcf8] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#c5a059]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#c5a059] font-bold block mb-3">
              Basecamp · Live Origin Atmospheric Stream
            </span>
            <h2 className="font-serif text-4xl md:text-6xl text-[#fdfcf8] font-light">
              Right Now, at the <br />
              <i className="italic text-[#c5a059]">Mountain Source.</i>
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#fdfcf8]/70 bg-[#fdfcf8]/10 px-4 py-2 rounded-full border border-[#fdfcf8]/15">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Live Telematic Feed · Nepal Standard Time</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ESTATES.map((estate, idx) => {
            const tempVariation = Math.sin((timeIndex + idx * 2) / 5) * 1.5;
            const currentTemp = Math.round(estate.baseTemp + tempVariation);

            return (
              <div
                key={estate.id}
                className="p-6 bg-[#fdfcf8]/5 border border-[#fdfcf8]/15 rounded-2xl backdrop-blur-xs hover:border-[#c5a059]/50 transition-all group"
              >
                <div className="flex items-center justify-between text-[#fdfcf8]/60 mb-4">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#c5a059]">
                    {estate.name}
                  </span>
                  <CloudFog className="w-4 h-4 text-[#c5a059]" />
                </div>

                <div className="flex items-baseline gap-2 mb-4">
                  <span className="font-serif text-5xl font-light tabular-nums text-[#fdfcf8]">
                    {currentTemp}°
                  </span>
                  <span className="text-xs text-[#fdfcf8]/60">C</span>
                </div>

                <div className="space-y-2 text-xs text-[#fdfcf8]/70 pt-4 border-t border-[#fdfcf8]/10">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-wider text-[#fdfcf8]/50">Condition</span>
                    <span className="font-medium text-[#fdfcf8]">{estate.condition}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-wider text-[#fdfcf8]/50">Elevation</span>
                    <span className="font-medium text-[#c5a059]">{estate.elevation}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-wider text-[#fdfcf8]/50">Wind</span>
                    <span className="flex items-center gap-1 font-medium text-[#fdfcf8]">
                      <Wind className="w-3 h-3 text-[#c5a059]" /> {estate.windSpeed} km/h
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
