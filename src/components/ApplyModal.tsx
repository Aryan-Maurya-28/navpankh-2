import { useEffect, useRef, useState } from 'react';
import { X, CheckSquare, Square, ExternalLink, FileText } from 'lucide-react';
import { PostItem } from '../data';

interface ApplyModalProps {
  post: PostItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (message: string) => void;
}

export function ApplyModal({
  post,
  isOpen,
  onClose,
  onSuccess,
}: ApplyModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedElement = useRef<HTMLElement | null>(null);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isOpen) {
      previouslyFocusedElement.current = document.activeElement as HTMLElement;
      setCheckedDocs({});
      // Focus the modal or first focusable button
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

  if (!isOpen || !post) return null;

  const toggleDoc = (doc: string) => {
    setCheckedDocs((prev) => ({ ...prev, [doc]: !prev[doc] }));
  };

  const allChecked =
    post.requiredDocuments.length > 0 &&
    post.requiredDocuments.every((doc) => checkedDocs[doc]);

  const handleContinue = () => {
    onClose();
    if (post.officialUrl) {
      window.open(post.officialUrl, '_blank', 'noopener,noreferrer');
    }
    onSuccess(`Opening application portal for ${post.title}`);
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
        aria-labelledby="apply-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md glass-panel rounded-t-2xl sm:rounded-xl shadow-2xl p-5 sm:p-6 max-h-[85vh] overflow-y-auto no-scrollbar animate-in slide-in-from-bottom sm:zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-[var(--line)]">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--brand)]">
              Application checklist
            </span>
            <h2
              id="apply-modal-title"
              className="text-base sm:text-lg font-bold text-[var(--ink)] mt-0.5 leading-snug"
            >
              {post.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--line)]/50 transition-colors shrink-0 focus-visible:outline-3"
            aria-label="Close apply modal"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Content & Checklist */}
        <div className="mt-4">
          <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
            Please verify that you have the following documents ready before proceeding to the official portal:
          </p>

          <div className="mt-3.5 space-y-2">
            {post.requiredDocuments.map((doc, idx) => {
              const isChecked = !!checkedDocs[doc];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleDoc(doc)}
                  className={`w-full min-h-[44px] p-2.5 rounded-lg border text-left text-xs font-semibold flex items-center gap-2.5 transition-colors focus-visible:outline-3 ${
                    isChecked
                      ? 'bg-[var(--okbg)] border-[var(--ok)]/40 text-[var(--ok)]'
                      : 'bg-[var(--surface)] border-[var(--line)] text-[var(--ink)] hover:border-[var(--muted)]'
                  }`}
                >
                  {isChecked ? (
                    <CheckSquare className="w-4 h-4 text-[var(--ok)] shrink-0" aria-hidden="true" />
                  ) : (
                    <Square className="w-4 h-4 text-[var(--muted)] shrink-0" aria-hidden="true" />
                  )}
                  <span className="flex-1">{doc}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-3.5 p-2.5 rounded-lg bg-[var(--soft)] text-[var(--brand)] text-[11px] leading-relaxed flex items-start gap-2">
            <FileText className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Self-attested digital copies under 200KB are recommended to avoid upload rejection on government gateways.
            </span>
          </div>
        </div>

        {/* Actions: Cancel & Continue to apply */}
        <div className="mt-5 pt-3.5 border-t border-[var(--line)] flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-4 py-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] text-xs sm:text-sm font-semibold hover:bg-[var(--line)]/50 transition-colors focus-visible:outline-3"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleContinue}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-[var(--brand)] text-white text-xs sm:text-sm font-semibold hover:opacity-95 transition-all flex items-center gap-1.5 shadow-xs focus-visible:outline-3"
          >
            <span>Continue to apply</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
