import { useEffect, useRef } from 'react';
import {
  Sun,
  Moon,
  Eye,
  Volume2,
  VolumeX,
  Type,
  X,
  RotateCcw,
} from 'lucide-react';

interface AccessibilityPanelProps {
  isOpen: boolean;
  onClose: () => void;
  fontSize: number;
  setFontSize: (size: number | ((prev: number) => number)) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean | ((prev: boolean) => boolean)) => void;
  isHighContrast: boolean;
  setIsHighContrast: (contrast: boolean | ((prev: boolean) => boolean)) => void;
  onReadPageAloud: () => void;
  isReadingPage: boolean;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export function AccessibilityPanel({
  isOpen,
  onClose,
  fontSize,
  setFontSize,
  isDarkMode,
  setIsDarkMode,
  isHighContrast,
  setIsHighContrast,
  onReadPageAloud,
  isReadingPage,
  triggerRef,
}: AccessibilityPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on Outside Click or Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        triggerRef.current?.focus();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  const handleDecreaseFont = () => {
    setFontSize((prev) => Math.max(14, prev - 1));
  };

  const handleIncreaseFont = () => {
    setFontSize((prev) => Math.min(22, prev + 1));
  };

  const handleResetFont = () => {
    setFontSize(16);
  };

  return (
    <div
      ref={panelRef}
      id="accessibility-panel"
      role="dialog"
      aria-modal="false"
      aria-label="Accessibility options"
      className="absolute top-16 right-3 sm:right-6 md:right-8 z-50 w-[300px] sm:w-[320px] glass-panel rounded-xl p-4 shadow-xl animate-in fade-in slide-in-from-top-2 duration-150"
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-2.5 border-b border-[var(--line)]">
        <h3 className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider flex items-center gap-1.5">
          <Type className="w-4 h-4 text-[var(--brand)]" aria-hidden="true" />
          <span>Accessibility options</span>
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--line)]/50 transition-colors focus-visible:outline-3"
          aria-label="Close accessibility options"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-3.5 space-y-3.5">
        {/* 1. Text Size A- / A+ (14px to 22px) */}
        <div>
          <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
            <span className="text-[var(--ink)]">Text size</span>
            <span className="text-[var(--brand)] font-bold">{fontSize}px</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDecreaseFont}
              disabled={fontSize <= 14}
              className="flex-1 min-h-[40px] px-3 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] text-sm font-bold hover:bg-[var(--soft)] disabled:opacity-40 transition-colors flex items-center justify-center gap-1 focus-visible:outline-3"
              aria-label="Decrease text size"
            >
              <span className="text-xs font-bold">A−</span>
            </button>

            <button
              type="button"
              onClick={handleResetFont}
              title="Reset to 16px"
              className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)] text-xs font-semibold flex items-center justify-center focus-visible:outline-3"
              aria-label="Reset text size to default 16 pixels"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleIncreaseFont}
              disabled={fontSize >= 22}
              className="flex-1 min-h-[40px] px-3 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] text-base font-bold hover:bg-[var(--soft)] disabled:opacity-40 transition-colors flex items-center justify-center gap-1 focus-visible:outline-3"
              aria-label="Increase text size"
            >
              <span className="text-sm font-bold">A+</span>
            </button>
          </div>
        </div>

        {/* 2. Dark Mode Toggle */}
        <div className="pt-2 border-t border-[var(--line)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            {isDarkMode ? (
              <Moon className="w-4 h-4 text-[var(--brand)]" aria-hidden="true" />
            ) : (
              <Sun className="w-4 h-4 text-[var(--gold)]" aria-hidden="true" />
            )}
            <span className="text-xs font-semibold text-[var(--ink)]">Dark mode</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={isDarkMode}
            onClick={() => setIsDarkMode((prev) => !prev)}
            className={`min-h-[40px] w-12 h-6 flex items-center rounded-full p-1 transition-colors focus-visible:outline-3 ${
              isDarkMode ? 'bg-[var(--brand)]' : 'bg-[var(--line)]'
            }`}
            aria-label="Toggle dark mode"
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                isDarkMode ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* 3. High Contrast Toggle */}
        <div className="pt-2 border-t border-[var(--line)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-[var(--ok)]" aria-hidden="true" />
            <div>
              <span className="text-xs font-semibold text-[var(--ink)] block">High contrast</span>
              <span className="text-[10px] text-[var(--muted)]">Removes glass transparency</span>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={isHighContrast}
            onClick={() => setIsHighContrast((prev) => !prev)}
            className={`min-h-[40px] w-12 h-6 flex items-center rounded-full p-1 transition-colors focus-visible:outline-3 ${
              isHighContrast ? 'bg-[var(--brand)]' : 'bg-[var(--line)]'
            }`}
            aria-label="Toggle high contrast mode"
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                isHighContrast ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* 4. Read Page Aloud Button */}
        <div className="pt-2 border-t border-[var(--line)]">
          <button
            type="button"
            onClick={onReadPageAloud}
            className={`w-full min-h-[40px] px-3 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all focus-visible:outline-3 ${
              isReadingPage
                ? 'bg-[var(--warnbg)] text-[var(--warn)] border border-[var(--warn)]'
                : 'bg-[var(--brand)] text-white hover:opacity-95'
            }`}
          >
            {isReadingPage ? (
              <>
                <VolumeX className="w-4 h-4" aria-hidden="true" />
                <span>Stop reading page</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                <span>Read page aloud</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
