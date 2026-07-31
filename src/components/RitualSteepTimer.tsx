import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Thermometer, Check, Sparkles, X, Flame, Droplets, Wind, Bell, Radio } from 'lucide-react';
import { TEAS, TeaProduct } from '../data/teas';

interface RitualSteepTimerProps {
  tea?: TeaProduct | null;
  onClose?: () => void;
  onSteepComplete?: (teaName: string) => void;
}

export const RitualSteepTimer: React.FC<RitualSteepTimerProps> = ({
  tea: initialTea,
  onClose,
  onSteepComplete,
}) => {
  const isModal = Boolean(onClose);
  const [selectedTea, setSelectedTea] = useState<TeaProduct>(initialTea || TEAS[0]);
  const [selectedTemp, setSelectedTemp] = useState<number>(selectedTea.steepTemp);
  const [targetTime, setTargetTime] = useState<number>(selectedTea.steepTimeSeconds);
  const [timeLeft, setTimeLeft] = useState<number>(selectedTea.steepTimeSeconds);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [ambientMode, setAmbientMode] = useState<'bells' | 'wind' | 'stream' | 'off'>('bells');
  const [isDone, setIsDone] = useState<boolean>(false);
  const [isRingingBowl, setIsRingingBowl] = useState<boolean>(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const ambientNodesRef = useRef<{ noiseSource?: AudioBufferSourceNode; gainNode?: GainNode; filter?: BiquadFilterNode } | null>(null);

  useEffect(() => {
    if (initialTea) {
      setSelectedTea(initialTea);
    }
  }, [initialTea]);

  useEffect(() => {
    setSelectedTemp(selectedTea.steepTemp);
    setTargetTime(selectedTea.steepTimeSeconds);
    setTimeLeft(selectedTea.steepTimeSeconds);
    setIsRunning(false);
    setIsDone(false);
  }, [selectedTea]);

  // Web Audio API Gong & Tibetan Singing Bowl Resonator
  const strikeSingingBowl = (fundamentalFreq = 216) => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      
      const ctx = audioCtxRef.current || new AudioCtx();
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      audioCtxRef.current = ctx;

      setIsRingingBowl(true);
      setTimeout(() => setIsRingingBowl(false), 2000);

      // Multi-harmonic overtone synthesis for Tibetan Singing Bowl
      const harmonics = [
        { freq: fundamentalFreq, gain: 0.4, decay: 5.0 },
        { freq: fundamentalFreq * 2.01, gain: 0.25, decay: 4.0 },
        { freq: fundamentalFreq * 2.76, gain: 0.15, decay: 3.2 },
        { freq: fundamentalFreq * 3.42, gain: 0.1, decay: 2.5 },
      ];

      harmonics.forEach(({ freq, gain: initGain, decay }) => {
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        // Subtle vibrato/beating frequency
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(2.5, ctx.currentTime);
        lfoGain.gain.setValueAtTime(1.5, ctx.currentTime);
        lfo.connect(osc.frequency);
        lfo.start();

        gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(initGain, ctx.currentTime + 0.08);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + decay);

        osc.connect(gainNode);
        gainNode.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + decay);
      });
    } catch (e) {
      console.error(e);
    }
  };

  // Ambient Continuous Soundscape Engine (Winds / Streams / Bells Loop)
  useEffect(() => {
    if (!soundEnabled || ambientMode === 'off' || !isRunning) {
      if (ambientNodesRef.current?.noiseSource) {
        try {
          ambientNodesRef.current.noiseSource.stop();
        } catch (e) {}
        ambientNodesRef.current = null;
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = audioCtxRef.current || new AudioCtx();
      if (ctx.state === 'suspended') ctx.resume();
      audioCtxRef.current = ctx;

      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = ambientMode === 'stream' ? 'bandpass' : 'lowpass';
      filter.frequency.setValueAtTime(ambientMode === 'stream' ? 800 : 280, ctx.currentTime);

      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(ambientMode === 'stream' ? 0.04 : 0.07, ctx.currentTime);

      whiteNoise.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      whiteNoise.start();
      ambientNodesRef.current = { noiseSource: whiteNoise, gainNode, filter };

      // Periodic gentle prayer bell chime during steep
      const bellInterval = setInterval(() => {
        if (ambientMode === 'bells' && isRunning) {
          strikeSingingBowl(216 + Math.random() * 30);
        }
      }, 12000);

      return () => {
        clearInterval(bellInterval);
        try {
          whiteNoise.stop();
        } catch (e) {}
        ambientNodesRef.current = null;
      };
    } catch (e) {
      console.error(e);
    }
  }, [isRunning, ambientMode, soundEnabled]);

  useEffect(() => {
    let interval: any = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isRunning && timeLeft === 0) {
      setIsRunning(false);
      setIsDone(true);
      strikeSingingBowl(432); // Final Completion Bell
      if (onSteepComplete) {
        onSteepComplete(selectedTea.name);
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const progress = Math.min(100, Math.max(0, ((targetTime - timeLeft) / targetTime) * 100));

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remSecs = secs % 60;
    return `${mins}:${remSecs < 10 ? '0' : ''}${remSecs}`;
  };

  const timerContent = (
    <div className="w-full">
      {/* Header Bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#d4af37] animate-ping" />
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#d4af37] font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
            Sacred Steep Ritual & Infusion
          </span>
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-2 rounded-full text-[#4a4a35] hover:text-[#1a1a18] hover:bg-white/80 transition-colors"
            title={soundEnabled ? 'Audio Soundscape Enabled' : 'Audio Muted'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-[#d4af37]" /> : <VolumeX className="w-4 h-4 opacity-50" />}
          </motion.button>
          {isModal && onClose && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-2 rounded-full text-[#4a4a35] hover:text-[#1a1a18] hover:bg-white/80 transition-colors"
            >
              <X className="w-5 h-5" />
            </motion.button>
          )}
        </div>
      </div>

      {/* Tea Quick Selector Pills (If not constrained in modal) */}
      {!initialTea && (
        <div className="mb-6">
          <div className="text-[10px] uppercase tracking-wider text-[#4a4a35] font-bold mb-2 text-center">
            Select Harvest Lot for Precise Steep Parameters:
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {TEAS.map((t) => (
              <motion.button
                key={t.id}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedTea(t)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                  selectedTea.id === t.id
                    ? 'bg-[#4a4a35] text-white border-[#4a4a35] shadow-sm'
                    : 'bg-white/80 text-[#1a1a18] border-black/10 hover:border-[#d4af37]'
                }`}
              >
                {t.name}
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Ambient Soundscape Mode & Manual Singing Bowl Trigger Bar */}
      <div className="mb-6 p-3.5 rounded-2xl bg-white/70 border border-white shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-[#d4af37] animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#4a4a35]">
            Ambient Audio:
          </span>
        </div>

        {/* Ambient Mode Preset Pills */}
        <div className="flex items-center gap-1.5 flex-wrap justify-center">
          {[
            { id: 'bells', label: 'Prayer Bells', icon: Bell },
            { id: 'wind', label: 'Alpine Wind', icon: Wind },
            { id: 'stream', label: 'Glacier Stream', icon: Droplets },
            { id: 'off', label: 'Off', icon: VolumeX },
          ].map((mode) => {
            const IconComponent = mode.icon;
            const active = ambientMode === mode.id;
            return (
              <motion.button
                key={mode.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setAmbientMode(mode.id as any)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border transition-all ${
                  active
                    ? 'bg-[#4a4a35] text-white border-[#4a4a35] shadow-2xs'
                    : 'bg-white/80 text-[#4a4a35] border-black/5 hover:border-[#d4af37]'
                }`}
              >
                <IconComponent className="w-3 h-3 text-[#d4af37]" />
                <span>{mode.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Manual Singing Bowl Chime Strike Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => strikeSingingBowl(216)}
          className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 border shadow-2xs transition-all ${
            isRingingBowl
              ? 'bg-[#d4af37] text-white border-[#d4af37] animate-pulse'
              : 'bg-white text-[#1a1a18] border-black/10 hover:border-[#d4af37]'
          }`}
          title="Manually Strike Tibetan Singing Bowl"
        >
          <Bell className="w-3.5 h-3.5 text-[#d4af37]" />
          <span>Strike Bowl 🔔</span>
        </motion.button>
      </div>

      {/* Tea Title Details */}
      <div className="text-center mb-6">
        <h3 className="font-serif text-3xl md:text-4xl text-[#1a1a18] font-normal">
          {selectedTea.name}
        </h3>
        <p className="text-xs text-[#4a4a35] font-serif italic mt-1">
          {selectedTea.type} • {selectedTea.estate} ({selectedTea.elevation})
        </p>
      </div>

      {/* Animated Steep Vessel Container */}
      <div className="relative w-48 h-56 mx-auto mb-8 bg-white/80 rounded-b-[56px] border-2 border-white overflow-hidden shadow-xl flex flex-col justify-end liquid-glass">
        
        {/* Steam Particles Rising */}
        {isRunning && (
          <div className="absolute top-2 inset-x-0 flex justify-center space-x-3 pointer-events-none z-20">
            <motion.div
              animate={{ y: [-5, -35], x: [-2, 4], opacity: [0.9, 0], scale: [0.8, 1.4] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeOut' }}
              className="w-2 h-7 bg-white/70 rounded-full blur-xs"
            />
            <motion.div
              animate={{ y: [-5, -40], x: [3, -3], opacity: [0.8, 0], scale: [0.9, 1.5] }}
              transition={{ repeat: Infinity, duration: 2.7, delay: 0.4, ease: 'easeOut' }}
              className="w-2.5 h-9 bg-white/60 rounded-full blur-xs"
            />
            <motion.div
              animate={{ y: [-5, -30], x: [0, 2], opacity: [0.85, 0], scale: [0.7, 1.3] }}
              transition={{ repeat: Infinity, duration: 2.0, delay: 0.8, ease: 'easeOut' }}
              className="w-2 h-6 bg-white/70 rounded-full blur-xs"
            />
          </div>
        )}

        {/* Liquid Infusion Fill */}
        <motion.div
          className="w-full relative transition-all duration-700 flex flex-col items-center justify-center overflow-hidden"
          style={{
            height: `${Math.max(8, progress)}%`,
            backgroundColor: selectedTea.liquor,
          }}
        >
          {/* Surface Ripple Effect */}
          <div className="absolute top-0 inset-x-0 h-2 bg-white/30 animate-pulse" />

          <motion.span
            animate={{ scale: isRunning ? [1, 1.05, 1] : 1 }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-xs font-bold text-[#1a1a18] tracking-widest uppercase bg-white/80 px-2.5 py-0.5 rounded-full border border-white shadow-2xs z-10"
          >
            {Math.round(progress)}%
          </motion.span>
        </motion.div>

      </div>

      {/* Timer Counter */}
      <div className="text-center mb-6">
        <motion.div
          key={timeLeft}
          initial={{ scale: 0.98 }}
          animate={{ scale: 1 }}
          className="font-serif text-5xl md:text-6xl text-[#1a1a18] font-normal tracking-wider"
        >
          {formatTime(timeLeft)}
        </motion.div>

        {isDone ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 text-xs uppercase tracking-widest text-[#138e3a] font-bold flex items-center justify-center gap-1.5"
          >
            <Check className="w-4 h-4 text-[#138e3a]" />
            <span>Infusion Mastered — Decant & Inhale Floral Aroma</span>
          </motion.div>
        ) : (
          <p className="text-xs text-[#4a4a35] mt-1 font-semibold">
            Infusion Heat: <span className="text-[#d4af37] font-serif text-base font-bold">{selectedTemp}°C</span>
          </p>
        )}
      </div>

      {/* Temperature Presets */}
      <div className="flex items-center justify-center gap-2 mb-8">
        <Flame className="w-4 h-4 text-[#d4af37]" />
        {[75, 80, 85, 90, 95].map((t) => (
          <motion.button
            key={t}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedTemp(t)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
              selectedTemp === t
                ? 'bg-[#4a4a35] text-white border-[#4a4a35] shadow-xs'
                : 'bg-white/80 text-[#4a4a35] border-black/5 hover:border-[#d4af37]'
            }`}
          >
            {t}°C
          </motion.button>
        ))}
      </div>

      {/* Control Buttons */}
      <div className="flex items-center justify-center gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            if (!isRunning) {
              strikeSingingBowl(216);
            }
            setIsRunning(!isRunning);
          }}
          className="px-8 py-3.5 rounded-full bg-[#4a4a35] text-white hover:bg-[#2c2c20] transition-all text-xs uppercase tracking-widest font-bold flex items-center gap-2 shadow-md liquid-button"
        >
          {isRunning ? <Pause className="w-4 h-4 text-[#d4af37]" /> : <Play className="w-4 h-4 text-[#d4af37]" />}
          <span>{isRunning ? 'Pause Steep' : 'Begin Steep Ritual'}</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => {
            setTimeLeft(selectedTea.steepTimeSeconds);
            setIsRunning(false);
            setIsDone(false);
          }}
          className="p-3.5 rounded-full bg-white/80 text-[#4a4a35] hover:bg-white border border-black/5 shadow-xs"
          title="Reset Timer"
        >
          <RotateCcw className="w-4 h-4" />
        </motion.button>
      </div>

    </div>
  );

  // If in Modal Mode
  if (isModal) {
    return (
      <AnimatePresence>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1a1a18]/70 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg liquid-glass-card rounded-3xl p-6 sm:p-8 shadow-2xl border border-white z-10"
          >
            {timerContent}
          </motion.div>
        </div>
      </AnimatePresence>
    );
  }

  // Standalone Section Mode on Page (id="ritual")
  return (
    <section id="ritual" className="py-24 px-6 md:px-12 bg-[#fafaf7] relative border-t border-black/5">
      <div className="max-w-4xl mx-auto liquid-glass-card rounded-3xl p-8 sm:p-12 border border-white/80 shadow-lg">
        {timerContent}
      </div>
    </section>
  );
};
