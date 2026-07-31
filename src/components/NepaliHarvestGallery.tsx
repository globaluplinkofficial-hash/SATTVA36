import React from 'react';
import { motion } from 'motion/react';
import { Camera, Sparkles, Heart, Sun, Mountain } from 'lucide-react';

export const NepaliHarvestGallery: React.FC = () => {
  const photos = [
    {
      id: 'doko-harvest',
      src: '/src/assets/images/nepali_tea_harvest_doko_1785428678508.jpg',
      title: 'Hand-Harvesting with Bamboo Doko',
      subtitle: 'Ilam Highlands · 2,400 meters',
      caption: 'Local harvesters carrying hand-woven bamboo doko baskets across mist-shrouded mountain terraces.',
      aspect: 'col-span-1 md:col-span-2 aspect-[16/9]',
    },
    {
      id: 'dew-leaves',
      src: '/src/assets/images/nepali_tea_leaves_hand_1785428695091.jpg',
      title: 'Two Leaves & A Bud',
      subtitle: 'Dawn Pluck · Himalayan Dew',
      caption: 'Only the tender terminal shoots gathered before sunrise, preserving delicate floral aromatics.',
      aspect: 'col-span-1 aspect-[4/3]',
    },
    {
      id: 'copper-brew',
      src: '/src/assets/images/nepali_tea_kettle_cup_1785428710916.jpg',
      title: 'Traditional Himalayan Brew',
      subtitle: 'Handcrafted Copper Kettle',
      caption: 'Steeped in pure spring water heated over open wood flame in alpine highlander homes.',
      aspect: 'col-span-1 aspect-[4/3]',
    },
    {
      id: 'tea-estate',
      src: 'https://media.base44.com/images/public/6a6a1ee817c3737983c7373b/4da9130ba_generated_828819eb.png',
      title: 'Misty Tea Terraces of Ilam',
      subtitle: 'Shrouded in Cloud Mists 200 Days a Year',
      caption: 'Extreme high-altitude gardens where thin mountain air forces tea leaves to store intense natural sweetness.',
      aspect: 'col-span-1 md:col-span-2 aspect-[16/9]',
    }
  ];

  return (
    <section id="culture" className="py-20 px-6 md:px-12 bg-[#fafaf7] relative border-t border-black/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/15 text-[#d4af37] border border-[#d4af37]/30 text-[10px] font-bold uppercase tracking-widest mb-3">
            <Camera className="w-3.5 h-3.5" />
            <span>Nepali Tea Culture & Harvest Stories</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-[#1a1a18] font-normal tracking-tight">
            Human Hands. Himalayan Mist. Pure Leaf.
          </h2>
          <p className="text-xs md:text-sm text-[#4a4a35] mt-3 leading-relaxed">
            Every leaf is hand-gathered by local families in Nepal’s high altitude gardens. No industrial machinery — only traditional care, patience, and authentic tea craft.
          </p>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-3xl bg-white/80 border border-white shadow-md hover:shadow-xl transition-all ${photo.aspect}`}
            >
              <img
                src={photo.src}
                alt={photo.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a18]/80 via-[#1a1a18]/20 to-transparent" />

              <div className="absolute bottom-0 inset-x-0 p-6 text-white space-y-1">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#d4af37] bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20 inline-block mb-1">
                  {photo.subtitle}
                </span>
                <h3 className="font-serif text-xl md:text-2xl font-normal text-white">
                  {photo.title}
                </h3>
                <p className="text-xs text-white/80 font-sans leading-relaxed max-w-xl">
                  {photo.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
