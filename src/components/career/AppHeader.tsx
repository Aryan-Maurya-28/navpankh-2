import React, { useState, useRef, useEffect } from 'react';
import { useCareer } from '../../context/CareerContext';
import { UserRole } from '../../types/career';
import {
  Briefcase,
  GraduationCap,
  Users,
  MessageSquare,
  Sparkles,
  Search,
  Bell,
  Sun,
  Moon,
  Eye,
  Type,
  Volume2,
  VolumeX,
  Shield,
  Settings,
  LogOut,
  ChevronDown,
  Layers,
  Award,
} from 'lucide-react';

interface AppHeaderProps {
  onOpenAuth: () => void;
  onOpenSettings: () => void;
  onOpenNotifications: () => void;
  onOpenAiAssistant: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  onOpenAuth,
  onOpenSettings,
  onOpenNotifications,
  onOpenAiAssistant,
}) => {
  const {
    currentUser,
    switchRole,
    activeScreen,
    setActiveScreen,
    searchQuery,
    setSearchQuery,
    unreadNotifsCount,
    isDarkMode,
    toggleDarkMode,
    isHighContrast,
    toggleHighContrast,
    increaseFontSize,
    decreaseFontSize,
    fontSize,
    isSpeechActive,
    speak,
    stopSpeech,
    jobs,
    courses,
    connections,
    setSelectedJobId,
    setSelectedCourseId,
    setIsOnboardingOpen,
    showToast,
  } = useCareer();

  const [isA11yOpen, setIsA11yOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const a11yRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (a11yRef.current && !a11yRef.current.contains(e.target as Node)) {
        setIsA11yOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setIsProfileMenuOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filtered Instant Search Results
  const trimmedSearch = searchQuery.trim().toLowerCase();
  const matchedJobs = trimmedSearch ? jobs.filter(j => j.title.toLowerCase().includes(trimmedSearch) || j.company.toLowerCase().includes(trimmedSearch)).slice(0, 3) : [];
  const matchedCourses = trimmedSearch ? courses.filter(c => c.title.toLowerCase().includes(trimmedSearch)).slice(0, 3) : [];
  const matchedPeople = trimmedSearch ? connections.filter(p => p.name.toLowerCase().includes(trimmedSearch) || p.company.toLowerCase().includes(trimmedSearch)).slice(0, 3) : [];
  const hasSearchResults = matchedJobs.length > 0 || matchedCourses.length > 0 || matchedPeople.length > 0;

  const handleReadAloud = () => {
    if (isSpeechActive) {
      stopSpeech();
    } else {
      speak(`NavPankh Career & Upskilling Platform. Current page: ${activeScreen}. User: ${currentUser.name}, Role: ${currentUser.role}.`);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--surface)]/95 backdrop-blur-md border-b border-[var(--line)] shadow-xs transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Brand & Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveScreen('feed')}
            className="flex items-center gap-2.5 focus:outline-hidden group text-left"
            aria-label="NavPankh Pro Home"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#0a66c2] via-[#004182] to-[#057642] flex items-center justify-center text-white shadow-md shadow-[#0a66c2]/20 group-hover:scale-105 transition-transform">
              <span className="font-bold text-lg tracking-wider">NP</span>
            </div>
            <div className="hidden md:block">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-base text-[var(--ink)] leading-tight">NavPankh</span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-[var(--brand)]/15 text-[var(--brand)]">PRO</span>
              </div>
              <p className="text-[11px] text-[var(--muted)]">Career & Upskilling Matrix</p>
            </div>
          </button>

          {/* Role Badge Switcher */}
          <div className="relative group">
            <button
              onClick={() => {
                const roles: UserRole[] = ['candidate', 'recruiter', 'instructor'];
                const nextRole = roles[(roles.indexOf(currentUser.role) + 1) % roles.length];
                switchRole(nextRole);
              }}
              title="Click to cycle role (Candidate → Recruiter → Instructor)"
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--soft)] text-[var(--brand)] border border-[var(--brand)]/20 hover:bg-[var(--brand)] hover:text-white transition-all cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5" />
              <span className="capitalize">{currentUser.role} View</span>
              <ChevronDown className="w-3 h-3 opacity-70" />
            </button>
          </div>
        </div>

        {/* Global Instant Search Bar */}
        <div className="relative flex-1 max-w-md mx-2" ref={searchRef}>
          <div className="relative flex items-center">
            <Search className="absolute left-3 w-4 h-4 text-[var(--muted)] pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              placeholder="Search jobs, courses, mentors, skills..."
              className="w-full pl-9 pr-4 py-1.5 sm:py-2 text-xs sm:text-sm bg-[var(--bg)] border border-[var(--line)] rounded-full focus:outline-hidden focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/20 text-[var(--ink)] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 text-xs text-[var(--muted)] hover:text-[var(--ink)]"
              >
                Clear
              </button>
            )}
          </div>

          {/* Autocomplete Dropdown */}
          {isSearchFocused && trimmedSearch && (
            <div className="absolute left-0 right-0 top-full mt-1.5 bg-[var(--surface)] border border-[var(--line)] rounded-xl shadow-xl p-3 z-50 text-left max-h-96 overflow-y-auto animate-in fade-in slide-in-from-top-2">
              {!hasSearchResults && (
                <div className="py-4 text-center text-xs text-[var(--muted)]">
                  No direct matches for "{searchQuery}". Try searching "React", "Accessibility", or "Microsoft".
                </div>
              )}

              {matchedJobs.length > 0 && (
                <div className="mb-3">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)] mb-1 flex items-center gap-1">
                    <Briefcase className="w-3 h-3 text-[var(--brand)]" /> Jobs & Roles
                  </div>
                  {matchedJobs.map(j => (
                    <button
                      key={j.id}
                      onClick={() => {
                        setSelectedJobId(j.id);
                        setActiveScreen('jobs');
                        setIsSearchFocused(false);
                      }}
                      className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-[var(--soft)] text-xs text-[var(--ink)] flex items-center justify-between"
                    >
                      <span className="font-medium truncate">{j.title} · <span className="text-[var(--muted)]">{j.company}</span></span>
                      <span className="text-[10px] text-[var(--ok)] font-semibold shrink-0">₹{(j.salaryMax / 100000).toFixed(0)}L</span>
                    </button>
                  ))}
                </div>
              )}

              {matchedCourses.length > 0 && (
                <div className="mb-3">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)] mb-1 flex items-center gap-1">
                    <GraduationCap className="w-3 h-3 text-amber-500" /> Upskilling Courses
                  </div>
                  {matchedCourses.map(c => (
                    <button
                      key={c.id}
                      onClick={() => {
                        setSelectedCourseId(c.id);
                        setActiveScreen('learn');
                        setIsSearchFocused(false);
                      }}
                      className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-[var(--soft)] text-xs text-[var(--ink)] flex items-center justify-between"
                    >
                      <span className="font-medium truncate">{c.title}</span>
                      <span className="text-[10px] text-[var(--muted)] shrink-0">{c.rating} ★</span>
                    </button>
                  ))}
                </div>
              )}

              {matchedPeople.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)] mb-1 flex items-center gap-1">
                    <Users className="w-3 h-3 text-purple-500" /> People & Mentors
                  </div>
                  {matchedPeople.map(p => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setActiveScreen('network');
                        setIsSearchFocused(false);
                      }}
                      className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-[var(--soft)] text-xs text-[var(--ink)] flex items-center gap-2"
                    >
                      <img src={p.avatar} alt={p.name} className="w-5 h-5 rounded-full object-cover" />
                      <span className="font-medium truncate">{p.name} · <span className="text-[var(--muted)]">{p.company}</span></span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Controls & Navigation Icons */}
        <div className="flex items-center gap-1 sm:gap-2">
          
          {/* AI Career Assistant Button */}
          <button
            onClick={onOpenAiAssistant}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white shadow-sm hover:opacity-95 transition-opacity"
            title="Launch AI Career Co-Pilot (Resume Optimizer & Mock Interview)"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span className="hidden sm:inline">AI Co-Pilot</span>
          </button>

          {/* Notifications Bell */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-full text-[var(--ink)] hover:bg-[var(--bg)] transition-colors"
            aria-label="View notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadNotifsCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center animate-bounce">
                {unreadNotifsCount}
              </span>
            )}
          </button>

          {/* Accessibility Dropdown */}
          <div className="relative" ref={a11yRef}>
            <button
              onClick={() => setIsA11yOpen(prev => !prev)}
              className="p-2 rounded-full text-[var(--ink)] hover:bg-[var(--bg)] transition-colors"
              aria-label="Accessibility & Display settings"
              title="Accessibility & Theme Controls"
            >
              <Eye className="w-5 h-5 text-[var(--brand)]" />
            </button>

            {isA11yOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-[var(--surface)] border border-[var(--line)] rounded-2xl shadow-xl p-4 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-[var(--brand)]" />
                    <span className="font-semibold text-sm text-[var(--ink)]">Accessibility Settings</span>
                  </div>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[var(--okbg)] text-[var(--ok)]">WCAG 2.2</span>
                </div>

                <div className="space-y-3 pt-3">
                  {/* Theme Mode Toggle */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--ink)] font-medium">Dark Mode</span>
                    <button
                      onClick={toggleDarkMode}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--bg)] border border-[var(--line)] text-[var(--ink)] hover:border-[var(--brand)] flex items-center gap-1.5"
                    >
                      {isDarkMode ? <Moon className="w-3.5 h-3.5 text-blue-400" /> : <Sun className="w-3.5 h-3.5 text-amber-500" />}
                      {isDarkMode ? 'Dark' : 'Light'}
                    </button>
                  </div>

                  {/* High Contrast Mode */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--ink)] font-medium">High Contrast</span>
                    <button
                      onClick={toggleHighContrast}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                        isHighContrast
                          ? 'bg-black text-yellow-300 border-yellow-300'
                          : 'bg-[var(--bg)] border-[var(--line)] text-[var(--ink)]'
                      }`}
                    >
                      {isHighContrast ? 'Enabled' : 'Standard'}
                    </button>
                  </div>

                  {/* Font Scaling */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--ink)] font-medium">Text Scale ({fontSize}px)</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={decreaseFontSize}
                        className="w-7 h-7 rounded-md bg-[var(--bg)] border border-[var(--line)] text-xs font-bold text-[var(--ink)] hover:bg-[var(--soft)]"
                        title="Smaller text"
                      >
                        A-
                      </button>
                      <button
                        onClick={increaseFontSize}
                        className="w-7 h-7 rounded-md bg-[var(--bg)] border border-[var(--line)] text-xs font-bold text-[var(--ink)] hover:bg-[var(--soft)]"
                        title="Larger text"
                      >
                        A+
                      </button>
                    </div>
                  </div>

                  {/* Text-To-Speech Reader */}
                  <div className="flex items-center justify-between pt-2 border-t border-[var(--line)]">
                    <span className="text-xs text-[var(--ink)] font-medium">Read Aloud Screen</span>
                    <button
                      onClick={handleReadAloud}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                        isSpeechActive
                          ? 'bg-red-600 text-white animate-pulse'
                          : 'bg-[var(--brand)] text-white'
                      }`}
                    >
                      {isSpeechActive ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                      {isSpeechActive ? 'Stop' : 'Listen'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar & Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setIsProfileMenuOpen(prev => !prev)}
              className="w-9 h-9 rounded-full ring-2 ring-[var(--brand)]/30 hover:ring-[var(--brand)] overflow-hidden focus:outline-hidden transition-all flex items-center justify-center bg-[var(--brand)]/10"
              aria-label="User Account Menu"
            >
              <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
            </button>

            {isProfileMenuOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-[var(--surface)] border border-[var(--line)] rounded-2xl shadow-xl p-4 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center gap-3 pb-3 border-b border-[var(--line)]">
                  <img src={currentUser.avatar} alt={currentUser.name} className="w-11 h-11 rounded-full object-cover ring-2 ring-[var(--brand)]" />
                  <div className="overflow-hidden">
                    <h4 className="text-sm font-bold text-[var(--ink)] truncate">{currentUser.name}</h4>
                    <p className="text-[11px] text-[var(--muted)] truncate">{currentUser.email}</p>
                    <span className="inline-block mt-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded bg-[var(--soft)] text-[var(--brand)] uppercase tracking-wider">
                      Role: {currentUser.role}
                    </span>
                  </div>
                </div>

                <div className="py-2 space-y-1">
                  <button
                    onClick={() => {
                      setActiveScreen('profile');
                      setIsProfileMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-[var(--ink)] hover:bg-[var(--soft)] flex items-center gap-2"
                  >
                    <Award className="w-4 h-4 text-[var(--brand)]" /> View Public Profile & Vault
                  </button>

                  <button
                    onClick={() => {
                      setActiveScreen('resume-builder');
                      setIsProfileMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-[var(--ink)] hover:bg-[var(--soft)] flex items-center gap-2"
                  >
                    <Briefcase className="w-4 h-4 text-[var(--brand)]" /> Interactive Resume Builder
                  </button>

                  <button
                    onClick={() => {
                      setIsOnboardingOpen(true);
                      setIsProfileMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-[var(--ink)] hover:bg-[var(--soft)] flex items-center gap-2"
                  >
                    <Layers className="w-4 h-4 text-amber-500" /> Re-run Onboarding Wizard
                  </button>

                  <button
                    onClick={() => {
                      onOpenSettings();
                      setIsProfileMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-[var(--ink)] hover:bg-[var(--soft)] flex items-center gap-2"
                  >
                    <Settings className="w-4 h-4 text-[var(--muted)]" /> Privacy, 2FA & Export Settings
                  </button>
                </div>

                <div className="pt-2 border-t border-[var(--line)]">
                  <button
                    onClick={() => {
                      onOpenAuth();
                      setIsProfileMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" /> Switch Account / Re-authenticate
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};
