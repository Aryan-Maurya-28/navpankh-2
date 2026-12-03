import { ShieldAlert, ArrowRight, CheckCircle2 } from 'lucide-react';

interface UdidBannerMobileProps {
  onOpenLinkUdid: () => void;
  isUdidLinked: boolean;
}

export function UdidBannerMobile({
  onOpenLinkUdid,
  isUdidLinked,
}: UdidBannerMobileProps) {
  if (isUdidLinked) {
    return (
      <div className="md:hidden bg-[var(--surface)] rounded-[10px] border border-[var(--ok)]/30 p-3 shadow-xs flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[var(--ok)] shrink-0" aria-hidden="true" />
          <div className="text-xs">
            <span className="font-bold text-[var(--ink)] block">UDID Card Linked</span>
            <span className="text-[11px] text-[var(--ok)]">Verified for affirmative quotas</span>
          </div>
        </div>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--okbg)] text-[var(--ok)]">
          Active
        </span>
      </div>
    );
  }

  return (
    <div className="md:hidden bg-[var(--surface)] rounded-[10px] border border-[var(--warn)]/40 p-3 shadow-xs flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0">
        <div className="w-8 h-8 rounded-lg bg-[var(--warnbg)] text-[var(--warn)] flex items-center justify-center shrink-0">
          <ShieldAlert className="w-4 h-4" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <span className="text-xs font-bold text-[var(--ink)] block truncate">
            UDID not linked
          </span>
          <span className="text-[11px] text-[var(--muted)] block truncate">
            Link for 1-click apply and quota access
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenLinkUdid}
        className="min-h-[40px] px-3 py-1.5 rounded-lg bg-[var(--warnbg)] text-[var(--warn)] text-xs font-bold border border-[var(--warn)]/40 hover:bg-[var(--warnbg)]/80 transition-colors shrink-0 flex items-center gap-1 focus-visible:outline-3"
      >
        <span>Link UDID</span>
        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
