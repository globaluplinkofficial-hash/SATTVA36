import React from 'react';
import { motion } from 'motion/react';
import { Phone, BookOpen, Mountain, Sparkles, Compass } from 'lucide-react';

export const FounderSection: React.FC = () => {
  return (
    <section id="founder" className="py-24 px-6 md:px-12 bg-[#fafaf7] border-t border-black/5 relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none animate-float-slow" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Founder Arch Frame */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="arch-image w-full aspect-[4/5] bg-white/80 border border-white p-2 overflow-hidden shadow-2xl relative group liquid-glass">
                <div className="w-full h-full arch-image overflow-hidden relative">
                  <img
                    src="https://media.base44.com/images/public/6a6a1ee817c3737983c7373b/c38cb95a2_generated_33432f47.png"
                    alt="Shabdik Zoce, Founder of Sattva Tea Co."
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a18]/70 via-transparent to-transparent" />
                </div>

                {/* Floating Founder Badge */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="absolute bottom-4 left-4 right-4 liquid-glass p-4 rounded-2xl border border-white shadow-xl flex items-center justify-between"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#d4af37] block">
                      FOUNDER & CULTIVATOR
                    </span>
                    <span className="font-serif text-xl font-medium text-[#1a1a18]">Shabdik Zoce</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#138e3a] bg-[#138e3a]/10 px-2.5 py-1 rounded-full border border-[#138e3a]/20">
                    Kathmandu ✓
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Founder Narrative */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/15 text-[#d4af37] border border-[#d4af37]/30 text-[10px] font-bold uppercase tracking-widest mb-3">
              <Mountain className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>About the Ascender & Visionary</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1a1a18] font-normal tracking-tight mb-6">
              Driven by <span className="italic font-serif text-[#4a4a35]">Altitude & Curiosity.</span>
            </h2>

            <div className="accent-line mb-8" />

            <div className="space-y-5 text-xs md:text-sm text-[#1a1a18]/85 leading-relaxed font-sans">
              <p>
                Sixteen years old, a high schooler at St. Xavier’s College in Kathmandu, and the quiet hand behind <strong className="font-serif italic font-normal text-[#4a4a35]">SATTVA</strong>. What began as a fascination with the mist-bound tea ridges of the Nepali Himalaya became a pursuit — to bottle the altitude, the patience, and the ritual of single-origin leaves.
              </p>
              <p>
                Between classes, exams, and mountain journeys, he collaborates directly with family growers in Ilam, Dhankuta, and Taplejung. Sourcing each micro-lot by hand, he steeps the discipline of a student into the craft of an authentic grower.
              </p>
              
              <blockquote className="italic font-serif text-lg text-[#4a4a35] border-l-2 border-[#d4af37] pl-4 my-6 py-1 bg-white/50 rounded-r-xl">
                “This is a collective built on reverence for high-altitude mist and leaf — one small batch at a time.”
              </blockquote>
            </div>

            {/* Quick Contact & School Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-6 border-t border-black/10">
              <motion.div
                whileHover={{ y: -3 }}
                className="p-4 rounded-2xl bg-white/80 border border-black/5 flex items-center gap-3.5 shadow-2xs"
              >
                <div className="p-2.5 rounded-xl bg-[#d4af37]/15 text-[#d4af37]">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-bold">
                    Education & Roots
                  </div>
                  <div className="text-xs font-bold text-[#1a1a18]">St. Xavier's, Kathmandu</div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -3 }}
                className="p-4 rounded-2xl bg-white/80 border border-black/5 flex items-center gap-3.5 shadow-2xs"
              >
                <div className="p-2.5 rounded-xl bg-[#138e3a]/15 text-[#138e3a]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-bold">
                    Direct Founder Line
                  </div>
                  <a href="tel:+9779861695051" className="text-xs font-bold text-[#1a1a18] hover:text-[#d4af37] transition-colors">
                    +977 9861 695 051
                  </a>
                </div>
              </motion.div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
