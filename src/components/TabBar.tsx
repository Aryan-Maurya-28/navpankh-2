import {
  Home,
  Briefcase,
  Award,
  GraduationCap,
  Users,
  ShieldCheck,
} from 'lucide-react';

interface TabBarProps {
  activeNav: string;
  setActiveNav: (tab: string) => void;
}

export function TabBar({ activeNav, setActiveNav }: TabBarProps) {
  const tabs = [
    { id: 'feed', label: 'Feed', icon: Home },
    { id: 'jobs', label: 'Jobs', icon: Briefcase },
    { id: 'schemes', label: 'Schemes', icon: Award },
    { id: 'learn', label: 'Learn', icon: GraduationCap },
    { id: 'network', label: 'Network', icon: Users },
    { id: 'vault', label: 'Vault', icon: ShieldCheck },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-3 left-3 right-3 z-40 glass-panel rounded-full shadow-xl px-2 py-1.5 pb-safe"
    >
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeNav === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveNav(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[44px] flex-1 flex flex-col items-center justify-center py-1 rounded-full text-[11px] font-semibold transition-all focus-visible:outline-3 ${
                isActive
                  ? 'text-[var(--brand)] font-bold'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              <div
                className={`p-1 rounded-full transition-colors ${
                  isActive ? 'bg-[var(--soft)]' : ''
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="leading-tight mt-0.5">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
