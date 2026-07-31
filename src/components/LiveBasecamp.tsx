import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ESTATES } from '../data/teas';
import { Cloud, Wind, MapPin, Clock, Compass, Sparkles, Thermometer } from 'lucide-react';

export const LiveBasecamp: React.FC = () => {
  const [nepalTime, setNepalTime] = useState<string>('');
  const [temps, setTemps] = useState<Record<string, number>>(() => {
    const map: Record<string, number> = {};
    ESTATES.forEach((e) => {
      map[e.id] = e.baseTemp;
    });
    return map;
  });

  // Clock Update
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const nepalDate = new Date(utc + 3600000 * 5.75);
      setNepalTime(
        nepalDate.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Subtle Live Temperature Tick Simulation
  useEffect(() => {
    const tickInterval = setInterval(() => {
      setTemps((prev) => {
        const next = { ...prev };
        const randomEstate = ESTATES[Math.floor(Math.random() * ESTATES.length)];
        if (randomEstate) {
          const delta = (Math.random() - 0.5) * 0.4;
          next[randomEstate.id] = Number((randomEstate.baseTemp + delta).toFixed(1));
        }
        return next;
      });
    }, 4000);

    return () => clearInterval(tickInterval);
  }, []);

  return (
    <section id="basecamp" className="py-24 px-6 md:px-12 bg-[#1a1a18] text-[#fafaf7] relative overflow-hidden border-t border-[#d4af37]/20">
      
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-[#d4af37] font-bold mb-3 flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#d4af37] animate-spin" style={{ animationDuration: '24s' }} />
              <span>Basecamp · Live Atmospheric Origin Feed</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white">
              Right Now, at the <span className="italic font-serif text-[#d4af37]">Source.</span>
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-md px-6 py-3.5 rounded-2xl border border-white/20 flex items-center gap-3 shadow-lg"
          >
            <Clock className="w-5 h-5 text-[#d4af37]" />
            <div>
              <div className="text-[10px] uppercase tracking-widest text-white/60 font-semibold">
                Nepal Standard Time (NPT UTC+5:45)
              </div>
              <div className="font-serif text-2xl font-bold text-[#d4af37] tabular-nums">
                {nepalTime || '11:45:00 AM'}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Estate Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ESTATES.slice(0, 4).map((loc, idx) => {
            const currentTemp = temps[loc.id] ?? loc.baseTemp;

            return (
              <motion.div
                key={loc.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-[#d4af37]/60 hover:bg-white/10 transition-all duration-500 group relative shadow-md"
              >
                <div className="flex items-center justify-between text-[#d4af37] text-[10px] uppercase tracking-widest font-bold mb-4">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/30">
                    {loc.elevation}
                  </span>
                  <MapPin className="w-4 h-4 group-hover:scale-125 transition-transform text-[#d4af37]" />
                </div>

                <h3 className="font-serif text-2xl text-white font-normal mb-1">
                  {loc.name}
                </h3>
                <p className="text-[11px] text-white/50 font-mono mb-6">
                  {loc.coordinates}
                </p>

                <div className="flex items-end gap-2 mb-4">
                  <motion.span
                    key={currentTemp}
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    className="font-serif text-5xl font-bold text-white tabular-nums"
                  >
                    {currentTemp}°
                  </motion.span>
                  <span className="text-xs text-[#d4af37] mb-2 font-bold uppercase">C</span>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/70 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Wind className="w-3.5 h-3.5 text-[#d4af37]" />
                    {loc.windSpeed} km/h
                  </span>
                  <span className="flex items-center gap-1.5 truncate max-w-[120px]">
                    <Cloud className="w-3.5 h-3.5 text-[#d4af37]" />
                    {loc.condition}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
