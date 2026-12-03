import { useState, useRef, useEffect } from 'react';
import { useCareer } from '../context/CareerContext';
import {
  Home,
  Briefcase,
  Award,
  GraduationCap,
  Users,
  ShieldCheck,
  Search,
  Sliders,
  LogIn,
  LogOut,
  Feather,
  Sparkles,
  Shield,
  X,
} from 'lucide-react';

interface NavbarProps {
  activeNav: string;
  setActiveNav: (tab: string) => void;
  isAccessPanelOpen: boolean;
  setIsAccessPanelOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  onOpenSignIn: () => void;
  onOpenAiAssistant?: () => void;
  currentRole?: string;
  onCycleRole?: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  accessButtonRef: React.RefObject<HTMLButtonElement | null>;
}

export function Navbar({
  activeNav,
  setActiveNav,
  isAccessPanelOpen,
  setIsAccessPanelOpen,
  onOpenSignIn,
  onOpenAiAssistant,
  currentRole = 'candidate',
  onCycleRole,
  searchQuery,
  setSearchQuery,
  accessButtonRef,
}: NavbarProps) {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const { isLoggedIn, currentUser, logout } = useCareer();

  const navItems = [
    { id: 'feed', label: 'Home', icon: Home },
    { id: 'jobs', label: 'Jobs', icon: Briefcase },
    { id: 'schemes', label: 'Schemes', icon: Award },
    { id: 'learn', label: 'Learn', icon: GraduationCap },
    { id: 'network', label: 'Network', icon: Users },
    { id: 'vault', label: 'Vault', icon: ShieldCheck },
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-[var(--line)]">
      <div className="max-w-[1180px] mx-auto px-4 h-16 flex items-center justify-between gap-3">
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setActiveNav('feed')}
            className="flex items-center gap-2 font-bold text-lg md:text-xl text-[var(--brand)] shrink-0 rounded-md focus-visible:outline-3"
            aria-label="NavPankh Home"
          >
            <div className="w-9 h-9 rounded-lg bg-[var(--soft)] flex items-center justify-center text-[var(--brand)] shadow-xs">
              <Feather className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col text-left">
              <span className="tracking-tight text-[var(--ink)] font-bold text-base md:text-lg leading-tight">
                Nav<span className="text-[var(--brand)]">Pankh</span>
              </span>
              <span className="text-[9px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider hidden sm:block">
                Exclusive for Divyangjan · RPwD Quota
              </span>
            </div>
          </button>
        </div>

        {/* Center-Left: Prominent Desktop Search Bar */}
        <div className="relative hidden md:flex items-center flex-1 max-w-xs lg:max-w-md mx-2">
          <label htmlFor="top-search" className="sr-only">
            Search jobs, government schemes, scholarships, and RPwD rights
          </label>
          <Search
            className="absolute left-3 w-4 h-4 text-[var(--muted)] pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="top-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            placeholder="Search jobs, schemes, scholarships, rights..."
            className={`w-full h-10 pl-9 pr-8 text-xs sm:text-sm rounded-xl border bg-[var(--surface)] text-[var(--ink)] placeholder-[var(--muted)] transition-all ${
              isSearchFocused
                ? 'border-[var(--brand)] ring-2 ring-[var(--brand)]/30'
                : 'border-[var(--line)] hover:border-[var(--muted)]'
            }`}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 p-1 rounded-full text-[var(--muted)] hover:text-[var(--ink)]"
              aria-label="Clear search query"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Center / Right Nav Items (Hidden under 760px) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 h-full"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveNav(item.id)}
                className={`relative h-16 px-3 flex flex-col items-center justify-center text-xs font-semibold transition-colors focus-visible:outline-3 ${
                  isActive
                    ? 'text-[var(--brand)]'
                    : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="w-5 h-5 mb-0.5" aria-hidden="true" />
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="absolute bottom-0 left-2 right-2 h-[2.5px] bg-[var(--brand)] rounded-t-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Mobile Search Toggle, AI Assistant, Accessibility Button & Sign In */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Mobile Search Toggle Button */}
          <button
            type="button"
            onClick={() => setIsMobileSearchOpen(prev => !prev)}
            className="md:hidden p-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--soft)] focus-visible:outline-3"
            aria-label="Toggle mobile search"
            aria-expanded={isMobileSearchOpen}
          >
            {isMobileSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>
          {onOpenAiAssistant && (
            <button
              type="button"
              onClick={onOpenAiAssistant}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:opacity-95 shadow-xs transition-opacity"
              title="Launch AI Career Co-Pilot (Resume Optimizer, Skill Gaps & Mock Interview)"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-amber-300" />
              <span>AI Co-Pilot</span>
            </button>
          )}

          {isLoggedIn && onCycleRole && (
            <button
              type="button"
              onClick={onCycleRole}
              title="Click to cycle role workspace (Candidate → Recruiter → Instructor)"
              className="hidden lg:flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--soft)] text-[var(--brand)] border border-[var(--brand)]/20 hover:bg-[var(--brand)] hover:text-white transition-all cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5" />
              <span className="capitalize">{currentRole}</span>
            </button>
          )}

          <button
            ref={accessButtonRef as any}
            type="button"
            onClick={() => setIsAccessPanelOpen((prev) => !prev)}
            aria-expanded={isAccessPanelOpen}
            aria-haspopup="dialog"
            aria-controls="accessibility-panel"
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs md:text-sm font-semibold border flex items-center gap-1.5 transition-colors focus-visible:outline-3 cursor-pointer ${
              isAccessPanelOpen
                ? 'bg-[var(--soft)] border-[var(--brand)] text-[var(--brand)]'
                : 'bg-[var(--surface)] border-[var(--line)] text-[var(--ink)] hover:border-[var(--muted)]'
            }`}
          >
            <Sliders className="w-4 h-4 text-[var(--brand)]" aria-hidden="true" />
            <span>Accessibility</span>
          </button>

          {!isLoggedIn ? (
            <button
              type="button"
              onClick={onOpenSignIn}
              className="min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-semibold bg-[var(--brand)] text-white hover:opacity-95 transition-all flex items-center gap-1.5 shadow-xs focus-visible:outline-3 cursor-pointer"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>Sign in</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--soft)] border border-[var(--brand)]/20 text-xs">
                <div className="w-5 h-5 rounded-full bg-[var(--brand)] text-white flex items-center justify-center font-bold text-[10px]">
                  {currentUser.name ? currentUser.name.slice(0, 2).toUpperCase() : 'ME'}
                </div>
                <span className="font-semibold text-[var(--ink)] hidden sm:inline max-w-[110px] truncate">
                  {currentUser.name}
                </span>
              </div>
              <button
                type="button"
                onClick={logout}
                className="p-2 rounded-lg text-[var(--muted)] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
                title="Sign out of NavPankh"
                aria-label="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Search Bar Drawer */}
      {isMobileSearchOpen && (
        <div className="md:hidden px-4 pb-3 pt-1 border-t border-[var(--line)] bg-[var(--surface)] animate-in slide-in-from-top-2 duration-150">
          <div className="relative flex items-center">
            <Search className="absolute left-3 w-4 h-4 text-[var(--muted)] pointer-events-none" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search jobs, schemes, scholarships, rights..."
              className="w-full h-10 pl-9 pr-8 text-xs rounded-xl border border-[var(--brand)] bg-[var(--bg)] text-[var(--ink)] focus:outline-hidden ring-1 ring-[var(--brand)]/30"
              autoFocus
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 p-1 text-[var(--muted)] hover:text-[var(--ink)]"
                aria-label="Clear mobile search query"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
