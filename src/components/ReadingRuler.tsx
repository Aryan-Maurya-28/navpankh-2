import { useState, useEffect, useRef, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { ReadingRulerColor, ReadingRulerHeight } from '../types';

export function ReadingRuler() {
  const { accessibility, toggleReadingRuler, setReadingRulerSettings } = useApp();
  const { readingRuler, readingRulerHeight, readingRulerColor, readingRulerDimBackdrop, highContrast } =
    accessibility;

  // Track cursor vertical position (viewport clientY)
  const [posY, setPosY] = useState<number>(() => {
    return typeof window !== 'undefined' ? window.innerHeight / 2 : 300;
  });

  const [isDockOpen, setIsDockOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const rulerActiveRef = useRef(readingRuler);
  rulerActiveRef.current = readingRuler;

  // Listen to mouse movement across the document
  useEffect(() => {
    if (!readingRuler) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosY(e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        setPosY(e.touches[0].clientY);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [readingRuler]);

  // Keyboard shortcut listener (Alt + R toggles ruler, Alt + Up/Down moves it)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Alt + R: Toggle Reading Ruler
      if (e.altKey && (e.key === 'r' || e.key === 'R')) {
        e.preventDefault();
        toggleReadingRuler();
        setAnnouncement(
          !readingRuler
            ? 'Reading ruler enabled. Cursor tracking active.'
            : 'Reading ruler disabled.'
        );
        return;
      }

      if (!rulerActiveRef.current) return;

      // Alt + ArrowUp / Alt + ArrowDown: Step ruler manually
      if (e.altKey && e.key === 'ArrowUp') {
        e.preventDefault();
        setPosY(prev => Math.max(40, prev - 28));
      } else if (e.altKey && e.key === 'ArrowDown') {
        e.preventDefault();
        setPosY(prev => Math.min(window.innerHeight - 40, prev + 28));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [readingRuler, toggleReadingRuler]);

  // Color theme presets
  const colorStyles: Record<
    ReadingRulerColor,
    {
      windowBg: string;
      border: string;
      glow: string;
      label: string;
      swatch: string;
    }
  > = {
    yellow: {
      windowBg: 'bg-amber-300/20',
      border: highContrast ? 'border-amber-600' : 'border-amber-400',
      glow: 'shadow-[0_0_20px_rgba(245,158,11,0.20)]',
      label: 'Warm Yellow (Dyslexia)',
      swatch: 'bg-amber-400',
    },
    mint: {
      windowBg: 'bg-emerald-300/20',
      border: highContrast ? 'border-emerald-700' : 'border-emerald-500',
      glow: 'shadow-[0_0_20px_rgba(16,185,129,0.20)]',
      label: 'Calm Mint',
      swatch: 'bg-emerald-400',
    },
    cyan: {
      windowBg: 'bg-sky-300/20',
      border: highContrast ? 'border-sky-700' : 'border-sky-500',
      glow: 'shadow-[0_0_20px_rgba(14,165,233,0.20)]',
      label: 'Soft Cyan',
      swatch: 'bg-sky-400',
    },
    amber: {
      windowBg: 'bg-orange-300/20',
      border: highContrast ? 'border-orange-600' : 'border-orange-400',
      glow: 'shadow-[0_0_20px_rgba(249,115,22,0.20)]',
      label: 'Peach Amber',
      swatch: 'bg-orange-400',
    },
    neutral: {
      windowBg: 'bg-slate-400/15',
      border: highContrast ? 'border-black' : 'border-slate-600',
      glow: 'shadow-[0_0_15px_rgba(71,85,105,0.15)]',
      label: 'Neutral Charcoal',
      swatch: 'bg-slate-500',
    },
  };

  const currentColor = colorStyles[readingRulerColor] || colorStyles.yellow;
  const halfHeight = (readingRulerHeight || 48) / 2;
  const topMaskHeight = Math.max(0, posY - halfHeight);
  const bottomMaskTop = posY + halfHeight;

  const handleStepRuler = useCallback((direction: 'up' | 'down') => {
    setPosY(prev => {
      const step = 32;
      return direction === 'up'
        ? Math.max(40, prev - step)
        : Math.min(window.innerHeight - 40, prev + step);
    });
  }, []);

  if (!readingRuler) {
    return null;
  }

  const maskBgClass = readingRulerDimBackdrop
    ? highContrast
      ? 'bg-black/60'
      : 'bg-slate-900/40'
    : 'bg-transparent';

  return (
    <>
      {/* Live announcement region for Screen Readers */}
      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>

      {/* 1. Top Dimming Mask (Above Current Line) */}
      <div
        className={`fixed top-0 left-0 right-0 z-40 pointer-events-none transition-colors duration-150 backdrop-blur-[0.5px] ${maskBgClass}`}
        style={{ height: `${topMaskHeight}px` }}
        aria-hidden="true"
      />

      {/* 2. Reading Window / Focused Ruler Guide (Centered on Cursor) */}
      <div
        id="reading-ruler-overlay"
        role="region"
        aria-label="Reading ruler overlay highlighting active line of text"
        className={`fixed left-0 right-0 z-40 pointer-events-none transition-all duration-75 flex items-center justify-between px-3 border-y-2 ${currentColor.border} ${currentColor.windowBg} ${currentColor.glow}`}
        style={{
          top: `${posY - halfHeight}px`,
          height: `${readingRulerHeight}px`,
        }}
      >
        {/* Subtle center line tracking indicator (optical focus point) */}
        <div className="w-full flex items-center justify-between opacity-60">
          <div className="flex items-center gap-1">
            <span
              className={`w-2.5 h-2.5 rounded-full ${currentColor.swatch} border border-white/60 shadow-xs`}
            />
            <span className="text-[10px] font-bold tracking-wider uppercase text-slate-800 bg-white/80 px-1 rounded shadow-2xs font-mono">
              Reading Focus
            </span>
          </div>
          <span className="text-[10px] font-mono text-slate-700 bg-white/70 px-1 rounded hidden sm:inline">
            Alt+↑/↓ to step
          </span>
        </div>
      </div>

      {/* 3. Bottom Dimming Mask (Below Current Line) */}
      <div
        className={`fixed left-0 right-0 bottom-0 z-40 pointer-events-none transition-colors duration-150 backdrop-blur-[0.5px] ${maskBgClass}`}
        style={{ top: `${bottomMaskTop}px` }}
        aria-hidden="true"
      />

      {/* 4. Interactive Floating Quick-Control Pill (Bottom-Right / Side Dock) */}
      <aside
        aria-label="Reading Ruler Controls"
        className="fixed bottom-20 right-3 z-50 pointer-events-auto flex flex-col items-end gap-2"
      >
        {/* Expanded Quick Settings Panel */}
        {isDockOpen && (
          <div
            id="reading-ruler-settings-panel"
            className="w-72 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-slate-200 text-slate-900 flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-3"
          >
            {/* Header with Title and Close Dock */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] text-[#005440]">
                  straighten
                </span>
                <span className="text-xs font-bold text-slate-900">
                  Reading Ruler Options
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsDockOpen(false)}
                className="w-6 h-6 flex items-center justify-center rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                aria-label="Close options"
              >
                <span className="material-symbols-outlined text-[16px]">close</span>
              </button>
            </div>

            {/* Manual Step Controls (for Motor / Keyboard Assistance) */}
            <div className="flex items-center justify-between bg-slate-50 p-2 rounded-xl border border-slate-200/60">
              <span className="text-[11px] font-semibold text-slate-700">Move Ruler</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleStepRuler('up')}
                  className="px-2 py-1 rounded bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200 flex items-center gap-0.5 active:scale-95"
                  title="Step ruler up (Alt + ArrowUp)"
                >
                  <span className="material-symbols-outlined text-[14px]">arrow_upward</span>
                  <span>Up</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleStepRuler('down')}
                  className="px-2 py-1 rounded bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200 flex items-center gap-0.5 active:scale-95"
                  title="Step ruler down (Alt + ArrowDown)"
                >
                  <span className="material-symbols-outlined text-[14px]">arrow_downward</span>
                  <span>Down</span>
                </button>
              </div>
            </div>

            {/* Height / Band Size Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-slate-700">
                Ruler Height: {readingRulerHeight}px
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { value: 32 as ReadingRulerHeight, label: '32px' },
                  { value: 48 as ReadingRulerHeight, label: '48px' },
                  { value: 64 as ReadingRulerHeight, label: '64px' },
                  { value: 80 as ReadingRulerHeight, label: '80px' },
                ].map(item => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => {
                      setReadingRulerSettings({ height: item.value });
                      setAnnouncement(`Ruler height set to ${item.label}`);
                    }}
                    className={`py-1 px-1 rounded-lg text-xs font-bold border transition-colors ${
                      readingRulerHeight === item.value
                        ? 'bg-[#005440] text-white border-[#005440]'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Tint Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-slate-700">
                Overlay Tint: {currentColor.label}
              </label>
              <div className="flex items-center gap-1.5 justify-between">
                {(['yellow', 'mint', 'cyan', 'amber', 'neutral'] as ReadingRulerColor[]).map(
                  color => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => {
                        setReadingRulerSettings({ color });
                        setAnnouncement(`Ruler tint changed to ${colorStyles[color].label}`);
                      }}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                        colorStyles[color].swatch
                      } ${
                        readingRulerColor === color
                          ? 'ring-3 ring-black ring-offset-1 scale-105'
                          : 'opacity-80 hover:opacity-100 hover:scale-105'
                      }`}
                      title={colorStyles[color].label}
                      aria-label={`Select ${colorStyles[color].label}`}
                    >
                      {readingRulerColor === color && (
                        <span className="material-symbols-outlined text-[16px] text-slate-900 font-bold">
                          check
                        </span>
                      )}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Dim Backdrop Toggle */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="text-[11px] font-bold text-slate-700">Dim Outside Lines</span>
              <button
                type="button"
                role="switch"
                aria-checked={readingRulerDimBackdrop}
                onClick={() => {
                  setReadingRulerSettings({ dimBackdrop: !readingRulerDimBackdrop });
                  setAnnouncement(
                    !readingRulerDimBackdrop
                      ? 'Backdrop dimming enabled.'
                      : 'Backdrop dimming disabled.'
                  );
                }}
                className={`w-11 h-6 rounded-full transition-colors relative flex items-center px-0.5 ${
                  readingRulerDimBackdrop ? 'bg-[#005440]' : 'bg-slate-300'
                }`}
              >
                <span className="sr-only">Toggle backdrop dimming</span>
                <span
                  className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                    readingRulerDimBackdrop ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Turn Off Button */}
            <button
              type="button"
              onClick={() => {
                toggleReadingRuler(false);
                setIsDockOpen(false);
                setAnnouncement('Reading ruler turned off.');
              }}
              className="w-full py-2 px-3 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">visibility_off</span>
              <span>Turn Off Reading Ruler</span>
            </button>
          </div>
        )}

        {/* Floating Mini Toggle Pill Button */}
        <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-md p-1.5 rounded-full shadow-lg border border-slate-200/80">
          <button
            type="button"
            onClick={() => setIsDockOpen(!isDockOpen)}
            aria-expanded={isDockOpen}
            aria-controls="reading-ruler-settings-panel"
            className="px-3 py-1.5 rounded-full bg-[#eaf5ff] text-[#005440] hover:bg-[#d9e4ed] text-xs font-bold flex items-center gap-1 transition-colors"
            title="Configure reading ruler options"
          >
            <span className="material-symbols-outlined text-[17px]">straighten</span>
            <span>Ruler Active</span>
            <span className="material-symbols-outlined text-[15px]">
              {isDockOpen ? 'expand_less' : 'tune'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              toggleReadingRuler(false);
              setAnnouncement('Reading ruler disabled.');
            }}
            className="w-8 h-8 rounded-full bg-rose-50 text-rose-700 hover:bg-rose-100 flex items-center justify-center transition-colors"
            title="Turn off reading ruler (Alt + R)"
            aria-label="Turn off reading ruler"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>
      </aside>
    </>
  );
}
