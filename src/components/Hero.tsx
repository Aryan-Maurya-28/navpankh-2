import { useState } from 'react';
import { Search, MapPin, Camera, Briefcase, Award, X, Sparkles } from 'lucide-react';

interface HeroProps {
  onScanUdid: () => void;
  onFilterJobs: () => void;
  onFilterSchemes: () => void;
  onPinSearch: (pin: string) => void;
  activePinStatus: string | null;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function Hero({
  onScanUdid,
  onFilterJobs,
  onFilterSchemes,
  onPinSearch,
  activePinStatus,
  searchQuery,
  onSearchChange,
}: HeroProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPin = pin.trim();
    if (cleanPin) {
      if (!/^\d{6}$/.test(cleanPin)) {
        setError('Please enter a valid 6-digit Indian PIN code');
        return;
      }
      setError(null);
      onPinSearch(cleanPin);
    }
  };

  return (
    <div className="bg-[var(--surface)] rounded-[10px] border border-[var(--line)] p-4 sm:p-5 shadow-xs space-y-4">
      {/* Title & Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[var(--line)]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[var(--soft)] text-[var(--brand)]">
              Unified Civic & Career Search
            </span>
            <span className="text-[11px] text-[var(--muted)] font-medium">RPwD Act 2016 Directory</span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-[var(--ink)]">
            Find affirmative jobs, government schemes & assistive aids
          </h2>
          <p className="text-xs text-[var(--muted)] mt-0.5">
            Search by keyword, role, or scheme name, and optionally filter by your local postal PIN code.
          </p>
        </div>
      </div>

      {/* Unified Search Form (Keyword + PIN Location) */}
      <form onSubmit={handleSubmit} className="space-y-2">
        <div className="flex flex-col md:flex-row items-stretch gap-2">
          {/* Keyword Search Input */}
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)] pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search keyword, role, or scheme (e.g. Remote Job, Scholarship, ADIP, NVDA)"
              aria-label="Search opportunities by keyword"
              className="w-full min-h-[44px] pl-9 pr-8 text-xs sm:text-sm rounded-xl border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] placeholder-[var(--muted)] focus:border-[var(--brand)] focus:ring-1 focus:ring-[var(--brand)] focus:outline-hidden"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--muted)] hover:text-[var(--ink)]"
                aria-label="Clear keyword search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Postal PIN / District Input */}
          <div className="relative md:w-56">
            <MapPin
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)] pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={6}
              value={pin}
              onChange={(e) => {
                setPin(e.target.value.replace(/\D/g, ''));
                if (error) setError(null);
              }}
              placeholder="PIN (e.g. 110001)"
              aria-label="6-digit Indian PIN code"
              className="w-full min-h-[44px] pl-9 pr-3 text-xs sm:text-sm rounded-xl border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] placeholder-[var(--muted)] focus:border-[var(--brand)] focus:ring-1 focus:ring-[var(--brand)] focus:outline-hidden"
            />
          </div>

          {/* Primary Action Button */}
          <button
            type="submit"
            className="min-h-[44px] px-5 py-2 rounded-xl bg-[var(--brand)] text-white text-xs sm:text-sm font-bold hover:opacity-95 transition-all shrink-0 shadow-xs flex items-center justify-center gap-1.5 focus-visible:outline-3 cursor-pointer"
          >
            <span>Search</span>
          </button>
        </div>

        {/* Validation Error */}
        {error && (
          <p className="text-xs font-semibold text-[var(--warn)] mt-0.5" role="alert">
            {error}
          </p>
        )}

        {/* Active Pin / District Status Banner */}
        {!error && activePinStatus && (
          <div className="p-3 rounded-xl bg-[var(--okbg)] border border-[var(--ok)]/30 text-xs font-semibold text-[var(--ok)] flex items-center justify-between gap-2 mt-1 animate-in fade-in" role="status">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0">✓</span>
              <span>{activePinStatus}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setPin('');
                onPinSearch('');
              }}
              className="text-[11px] font-bold text-[var(--muted)] hover:text-[var(--ink)] hover:underline shrink-0"
            >
              Clear Location
            </button>
          </div>
        )}
      </form>

      {/* 3-Button Strip: Scan UDID, Find jobs, Schemes */}
      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[var(--line)]">
        <button
          type="button"
          onClick={onScanUdid}
          className="min-h-[40px] px-2 py-2 rounded-xl bg-[var(--soft)] hover:bg-[var(--brand)] hover:text-white text-[var(--brand)] text-xs font-bold flex items-center justify-center gap-1.5 transition-all focus-visible:outline-3 cursor-pointer"
        >
          <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="truncate">Scan UDID</span>
        </button>

        <button
          type="button"
          onClick={onFilterJobs}
          className="min-h-[40px] px-2 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--brand)] hover:text-[var(--brand)] text-[var(--ink)] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-3 cursor-pointer"
        >
          <Briefcase className="w-4 h-4 text-[var(--brand)] shrink-0" aria-hidden="true" />
          <span className="truncate">Affirmative Jobs</span>
        </button>

        <button
          type="button"
          onClick={onFilterSchemes}
          className="min-h-[40px] px-2 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--brand)] hover:text-[var(--brand)] text-[var(--ink)] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-3 cursor-pointer"
        >
          <Award className="w-4 h-4 text-[var(--brand)] shrink-0" aria-hidden="true" />
          <span className="truncate">Welfare Schemes</span>
        </button>
      </div>
    </div>
  );
}
