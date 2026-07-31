import React from 'react';
import { Phone, Mail } from 'lucide-react';

export const FounderStory: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#f5f3e9] relative border-t border-[#5a5a40]/15">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-[#5a5a40]/20 bg-[#2d2d24]">
              <img
                src="https://media.base44.com/images/public/6a6a1ee817c3737983c7373b/c38cb95a2_generated_33432f47.png"
                alt="Shabdik Zoce, founder of Sangri-La Tea Collective"
                className="w-full h-full object-cover grayscale contrast-110"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-[#2d2d24] via-transparent to-transparent opacity-80" />

              <div className="absolute bottom-6 left-6 right-6 p-4 bg-[#fdfcf8]/95 backdrop-blur-md rounded-2xl border border-[#5a5a40]/20">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-serif text-2xl text-[#2d2d24] font-medium">Shabdik Zoce</h4>
                    <span className="text-[10px] uppercase tracking-widest text-[#5a5a40] block font-semibold">
                      Founder & Tea Master
                    </span>
                  </div>
                  <span className="p-2 bg-[#5a5a40] text-[#c5a059] rounded-full text-xs font-bold">
                    Age 16
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs uppercase tracking-[0.3em] text-[#c5a059] font-semibold">
                About the Ascender
              </span>
              <span className="h-px w-8 bg-[#c5a059]/40" />
            </div>

            <h2 className="font-serif text-4xl md:text-6xl text-[#2d2d24] font-light leading-tight mb-6">
              Shabdik Zoce. <br />
              <i className="italic text-[#5a5a40]">The Quiet Hand Behind Sangri-La.</i>
            </h2>

            <p className="text-sm md:text-base leading-relaxed text-[#2d2d24]/85 mb-6">
              Sixteen years old, a high school student at <strong>St. Xavier’s College in Kathmandu</strong>, and the quiet hand behind Sangri-La. What began as a fascination with the mist-bound tea ridges of the Nepali Himalaya became a passionate pursuit — to bottle the altitude, the patience, and the ritual of a single-origin leaf.
            </p>

            <p className="text-sm md:text-base leading-relaxed text-[#2d2d24]/85 mb-8">
              Between classes, labs, and exams, Shabdik sources each lot himself, working hand-in-hand with micro-estates in Ilam, Taplejung, and Dhankuta. He steeps the discipline of a student into the craft of a grower. This is a collective of one — for now.
            </p>

            <div className="p-6 bg-[#fdfcf8] border border-[#5a5a40]/20 rounded-2xl shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#5a5a40] font-bold block mb-1">
                  Direct Line & Estate Inquiries
                </span>
                <p className="text-xs text-[#2d2d24]/80">
                  Reach the founder directly for custom lot reserves, wholesale, or estate visits.
                </p>
              </div>

              <div className="flex flex-col gap-1 text-xs text-[#2d2d24] font-semibold shrink-0">
                <a href="tel:+9779861695051" className="flex items-center gap-2 text-[#5a5a40] hover:text-[#c5a059]">
                  <Phone className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>+977 9861 695 051</span>
                </a>
                <a href="mailto:shabdik@sangrila.base44.app" className="flex items-center gap-2 text-[#5a5a40] hover:text-[#c5a059]">
                  <Mail className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>Direct Inquiry</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
