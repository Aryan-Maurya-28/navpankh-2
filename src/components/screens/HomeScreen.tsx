import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { HeaderNav } from '../HeaderNav';
import { BottomNav } from '../BottomNav';
import { Opportunity } from '../../types';

export function HomeScreen() {
  const {
    profile,
    opportunities,
    newsArticles,
    savedOpportunityIds,
    toggleSaveOpportunity,
    audioDigestPlaying,
    toggleAudioDigest,
    navigateTo,
    searchQuery,
    setSearchQuery,
    setAskModalOpen,
    setDocumentScannerOpen,
    openScholarshipApplication,
    lookupPincode,
    activePincodeInfo,
    isLoadingData,
    speakText,
    isSpeaking,
    stopSpeaking,
  } = useApp();

  const [activeFilter, setActiveFilter] = useState<'all' | 'jobs' | 'schemes' | 'news'>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'deadline' | 'amount' | 'alpha'>('latest');
  const [pinInput, setPinInput] = useState('');
  const [pinLoading, setPinLoading] = useState(false);
  const [pinFeedback, setPinFeedback] = useState<string | null>(null);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [activeSpeakingCardId, setActiveSpeakingCardId] = useState<string | null>(null);

  const handlePincodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinInput.trim() || pinInput.trim().length !== 6) {
      setPinFeedback('Please enter a valid 6-digit Indian PIN code.');
      return;
    }
    setPinLoading(true);
    setPinFeedback(null);
    const res = await lookupPincode(pinInput.trim());
    setPinLoading(false);
    if (res) {
      setPinFeedback(`📍 Matched District: ${res.district}, ${res.state}`);
    } else {
      setPinFeedback('PIN code not found. Please try another.');
    }
  };

  const handleReadCard = (id: string, text: string) => {
    if (activeSpeakingCardId === id && isSpeaking) {
      stopSpeaking();
      setActiveSpeakingCardId(null);
    } else {
      speakText(text);
      setActiveSpeakingCardId(id);
    }
  };

  const handleShare = async (title: string, url: string) => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text: `NavPankh Opportunity: ${title}`, url });
      } catch {}
    } else {
      try {
        await navigator.clipboard.writeText(`${title} - ${url}`);
        alert('Link copied to clipboard!');
      } catch {}
    }
  };

  // Helper to parse numeric monetary values for sorting
  const parseAmount = (str: string): number => {
    if (!str) return 0;
    const lower = str.toLowerCase();
    const lakhMatch = lower.match(/₹?\s*([\d.]+)\s*(?:lakh|l)/);
    if (lakhMatch) return parseFloat(lakhMatch[1]) * 100000;
    const numMatch = lower.replace(/,/g, '').match(/\d+/);
    return numMatch ? parseInt(numMatch[0], 10) : 0;
  };

  // Helper to parse urgency for sorting
  const parseDeadlineUrgency = (str: string): number => {
    if (!str) return 999;
    const lower = str.toLowerCase();
    if (lower.includes('immediate') || lower.includes('urgent')) return 1;
    const daysMatch = lower.match(/(\d+)\s*days?/);
    if (daysMatch) return parseInt(daysMatch[1], 10);
    if (lower.includes('open all year') || lower.includes('rolling') || lower.includes('ongoing')) return 500;
    return 100;
  };

  // Filter opportunities based on search and active chip
  const filteredOpportunities = opportunities.filter(item => {
    if (activeFilter === 'jobs' && item.category !== 'job') return false;
    if (activeFilter === 'schemes' && item.category === 'job') return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        item.title.toLowerCase().includes(q) ||
        item.organization.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.eligibilityTags.some(t => t.toLowerCase().includes(q));
      if (!match) return false;
    }
    return true;
  });

  // Sort opportunities according to selected criteria
  const sortedOpportunities = [...filteredOpportunities].sort((a, b) => {
    if (sortBy === 'deadline') {
      return parseDeadlineUrgency(a.deadline) - parseDeadlineUrgency(b.deadline);
    }
    if (sortBy === 'amount') {
      return parseAmount(b.amountOrSalary) - parseAmount(a.amountOrSalary);
    }
    if (sortBy === 'alpha') {
      return a.title.localeCompare(b.title);
    }
    return 0; // default latest order
  });

  return (
    <div className="flex flex-col relative w-full bg-[#f3f2ef] dark:bg-[#1d2226] min-h-screen text-[#191919] dark:text-[#f3f2ef] transition-colors">
      <HeaderNav title="Home Feed" />

      {/* 3-Column Responsive LinkedIn Layout Container */}
      <div className="w-full max-w-6xl mx-auto px-2.5 sm:px-4 pt-16 pb-24 flex justify-center gap-5">
        
        {/* Left Rail (Desktop Mini Profile & Resources) */}
        <aside className="w-60 xl:w-64 shrink-0 hidden md:flex flex-col gap-3">
          
          {/* Mini Profile Card */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] shadow-xs overflow-hidden">
            <div className="h-16 w-full bg-gradient-to-r from-[#004182] via-[#0a66c2] to-[#0073b1] relative" />
            <div className="px-3 pb-3 text-center -mt-8 relative">
              <div className="w-16 h-16 rounded-full mx-auto p-0.5 bg-white dark:bg-[#242526] shadow-sm">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#0a66c2]/10 flex items-center justify-center font-bold text-[#0a66c2] text-xl border border-[#e0dfdc] dark:border-[#383b40]">
                  <img
                    src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(profile.name || 'Citizen')}`}
                    alt={profile.name || 'Citizen'}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <h2 className="text-sm font-bold text-[#191919] dark:text-white mt-1.5 flex items-center justify-center gap-1">
                <span>{profile.name || 'Citizen User'}</span>
                {profile.udidMaskedNumber && (
                  <span className="material-symbols-outlined text-[15px] text-[#0a66c2]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                )}
              </h2>
              <p className="text-[11px] text-[#666666] dark:text-[#a0a0a0] line-clamp-2 mt-0.5">
                {profile.headline || 'Add your professional headline in profile'}
              </p>

              <div className="mt-3 pt-2.5 border-t border-[#e0dfdc]/60 dark:border-[#383b40]/60 flex flex-col gap-1.5 text-left text-xs">
                <div className="flex justify-between items-center text-[#666666] dark:text-[#a0a0a0]">
                  <span>Saved Items:</span>
                  <span className="font-bold text-[#0a66c2]">{savedOpportunityIds.length}</span>
                </div>
                <div className="flex justify-between items-center text-[#666666] dark:text-[#a0a0a0]">
                  <span>UDID Status:</span>
                  <span className={`font-semibold text-[11px] ${profile.udidMaskedNumber ? 'text-[#057642]' : 'text-[#d97706]'}`}>
                    {profile.udidMaskedNumber ? 'Verified' : 'Unlinked'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigateTo('profile')}
                className="mt-3 w-full py-1.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] text-[#0a66c2] dark:text-[#70b5f9] text-xs font-bold hover:bg-[#0a66c2]/10 transition-colors"
              >
                View Full Profile
              </button>
            </div>
          </div>

          {/* Citizen Helpline & Government Portals */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-3 shadow-xs flex flex-col gap-2 text-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#666666] dark:text-[#a0a0a0]">
              Official Helplines & Links
            </span>
            <div className="flex flex-col gap-1.5">
              <a
                href="tel:14456"
                className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-[#edf3f8] dark:hover:bg-[#1d2226] text-[#191919] dark:text-white transition-colors"
              >
                <span className="material-symbols-outlined text-[16px] text-[#057642]">call</span>
                <div>
                  <span className="font-bold block">14456</span>
                  <span className="text-[10px] text-[#666666] dark:text-[#a0a0a0]">DEPwD National Grievance</span>
                </div>
              </a>
              <a
                href="https://swavlambancard.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-[#edf3f8] dark:hover:bg-[#1d2226] text-[#191919] dark:text-white transition-colors"
              >
                <span className="material-symbols-outlined text-[16px] text-[#0a66c2]">badge</span>
                <span className="font-medium">Swavlamban UDID Portal</span>
              </a>
              <a
                href="https://scholarships.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-[#edf3f8] dark:hover:bg-[#1d2226] text-[#191919] dark:text-white transition-colors"
              >
                <span className="material-symbols-outlined text-[16px] text-[#d97706]">school</span>
                <span className="font-medium">National Scholarship (NSP)</span>
              </a>
            </div>
          </div>

        </aside>

        {/* Center Column: Feed & Main Interactive Stream */}
        <main className="flex-1 max-w-xl xl:max-w-2xl flex flex-col gap-3">
          
          {/* 1. Citizen Status & District Auto-Locator Widget */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 shadow-xs flex flex-col gap-3">
            <div className="flex items-center justify-between pb-3 border-b border-[#e0dfdc] dark:border-[#383b40]">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#0a66c2]/10 border border-[#0a66c2] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[#0a66c2] text-[24px]">badge</span>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h1 className="text-sm sm:text-base font-bold text-[#191919] dark:text-white leading-tight">
                      {profile.name || 'Citizen Portal'}
                    </h1>
                    {profile.udidMaskedNumber && (
                      <span className="material-symbols-outlined text-[16px] text-[#0a66c2]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        verified
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-[#666666] dark:text-[#a0a0a0] block mt-0.5">
                    {activePincodeInfo ? `📍 ${activePincodeInfo.district}, ${activePincodeInfo.state}` : (profile.location || 'Pan-India')} • {profile.udidMaskedNumber || 'UDID Unlinked'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={toggleAudioDigest}
                aria-label="Daily audio digest briefing"
                className={`h-8 px-3 rounded-full text-xs font-bold flex items-center gap-1.5 transition-colors ${
                  audioDigestPlaying
                    ? 'bg-[#d97706] text-white animate-pulse'
                    : 'bg-[#edf3f8] dark:bg-[#383b40] text-[#0a66c2] dark:text-[#70b5f9] hover:bg-[#0a66c2]/10'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">
                  {audioDigestPlaying ? 'stop' : 'volume_up'}
                </span>
                <span className="hidden sm:inline">{audioDigestPlaying ? 'Pause Brief' : 'Audio Digest'}</span>
              </button>
            </div>

            {/* Postal Pincode Auto-Locator Form */}
            <form onSubmit={handlePincodeSubmit} className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <span className="material-symbols-outlined absolute left-2.5 top-2.5 text-[#666666] text-[16px]">
                    pin_drop
                  </span>
                  <input
                    type="text"
                    maxLength={6}
                    value={pinInput}
                    onChange={e => setPinInput(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter 6-digit PIN code to filter local district schemes..."
                    className="w-full bg-[#edf3f8] dark:bg-[#1d2226] text-[#191919] dark:text-white text-xs pl-8 pr-3 py-2 rounded-lg border border-[#e0dfdc] dark:border-[#383b40] focus:ring-1 focus:ring-[#0a66c2] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={pinLoading || pinInput.length !== 6}
                  className="px-4 py-2 rounded-lg bg-[#0a66c2] hover:bg-[#004182] text-white text-xs font-bold disabled:opacity-40 transition-colors shadow-xs"
                >
                  {pinLoading ? 'Locating...' : 'Locate'}
                </button>
              </div>
              {pinFeedback && (
                <div className="flex items-center justify-between text-xs font-medium text-[#057642] dark:text-[#34d399] px-1 pt-1">
                  <span>{pinFeedback}</span>
                  {activePincodeInfo && (
                    <button
                      type="button"
                      onClick={() => {
                        setPinInput('');
                        setPinFeedback(null);
                      }}
                      className="text-xs text-[#0a66c2] hover:underline"
                    >
                      Clear
                    </button>
                  )}
                </div>
              )}
            </form>
          </div>

        {/* 2. "Start a Post / Share Opportunity" Card (LinkedIn Action Bar) */}
        <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-3 shadow-xs flex flex-col gap-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full overflow-hidden bg-[#0a66c2]/10 ring-1 ring-[#0a66c2] shrink-0">
              <img
                src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(profile.name)}`}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
            </div>
            <button
              type="button"
              onClick={() => setAskModalOpen(true)}
              className="flex-1 text-left px-3.5 py-2 rounded-full bg-[#edf3f8] dark:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0] text-xs font-medium hover:bg-[#e4ebf1] transition-colors border border-[#e0dfdc] dark:border-[#383b40]"
            >
              Start a post, ask for an exam scribe, or share tips...
            </button>
          </div>

          <div className="flex items-center justify-around pt-1.5 border-t border-[#e0dfdc]/60 dark:border-[#383b40]/60">
            <button
              type="button"
              onClick={() => setDocumentScannerOpen(true)}
              className="flex items-center gap-1.5 text-xs font-semibold text-[#666666] dark:text-[#a0a0a0] hover:text-[#0a66c2] py-1 px-2 rounded hover:bg-[#edf3f8] dark:hover:bg-[#1d2226] transition-colors"
            >
              <span className="material-symbols-outlined text-[18px] text-[#0a66c2]">document_scanner</span>
              <span>Scan UDID</span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('discover', { tab: 'discover', stream: 'earn' })}
              className="flex items-center gap-1.5 text-xs font-semibold text-[#666666] dark:text-[#a0a0a0] hover:text-[#0a66c2] py-1 px-2 rounded hover:bg-[#edf3f8] dark:hover:bg-[#1d2226] transition-colors"
            >
              <span className="material-symbols-outlined text-[18px] text-[#057642]">business_center</span>
              <span>Find Jobs</span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('discover', { tab: 'discover', stream: 'learn' })}
              className="flex items-center gap-1.5 text-xs font-semibold text-[#666666] dark:text-[#a0a0a0] hover:text-[#0a66c2] py-1 px-2 rounded hover:bg-[#edf3f8] dark:hover:bg-[#1d2226] transition-colors"
            >
              <span className="material-symbols-outlined text-[18px] text-[#d97706]">account_balance</span>
              <span>Schemes</span>
            </button>
          </div>
        </div>

        {/* 3. Horizontal Story & Feed Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition-colors ${
              activeFilter === 'all'
                ? 'bg-[#0a66c2] text-white shadow-xs'
                : 'bg-white dark:bg-[#242526] text-[#666666] dark:text-[#a0a0a0] border border-[#e0dfdc] dark:border-[#383b40] hover:bg-[#edf3f8]'
            }`}
          >
            🌟 All Feed ({opportunities.length + newsArticles.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('jobs')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition-colors ${
              activeFilter === 'jobs'
                ? 'bg-[#0a66c2] text-white shadow-xs'
                : 'bg-white dark:bg-[#242526] text-[#666666] dark:text-[#a0a0a0] border border-[#e0dfdc] dark:border-[#383b40] hover:bg-[#edf3f8]'
            }`}
          >
            💼 Live Remote Jobs ({opportunities.filter(o => o.category === 'job').length})
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('schemes')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition-colors ${
              activeFilter === 'schemes'
                ? 'bg-[#0a66c2] text-white shadow-xs'
                : 'bg-white dark:bg-[#242526] text-[#666666] dark:text-[#a0a0a0] border border-[#e0dfdc] dark:border-[#383b40] hover:bg-[#edf3f8]'
            }`}
          >
            🏛️ Govt Schemes ({opportunities.filter(o => o.category !== 'job').length})
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('news')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition-colors ${
              activeFilter === 'news'
                ? 'bg-[#0a66c2] text-white shadow-xs'
                : 'bg-white dark:bg-[#242526] text-[#666666] dark:text-[#a0a0a0] border border-[#e0dfdc] dark:border-[#383b40] hover:bg-[#edf3f8]'
            }`}
          >
            📰 Live News & PIB ({newsArticles.length})
          </button>
        </div>

        {/* 4. Live News Highlight Card (when on all or news) */}
        {(activeFilter === 'all' || activeFilter === 'news') && newsArticles.length > 0 && (
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-3.5 shadow-xs">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#e0dfdc] dark:border-[#383b40]">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#ef4444] animate-ping" />
                <span className="text-xs font-bold text-[#191919] dark:text-white uppercase tracking-wider">
                  Live National Disability News & PIB
                </span>
              </div>
              <span className="text-[10px] text-[#666666] dark:text-[#a0a0a0]">Verified RSS</span>
            </div>

            <div className="divide-y divide-[#e0dfdc]/60 dark:divide-[#383b40]/60 space-y-2">
              {newsArticles.slice(0, activeFilter === 'news' ? 12 : 3).map(article => (
                <div key={article.id} className="pt-2 flex flex-col gap-1">
                  <a
                    href={article.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm font-semibold text-[#191919] dark:text-white hover:text-[#0a66c2] dark:hover:text-[#70b5f9] transition-colors line-clamp-2"
                  >
                    {article.title}
                  </a>
                  <div className="flex items-center gap-2 text-[11px] text-[#666666] dark:text-[#a0a0a0]">
                    <span className="font-medium text-[#0a66c2]">{article.source}</span>
                    <span>•</span>
                    <span>{article.pubDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. Live Opportunities List (LinkedIn Feed Cards) */}
        {activeFilter !== 'news' && (
          <div className="flex flex-col gap-3">
            {/* Sort & Count Header Bar */}
            <div className="flex items-center justify-between px-3 py-2 bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] shadow-xs text-xs">
              <span className="text-[#666666] dark:text-[#a0a0a0] font-medium">
                Showing <strong className="text-[#191919] dark:text-white">{sortedOpportunities.length}</strong> opportunities
              </span>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-[#666666] dark:text-[#a0a0a0]">sort</span>
                <label htmlFor="home-sort" className="text-[11px] font-semibold text-[#666666] dark:text-[#a0a0a0]">Sort:</label>
                <select
                  id="home-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-[#edf3f8] dark:bg-[#1d2226] text-[#191919] dark:text-white font-semibold text-xs py-1 px-2 rounded-lg border border-[#e0dfdc] dark:border-[#383b40] focus:outline-none focus:ring-1 focus:ring-[#0a66c2] cursor-pointer"
                >
                  <option value="latest">Latest Verified</option>
                  <option value="deadline">Closing Soon (Deadline)</option>
                  <option value="amount">Highest Aid / Stipend</option>
                  <option value="alpha">Title (A - Z)</option>
                </select>
              </div>
            </div>

            {isLoadingData && opportunities.length === 0 ? (
              <div className="bg-white dark:bg-[#242526] rounded-xl p-8 text-center border border-[#e0dfdc] dark:border-[#383b40]">
                <span className="material-symbols-outlined text-[36px] text-[#0a66c2] animate-spin">
                  refresh
                </span>
                <p className="text-sm font-bold text-[#191919] dark:text-white mt-2">
                  Fetching live opportunities from Remotive, Arbeitnow & Govt Portals...
                </p>
                <p className="text-xs text-[#666666] dark:text-[#a0a0a0] mt-1">
                  Zero synthetic data • 100% genuine APIs
                </p>
              </div>
            ) : filteredOpportunities.length === 0 ? (
              <div className="bg-white dark:bg-[#242526] rounded-xl p-8 text-center border border-[#e0dfdc] dark:border-[#383b40]">
                <span className="material-symbols-outlined text-[36px] text-[#666666]">
                  search_off
                </span>
                <p className="text-sm font-bold text-[#191919] dark:text-white mt-2">
                  No opportunities match "{searchQuery}"
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-3 px-4 py-1.5 rounded-full bg-[#0a66c2] text-white text-xs font-bold"
                >
                  Clear Filter
                </button>
              </div>
            ) : (
              sortedOpportunities.map(item => {
                const isSaved = savedOpportunityIds.includes(item.id);
                const isExpanded = expandedCardId === item.id;
                const isJob = item.category === 'job';

                return (
                  <article
                    key={item.id}
                    className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] shadow-xs hover:border-[#0a66c2]/40 transition-all overflow-hidden"
                  >
                    {/* LinkedIn Card Header */}
                    <div className="p-3.5 pb-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-10 h-10 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] flex items-center justify-center shrink-0 font-bold text-[#0a66c2] overflow-hidden">
                            {isJob ? (
                              <span className="material-symbols-outlined text-[24px]">business</span>
                            ) : (
                              <span className="material-symbols-outlined text-[24px] text-[#057642]">account_balance</span>
                            )}
                          </div>
                          <div className="flex flex-col">
                            <div className="flex items-center gap-1">
                              <span className="text-xs font-bold text-[#191919] dark:text-white leading-snug line-clamp-1">
                                {item.organization}
                              </span>
                              <span className="material-symbols-outlined text-[14px] text-[#0a66c2]" style={{ fontVariationSettings: "'FILL' 1" }}>
                                verified
                              </span>
                            </div>
                            <span className="text-[11px] text-[#666666] dark:text-[#a0a0a0] leading-none mt-0.5">
                              {item.verifiedSource}
                            </span>
                          </div>
                        </div>

                        {/* Top Actions: Read Aloud & Bookmark */}
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleReadCard(item.id, `${item.title}. ${item.organization}. ${item.description}`)}
                            title="Read Aloud"
                            className={`w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#edf3f8] dark:hover:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0] transition-colors ${
                              activeSpeakingCardId === item.id ? 'text-[#d97706] animate-pulse' : ''
                            }`}
                          >
                            <span className="material-symbols-outlined text-[19px]">volume_up</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleSaveOpportunity(item.id)}
                            title={isSaved ? 'Remove from Saved' : 'Save Opportunity'}
                            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#edf3f8] dark:hover:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0] transition-colors"
                          >
                            <span
                              className={`material-symbols-outlined text-[19px] ${isSaved ? 'text-[#0a66c2]' : ''}`}
                              style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}
                            >
                              bookmark
                            </span>
                          </button>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="mt-2.5">
                        <div className="flex items-center gap-1.5 mb-1">
                          {item.categoryLabel && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#0a66c2]/10 text-[#0a66c2] dark:text-[#70b5f9]">
                              {item.categoryLabel}
                            </span>
                          )}
                          <span className="text-[10px] text-[#666666] dark:text-[#a0a0a0]">
                            • {item.syncDate || 'Live Verified'}
                          </span>
                        </div>

                        <h2
                          onClick={() => navigateTo('opportunity-detail', { oppId: item.id })}
                          className="text-sm sm:text-base font-bold text-[#191919] dark:text-white leading-snug cursor-pointer hover:text-[#0a66c2] dark:hover:text-[#70b5f9] transition-colors"
                        >
                          {item.title}
                        </h2>

                        {/* Structured Key Metrics 3-Column Compact Box Grid */}
                        <div className="mt-2.5 grid grid-cols-3 gap-1.5 sm:gap-2">
                          <div className="p-2 rounded-lg bg-[#edf3f8]/70 dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] flex flex-col justify-center">
                            <span className="text-[9px] sm:text-[10px] font-bold text-[#666666] dark:text-[#a0a0a0] uppercase tracking-wider flex items-center gap-1">
                              <span className="material-symbols-outlined text-[12px] text-[#0a66c2]">payments</span>
                              <span className="truncate">{isJob ? 'Remuneration' : 'Financial Aid'}</span>
                            </span>
                            <span className="text-[11px] sm:text-xs font-bold text-[#0a66c2] dark:text-[#70b5f9] mt-0.5 truncate">
                              {item.amountOrSalary}
                            </span>
                          </div>

                          <div className="p-2 rounded-lg bg-[#edf3f8]/70 dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] flex flex-col justify-center">
                            <span className="text-[9px] sm:text-[10px] font-bold text-[#666666] dark:text-[#a0a0a0] uppercase tracking-wider flex items-center gap-1">
                              <span className="material-symbols-outlined text-[12px] text-[#d97706]">event</span>
                              <span className="truncate">Deadline</span>
                            </span>
                            <span className="text-[11px] sm:text-xs font-bold text-[#191919] dark:text-white mt-0.5 truncate">
                              {item.deadline}
                            </span>
                          </div>

                          <div className="p-2 rounded-lg bg-[#edf3f8]/70 dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] flex flex-col justify-center">
                            <span className="text-[9px] sm:text-[10px] font-bold text-[#666666] dark:text-[#a0a0a0] uppercase tracking-wider flex items-center gap-1">
                              <span className="material-symbols-outlined text-[12px] text-[#057642]">verified_user</span>
                              <span className="truncate">Safeguard</span>
                            </span>
                            <span className="text-[11px] sm:text-xs font-bold text-[#057642] dark:text-[#34d399] mt-0.5 truncate">
                              {isJob ? 'Accommodations' : 'Direct DBT'}
                            </span>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="mt-2.5 text-xs sm:text-sm text-[#4d4d4d] dark:text-[#cccccc] leading-relaxed">
                          {isExpanded ? item.description : item.description.slice(0, 190) + (item.description.length > 190 ? '...' : '')}
                        </p>
                        {item.description.length > 190 && (
                          <button
                            type="button"
                            onClick={() => setExpandedCardId(isExpanded ? null : item.id)}
                            className="text-xs font-bold text-[#0a66c2] dark:text-[#70b5f9] hover:underline mt-1"
                          >
                            {isExpanded ? 'see less' : 'see more'}
                          </button>
                        )}

                        {/* Structured Details When Expanded */}
                        {isExpanded && (
                          <div className="mt-3 p-3 rounded-lg bg-[#f8fafc] dark:bg-[#1e2329] border border-[#e2e8f0] dark:border-[#383b40] space-y-2.5 animate-in fade-in">
                            {item.detailedBenefits && (
                              <div>
                                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0a66c2] dark:text-[#70b5f9] block mb-1">
                                  Benefits & Allowances Overview:
                                </span>
                                <p className="text-xs text-[#334155] dark:text-[#cbd5e1] leading-relaxed">
                                  {item.detailedBenefits.overview}
                                </p>
                              </div>
                            )}

                            {item.eligibilityChecklist && item.eligibilityChecklist.length > 0 && (
                              <div>
                                <span className="text-[11px] font-bold uppercase tracking-wider text-[#057642] dark:text-[#34d399] block mb-1">
                                  Eligibility Verification Checklist:
                                </span>
                                <ul className="space-y-1 text-xs text-[#334155] dark:text-[#cbd5e1]">
                                  {item.eligibilityChecklist.map((c, i) => (
                                    <li key={i} className="flex items-start gap-1.5">
                                      <span className="material-symbols-outlined text-[14px] text-[#057642] shrink-0 mt-0.5">check_circle</span>
                                      <span>{c}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {item.gazetteOrder && (
                              <div className="pt-1.5 border-t border-[#e2e8f0] dark:border-[#383b40] text-[10px] text-[#64748b] dark:text-[#94a3b8] flex justify-between">
                                <span>Official Reference:</span>
                                <span className="font-mono font-bold text-[#1e293b] dark:text-white">{item.gazetteOrder}</span>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Eligibility Chips */}
                        <div className="mt-2.5 flex flex-wrap gap-1">
                          {item.eligibilityTags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#f3f2ef] dark:bg-[#1d2226] text-[#555555] dark:text-[#a0a0a0] border border-[#e0dfdc] dark:border-[#383b40]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* LinkedIn Social Interaction Bar */}
                    <div className="px-3.5 py-2 bg-[#fafaf9] dark:bg-[#1e2329] border-t border-[#e0dfdc] dark:border-[#383b40] flex items-center justify-between gap-1 flex-wrap">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => alert(`Upvoted! Verified by ${item.verifiedSource}`)}
                          className="flex items-center gap-1 text-xs font-semibold text-[#666666] dark:text-[#a0a0a0] hover:text-[#0a66c2] px-2 py-1.5 rounded hover:bg-[#edf3f8] dark:hover:bg-[#283038] transition-colors"
                        >
                          <span className="material-symbols-outlined text-[17px]">thumb_up</span>
                          <span className="hidden sm:inline">Helpful</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleShare(item.title, item.officialUrl)}
                          className="flex items-center gap-1 text-xs font-semibold text-[#666666] dark:text-[#a0a0a0] hover:text-[#0a66c2] px-2 py-1.5 rounded hover:bg-[#edf3f8] dark:hover:bg-[#283038] transition-colors"
                        >
                          <span className="material-symbols-outlined text-[17px]">share</span>
                          <span className="hidden sm:inline">Share</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => navigateTo('opportunity-detail', { oppId: item.id })}
                          className="flex items-center gap-1 text-xs font-semibold text-[#0a66c2] dark:text-[#70b5f9] hover:bg-[#edf3f8] dark:hover:bg-[#283038] px-2 py-1.5 rounded transition-colors"
                          title="Milestone Tracker & Checklist"
                        >
                          <span className="material-symbols-outlined text-[17px]">checklist</span>
                          <span className="hidden md:inline">Track Steps</span>
                        </button>
                      </div>

                      {/* Direct Apply / Official Action Button */}
                      <div className="flex items-center gap-1.5">
                        {!isJob && (
                          <button
                            type="button"
                            onClick={() => openScholarshipApplication(item)}
                            className="px-2.5 py-1.5 rounded-lg bg-[#edf3f8] dark:bg-[#283038] text-[#0a66c2] dark:text-[#70b5f9] text-xs font-bold hover:bg-[#0a66c2]/10 transition-colors"
                          >
                            Pre-Fill UDID
                          </button>
                        )}
                        <a
                          href={item.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-1.5 rounded-lg bg-[#0a66c2] hover:bg-[#004182] text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-colors"
                        >
                          <span>{isJob ? 'Apply on Site' : 'Official Portal'}</span>
                          <span className="material-symbols-outlined text-[15px]">arrow_outward</span>
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        )}

        </main>

        {/* Right Rail (Desktop Live News & Community Highlights) */}
        <aside className="w-72 xl:w-80 shrink-0 hidden lg:flex flex-col gap-3">
          
          {/* Live PIB & Google News RSS Widget */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-3.5 shadow-xs flex flex-col gap-2.5">
            <div className="flex items-center justify-between pb-2 border-b border-[#e0dfdc] dark:border-[#383b40]">
              <span className="text-xs font-bold text-[#191919] dark:text-white flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                Live Disability News & PIB
              </span>
              <span className="text-[10px] text-[#666666] dark:text-[#a0a0a0]">Real-time</span>
            </div>

            <div className="flex flex-col gap-2.5">
              {newsArticles.slice(0, 5).map(article => (
                <a
                  key={article.id}
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-0.5 text-left hover:opacity-90"
                >
                  <span className="text-xs font-semibold text-[#191919] dark:text-white group-hover:text-[#0a66c2] transition-colors line-clamp-2">
                    {article.title}
                  </span>
                  <div className="flex items-center gap-1.5 text-[10px] text-[#666666] dark:text-[#a0a0a0]">
                    <span>{article.pubDate ? new Date(article.pubDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : 'Recent'}</span>
                    <span>•</span>
                    <span className="text-[#057642] font-medium">{article.source || 'PIB / News'}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* RPwD Statutory Safeguards Card */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-3.5 shadow-xs flex flex-col gap-2 text-xs">
            <span className="text-xs font-bold text-[#191919] dark:text-white flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px] text-[#0a66c2]">gavel</span>
              Rights & Quotas (RPwD Act)
            </span>
            <div className="space-y-1.5 text-[11px] text-[#4d4d4d] dark:text-[#cccccc]">
              <div className="p-2 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226]">
                <strong className="text-[#0a66c2] block font-bold">Section 34</strong>
                Mandatory 4% reservation in all Central and State government establishments.
              </div>
              <div className="p-2 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226]">
                <strong className="text-[#057642] block font-bold">Section 20</strong>
                Mandatory reasonable accommodation & non-discrimination in employment.
              </div>
            </div>
          </div>

        </aside>

      </div>

      <BottomNav />
    </div>
  );
}
