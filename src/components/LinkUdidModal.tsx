import { useEffect, useRef, useState } from 'react';
import { X, Camera, ShieldCheck, Check, RefreshCw } from 'lucide-react';

interface LinkUdidModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (message: string) => void;
  onLinkSuccess: () => void;
}

export function LinkUdidModal({
  isOpen,
  onClose,
  onSuccess,
  onLinkSuccess,
}: LinkUdidModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedElement = useRef<HTMLElement | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);

  useEffect(() => {
    if (isOpen) {
      previouslyFocusedElement.current = document.activeElement as HTMLElement;
      setIsScanning(false);
      setScanComplete(false);
      setTimeout(() => {
        const firstFocusable = modalRef.current?.querySelector(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        ) as HTMLElement | null;
        firstFocusable?.focus();
      }, 50);
    } else {
      previouslyFocusedElement.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      // Simple focus trap
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0] as HTMLElement;
        const last = focusable[focusable.length - 1] as HTMLElement;

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleOpenCamera = () => {
    setIsScanning(true);
    // Simulate optical scan
    setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
      onLinkSuccess();
      setTimeout(() => {
        onClose();
        onSuccess('UDID card verified successfully: DL0110119990001234');
      }, 1200);
    }, 1500);
  };

  return (
    <div
      role="presentation"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 p-0 sm:p-4 animate-in fade-in duration-150"
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="udid-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md glass-panel rounded-t-2xl sm:rounded-xl shadow-2xl p-5 sm:p-6 animate-in slide-in-from-bottom sm:zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-[var(--line)]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[var(--soft)] flex items-center justify-center text-[var(--brand)]">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="udid-modal-title"
                className="text-base sm:text-lg font-bold text-[var(--ink)] leading-snug"
              >
                Link Unique Disability ID
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--line)]/50 transition-colors shrink-0 focus-visible:outline-3"
            aria-label="Close link UDID modal"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Explanation */}
        <div className="mt-4">
          <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
            Linking your Swavlamban UDID card unlocks 1-click application verification, Section 34 employment quota matching, and 75% concessional railway booking.
          </p>

          {/* Camera / Scan Preview Box */}
          <div className="mt-4 p-4 rounded-xl border border-dashed border-[var(--line)] bg-[var(--bg)] flex flex-col items-center justify-center text-center">
            {isScanning ? (
              <div className="py-6 flex flex-col items-center gap-2">
                <RefreshCw className="w-8 h-8 text-[var(--brand)] animate-spin" aria-hidden="true" />
                <span className="text-xs font-semibold text-[var(--brand)]">
                  Scanning camera frame for Swavlamban barcode...
                </span>
              </div>
            ) : scanComplete ? (
              <div className="py-6 flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-[var(--okbg)] text-[var(--ok)] flex items-center justify-center">
                  <Check className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold text-[var(--ok)]">
                  UDID Verified • 40% Locomotor Benchmark
                </span>
              </div>
            ) : (
              <div className="py-4 flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-[var(--surface)] border border-[var(--line)] flex items-center justify-center text-[var(--muted)]">
                  <Camera className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold text-[var(--ink)]">
                  Place your physical or digital card in front of your camera
                </span>
                <span className="text-[11px] text-[var(--muted)]">
                  DigiLocker QR code and 18-digit UDID number are auto-detected
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Actions: Not now & Open camera */}
        <div className="mt-5 pt-3.5 border-t border-[var(--line)] flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-4 py-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] text-xs sm:text-sm font-semibold hover:bg-[var(--line)]/50 transition-colors focus-visible:outline-3"
          >
            Not now
          </button>

          <button
            type="button"
            disabled={isScanning || scanComplete}
            onClick={handleOpenCamera}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-[var(--brand)] text-white text-xs sm:text-sm font-semibold hover:opacity-95 disabled:opacity-50 transition-all flex items-center gap-1.5 shadow-xs focus-visible:outline-3"
          >
            <Camera className="w-4 h-4" aria-hidden="true" />
            <span>Open camera</span>
          </button>
        </div>
      </div>
    </div>
  );
}
