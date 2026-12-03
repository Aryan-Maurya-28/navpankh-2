import { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';

interface HeaderNavProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
}

export function HeaderNav({ title, showBack = false, onBack }: HeaderNavProps) {
  const {
    profile,
    accessibility,
    t,
    setLanguage,
    magnifyText,
    minimizeText,
    toggleHighContrast,
    toggleDarkMode,
    currentScreen,
    activeStream,
    toggleReadingRuler,
    speakText,
    isSpeaking,
    stopSpeaking,
    navigateTo,
    searchQuery,
    setSearchQuery,
    setDocumentScannerOpen,
    refreshLiveFeed,
    isLoadingData,
    startFreshSession,
    authUser,
    isAuthenticated,
    setAuthModalOpen,
    logout,
  } = useApp();

  const [isA11yMenuOpen, setIsA11yMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const a11yMenuRef = useRef<HTMLDivElement>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (a11yMenuRef.current && !a11yMenuRef.current.contains(event.target as Node)) {
        setIsA11yMenuOpen(false);
      }
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleTTS = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      speakText(`${title || 'NavPankh'}. National Civic Empowerment and Inclusive Career Super-App for Persons with Disabilities.`);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-[#1d2226]/95 backdrop-blur-md border-b border-[#e0dfdc] dark:border-[#383b40] shadow-xs pt-safe transition-colors">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 py-2 flex items-center justify-between gap-2.5 sm:gap-4">
        
        {/* Left: Brand Logo & Mobile User Avatar / Back Button */}
        <div className="flex items-center gap-2">
          {showBack ? (
            <button
              type="button"
              onClick={onBack || (() => navigateTo('home'))}
              className="w-9 h-9 flex items-center justify-center rounded-full text-[#191919] dark:text-[#f3f2ef] hover:bg-[#ebebeb] dark:hover:bg-[#2e3439] transition-colors"
              aria-label="Go Back"
            >
              <span className="material-symbols-outlined text-[22px]">arrow_back</span>
            </button>
          ) : (
            <div className="relative" ref={profileMenuRef}>
              <button
                type="button"
                onClick={() => setIsProfileMenuOpen(prev => !prev)}
                aria-label="User Profile & Disability Identity Status"
                className="relative w-9 h-9 rounded-full ring-2 ring-[#0a66c2] hover:ring-[#004182] focus:outline-none transition-all cursor-pointer overflow-hidden flex items-center justify-center bg-[#0a66c2]/10"
              >
                <img
                  src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(profile.name || 'Citizen')}`}
                  alt={profile.name || 'Citizen'}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#057642] rounded-full ring-2 ring-white" title="UDID Verified" />
              </button>

              {/* Profile Dropdown Drawer */}
              {isProfileMenuOpen && (
                <div className="absolute left-0 mt-2 w-72 bg-white dark:bg-[#1d2226] rounded-xl shadow-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 z-50 text-left animate-in fade-in slide-in-from-top-2">
                  <div className="flex items-center gap-3 pb-3 border-b border-[#e0dfdc] dark:border-[#383b40]">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-[#0a66c2]/10 ring-2 ring-[#0a66c2] shrink-0">
                      <img
                        src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(profile.name || 'Citizen')}`}
                        alt={profile.name || 'Citizen'}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-bold text-[#191919] dark:text-white text-sm flex items-center gap-1 truncate">
                        {profile.name || (isAuthenticated ? 'Citizen Member' : 'Guest Citizen')}
                        {profile.udidMaskedNumber && (
                          <span className="material-symbols-outlined text-[16px] text-[#0a66c2]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                        )}
                      </span>
                      {authUser?.email && (
                        <span className="text-[11px] text-[#666666] dark:text-[#a0a0a0] truncate">{authUser.email}</span>
                      )}
                      <span className="text-[11px] font-semibold text-[#057642] mt-0.5">{profile.udidStatus}</span>
                    </div>
                  </div>

                  <div className="py-2 text-xs space-y-2">
                    <div className="flex justify-between text-[#666666] dark:text-[#a0a0a0]">
                      <span>Account Status:</span>
                      <span className={`font-semibold ${isAuthenticated ? 'text-[#057642]' : 'text-[#d97706]'}`}>
                        {isAuthenticated ? 'Authenticated' : 'Guest (Not Signed In)'}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#666666] dark:text-[#a0a0a0]">
                      <span>Category:</span>
                      <span className="font-semibold text-[#191919] dark:text-white truncate max-w-[140px]">
                        {profile.disabilityCategory.length > 0 ? profile.disabilityCategory.join(', ') : 'Not Specified'}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#666666] dark:text-[#a0a0a0]">
                      <span>Location:</span>
                      <span className="font-semibold text-[#191919] dark:text-white">{profile.location || 'Pan-India'}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#e0dfdc] dark:border-[#383b40] flex flex-col gap-1.5">
                    {!isAuthenticated ? (
                      <button
                        type="button"
                        onClick={() => {
                          setIsProfileMenuOpen(false);
                          setAuthModalOpen(true);
                        }}
                        className="w-full text-center py-2 px-3 rounded-lg bg-[#0a66c2] text-white font-bold text-xs hover:bg-[#004182] transition-colors flex items-center justify-center gap-1.5"
                      >
                        <span className="material-symbols-outlined text-[16px]">login</span>
                        <span>Sign In or Join NavPankh</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setIsProfileMenuOpen(false);
                          logout();
                        }}
                        className="w-full text-center py-1.5 px-3 rounded-lg bg-gray-100 dark:bg-gray-800 text-[#191919] dark:text-[#f3f2ef] font-bold text-xs hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex items-center justify-center gap-1.5 border border-gray-300 dark:border-gray-700"
                      >
                        <span className="material-symbols-outlined text-[16px]">logout</span>
                        <span>Sign Out ({authUser?.email})</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        navigateTo('profile');
                      }}
                      className="w-full text-center py-2 px-3 rounded-lg bg-[#edf3f8] dark:bg-[#283038] text-[#0a66c2] dark:text-[#70b5f9] font-bold text-xs hover:bg-[#0a66c2]/10 transition-colors"
                    >
                      View Full Profile & UDID Pass
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        setDocumentScannerOpen(true);
                      }}
                      className="w-full text-center py-1.5 px-3 rounded-lg bg-[#ebebeb] dark:bg-[#2e3439] text-[#191919] dark:text-white font-bold text-xs hover:bg-[#dcdcdc] transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-[16px]">document_scanner</span>
                      Scan Document (AI OCR)
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        startFreshSession();
                      }}
                      className="w-full text-center py-1.5 px-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 font-bold text-xs hover:bg-red-100 transition-colors flex items-center justify-center gap-1.5 border border-red-200 dark:border-red-900/50"
                    >
                      <span className="material-symbols-outlined text-[16px]">restart_alt</span>
                      Start Fresh (Reset Test State)
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Desktop Brand Logo */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="hidden sm:flex items-center gap-1.5 text-left font-bold text-[#0a66c2] hover:opacity-90 transition-opacity"
          >
            <div className="w-8 h-8 rounded-lg bg-[#0a66c2] text-white flex items-center justify-center shadow-xs">
              <span className="material-symbols-outlined text-[20px]">diversity_3</span>
            </div>
            <div className="hidden lg:flex flex-col">
              <span className="text-sm font-black tracking-tight text-[#0a66c2] dark:text-[#70b5f9] leading-none">
                NavPankh
              </span>
              <span className="text-[9px] uppercase tracking-wider font-semibold text-[#666666] dark:text-[#a0a0a0] leading-none mt-0.5">
                Civic Super-App
              </span>
            </div>
          </button>
        </div>

        {/* Center: Search Pill Input */}
        <div className="flex-1 max-w-sm lg:max-w-md relative flex items-center">
          <span className="material-symbols-outlined absolute left-3 text-[#666666] dark:text-[#a0a0a0] text-[18px] pointer-events-none">
            search
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search live jobs, schemes, news..."
            aria-label="Search live jobs, schemes, news"
            className="w-full bg-[#edf3f8] dark:bg-[#283038] text-[#191919] dark:text-[#f3f2ef] pl-8.5 pr-8 py-1.5 rounded-full text-xs font-medium placeholder:text-[#666666] dark:placeholder:text-[#888888] focus:outline-none focus:ring-2 focus:ring-[#0a66c2] transition-all border border-transparent focus:bg-white dark:focus:bg-[#1d2226]"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 text-[#666666] hover:text-[#191919] dark:hover:text-white"
              aria-label="Clear Search"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleTTS}
              className={`absolute right-2.5 w-6 h-6 flex items-center justify-center rounded-full text-[#0a66c2] hover:bg-[#0a66c2]/10 transition-colors ${
                isSpeaking ? 'animate-pulse text-[#d97706]' : ''
              }`}
              title="Read aloud"
              aria-label="Read screen aloud"
            >
              <span className="material-symbols-outlined text-[16px]">
                {isSpeaking ? 'volume_up' : 'mic'}
              </span>
            </button>
          )}
        </div>

        {/* Desktop LinkedIn Navigation Items with Active Indicator Bar */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 shrink-0 h-full" aria-label="Desktop primary navigation">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className={`flex flex-col items-center justify-center min-w-[56px] h-11 px-2 border-b-2 transition-all cursor-pointer ${
              currentScreen === 'home'
                ? 'border-[#0a66c2] text-[#0a66c2] dark:text-[#70b5f9] font-bold'
                : 'border-transparent text-[#666666] dark:text-[#a0a0a0] hover:text-[#191919] dark:hover:text-white font-medium'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: currentScreen === 'home' ? "'FILL' 1" : "'FILL' 0" }}>home</span>
            <span className="text-[10px] leading-tight mt-0.5">Home</span>
          </button>
          <button
            type="button"
            onClick={() => navigateTo('discover', { tab: 'discover', stream: 'earn' })}
            className={`flex flex-col items-center justify-center min-w-[56px] h-11 px-2 border-b-2 transition-all cursor-pointer ${
              currentScreen === 'discover' && activeStream === 'earn'
                ? 'border-[#0a66c2] text-[#0a66c2] dark:text-[#70b5f9] font-bold'
                : 'border-transparent text-[#666666] dark:text-[#a0a0a0] hover:text-[#191919] dark:hover:text-white font-medium'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: currentScreen === 'discover' && activeStream === 'earn' ? "'FILL' 1" : "'FILL' 0" }}>business_center</span>
            <span className="text-[10px] leading-tight mt-0.5">Jobs</span>
          </button>
          <button
            type="button"
            onClick={() => navigateTo('discover', { tab: 'discover', stream: 'learn' })}
            className={`flex flex-col items-center justify-center min-w-[56px] h-11 px-2 border-b-2 transition-all cursor-pointer ${
              currentScreen === 'discover' && activeStream === 'learn'
                ? 'border-[#0a66c2] text-[#0a66c2] dark:text-[#70b5f9] font-bold'
                : 'border-transparent text-[#666666] dark:text-[#a0a0a0] hover:text-[#191919] dark:hover:text-white font-medium'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: currentScreen === 'discover' && activeStream === 'learn' ? "'FILL' 1" : "'FILL' 0" }}>account_balance</span>
            <span className="text-[10px] leading-tight mt-0.5">Schemes</span>
          </button>
          <button
            type="button"
            onClick={() => navigateTo('community', { tab: 'community' })}
            className={`flex flex-col items-center justify-center min-w-[56px] h-11 px-2 border-b-2 transition-all cursor-pointer ${
              currentScreen === 'community'
                ? 'border-[#0a66c2] text-[#0a66c2] dark:text-[#70b5f9] font-bold'
                : 'border-transparent text-[#666666] dark:text-[#a0a0a0] hover:text-[#191919] dark:hover:text-white font-medium'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: currentScreen === 'community' ? "'FILL' 1" : "'FILL' 0" }}>groups</span>
            <span className="text-[10px] leading-tight mt-0.5">Network</span>
          </button>
          <button
            type="button"
            onClick={() => navigateTo('profile', { tab: 'profile' })}
            className={`flex flex-col items-center justify-center min-w-[56px] h-11 px-2 border-b-2 transition-all cursor-pointer ${
              currentScreen === 'profile'
                ? 'border-[#0a66c2] text-[#0a66c2] dark:text-[#70b5f9] font-bold'
                : 'border-transparent text-[#666666] dark:text-[#a0a0a0] hover:text-[#191919] dark:hover:text-white font-medium'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: currentScreen === 'profile' ? "'FILL' 1" : "'FILL' 0" }}>badge</span>
            <span className="text-[10px] leading-tight mt-0.5">Profile</span>
          </button>
        </nav>

        {/* Right: Quick Accessibility & Refresh Actions */}
        <div className="flex items-center gap-1.5 shrink-0" ref={a11yMenuRef}>
          {/* Dedicated Light / Dark Mode Instant Toggle */}
          <button
            type="button"
            onClick={() => toggleDarkMode()}
            aria-label={accessibility.darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={accessibility.darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-[#edf3f8] dark:bg-[#283038] text-[#191919] dark:text-[#f3f2ef] hover:bg-[#0a66c2]/10 dark:hover:bg-[#0a66c2]/20 transition-colors"
          >
            <span className="material-symbols-outlined text-[19px]">
              {accessibility.darkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {/* Refresh live feed button */}
          <button
            type="button"
            onClick={() => refreshLiveFeed()}
            disabled={isLoadingData}
            aria-label="Refresh Live Data Feeds"
            title="Refresh Live API Data"
            className="w-8 h-8 flex items-center justify-center rounded-full text-[#666666] dark:text-[#a0a0a0] hover:bg-[#edf3f8] dark:hover:bg-[#283038] transition-colors"
          >
            <span className={`material-symbols-outlined text-[20px] ${isLoadingData ? 'animate-spin text-[#0a66c2]' : ''}`}>
              refresh
            </span>
          </button>

          {/* Accessibility Settings Trigger */}
          <button
            type="button"
            onClick={() => setIsA11yMenuOpen(prev => !prev)}
            aria-label="Accessibility Settings (Font size, High contrast, Speech)"
            className="w-8 h-8 flex items-center justify-center rounded-full bg-[#edf3f8] dark:bg-[#283038] text-[#0a66c2] hover:bg-[#0a66c2]/10 transition-colors relative"
          >
            <span className="material-symbols-outlined text-[20px]">accessibility_new</span>
            {(accessibility.highContrast || accessibility.textScale !== 'base') && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#0a66c2] rounded-full" />
            )}
          </button>

          {/* Sign In CTA button when not authenticated */}
          {!isAuthenticated ? (
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-[#0a66c2] hover:bg-[#004182] text-white shadow-xs transition-colors"
            >
              <span className="material-symbols-outlined text-[15px]">login</span>
              <span>Sign In</span>
            </button>
          ) : (
            <span className="hidden sm:inline-block text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#f0fdf4] dark:bg-emerald-950/40 text-[#057642] dark:text-[#34d399] border border-[#bbf7d0] dark:border-emerald-800">
              Active
            </span>
          )}

          {/* Accessibility Controls Dropdown */}
          {isA11yMenuOpen && (
            <div className="absolute right-3 top-12 w-64 bg-white dark:bg-[#1d2226] rounded-xl shadow-xl border border-[#e0dfdc] dark:border-[#383b40] p-3.5 z-50 text-left animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between pb-2 border-b border-[#e0dfdc] dark:border-[#383b40]">
                <span className="text-xs font-bold text-[#191919] dark:text-white uppercase tracking-wider">
                  Accessibility Suite
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#0a66c2]/10 text-[#0a66c2] font-bold">
                  WCAG AAA
                </span>
              </div>

              {/* Text Zoom */}
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-xs font-medium text-[#191919] dark:text-[#f3f2ef]">Text Size:</span>
                <div className="flex items-center gap-1 bg-[#edf3f8] dark:bg-[#283038] p-1 rounded-lg">
                  <button
                    type="button"
                    onClick={minimizeText}
                    aria-label="Decrease text size"
                    className="w-7 h-7 flex items-center justify-center rounded text-xs font-bold hover:bg-white dark:hover:bg-[#1d2226] text-[#191919] dark:text-white"
                  >
                    A-
                  </button>
                  <span className="text-[11px] font-bold px-1.5 text-[#0a66c2]">
                    {accessibility.textScale.toUpperCase()}
                  </span>
                  <button
                    type="button"
                    onClick={magnifyText}
                    aria-label="Increase text size"
                    className="w-7 h-7 flex items-center justify-center rounded text-xs font-bold hover:bg-white dark:hover:bg-[#1d2226] text-[#191919] dark:text-white"
                  >
                    A+
                  </button>
                </div>
              </div>

              {/* High Contrast */}
              <div className="py-2 flex items-center justify-between border-t border-[#e0dfdc] dark:border-[#383b40]">
                <span className="text-xs font-medium text-[#191919] dark:text-[#f3f2ef]">High Contrast:</span>
                <button
                  type="button"
                  onClick={toggleHighContrast}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                    accessibility.highContrast
                      ? 'bg-[#0a66c2] text-white'
                      : 'bg-[#edf3f8] dark:bg-[#283038] text-[#666666] dark:text-white'
                  }`}
                >
                  {accessibility.highContrast ? 'ON' : 'OFF'}
                </button>
              </div>

              {/* Dark Theme */}
              <div className="py-2 flex items-center justify-between border-t border-[#e0dfdc] dark:border-[#383b40]">
                <span className="text-xs font-medium text-[#191919] dark:text-[#f3f2ef]">Dark Theme:</span>
                <button
                  type="button"
                  onClick={() => toggleDarkMode()}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                    accessibility.darkMode
                      ? 'bg-[#0a66c2] text-white'
                      : 'bg-[#edf3f8] dark:bg-[#283038] text-[#666666] dark:text-white'
                  }`}
                >
                  {accessibility.darkMode ? 'ON' : 'OFF'}
                </button>
              </div>

              {/* Reading Ruler */}
              <div className="py-2 flex items-center justify-between border-t border-[#e0dfdc] dark:border-[#383b40]">
                <span className="text-xs font-medium text-[#191919] dark:text-[#f3f2ef]">Reading Ruler:</span>
                <button
                  type="button"
                  onClick={() => toggleReadingRuler()}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                    accessibility.readingRuler
                      ? 'bg-[#0a66c2] text-white'
                      : 'bg-[#edf3f8] dark:bg-[#283038] text-[#666666] dark:text-white'
                  }`}
                >
                  {accessibility.readingRuler ? 'ON' : 'OFF'}
                </button>
              </div>

              {/* Start Fresh Reset Button */}
              <div className="pt-2.5 mt-1 border-t border-[#e0dfdc] dark:border-[#383b40]">
                <button
                  type="button"
                  onClick={() => {
                    setIsA11yMenuOpen(false);
                    startFreshSession();
                  }}
                  className="w-full py-1.5 px-2 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 font-bold text-xs hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors flex items-center justify-center gap-1 border border-red-200 dark:border-red-900/50"
                >
                  <span className="material-symbols-outlined text-[16px]">restart_alt</span>
                  <span>Start Fresh (Purge Test Data)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
