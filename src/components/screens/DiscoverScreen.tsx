import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { HeaderNav } from '../HeaderNav';
import { BottomNav } from '../BottomNav';

export function DiscoverScreen() {
  const {
    opportunities,
    savedOpportunityIds,
    toggleSaveOpportunity,
    searchQuery,
    setSearchQuery,
    activeStream,
    setActiveStream,
    openScholarshipApplication,
    lookupPincode,
    activePincodeInfo,
    isLoadingData,
    speakText,
    isSpeaking,
    stopSpeaking,
    navigateTo,
  } = useApp();

  const [jobCategoryFilter, setJobCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'latest' | 'deadline' | 'amount' | 'alpha'>('latest');
  const [pinInput, setPinInput] = useState('');
  const [pinLoading, setPinLoading] = useState(false);
  const [pinFeedback, setPinFeedback] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const isEarn = activeStream === 'earn';

  const handlePincodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinInput.trim() || pinInput.trim().length !== 6) {
      setPinFeedback('Enter a valid 6-digit Indian PIN.');
      return;
    }
    setPinLoading(true);
    const res = await lookupPincode(pinInput.trim());
    setPinLoading(false);
    if (res) {
      setPinFeedback(`📍 Local Schemes mapped for ${res.district}, ${res.state}`);
    } else {
      setPinFeedback('PIN code not found.');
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

  // Filter items according to stream (earn = jobs, learn = schemes)
  const items = opportunities.filter(item => {
    const isJob = item.category === 'job';
    if (isEarn && !isJob) return false;
    if (!isEarn && isJob) return false;

    // Sub-category filter
    if (isEarn && jobCategoryFilter !== 'all') {
      if (jobCategoryFilter === 'remote' && !item.eligibilityTags.some(t => t.toLowerCase().includes('remote'))) {
        return false;
      }
      if (jobCategoryFilter === 'tech' && !item.categoryLabel.toLowerCase().includes('tech') && !item.title.toLowerCase().includes('tech') && !item.title.toLowerCase().includes('engineer')) {
        return false;
      }
    }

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

  // Sort items according to selected criteria
  const sortedItems = [...items].sort((a, b) => {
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
      <HeaderNav title={isEarn ? 'Jobs Hub' : 'Government Schemes'} />

      {/* Responsive Desktop & Mobile LinkedIn Grid */}
      <div className="w-full max-w-6xl mx-auto px-2.5 sm:px-4 pt-16 pb-24 flex justify-center gap-5">
        
        {/* Left Rail (Desktop Filters & Navigation) */}
        <aside className="w-60 xl:w-64 shrink-0 hidden md:flex flex-col gap-3">
          
          {/* Stream Selector Card */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-3 shadow-xs flex flex-col gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#666666] dark:text-[#a0a0a0]">
              Browse Opportunities
            </span>
            <button
              type="button"
              onClick={() => setActiveStream('earn')}
              className={`w-full py-2 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-between ${
                isEarn
                  ? 'bg-[#0a66c2] text-white shadow-xs'
                  : 'bg-[#edf3f8] dark:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0] hover:text-[#191919]'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">business_center</span>
                <span>Live Jobs</span>
              </div>
              <span className="text-[11px] font-mono font-bold">
                {opportunities.filter(o => o.category === 'job').length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveStream('learn')}
              className={`w-full py-2 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-between ${
                !isEarn
                  ? 'bg-[#0a66c2] text-white shadow-xs'
                  : 'bg-[#edf3f8] dark:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0] hover:text-[#191919]'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">account_balance</span>
                <span>Govt Schemes</span>
              </div>
              <span className="text-[11px] font-mono font-bold">
                {opportunities.filter(o => o.category !== 'job').length}
              </span>
            </button>
          </div>

          {/* District PIN Code Locator Card */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-3 shadow-xs flex flex-col gap-2 text-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#666666] dark:text-[#a0a0a0]">
              Postal District Lookup
            </span>
            <form onSubmit={handlePincodeSubmit} className="flex flex-col gap-1.5">
              <input
                type="text"
                maxLength={6}
                value={pinInput}
                onChange={e => setPinInput(e.target.value.replace(/\D/g, ''))}
                placeholder="6-digit PIN code..."
                className="w-full bg-[#edf3f8] dark:bg-[#1d2226] text-xs p-2 rounded-lg border border-[#e0dfdc] dark:border-[#383b40]"
              />
              <button
                type="submit"
                disabled={pinLoading || pinInput.length !== 6}
                className="w-full py-1.5 rounded-lg bg-[#0a66c2] text-white text-xs font-bold hover:bg-[#004182] disabled:opacity-40"
              >
                {pinLoading ? 'Locating...' : 'Locate District'}
              </button>
            </form>
            {pinFeedback && (
              <span className="text-[11px] font-medium text-[#057642] dark:text-[#34d399]">
                {pinFeedback}
              </span>
            )}
          </div>

          {/* Equal Opportunity Affirmation */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-3 shadow-xs text-xs space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#057642] block">
              RPwD Compliant Portal
            </span>
            <p className="text-[11px] text-[#666666] dark:text-[#a0a0a0] leading-relaxed">
              All jobs listed support reasonable accommodations and non-discrimination.
            </p>
          </div>

        </aside>

        {/* Center Feed Column */}
        <main className="flex-1 max-w-xl xl:max-w-2xl flex flex-col gap-3">
          
          {/* Stream Switcher Tabs (Mobile View) */}
          <div className="md:hidden bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-1.5 shadow-xs flex">
            <button
              type="button"
              onClick={() => setActiveStream('earn')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                isEarn
                  ? 'bg-[#0a66c2] text-white shadow-xs'
                  : 'text-[#666666] dark:text-[#a0a0a0] hover:text-[#191919] dark:hover:text-white'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">business_center</span>
              <span>Live Jobs ({opportunities.filter(o => o.category === 'job').length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveStream('learn')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                !isEarn
                  ? 'bg-[#0a66c2] text-white shadow-xs'
                  : 'text-[#666666] dark:text-[#a0a0a0] hover:text-[#191919] dark:hover:text-white'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">account_balance</span>
              <span>Govt Schemes ({opportunities.filter(o => o.category !== 'job').length})</span>
            </button>
          </div>

        {/* Section Intro Banner */}
        <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-3 shadow-xs">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-sm font-bold text-[#191919] dark:text-white">
                {isEarn ? 'Accessible & Remote Employment Portal' : 'Government Entitlement & Welfare Directory'}
              </h1>
              <p className="text-xs text-[#666666] dark:text-[#a0a0a0] mt-0.5">
                {isEarn
                  ? 'Real-time job postings from Remotive & Arbeitnow with 4% RPwD quota support.'
                  : 'Central & State schemes with direct benefit transfer (DBT) and Swavlamban integration.'}
              </p>
            </div>
          </div>

          {/* Scheme PIN Locator (Only on schemes tab) */}
          {!isEarn && (
            <form onSubmit={handlePincodeSubmit} className="mt-2.5 pt-2 border-t border-[#e0dfdc] dark:border-[#383b40] flex flex-col gap-1.5">
              <span className="text-[11px] font-bold text-[#666666] dark:text-[#a0a0a0] uppercase tracking-wider">
                Locate District Disability Centre (DDRC) & State Schemes:
              </span>
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  maxLength={6}
                  value={pinInput}
                  onChange={e => setPinInput(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter your 6-digit PIN code..."
                  className="flex-1 bg-[#edf3f8] dark:bg-[#1d2226] text-[#191919] dark:text-white text-xs px-3 py-1.5 rounded-lg border border-[#e0dfdc] dark:border-[#383b40] focus:outline-none focus:ring-1 focus:ring-[#0a66c2]"
                />
                <button
                  type="submit"
                  disabled={pinLoading || pinInput.length !== 6}
                  className="px-3.5 py-1.5 rounded-lg bg-[#0a66c2] text-white text-xs font-bold hover:bg-[#004182] disabled:opacity-40"
                >
                  {pinLoading ? 'Locating...' : 'Locate'}
                </button>
              </div>
              {pinFeedback && (
                <span className="text-[11px] font-semibold text-[#057642] dark:text-[#34d399]">
                  {pinFeedback}
                </span>
              )}
            </form>
          )}

          {/* Job Filter Pills (Only on Jobs tab) */}
          {isEarn && (
            <div className="mt-2.5 pt-2 border-t border-[#e0dfdc] dark:border-[#383b40] flex items-center gap-1.5 overflow-x-auto scrollbar-none">
              <button
                type="button"
                onClick={() => setJobCategoryFilter('all')}
                className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-colors ${
                  jobCategoryFilter === 'all'
                    ? 'bg-[#0a66c2] text-white'
                    : 'bg-[#edf3f8] dark:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0]'
                }`}
              >
                All Jobs
              </button>
              <button
                type="button"
                onClick={() => setJobCategoryFilter('remote')}
                className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-colors ${
                  jobCategoryFilter === 'remote'
                    ? 'bg-[#0a66c2] text-white'
                    : 'bg-[#edf3f8] dark:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0]'
                }`}
              >
                🌐 100% Remote / WFH
              </button>
              <button
                type="button"
                onClick={() => setJobCategoryFilter('tech')}
                className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-colors ${
                  jobCategoryFilter === 'tech'
                    ? 'bg-[#0a66c2] text-white'
                    : 'bg-[#edf3f8] dark:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0]'
                }`}
              >
                💻 Technology & Support
              </button>
            </div>
          )}
        </div>

        {/* Opportunities List */}
        <div className="flex flex-col gap-3">
          {/* Sort & Count Header Bar */}
          <div className="flex items-center justify-between px-3 py-2 bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] shadow-xs text-xs">
            <span className="text-[#666666] dark:text-[#a0a0a0] font-medium">
              Showing <strong className="text-[#191919] dark:text-white">{sortedItems.length}</strong> opportunities
            </span>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-[#666666] dark:text-[#a0a0a0]">sort</span>
              <label htmlFor="discover-sort" className="text-[11px] font-semibold text-[#666666] dark:text-[#a0a0a0]">Sort:</label>
              <select
                id="discover-sort"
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

          {isLoadingData && items.length === 0 ? (
            <div className="bg-white dark:bg-[#242526] rounded-xl p-8 text-center border border-[#e0dfdc] dark:border-[#383b40]">
              <span className="material-symbols-outlined text-[36px] text-[#0a66c2] animate-spin">
                refresh
              </span>
              <p className="text-sm font-bold text-[#191919] dark:text-white mt-2">
                Connecting to live APIs...
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="bg-white dark:bg-[#242526] rounded-xl p-8 text-center border border-[#e0dfdc] dark:border-[#383b40]">
              <span className="material-symbols-outlined text-[36px] text-[#666666]">
                search_off
              </span>
              <p className="text-sm font-bold text-[#191919] dark:text-white mt-2">
                No items found for current filters.
              </p>
            </div>
          ) : (
            sortedItems.map(item => {
              const isSaved = savedOpportunityIds.includes(item.id);
              const isExpanded = expandedId === item.id;
              const isJob = item.category === 'job';

              return (
                <article
                  key={item.id}
                  className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] shadow-xs hover:border-[#0a66c2]/40 transition-all overflow-hidden"
                >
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
                            <span className="text-xs font-bold text-[#191919] dark:text-white line-clamp-1">
                              {item.organization}
                            </span>
                            <span className="material-symbols-outlined text-[14px] text-[#0a66c2]" style={{ fontVariationSettings: "'FILL' 1" }}>
                              verified
                            </span>
                          </div>
                          <span className="text-[11px] text-[#666666] dark:text-[#a0a0a0]">
                            {item.verifiedSource}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => speakText(`${item.title}. ${item.organization}. ${item.description}`)}
                          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#edf3f8] dark:hover:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0]"
                          title="Read Aloud"
                        >
                          <span className="material-symbols-outlined text-[19px]">volume_up</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleSaveOpportunity(item.id)}
                          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#edf3f8] dark:hover:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0]"
                          title={isSaved ? 'Remove from Saved' : 'Save'}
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
                          onClick={() => setExpandedId(isExpanded ? null : item.id)}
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

                  <div className="px-3.5 py-2 bg-[#fafaf9] dark:bg-[#1e2329] border-t border-[#e0dfdc] dark:border-[#383b40] flex items-center justify-between gap-1 flex-wrap">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleShare(item.title, item.officialUrl)}
                        className="flex items-center gap-1 text-xs font-semibold text-[#666666] dark:text-[#a0a0a0] hover:text-[#0a66c2] px-2 py-1.5 rounded hover:bg-[#edf3f8] dark:hover:bg-[#283038]"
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
                        <span>{isJob ? 'Apply on Company Site' : 'Official Portal'}</span>
                        <span className="material-symbols-outlined text-[15px]">arrow_outward</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        </main>

        {/* Right Rail (Desktop Action & Verification Guides) */}
        <aside className="w-72 xl:w-80 shrink-0 hidden lg:flex flex-col gap-3">
          
          {/* Direct Benefit Transfer & Verification Card */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-3.5 shadow-xs flex flex-col gap-2.5">
            <div className="flex items-center gap-2 pb-2 border-b border-[#e0dfdc] dark:border-[#383b40]">
              <span className="material-symbols-outlined text-[#0a66c2] text-[20px]">verified</span>
              <span className="text-xs font-bold text-[#191919] dark:text-white">DBT Direct Transfer</span>
            </div>
            <p className="text-xs text-[#4d4d4d] dark:text-[#cccccc] leading-relaxed">
              Disability scholarships and assistive grants are disbursed directly to your Aadhaar-linked bank account via Public Financial Management System (PFMS).
            </p>
            <div className="p-2 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] text-[11px] text-[#666666] dark:text-[#a0a0a0]">
              💡 Keep your UDID card scanned and linked in your NavPankh profile for automatic 1-click form pre-filling.
            </div>
          </div>

          {/* Central Government Concessions */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-3.5 shadow-xs flex flex-col gap-2 text-xs">
            <span className="text-xs font-bold text-[#191919] dark:text-white flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[18px] text-[#0a66c2]">train</span>
              Concessions Quick Links
            </span>
            <div className="space-y-1.5 text-[11px]">
              <a
                href="https://divyangjanid.indianrail.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] hover:bg-[#e4ebf1] text-[#0a66c2] font-semibold transition-colors"
              >
                <span>Railways 75% e-Pass Portal</span>
                <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
              </a>
              <a
                href="https://swavlambancard.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] hover:bg-[#e4ebf1] text-[#0a66c2] font-semibold transition-colors"
              >
                <span>Swavlamban UDID Portal</span>
                <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
              </a>
            </div>
          </div>

        </aside>

      </div>

      <BottomNav />
    </div>
  );
}
