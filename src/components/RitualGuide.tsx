import React from 'react';
import { RITUAL_STEPS } from '../data/teas';
import { Compass } from 'lucide-react';

interface RitualGuideProps {
  onOpenSteepTimer: () => void;
}

export const RitualGuide: React.FC<RitualGuideProps> = ({ onOpenSteepTimer }) => {
  return (
    <section id="ritual" className="py-20 md:py-28 bg-[#fdfcf8] relative border-t border-[#5a5a40]/15">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="h-px w-8 bg-[#c5a059]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#c5a059] font-semibold">
              The Three Thresholds
            </span>
            <span className="h-px w-8 bg-[#c5a059]" />
          </div>

          <h2 className="font-serif text-4xl md:text-6xl text-[#2d2d24] font-light tracking-tight">
            Three Movements to a <br />
            <i className="italic text-[#5a5a40]">Clear Himalayan Cup.</i>
          </h2>

          <p className="mt-4 text-sm text-[#2d2d24]/80 leading-relaxed">
            High-altitude leaves reward patience. Follow the descent — each step is a threshold the leaf must cross before it surrenders its nectar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {RITUAL_STEPS.map((step) => (
            <div
              key={step.num}
              className="p-8 bg-[#f5f3e9] border border-[#5a5a40]/15 rounded-2xl relative overflow-hidden group hover:border-[#c5a059] transition-all"
            >
              <div className="accent-line mb-6" />
              
              <span className="font-serif text-5xl font-light text-[#c5a059]/80 block mb-2">
                {step.num}
              </span>

              <h3 className="font-serif text-2xl text-[#2d2d24] font-medium mb-1">
                {step.title}
              </h3>

              <span className="text-[10px] uppercase tracking-widest text-[#5a5a40] block mb-4 font-semibold">
                {step.subtitle}
              </span>

              <p className="text-xs leading-relaxed text-[#2d2d24]/80">
                {step.body}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-[#5a5a40] text-[#fdfcf8] p-8 md:p-12 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#c5a059] font-bold block mb-2">
              Interactive Extraction Guide
            </span>
            <h3 className="font-serif text-3xl md:text-4xl font-light">
              Master the Steep Temperature & Timing.
            </h3>
            <p className="text-xs md:text-sm text-[#fdfcf8]/80 mt-2 max-w-xl">
              Launch our live high-altitude timer calibrated specifically for Silver Mist white tea, Amber Oolong, and Ruby Dablam.
            </p>
          </div>

          <button
            onClick={onOpenSteepTimer}
            className="px-8 py-3.5 bg-[#c5a059] text-white rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#b08b45] transition-all shadow-md flex items-center gap-2 shrink-0"
          >
            <Compass className="w-4 h-4" />
            <span>Launch Steep Timer</span>
          </button>
        </div>

      </div>
    </section>
  );
};
