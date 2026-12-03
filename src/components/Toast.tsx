import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export function Toast({ message, onClose }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-6 right-4 z-50 bg-[var(--surface)] border border-[var(--brand)] text-[var(--ink)] px-4 py-2.5 rounded-lg shadow-xl text-xs sm:text-sm font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2 duration-150"
    >
      <CheckCircle2 className="w-4 h-4 text-[var(--ok)] shrink-0" aria-hidden="true" />
      <span>{message}</span>
      <button
        type="button"
        onClick={onClose}
        className="ml-2 text-[var(--muted)] hover:text-[var(--ink)] text-xs font-bold"
        aria-label="Dismiss notification"
      >
        ✕
      </button>
    </div>
  );
}
