import { Scale, ChevronRight } from 'lucide-react';
import { RPWD_RIGHTS } from '../data';

interface RightsCardProps {
  onLearnMore?: (section: string) => void;
}

export function RightsCard({ onLearnMore }: RightsCardProps) {
  return (
    <div className="bg-[var(--surface)] rounded-[10px] border border-[var(--line)] p-4 shadow-xs">
      <div className="flex items-center gap-1.5 pb-2.5 border-b border-[var(--line)]">
        <Scale className="w-4 h-4 text-[var(--ok)]" aria-hidden="true" />
        <h3 className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider">
          Your rights (RPwD Act)
        </h3>
      </div>

      <div className="mt-3 space-y-3">
        {RPWD_RIGHTS.map((item, idx) => (
          <div
            key={idx}
            className="p-3 rounded-lg bg-[var(--bg)] border border-[var(--line)] flex flex-col gap-1"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--soft)] text-[var(--brand)]">
                {item.section}
              </span>
              <span className="text-[10px] font-bold text-[var(--ok)]">
                {item.act}
              </span>
            </div>
            <h4 className="text-xs font-bold text-[var(--ink)] mt-0.5">
              {item.title}
            </h4>
            <p className="text-[11px] text-[var(--muted)] leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 pt-2.5 border-t border-[var(--line)] text-center">
        <a
          href="https://disabilityaffairs.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-bold text-[var(--brand)] hover:underline inline-flex items-center gap-1 focus-visible:outline-3 rounded"
        >
          <span>Read Rights of Persons with Disabilities Act</span>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
