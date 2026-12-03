interface FilterChipsProps {
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  counts: {
    all: number;
    jobs: number;
    schemes: number;
    scholarships: number;
    saved: number;
  };
}

export function FilterChips({
  activeFilter,
  setActiveFilter,
  counts,
}: FilterChipsProps) {
  const chips = [
    { id: 'all', label: 'All', count: counts.all },
    { id: 'jobs', label: 'Remote jobs', count: counts.jobs },
    { id: 'schemes', label: 'Schemes', count: counts.schemes },
    { id: 'scholarships', label: 'Scholarships', count: counts.scholarships },
    { id: 'saved', label: 'Saved', count: counts.saved },
  ];

  return (
    <div
      role="region"
      aria-label="Feed category filters"
      className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1"
    >
      {chips.map((chip) => {
        const isActive = activeFilter === chip.id;
        return (
          <button
            key={chip.id}
            type="button"
            onClick={() => setActiveFilter(chip.id)}
            aria-pressed={isActive}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors border flex items-center gap-1.5 focus-visible:outline-3 ${
              isActive
                ? 'bg-[var(--brand)] border-[var(--brand)] text-white shadow-xs'
                : 'bg-[var(--surface)] border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--muted)]'
            }`}
          >
            <span>{chip.label}</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                isActive
                  ? 'bg-white/20 text-white'
                  : 'bg-[var(--soft)] text-[var(--brand)]'
              }`}
            >
              {chip.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
