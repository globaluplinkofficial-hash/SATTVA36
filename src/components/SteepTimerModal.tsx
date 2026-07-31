import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Pause, RotateCcw, Compass, Thermometer, CheckCircle } from 'lucide-react';
import { TEA_COLLECTION, TeaProduct } from '../data/teas';

interface SteepTimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedTea?: TeaProduct | null;
}

export const SteepTimerModal: React.FC<SteepTimerModalProps> = ({
  isOpen,
  onClose,
  preselectedTea
}) => {
  const [selectedTea, setSelectedTea] = useState<TeaProduct>(
    preselectedTea || TEA_COLLECTION[0]
  );

  useEffect(() => {
    if (preselectedTea) {
      setSelectedTea(preselectedTea);
      setTimeLeft(preselectedTea.steepTimeSeconds);
      setTotalTime(preselectedTea.steepTimeSeconds);
    }
  }, [preselectedTea]);

  const [timeLeft, setTimeLeft] = useState<number>(selectedTea.steepTimeSeconds);
  const [totalTime, setTotalTime] = useState<number>(selectedTea.steepTimeSeconds);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [vesselType, setVesselType] = useState<'Gaiwan' | 'Western Teapot' | 'Glass Cup'>('Gaiwan');

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      setIsCompleted(true);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isRunning, timeLeft]);

  const handleSelectTea = (tea: TeaProduct) => {
    setSelectedTea(tea);
    setTimeLeft(tea.steepTimeSeconds);
    setTotalTime(tea.steepTimeSeconds);
    setIsRunning(false);
    setIsCompleted(false);
  };

  const handleToggleTimer = () => {
    if (isCompleted) {
      setTimeLeft(totalTime);
      setIsCompleted(false);
    }
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsCompleted(false);
    setTimeLeft(totalTime);
  };

  if (!isOpen) return null;

  const progressPercent = totalTime > 0 ? ((totalTime - timeLeft) / totalTime) * 100 : 0;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#2d2d24]/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl bg-[#fdfcf8] border border-[#5a5a40]/30 rounded-3xl shadow-2xl p-6 md:p-10 overflow-hidden flex flex-col justify-between max-h-[90vh] overflow-y-auto">
        
        <div className="flex items-center justify-between pb-6 border-b border-[#5a5a40]/15">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#5a5a40] text-[#fdfcf8] rounded-full">
              <Compass className="w-5 h-5 text-[#c5a059]" />
            </div>
            <div>
              <h3 className="font-serif text-2xl text-[#2d2d24] font-medium">Himalayan Steep Ritual</h3>
              <p className="text-xs uppercase tracking-widest text-[#5a5a40]">Precision Altitude Extraction</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#5a5a40] hover:text-[#2d2d24] hover:bg-[#f5f3e9] rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="my-6">
          <label className="block text-xs uppercase tracking-wider text-[#5a5a40] font-semibold mb-2">
            Select Tea Lot
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {TEA_COLLECTION.filter(t => t.type !== 'Reserve Flight').map((tea) => {
              const selected = selectedTea.id === tea.id;
              return (
                <button
                  key={tea.id}
                  onClick={() => handleSelectTea(tea)}
                  className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                    selected
                      ? 'bg-[#5a5a40] text-[#fdfcf8] border-[#5a5a40] shadow-sm'
                      : 'bg-[#f5f3e9] text-[#2d2d24] border-[#5a5a40]/20 hover:border-[#c5a059]'
                  }`}
                >
                  <span className="text-xs font-semibold truncate">{tea.name}</span>
                  <span className={`text-[10px] uppercase tracking-wider mt-1 ${selected ? 'text-[#c5a059]' : 'text-[#5a5a40]'}`}>
                    {tea.elevation} · {tea.steepTime}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="my-6 flex flex-col items-center justify-center relative">
          <div className="relative w-64 h-64 md:w-72 md:h-72 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="50%"
                cy="50%"
                r="42%"
                className="stroke-[#5a5a40]/15 fill-none"
                strokeWidth="8"
              />
              <circle
                cx="50%"
                cy="50%"
                r="42%"
                className="stroke-[#c5a059] fill-none transition-all duration-1000 ease-linear"
                strokeWidth="8"
                strokeDasharray="600"
                strokeDashoffset={600 - (600 * progressPercent) / 100}
                strokeLinecap="round"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <span className="text-xs uppercase tracking-widest text-[#5a5a40] mb-1">
                {isCompleted ? 'Steep Complete' : isRunning ? 'Steeping in Process...' : 'Ready to Steep'}
              </span>

              <span className="font-serif text-5xl md:text-6xl text-[#2d2d24] font-semibold tracking-tight">
                {formattedTime}
              </span>

              <div className="mt-2 flex items-center gap-2 text-xs text-[#5a5a40] font-medium bg-[#f5f3e9] px-3 py-1 rounded-full border border-[#5a5a40]/15">
                <Thermometer className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>{selectedTea.steepTemp}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center max-w-md">
            {isCompleted ? (
              <div className="p-4 bg-[#c5a059]/15 border border-[#c5a059]/40 rounded-xl text-xs text-[#2d2d24] flex items-center justify-center gap-2 animate-bounce">
                <CheckCircle className="w-4 h-4 text-[#c5a059]" />
                <span>Your high-altitude liquor is fully extracted. Decant immediately to preserve top floral notes.</span>
              </div>
            ) : (
              <p className="text-xs leading-relaxed text-[#5a5a40] italic">
                "{selectedTea.description.slice(0, 110)}..."
              </p>
            )}
          </div>
        </div>

        <div className="pt-6 border-t border-[#5a5a40]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[#5a5a40]">
            <span>Vessel:</span>
            {(['Gaiwan', 'Western Teapot', 'Glass Cup'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setVesselType(v)}
                className={`px-3 py-1 rounded-full text-[10px] uppercase font-semibold transition-all ${
                  vesselType === v
                    ? 'bg-[#5a5a40] text-white'
                    : 'bg-[#f5f3e9] text-[#5a5a40] hover:text-[#2d2d24]'
                }`}
              >
                {v}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleReset}
              className="p-3 border border-[#5a5a40]/30 rounded-full text-[#5a5a40] hover:border-[#c5a059] hover:text-[#c5a059] transition-colors"
              title="Reset Timer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={handleToggleTimer}
              className="px-8 py-3 bg-[#5a5a40] text-[#fdfcf8] rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-[#3a3a28] transition-all flex items-center gap-2 shadow-md"
            >
              {isRunning ? (
                <>
                  <Pause className="w-4 h-4 text-[#c5a059]" />
                  <span>Pause Steep</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 text-[#c5a059]" />
                  <span>{isCompleted ? 'Steep Again' : 'Start Timer'}</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
