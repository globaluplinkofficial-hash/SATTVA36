import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mountain, Play, Pause, RotateCcw, Wind, Gauge, Snowflake, ShoppingBag, Sparkles, Compass } from 'lucide-react';
import { TEAS, TeaProduct } from '../data/teas';
import { AltitudeFlavorChart } from './AltitudeFlavorChart';

interface AltitudeAscentExplorerProps {
  onAddToCart: (tea: TeaProduct) => void;
  onSelectTea?: (tea: TeaProduct) => void;
}

interface ElevationTier {
  meters: number;
  name: string;
  nepaliName: string;
  region: string;
  temp: string;
  pressure: string;
  oxygen: string;
  description: string;
  teaId?: string;
}

const ELEVATION_TIERS: ElevationTier[] = [
  {
    meters: 0,
    name: 'Bay of Bengal Baseline',
    nepaliName: 'समुद्र सतह (० मि)',
    region: 'Terai Plains & Sea Level',
    temp: '+28°C',
    pressure: '1013 hPa',
    oxygen: '100%',
    description: 'The atmospheric zero mark. Thick air with 100% sea-level oxygen density before ascending into the Himalayas.',
  },
  {
    meters: 1400,
    name: 'Kathmandu Valley',
    nepaliName: 'काठमाडौँ उपत्यका (१,४०० मि)',
    region: 'Central Nepal Valley',
    temp: '+20°C',
    pressure: '860 hPa',
    oxygen: '84%',
    description: 'Ancient tea trade hub where Himalayan caravans brought harvested leaves down to traditional brass teahouses.',
  },
  {
    meters: 1850,
    name: 'Dhankuta Slopes',
    nepaliName: 'धनकुटा भिरालो (१,८५० मि)',
    region: 'East Nepal Highlands',
    temp: '+15°C',
    pressure: '815 hPa',
    oxygen: '80%',
    description: 'Sun-kissed southern terraces yielding malted, chocolatey black teas like Ruby Dablam.',
    teaId: 'ruby-dablam'
  },
  {
    meters: 2050,
    name: 'Panchthar Valley',
    nepaliName: 'पाँचथर उपत्यका (२,०५० मि)',
    region: 'Panchthar, East Nepal',
    temp: '+12°C',
    pressure: '795 hPa',
    oxygen: '78%',
    description: 'Surrounded by ancient rhododendron forests. Produces muscatel micro-lot Annapurna Gold.',
    teaId: 'annapurna-gold'
  },
  {
    meters: 2100,
    name: 'Taplejung Ridge',
    nepaliName: 'ताप्लेजुङ डाँडा (२,१०० मि)',
    region: 'Kanchenjunga Range',
    temp: '+10°C',
    pressure: '790 hPa',
    oxygen: '77%',
    description: 'Sub-zero night drops force tea bushes to store rich toasted walnut and apricot sugars for Amber Oolong.',
    teaId: 'amber-oolong'
  },
  {
    meters: 2200,
    name: 'Mustang Alpine Foothills',
    nepaliName: 'मुस्ताङ पहाड (२,२०० मि)',
    region: 'Annapurna Range',
    temp: '+8°C',
    pressure: '780 hPa',
    oxygen: '76%',
    description: 'Irrigated directly by glacial meltwater, yielding piney and mint-crisp Everest Green.',
    teaId: 'everest-green'
  },
  {
    meters: 2400,
    name: 'Ilam Cloud Peak',
    nepaliName: 'इलाम मेघ शिखर (२,४०० मि)',
    region: 'Ilam Highlands, East Nepal',
    temp: '+5°C',
    pressure: '760 hPa',
    oxygen: '74%',
    description: 'The pinnacle of tea cultivation! Shrouded in cloud mist 200 days a year for Silver Mist White Tea.',
    teaId: 'silver-mist'
  },
  {
    meters: 5364,
    name: 'Everest Basecamp',
    nepaliName: 'सगरमाथा आधार शिविर (५,३६४ मि)',
    region: 'Khumbu Alpine Glacier',
    temp: '-12°C',
    pressure: '530 hPa',
    oxygen: '52%',
    description: 'Extreme glacial altitude. Our cold-chain protection vault preserves pristine leaf aromatics.',
  },
  {
    meters: 8884,
    name: 'Sagarmatha Summit (Mount Everest)',
    nepaliName: 'सगरमाथा शिखर (८,८८४ मि)',
    region: 'Top of the World',
    temp: '-28°C',
    pressure: '333 hPa',
    oxygen: '33%',
    description: 'The absolute zenith of Planet Earth. Pure Himalayan air above all clouds.',
  }
];

export const AltitudeAscentExplorer: React.FC<AltitudeAscentExplorerProps> = ({
  onAddToCart,
  onSelectTea
}) => {
  const [altitude, setAltitude] = useState<number>(2400); // start at Ilam Peak
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const animRef = useRef<number | null>(null);

  // Find nearest tier
  const activeTier = ELEVATION_TIERS.reduce((prev, curr) => {
    return Math.abs(curr.meters - altitude) < Math.abs(prev.meters - altitude) ? curr : prev;
  });

  const matchingTea = activeTier.teaId ? TEAS.find((t) => t.id === activeTier.teaId) : null;

  // Animation Loop for 0m to 8884m climb
  useEffect(() => {
    if (isPlaying) {
      const step = () => {
        setAltitude((prev) => {
          if (prev >= 8884) {
            setIsPlaying(false);
            return 8884;
          }
          return Math.min(8884, prev + 28);
        });
        animRef.current = requestAnimationFrame(step);
      };
      animRef.current = requestAnimationFrame(step);
    } else if (animRef.current) {
      cancelAnimationFrame(animRef.current);
    }
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying]);

  // Derived barometric math
  const calculatedPressure = Math.round(1013 * Math.exp(-altitude / 7000));
  const calculatedOxygen = Math.max(33, Math.round(100 - (altitude / 8884) * 67));
  const calculatedTemp = Math.round(28 - (altitude / 8884) * 56);

  return (
    <section id="ascent" className="py-20 px-6 md:px-12 relative overflow-hidden bg-gradient-to-b from-[#fafaf7] via-[#f5f4ed] to-[#fafaf7]">
      {/* Liquid Glass Background Particles */}
      <div className="absolute top-10 left-1/4 w-72 h-72 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none animate-float-slow" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-[#4a4a35]/10 rounded-full blur-3xl pointer-events-none animate-float-slow" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full liquid-glass-pill mb-4 border border-white/80">
            <Mountain className="w-3.5 h-3.5 text-[#d4af37]" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#1a1a18] font-semibold">
              0m to 8,884m Interactive Ascent
            </span>
            <span className="text-[10px] font-serif text-[#d4af37] italic">नेपालको उच्च हिमाल</span>
          </div>

          <h2 className="font-serif text-4xl md:text-6xl text-[#1a1a18] font-normal tracking-tight">
            Vertical Himalayan <i className="font-serif italic text-[#4a4a35]">Atmosphere</i>
          </h2>
          <p className="text-xs md:text-sm text-[#1a1a18]/70 mt-3 max-w-xl mx-auto leading-relaxed">
            Drag the altitude scrubber or click Play to ascend from sea level to Mount Everest’s summit. Observe how extreme elevation forces tea leaves to synthesize ethereal floral oils.
          </p>
        </div>

        {/* Liquid Glass Ascent Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Interactive Altitude Meter Gauge & Mountain Graphic */}
          <div className="lg:col-span-7 liquid-glass-card rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
            
            {/* Top Barometer Dial Stats */}
            <div className="grid grid-cols-3 gap-3 mb-6 bg-white/70 backdrop-blur-md p-4 rounded-2xl border border-white shadow-xs text-center">
              <div>
                <div className="flex items-center justify-center gap-1 text-[9px] uppercase tracking-widest text-[#4a4a35] font-semibold">
                  <Gauge className="w-3 h-3 text-[#d4af37]" />
                  Pressure
                </div>
                <div className="font-serif text-lg md:text-xl font-medium text-[#1a1a18]">
                  {calculatedPressure} hPa
                </div>
              </div>

              <div>
                <div className="flex items-center justify-center gap-1 text-[9px] uppercase tracking-widest text-[#4a4a35] font-semibold">
                  <Wind className="w-3 h-3 text-[#d4af37]" />
                  Oxygen
                </div>
                <div className="font-serif text-lg md:text-xl font-medium text-[#1a1a18]">
                  {calculatedOxygen}% Density
                </div>
              </div>

              <div>
                <div className="flex items-center justify-center gap-1 text-[9px] uppercase tracking-widest text-[#4a4a35] font-semibold">
                  <Snowflake className="w-3 h-3 text-[#d4af37]" />
                  Air Temp
                </div>
                <div className="font-serif text-lg md:text-xl font-medium text-[#1a1a18]">
                  {calculatedTemp > 0 ? `+${calculatedTemp}` : calculatedTemp}°C
                </div>
              </div>
            </div>

            {/* Huge Dynamic Digital Altitude Counter */}
            <div className="text-center my-6 py-6 border-y border-white/60 relative">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#d4af37] font-bold block mb-1">
                CURRENT ALTITUDE ELEVATION
              </span>
              <div className="font-serif text-6xl md:text-8xl font-light text-[#1a1a18] tracking-tight flex items-baseline justify-center gap-2">
                <motion.span key={Math.floor(altitude / 100)}>
                  {altitude.toLocaleString()}
                </motion.span>
                <span className="text-2xl md:text-3xl text-[#4a4a35] font-sans font-normal">m</span>
              </div>
              <div className="text-xs font-serif italic text-[#4a4a35] mt-1">
                {activeTier.nepaliName} · {activeTier.name}
              </div>

              {/* Animated Mountain Crest Visual */}
              <div className="mt-4 h-24 relative overflow-hidden flex items-end justify-center">
                <svg className="w-full h-full text-[#4a4a35]/15" viewBox="0 0 400 100" preserveAspectRatio="none">
                  <path d="M0,100 L80,60 L140,80 L220,20 L300,70 L400,100 Z" fill="currentColor" />
                  <path d="M0,100 L110,40 L180,75 L280,5 L350,55 L400,100 Z" fill="#d4af37" opacity="0.25" />
                </svg>

                {/* Altitude Marker Indicator */}
                <motion.div
                  className="absolute bottom-2 flex flex-col items-center"
                  style={{ left: `${Math.min(92, Math.max(8, (altitude / 8884) * 100))}%` }}
                  transition={{ type: 'spring', damping: 20 }}
                >
                  <div className="w-3 h-3 rounded-full bg-[#d4af37] ring-4 ring-white shadow-md animate-pulse" />
                  <div className="w-0.5 h-10 bg-[#d4af37]/60" />
                </motion.div>
              </div>
            </div>

            {/* Altitude Slider Control & Playback */}
            <div className="mt-4 space-y-4">
              <div className="flex items-center justify-between text-xs text-[#4a4a35]">
                <span className="font-semibold">0m (Sea Level)</span>
                <span className="text-[10px] uppercase tracking-widest text-[#d4af37] font-bold">
                  Cultivation Zone: 1,850m - 2,400m
                </span>
                <span className="font-semibold">8,884m (Mt. Everest)</span>
              </div>

              <input
                type="range"
                min="0"
                max="8884"
                step="10"
                value={altitude}
                onChange={(e) => {
                  setIsPlaying(false);
                  setAltitude(Number(e.target.value));
                }}
                className="w-full h-2.5 bg-white/80 rounded-lg appearance-none cursor-pointer accent-[#d4af37] shadow-inner border border-white"
              />

              {/* Playback & Quick Elevation Preset Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="px-4 py-2 rounded-full bg-[#4a4a35] text-white text-xs uppercase tracking-wider font-medium flex items-center gap-2 shadow-md hover:bg-[#2c2c20] transition-colors liquid-button"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-[#d4af37]" />}
                    <span>{isPlaying ? 'Pause Climb' : 'Auto Ascend 0m ➔ 8884m'}</span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setIsPlaying(false);
                      setAltitude(0);
                    }}
                    className="p-2 rounded-full bg-white/80 text-[#4a4a35] hover:text-[#d4af37] border border-white shadow-xs"
                    title="Reset to 0m"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </motion.button>
                </div>

                {/* Elevation Presets */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {[
                    { label: 'Kathmandu 1400m', meters: 1400 },
                    { label: 'Ilam 2400m', meters: 2400 },
                    { label: 'Basecamp 5364m', meters: 5364 },
                    { label: 'Everest 8884m', meters: 8884 },
                  ].map((preset) => (
                    <motion.button
                      key={preset.meters}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        setIsPlaying(false);
                        setAltitude(preset.meters);
                      }}
                      className={`px-3 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border transition-all ${
                        Math.abs(altitude - preset.meters) < 200
                          ? 'bg-[#d4af37] text-white border-[#d4af37] shadow-xs'
                          : 'bg-white/70 text-[#4a4a35] border-white/80 hover:bg-white'
                      }`}
                    >
                      {preset.label}
                    </motion.button>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Liquid Glass Harvest Tea Card at Active Elevation */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="liquid-glass-card rounded-3xl p-6 md:p-8 h-full flex flex-col justify-between relative">
              
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#d4af37]/15 text-[#d4af37] border border-[#d4af37]/30 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1">
                    <Compass className="w-3 h-3" />
                    Zone Profile
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-[#4a4a35] font-semibold">
                    {activeTier.region}
                  </span>
                </div>

                <h3 className="font-serif text-3xl font-normal text-[#1a1a18]">
                  {activeTier.name}
                </h3>
                <p className="text-xs font-serif italic text-[#d4af37] mb-4">
                  {activeTier.nepaliName}
                </p>

                <p className="text-xs text-[#1a1a18]/80 leading-relaxed font-sans mb-6">
                  {activeTier.description}
                </p>

                {/* If a tea grows at this tier, show Tea Product Card */}
                {matchingTea ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-5 rounded-2xl bg-white/90 backdrop-blur-md border border-white shadow-lg space-y-4"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={matchingTea.image}
                        alt={matchingTea.name}
                        className="w-16 h-16 rounded-2xl object-cover border border-black/10 shadow-sm"
                      />
                      <div>
                        <div className="text-[9px] uppercase tracking-widest text-[#d4af37] font-bold">
                          Cultivated at {matchingTea.elevation}
                        </div>
                        <h4 className="font-serif text-xl font-medium text-[#1a1a18]">
                          {matchingTea.name}
                        </h4>
                        <p className="text-[10px] text-[#4a4a35] italic">
                          Notes: {matchingTea.notes}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-black/5">
                      <div>
                        <span className="font-serif text-2xl font-semibold text-[#1a1a18]">
                          ${matchingTea.price}
                        </span>
                        <span className="text-[10px] text-[#4a4a35] ml-1">/ {matchingTea.weight}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        {onSelectTea && (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onSelectTea(matchingTea)}
                            className="px-3 py-2 rounded-full border border-[#4a4a35]/30 text-[10px] uppercase tracking-wider font-semibold hover:border-[#d4af37] hover:text-[#d4af37]"
                          >
                            Details
                          </motion.button>
                        )}

                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => onAddToCart(matchingTea)}
                          className="px-4 py-2 rounded-full bg-[#4a4a35] text-white text-[10px] uppercase tracking-widest font-semibold flex items-center gap-1.5 shadow-md hover:bg-[#2c2c20] liquid-button"
                        >
                          <ShoppingBag className="w-3.5 h-3.5 text-[#d4af37]" />
                          <span>Add to Satchel</span>
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <div className="p-6 rounded-2xl bg-white/50 backdrop-blur-xs border border-white text-center space-y-2">
                    <Sparkles className="w-6 h-6 text-[#d4af37] mx-auto opacity-70 animate-pulse" />
                    <p className="font-serif text-lg text-[#1a1a18]">
                      {altitude > 2400
                        ? 'Highland Alpine Glacial Zone'
                        : 'Sub-Alpine Transition Belt'}
                    </p>
                    <p className="text-[11px] text-[#4a4a35]/80">
                      {altitude > 2400
                        ? 'Above the natural tea leaf growing line (2,400m). Used for alpine storage and mountain spring water purity testing.'
                        : 'Valley foothills leading up to the high tea terraces of Ilam and Taplejung.'}
                    </p>
                  </div>
                )}
              </div>

              {/* Bottom Nepali Cultural Proverb */}
              <div className="pt-4 border-t border-white/60 mt-6 flex items-center justify-between text-[10px] text-[#4a4a35]">
                <span className="font-serif italic text-xs">"उच्च शिखरको स्वच्छ हावा र सुगन्धित चिया।"</span>
                <span className="uppercase tracking-widest font-bold text-[#d4af37]">Nepal Altitude Harvest</span>
              </div>

            </div>
          </div>

        </div>

        {/* D3 Altitude vs. Flavor Profile Interactive Chart */}
        <div className="mt-10">
          <AltitudeFlavorChart
            currentAltitude={altitude}
            onAltitudeChange={(newAlt) => {
              setIsPlaying(false);
              setAltitude(newAlt);
            }}
            onSelectTea={onSelectTea}
          />
        </div>

      </div>
    </section>
  );
};
