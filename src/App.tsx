import React, { useState, useEffect, useRef } from 'react';
import { CareerProvider, useCareer } from './context/CareerContext';
import { Navbar } from './components/Navbar';
import { ProfileCard } from './components/ProfileCard';
import { LinksCard } from './components/LinksCard';
import { Hero } from './components/Hero';
import { FilterChips } from './components/FilterChips';
import { PostCard } from './components/PostCard';
import { NewsCard } from './components/NewsCard';
import { RightsCard } from './components/RightsCard';
import { AccessibilityPanel } from './components/AccessibilityPanel';
import { ApplyModal } from './components/ApplyModal';
import { LinkUdidModal } from './components/LinkUdidModal';
import { TabBar } from './components/TabBar';
import { UdidBannerMobile } from './components/UdidBannerMobile';
import { Toast } from './components/Toast';

// New Advanced Modules (Coursera LMS, Indeed Jobs, ATS Tracker, Network, Vault, AI Co-Pilot, Recruiter, Instructor)
import { JobsPortalScreen } from './components/career/JobsPortalScreen';
import { ApplicationTrackerScreen } from './components/career/ApplicationTrackerScreen';
import { LmsHubScreen } from './components/career/LmsHubScreen';
import { NetworkScreen } from './components/career/NetworkScreen';
import { DirectMessagesScreen } from './components/career/DirectMessagesScreen';
import { ProfileResumeVaultScreen } from './components/career/ProfileResumeVaultScreen';
import { RecruiterPortalScreen } from './components/career/RecruiterPortalScreen';
import { InstructorStudioScreen } from './components/career/InstructorStudioScreen';
import { AiCareerAssistantModal } from './components/career/AiCareerAssistantModal';
import { AiPersonalizationBar, AiPersonalizationConfig } from './components/career/AiPersonalizationBar';
import { AuthModal } from './components/career/AuthModal';
import { SettingsModal } from './components/career/SettingsModal';
import { NotificationCenterModal } from './components/career/NotificationCenterModal';
import { INITIAL_POSTS, PostItem, FactTile } from './data';
import { Sparkles, ArrowRight } from 'lucide-react';

function NavPankhMain() {
  const {
    currentUser,
    switchRole,
    isDarkMode,
    toggleDarkMode,
    isHighContrast,
    toggleHighContrast,
    fontSize,
    setFontSize,
    increaseFontSize,
    decreaseFontSize,
    speak,
    stopSpeech,
    isSpeechActive,
    toastMessage,
    showToast,
  } = useCareer();

  // Navigation State: 'feed' | 'jobs' | 'schemes' | 'learn' | 'network' | 'vault'
  const [activeNav, setActiveNav] = useState('feed');
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePinStatus, setActivePinStatus] = useState<string | null>(null);

  // AI Personalization Engine State
  const [aiConfig, setAiConfig] = useState<AiPersonalizationConfig>({
    disabilityType: 'all',
    targetGoal: 'all',
    userState: 'All India',
    customPrompt: '',
    matchedKeywords: [],
    rpwdSection: 'Section 34 & 20',
    isActive: false,
  });

  // Civic Posts & Live API Fetch
  const [civicPosts, setCivicPosts] = useState<PostItem[]>(INITIAL_POSTS);

  useEffect(() => {
    let isSubscribed = true;
    const fetchLiveCivicOpportunities = async () => {
      try {
        const res = await fetch('/api/opportunities');
        if (!res.ok) return;
        const json = await res.json();
        const rawList = Array.isArray(json) ? json : (json.data || json.jobs || []);
        if (!rawList || rawList.length === 0 || !isSubscribed) return;

        const liveCivicItems: PostItem[] = rawList.map((item: any, idx: number): PostItem => {
          const isJob = item.category === 'job';
          const isScholarship = item.category === 'scholarship';
          const tag: PostItem['tag'] = isScholarship
            ? 'Scholarship'
            : isJob
            ? 'Remote job'
            : 'Central scheme';

          const category: PostItem['category'] = isScholarship
            ? 'scholarships'
            : isJob
            ? 'jobs'
            : 'schemes';

          const facts: [FactTile, FactTile, FactTile] = [
            {
              label: isJob ? 'Compensation' : 'Benefit',
              value: item.amountOrSalary || (isJob ? '₹6.5 - 12 LPA' : '100% Subsidized'),
            },
            {
              label: 'Deadline',
              value: item.deadline || 'Ongoing Cycle',
            },
            {
              label: isJob ? 'Mode' : 'Channel',
              value: isJob ? '100% Remote / WFH' : 'Direct DBT / ALIMCO',
            },
          ];

          return {
            id: item.id || `live-opp-${idx}`,
            sourceName: item.organization || 'Government of India / DEPwD',
            sourceType: isJob ? 'Affirmative Employer' : 'Govt Ministry',
            tag,
            category,
            title: item.title,
            facts,
            description: item.description || 'Verified official scheme or employment opportunity with certified accessibility accommodations.',
            officialUrl: item.officialUrl || 'https://disabilityaffairs.gov.in',
            requiredDocuments: (item.documentsRequired || []).map((d: any) => d.name || d) || [
              'UDID Card (40%+ disability)',
              'Aadhaar Card',
              'Income / College Certificate',
            ],
          };
        });

        if (liveCivicItems.length > 0 && isSubscribed) {
          setCivicPosts(prev => {
            const existingIds = new Set(prev.map(p => p.id));
            const freshItems = liveCivicItems.filter(p => !existingIds.has(p.id));
            return freshItems.length > 0 ? [...prev, ...freshItems] : prev;
          });
        }
      } catch (err) {
        console.warn('Live civic fetch notice:', err);
      }
    };

    fetchLiveCivicOpportunities();
    return () => { isSubscribed = false; };
  }, []);

  const [savedCivicPostIds, setSavedCivicPostIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('navpankh_saved_ids');
      return saved ? JSON.parse(saved) : ['post-1-scholarship'];
    } catch {
      return ['post-1-scholarship'];
    }
  });

  // UDID Link State
  const [isUdidLinked, setIsUdidLinked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('navpankh_udid_linked') === 'true';
    } catch {
      return false;
    }
  });

  // Modals & Panels
  const [isAccessPanelOpen, setIsAccessPanelOpen] = useState(false);
  const [applyingCivicPost, setApplyingCivicPost] = useState<PostItem | null>(null);
  const [isLinkUdidOpen, setIsLinkUdidOpen] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  const accessButtonRef = useRef<HTMLButtonElement | null>(null);

  // Filter Civic Posts with AI Personalization Engine
  const filteredCivicPosts = civicPosts.filter((post) => {
    if (activeNav === 'schemes') {
      if (post.tag !== 'Scholarship' && post.tag !== 'Central scheme') return false;
    }

    // AI Personalization Goal Filter
    if (aiConfig.isActive) {
      if (aiConfig.targetGoal === 'scholarship' && post.tag !== 'Scholarship') {
        return false;
      }
      if (aiConfig.targetGoal === 'job' && post.tag !== 'Remote job') {
        return false;
      }
      if ((aiConfig.targetGoal === 'device' || aiConfig.targetGoal === 'loan') && post.tag !== 'Central scheme') {
        return false;
      }
    }

    if (activeFilter === 'saved') {
      if (!savedCivicPostIds.includes(post.id)) return false;
    } else if (activeFilter === 'remote') {
      if (post.tag !== 'Remote job') return false;
    } else if (activeFilter === 'schemes') {
      if (post.tag !== 'Central scheme') return false;
    } else if (activeFilter === 'scholarships') {
      if (post.tag !== 'Scholarship') return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = post.title.toLowerCase().includes(q);
      const matchDesc = post.description.toLowerCase().includes(q);
      const matchSource = post.sourceName.toLowerCase().includes(q);
      const matchTag = post.tag.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchSource && !matchTag) return false;
    }

    return true;
  });

  const toggleSaveCivicPost = (id: string) => {
    setSavedCivicPostIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('navpankh_saved_ids', JSON.stringify(next));
      } catch {}
      showToast(exists ? 'Item removed from Saved list' : 'Item saved to your library');
      return next;
    });
  };

  const handleApplySuccess = () => {
    showToast('Application checklist verified! Redirecting to official government portal.');
    setApplyingCivicPost(null);
  };

  const handleUdidLinkSuccess = () => {
    setIsUdidLinked(true);
    try {
      localStorage.setItem('navpankh_udid_linked', 'true');
    } catch {}
    setIsLinkUdidOpen(false);
    showToast('UDID Card verified and linked to your profile.');
  };

  const handleReadPageAloud = () => {
    if (isSpeechActive) {
      stopSpeech();
    } else {
      speak(
        'NavPankh Civic and Career Super-App for Persons with Disabilities in India. Explore verified schemes, remote jobs, and legal rights under the RPwD Act 2016.'
      );
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col transition-colors selection:bg-[var(--brand)] selection:text-white">
      {/* Skip to Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--surface)] focus:text-[var(--brand)] focus:border-2 focus:border-[var(--brand)] focus:rounded-md focus:shadow-lg focus:outline-3 focus:outline-[var(--gold)]"
      >
        Skip to main content
      </a>

      {/* Subtle Blue Wash at Top for Glass Nav Depth */}
      <div className="page-blue-wash pointer-events-none fixed top-0 left-0 right-0 h-44 z-0 opacity-40 dark:opacity-20" />

      {/* Sticky Top Glass Navbar (LinkedIn Style) */}
      <Navbar
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        isAccessPanelOpen={isAccessPanelOpen}
        setIsAccessPanelOpen={setIsAccessPanelOpen}
        onOpenSignIn={() => setIsAuthModalOpen(true)}
        onOpenAiAssistant={() => setIsAiModalOpen(true)}
        currentRole={currentUser.role}
        onCycleRole={() => {
          const roles = ['candidate', 'recruiter', 'instructor'] as const;
          const next = roles[(roles.indexOf(currentUser.role as any) + 1) % roles.length];
          switchRole(next);
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        accessButtonRef={accessButtonRef}
      />

      {/* Floating Accessibility Panel */}
      <AccessibilityPanel
        isOpen={isAccessPanelOpen}
        onClose={() => setIsAccessPanelOpen(false)}
        fontSize={fontSize}
        setFontSize={(size: any) => {
          if (typeof size === 'function') {
            setFontSize(size(fontSize));
          } else {
            setFontSize(size);
          }
        }}
        isDarkMode={isDarkMode}
        setIsDarkMode={() => toggleDarkMode()}
        isHighContrast={isHighContrast}
        setIsHighContrast={() => toggleHighContrast()}
        onReadPageAloud={handleReadPageAloud}
        isReadingPage={isSpeechActive}
        triggerRef={accessButtonRef}
      />

      {/* Main Content Area */}
      <div id="main-content" className="flex-1 w-full relative z-10">
        
        {/* VIEW 1: HOME / FEED (The Classic NavPankh 3-Column LinkedIn Layout) */}
        {activeNav === 'feed' && (
          <div className="max-w-[1180px] mx-auto px-3 sm:px-4 py-4 md:py-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-5 items-start">
              
              {/* Left Column: 240px Profile & Official Helpline Links (Sticky below Nav) */}
              <aside
                aria-label="User profile and official portals"
                className="hidden md:block md:col-span-4 lg:col-span-3 space-y-4 md:sticky md:top-20"
              >
                <ProfileCard
                  onOpenLinkUdid={() => setIsLinkUdidOpen(true)}
                  onViewProfile={() => setActiveNav('vault')}
                  onOpenSignIn={() => setIsAuthModalOpen(true)}
                  isUdidLinked={isUdidLinked}
                />
                <LinksCard />
              </aside>

              {/* Center Column: Fluid Feed */}
              <main
                aria-label="Civic schemes and inclusive opportunities feed"
                className="md:col-span-8 lg:col-span-6 space-y-4"
              >
                {/* Mobile-Only UDID Warning Card */}
                <UdidBannerMobile
                  onOpenLinkUdid={() => setIsLinkUdidOpen(true)}
                  isUdidLinked={isUdidLinked}
                />

                {/* Hero Search Card with PIN code and action strip */}
                <Hero
                  onScanUdid={() => setIsLinkUdidOpen(true)}
                  onFilterJobs={() => setActiveNav('jobs')}
                  onFilterSchemes={() => setActiveNav('schemes')}
                  onPinSearch={async (pin) => {
                    try {
                      const res = await fetch(`/api/pincode/${pin}`);
                      if (res.ok) {
                        const data = await res.json();
                        const statusMsg = `📍 District: ${data.district}, ${data.state} (${data.division}) • Active ALIMCO Camp & 4% Quota`;
                        setActivePinStatus(statusMsg);
                        showToast(`📍 Mapped ${data.district}, ${data.state} in National Postal Directory`);
                      } else {
                        setActivePinStatus(`📍 PIN ${pin}: Pan-India PwD 4% Quota & ALIMCO Center Mapped`);
                        showToast(`📍 Mapped PIN ${pin}`);
                      }
                    } catch {
                      setActivePinStatus(`📍 PIN ${pin}: Pan-India PwD 4% Quota & ALIMCO Center Mapped`);
                      showToast(`📍 Mapped PIN ${pin}`);
                    }
                  }}
                  activePinStatus={activePinStatus}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                />

                {/* AI Personalization Engine Bar */}
                <AiPersonalizationBar
                  config={aiConfig}
                  onUpdateConfig={setAiConfig}
                  onReset={() =>
                    setAiConfig({
                      disabilityType: 'all',
                      targetGoal: 'all',
                      userState: 'All India',
                      customPrompt: '',
                      matchedKeywords: [],
                      rpwdSection: 'Section 34 & 20',
                      isActive: false,
                    })
                  }
                  onShowToast={showToast}
                />

                {/* Filter Chips */}
                <FilterChips
                  activeFilter={activeFilter}
                  setActiveFilter={setActiveFilter}
                  counts={{
                    all: civicPosts.length,
                    jobs: civicPosts.filter((p) => p.tag === 'Remote job').length,
                    schemes: civicPosts.filter((p) => p.tag === 'Central scheme').length,
                    scholarships: civicPosts.filter((p) => p.tag === 'Scholarship').length,
                    saved: savedCivicPostIds.length,
                  }}
                />

                {/* Feed of Post Cards */}
                <div aria-live="polite" aria-atomic="false" className="space-y-3.5">
                  {filteredCivicPosts.length === 0 ? (
                    <div className="bg-[var(--surface)] border border-[var(--line)] rounded-[10px] p-8 text-center text-[var(--muted)]">
                      <p className="font-semibold text-sm">No items found matching your filter criteria.</p>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveFilter('all');
                          setSearchQuery('');
                        }}
                        className="mt-3 px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--brand)] text-white hover:opacity-95"
                      >
                        Reset filters
                      </button>
                    </div>
                  ) : (
                    filteredCivicPosts.map((post) => (
                      <PostCard
                        key={post.id}
                        post={post}
                        isSaved={savedCivicPostIds.includes(post.id)}
                        onToggleSave={toggleSaveCivicPost}
                        onApply={(p) => setApplyingCivicPost(p)}
                        onShowToast={showToast}
                        aiDisabilityType={aiConfig.disabilityType}
                        aiGoal={aiConfig.targetGoal}
                      />
                    ))
                  )}
                </div>
              </main>

              {/* Right Column: 300px Disability News, Rights & AI Assistant (Sticky below Nav) */}
              <aside
                aria-label="Disability rights, news and AI tools"
                className="hidden lg:block lg:col-span-3 space-y-4 lg:sticky lg:top-20"
              >
                {/* AI Co-Pilot Quick Launcher Card */}
                <div className="bg-gradient-to-br from-purple-500/10 via-indigo-500/10 to-[var(--surface)] border border-purple-500/30 rounded-[10px] p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-600 animate-pulse" />
                    <h3 className="font-bold text-xs uppercase tracking-wider text-purple-700 dark:text-purple-300">
                      AI Career Co-Pilot
                    </h3>
                  </div>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">
                    Optimize your resume for ATS, map your skill gaps against target roles, and practice live mock interviews.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsAiModalOpen(true)}
                    className="w-full mt-2 py-2 rounded-lg text-xs font-bold bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:opacity-90 flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    <span>Launch AI Co-Pilot</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <NewsCard />
                <RightsCard />
              </aside>

            </div>
          </div>
        )}

        {/* VIEW 2: INDEED-STYLE JOB BOARD & ATS TRACKER */}
        {activeNav === 'jobs' && <JobsPortalScreen />}

        {/* VIEW 3: GOVERNMENT SCHEMES & ADIP ASSISTIVE DEVICES */}
        {activeNav === 'schemes' && (
          <div className="max-w-[1180px] mx-auto px-3 sm:px-4 py-4 md:py-6">
            <div className="mb-4 p-4 rounded-xl bg-gradient-to-r from-blue-600/10 to-emerald-600/10 border border-blue-500/20">
              <h2 className="text-lg font-bold text-[var(--ink)]">Central & State Government Disability Schemes</h2>
              <p className="text-xs text-[var(--muted)] mt-0.5">
                Full tuition waivers, maintenance stipends, and 100% subsidized assistive equipment under DEPwD and ALIMCO.
              </p>
            </div>
            <div className="space-y-3.5">
              {civicPosts
                .filter((p) => p.tag === 'Scholarship' || p.tag === 'Central scheme')
                .map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    isSaved={savedCivicPostIds.includes(post.id)}
                    onToggleSave={toggleSaveCivicPost}
                    onApply={(p) => setApplyingCivicPost(p)}
                    onShowToast={showToast}
                    aiDisabilityType={aiConfig.disabilityType}
                    aiGoal={aiConfig.targetGoal}
                  />
                ))}
            </div>
          </div>
        )}

        {/* VIEW 4: COURSERA-STYLE LMS & MASTERCLASSES */}
        {activeNav === 'learn' && <LmsHubScreen />}

        {/* VIEW 5: LINKEDIN-STYLE NETWORKING & DIRECT MESSAGING */}
        {activeNav === 'network' && (
          <div className="space-y-6">
            <NetworkScreen />
            <DirectMessagesScreen />
          </div>
        )}

        {/* VIEW 6: UDID VAULT, ENCRYPTED DOCUMENTS & RESUME BUILDER */}
        {activeNav === 'vault' && (
          <ProfileResumeVaultScreen onOpenSignIn={() => setIsAuthModalOpen(true)} />
        )}

        {/* ROLE PORTALS */}
        {currentUser.role === 'recruiter' && activeNav === 'recruiter' && <RecruiterPortalScreen />}
        {currentUser.role === 'instructor' && activeNav === 'instructor' && <InstructorStudioScreen />}
      </div>

      {/* Modals */}
      <ApplyModal
        isOpen={Boolean(applyingCivicPost)}
        post={applyingCivicPost}
        onClose={() => setApplyingCivicPost(null)}
        onSuccess={handleApplySuccess}
      />

      <LinkUdidModal
        isOpen={isLinkUdidOpen}
        onClose={() => setIsLinkUdidOpen(false)}
        onSuccess={(msg) => showToast(msg)}
        onLinkSuccess={handleUdidLinkSuccess}
      />

      <AiCareerAssistantModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
      />

      {/* Floating Glass Mobile Bottom Tab Bar */}
      <TabBar activeNav={activeNav} setActiveNav={setActiveNav} />

      {/* Accessible Toast Notification */}
      {toastMessage && (
        <Toast message={toastMessage} onClose={() => showToast('')} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <CareerProvider>
      <NavPankhMain />
    </CareerProvider>
  );
}
