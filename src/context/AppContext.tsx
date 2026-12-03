import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import {
  ScreenType,
  BottomTabType,
  TextScale,
  UserProfile,
  AccessibilitySettings,
  ReadingRulerColor,
  ReadingRulerHeight,
  Opportunity,
  OpportunityStream,
  CommunityPost,
  ScannedDocumentResult,
  ScholarshipApplicationFormData,
  AuthUser,
  RegisterFormData,
} from '../types';
import { getTranslations, AppLanguage, Translations } from '../data/translations';
import { applyOcrToApplicationForm } from '../utils/documentScanner';
import {
  signInWithSupabase,
  signUpWithSupabase,
  signOutWithSupabase,
  getSupabaseSession,
  onSupabaseAuthStateChange,
  isSupabaseReady,
} from '../lib/supabase';

export interface NewsArticle {
  id: string;
  title: string;
  link: string;
  pubDate: string;
  source: string;
  category: string;
}

export interface PincodeInfo {
  pincode: string;
  district: string;
  state: string;
  division?: string;
  postOffices?: string[];
}

interface AppContextType {
  currentScreen: ScreenType;
  activeBottomTab: BottomTabType;
  selectedOpportunityId: string;
  selectedPostId: string;
  profile: UserProfile;
  opportunities: Opportunity[];
  newsArticles: NewsArticle[];
  communityPosts: CommunityPost[];
  savedOpportunityIds: string[];
  savedPostIds: string[];
  isLoadingData: boolean;
  activePincodeInfo: PincodeInfo | null;
  lookupPincode: (pin: string) => Promise<PincodeInfo | null>;
  accessibility: AccessibilitySettings;
  t: Translations;
  setLanguage: (lang: AppLanguage) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeStream: OpportunityStream;
  setActiveStream: (stream: OpportunityStream) => void;
  isSpeaking: boolean;
  audioDigestPlaying: boolean;
  isAskModalOpen: boolean;
  isSupportModalOpen: boolean;
  isVoiceNavOpen: boolean;
  setVoiceNavOpen: (open: boolean) => void;
  toggleVoiceNav: () => void;
  isVoiceAssistantWidgetEnabled: boolean;
  setVoiceAssistantWidgetEnabled: (enabled: boolean) => void;
  toggleVoiceAssistantWidget: (override?: boolean) => void;
  voiceWidgetPosition: { x: number; y: number } | null;
  setVoiceWidgetPosition: (pos: { x: number; y: number } | null) => void;
  resetVoiceWidgetPosition: () => void;
  isHandsFreeMode: boolean;
  setHandsFreeMode: (enabled: boolean) => void;
  voiceNavFeedback: string | null;
  setVoiceNavFeedback: (feedback: string | null) => void;
  executeVoiceCommand: (transcript: string) => boolean;
  isDocumentScannerOpen: boolean;
  setDocumentScannerOpen: (open: boolean) => void;
  isScholarshipFormOpen: boolean;
  setScholarshipFormOpen: (open: boolean) => void;
  activeApplicationOpp: Opportunity | null;
  openScholarshipApplication: (opp?: Opportunity) => void;
  lastOcrResult: ScannedDocumentResult | null;
  setLastOcrResult: (result: ScannedDocumentResult | null) => void;
  applicationFormData: ScholarshipApplicationFormData;
  updateApplicationFormData: (updates: Partial<ScholarshipApplicationFormData>) => void;
  applyOcrResultToApplicationForm: (result: ScannedDocumentResult) => void;
  navigateTo: (
    screen: ScreenType,
    options?: {
      oppId?: string;
      postId?: string;
      tab?: BottomTabType;
      searchQuery?: string;
      stream?: OpportunityStream;
    }
  ) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  toggleSaveOpportunity: (id: string) => void;
  toggleSavePost: (id: string) => void;
  toggleHelpfulPost: (postId: string) => Promise<void>;
  toggleHelpfulReply: (postId: string, replyId: string) => void;
  addCommunityPost: (newPost: { title: string; topic: string; details: string; isAnonymous: boolean }) => Promise<void>;
  addReplyToPost: (postId: string, content: string) => void;
  setTextScale: (scale: TextScale) => void;
  magnifyText: () => void;
  minimizeText: () => void;
  toggleHighContrast: () => void;
  toggleDarkMode: (override?: boolean) => void;
  toggleReadingRuler: (override?: boolean) => void;
  setReadingRulerSettings: (settings: Partial<{ height: ReadingRulerHeight; color: ReadingRulerColor; dimBackdrop: boolean }>) => void;
  setAccessibility: (updates: Partial<AccessibilitySettings>) => void;
  speakText: (text: string, language?: string) => void;
  stopSpeaking: () => void;
  toggleAudioDigest: () => void;
  setAskModalOpen: (open: boolean) => void;
  setSupportModalOpen: (open: boolean) => void;
  refreshLiveFeed: (forceFresh?: boolean) => Promise<void>;
  startFreshSession: () => Promise<void>;
  authUser: AuthUser | null;
  isAuthenticated: boolean;
  isAuthModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: RegisterFormData) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  quickDemoLogin: () => Promise<{ success: boolean; error?: string }>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');
  const [activeBottomTab, setActiveBottomTab] = useState<BottomTabType>('home');
  const [selectedOpportunityId, setSelectedOpportunityId] = useState<string>('');
  const [selectedPostId, setSelectedPostId] = useState<string>('');
  
  // Real Profile: saved in localStorage, or clean empty defaults
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('navpankh_user_profile');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      name: '',
      location: '',
      disabilityCategory: [],
      educationLevel: '',
      goals: ['learn', 'earn'],
      udidStatus: 'Not Configured',
      udidMaskedNumber: '',
    };
  });

  // Genuine live data states
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([]);
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>([]);
  const [isLoadingData, setIsLoadingData] = useState<boolean>(true);
  const [activePincodeInfo, setActivePincodeInfo] = useState<PincodeInfo | null>(null);

  // Saved bookmarks persisted in localStorage (zero synthetic defaults)
  const [savedOpportunityIds, setSavedOpportunityIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('navpankh_saved_opps');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const [savedPostIds, setSavedPostIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('navpankh_saved_posts');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeStream, setActiveStream] = useState<OpportunityStream>('earn');

  // Accessibility state
  const [accessibility, setAccessibilityState] = useState<AccessibilitySettings>(() => {
    const defaultSettings: AccessibilitySettings = {
      textScale: 'base',
      highContrast: false,
      darkMode: false,
      screenReaderPriority: true,
      audioSummaries: false,
      language: 'English',
      readingRuler: false,
      readingRulerHeight: 48,
      readingRulerColor: 'yellow',
      readingRulerDimBackdrop: true,
    };
    try {
      const saved = localStorage.getItem('navpankh_accessibility');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.highContrast && typeof document !== 'undefined') {
          document.documentElement.classList.add('high-contrast-mode');
        }
        if (parsed.darkMode && typeof document !== 'undefined') {
          document.documentElement.classList.add('dark-mode', 'dark');
          document.documentElement.setAttribute('data-theme', 'dark');
        }
        return { ...defaultSettings, ...parsed };
      }
    } catch {}
    return defaultSettings;
  });

  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [audioDigestPlaying, setAudioDigestPlaying] = useState<boolean>(false);
  const [isAskModalOpen, setAskModalOpen] = useState<boolean>(false);
  const [isSupportModalOpen, setSupportModalOpen] = useState<boolean>(false);
  const [isVoiceNavOpen, setVoiceNavOpen] = useState<boolean>(false);
  const [isVoiceAssistantWidgetEnabled, setIsVoiceAssistantWidgetEnabled] = useState<boolean>(false);
  const [voiceWidgetPosition, setVoiceWidgetPositionState] = useState<{ x: number; y: number } | null>(null);
  const [isHandsFreeMode, setHandsFreeMode] = useState<boolean>(true);
  const [voiceNavFeedback, setVoiceNavFeedback] = useState<string | null>(null);
  const [isDocumentScannerOpen, setDocumentScannerOpen] = useState<boolean>(false);
  const [isScholarshipFormOpen, setScholarshipFormOpen] = useState<boolean>(false);
  const [activeApplicationOpp, setActiveApplicationOpp] = useState<Opportunity | null>(null);
  const [lastOcrResult, setLastOcrResult] = useState<ScannedDocumentResult | null>(null);

  // Authentication State
  const [authUser, setAuthUser] = useState<AuthUser | null>(() => {
    try {
      const saved = localStorage.getItem('navpankh_auth_user');
      if (saved) return JSON.parse(saved);
    } catch {}
    return null;
  });
  const [isAuthModalOpen, setAuthModalOpen] = useState<boolean>(false);

  // Application form starts clean with zero synthetic values
  const [applicationFormData, setApplicationFormData] = useState<ScholarshipApplicationFormData>({
    scholarshipTitle: '',
    scholarshipId: '',
    applicantName: profile.name || '',
    dateOfBirth: '',
    gender: '',
    email: '',
    phone: '',
    aadhaarNumber: '',
    udidNumber: profile.udidMaskedNumber || '',
    disabilityType: profile.disabilityCategory.join(', ') || '',
    disabilityPercentage: '',
    issuingAuthority: '',
    annualIncome: '',
    institutionName: '',
    courseDegree: profile.educationLevel || '',
    marksPercentage: '',
    bankAccountNumber: '',
    ifscCode: '',
    address: profile.location || '',
    autoFilledFields: [],
  });

  // Fetch Live Genuine Data from server
  const refreshLiveFeed = useCallback(async (forceFresh = false) => {
    setIsLoadingData(true);
    const freshParam = forceFresh ? '?fresh=1' : '';
    try {
      // 1. Fetch Genuine Opportunities (Jobs + Schemes)
      const oppRes = await fetch(`/api/opportunities${freshParam}`);
      if (oppRes.ok) {
        const oppData = await oppRes.json();
        if (oppData.success && Array.isArray(oppData.data)) {
          setOpportunities(oppData.data);
          if (oppData.data.length > 0 && !selectedOpportunityId) {
            setSelectedOpportunityId(oppData.data[0].id);
          }
        }
      }

      // 2. Fetch Live Genuine News from Google News RSS
      const newsRes = await fetch(`/api/news${freshParam}`);
      if (newsRes.ok) {
        const newsData = await newsRes.json();
        if (newsData.success && Array.isArray(newsData.articles)) {
          setNewsArticles(newsData.articles);
        }
      }

      // 3. Fetch Persistent Community Discussions
      const commRes = await fetch('/api/community');
      if (commRes.ok) {
        const commData = await commRes.json();
        if (commData.success && Array.isArray(commData.posts)) {
          setCommunityPosts(commData.posts);
          if (commData.posts.length > 0 && !selectedPostId) {
            setSelectedPostId(commData.posts[0].id);
          }
        }
      }
    } catch (err) {
      console.error('Failed to fetch live API data:', err);
    } finally {
      setIsLoadingData(false);
    }
  }, [selectedOpportunityId, selectedPostId]);

  // Start 100% Fresh Session (Purge all test/client storage and force live refetch)
  const startFreshSession = async () => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('navpankh_user_profile');
        localStorage.removeItem('navpankh_saved_opps');
        localStorage.removeItem('navpankh_saved_posts');
        localStorage.removeItem('navpankh_auth_token');
        localStorage.removeItem('navpankh_auth_user');
      }
      setAuthUser(null);
      await fetch('/api/reset?fresh=1', { method: 'POST' });
      setProfile({
        name: '',
        location: '',
        disabilityCategory: [],
        educationLevel: '',
        goals: ['learn', 'earn'],
        udidStatus: 'Not Configured',
        udidMaskedNumber: '',
      });
      setSavedOpportunityIds([]);
      setSavedPostIds([]);
      setActivePincodeInfo(null);
      setSearchQuery('');
      setCommunityPosts([]);
      await refreshLiveFeed(true);
    } catch (err) {
      console.error('Failed to start fresh session:', err);
    }
  };

  // Immediate dark mode & high contrast synchronizer for root HTML element
  useEffect(() => {
    if (typeof document !== 'undefined') {
      if (accessibility.darkMode) {
        document.documentElement.classList.add('dark', 'dark-mode');
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark', 'dark-mode');
        document.documentElement.setAttribute('data-theme', 'light');
      }

      if (accessibility.highContrast) {
        document.documentElement.classList.add('high-contrast-mode');
      } else {
        document.documentElement.classList.remove('high-contrast-mode');
      }
    }
  }, [accessibility.darkMode, accessibility.highContrast]);

  // Session verification on mount (Supabase + Local Backend)
  useEffect(() => {
    // 1. Check active Supabase session
    getSupabaseSession().then(session => {
      if (session?.user) {
        const meta = session.user.user_metadata || {};
        const u: AuthUser = {
          id: session.user.id,
          name: meta.full_name || meta.name || session.user.email?.split('@')[0] || 'NavPankh Member',
          email: session.user.email || '',
          headline: meta.headline || 'NavPankh Citizen Member',
          location: meta.location || 'India',
          udidNumber: meta.udid_number || '',
          disabilityCategory: meta.disability_category || [],
        };
        setAuthUser(u);
        localStorage.setItem('navpankh_auth_user', JSON.stringify(u));
        setProfile(prev => ({
          ...prev,
          name: prev.name || u.name,
          headline: prev.headline || u.headline || 'NavPankh Citizen Member',
          location: prev.location || u.location || 'India',
          udidMaskedNumber: prev.udidMaskedNumber || u.udidNumber || '',
          disabilityCategory: (prev.disabilityCategory.length > 0) ? prev.disabilityCategory : (u.disabilityCategory || []),
          udidStatus: u.udidNumber ? 'UDID Verified' : prev.udidStatus,
        }));
      }
    }).catch(() => {});

    // 2. Listen for Supabase auth transitions
    const { data: authListener } = onSupabaseAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        const meta = session.user.user_metadata || {};
        const u: AuthUser = {
          id: session.user.id,
          name: meta.full_name || meta.name || session.user.email?.split('@')[0] || 'NavPankh Member',
          email: session.user.email || '',
          headline: meta.headline || 'NavPankh Citizen Member',
          location: meta.location || 'India',
          udidNumber: meta.udid_number || '',
          disabilityCategory: meta.disability_category || [],
        };
        setAuthUser(u);
        localStorage.setItem('navpankh_auth_user', JSON.stringify(u));
      } else if (event === 'SIGNED_OUT') {
        localStorage.removeItem('navpankh_auth_token');
        localStorage.removeItem('navpankh_auth_user');
        setAuthUser(null);
      }
    });

    // 3. Fallback/Complementary local backend verification
    const token = typeof window !== 'undefined' ? localStorage.getItem('navpankh_auth_token') : null;
    if (token) {
      fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => {
          if (data.success && data.user) {
            setAuthUser(data.user);
            localStorage.setItem('navpankh_auth_user', JSON.stringify(data.user));
            setProfile(prev => ({
              ...prev,
              name: prev.name || data.user.name,
              headline: prev.headline || data.user.headline,
              location: prev.location || data.user.location,
              udidMaskedNumber: prev.udidMaskedNumber || data.user.udidNumber,
              disabilityCategory: (prev.disabilityCategory.length > 0) ? prev.disabilityCategory : (data.user.disabilityCategory || []),
              udidStatus: data.user.udidNumber ? 'UDID Verified' : prev.udidStatus,
            }));
          } else if (!authUser) {
            localStorage.removeItem('navpankh_auth_token');
            localStorage.removeItem('navpankh_auth_user');
            setAuthUser(null);
          }
        })
        .catch(() => {});
    }

    return () => {
      authListener?.subscription?.unsubscribe();
    };
  }, []);

  useEffect(() => {
    // If URL has ?fresh=true or ?fresh=1, start completely fresh
    if (typeof window !== 'undefined' && window.location.search.includes('fresh')) {
      startFreshSession();
    } else {
      refreshLiveFeed();
    }
  }, []);

  // Lookup genuine Indian Postal PIN code
  const lookupPincode = async (pin: string): Promise<PincodeInfo | null> => {
    try {
      const res = await fetch(`/api/pincode/${encodeURIComponent(pin)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.status === 'Success') {
          const info: PincodeInfo = {
            pincode: pin,
            district: data.district,
            state: data.state,
            division: data.division,
            postOffices: data.postOffices,
          };
          setActivePincodeInfo(info);
          updateProfile({ location: `${data.district}, ${data.state}` });
          return info;
        }
      }
    } catch (err) {
      console.error('PIN lookup error:', err);
    }
    return null;
  };

  // Profile update with localStorage persistence
  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => {
      const updated = { ...prev, ...updates };
      try {
        localStorage.setItem('navpankh_user_profile', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  // Bookmark toggles
  const toggleSaveOpportunity = (id: string) => {
    setSavedOpportunityIds(prev => {
      const updated = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      try {
        localStorage.setItem('navpankh_saved_opps', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const toggleSavePost = (id: string) => {
    setSavedPostIds(prev => {
      const updated = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      try {
        localStorage.setItem('navpankh_saved_posts', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  // Upvote helpful community post
  const toggleHelpfulPost = async (postId: string) => {
    setCommunityPosts(prev =>
      prev.map(p => (p.id === postId ? { ...p, helpfulCount: (p.helpfulCount || 0) + 1, isHelpfulByMe: true } : p))
    );
    try {
      await fetch(`/api/community/${postId}/helpful`, { method: 'POST' });
    } catch (err) {
      console.error('Helpful upvote failed:', err);
    }
  };

  const toggleHelpfulReply = (postId: string, replyId: string) => {
    setCommunityPosts(prev =>
      prev.map(p => {
        if (p.id !== postId) return p;
        return {
          ...p,
          replies: (p.replies || []).map(r =>
            r.id === replyId ? { ...r, helpfulCount: (r.helpfulCount || 0) + 1, isHelpfulByMe: true } : r
          ),
        };
      })
    );
  };

  // Add real community post with backend persistence
  const addCommunityPost = async (newPost: { title: string; topic: string; details: string; isAnonymous: boolean }) => {
    try {
      const res = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newPost,
          authorName: profile.name || 'Community Member',
          authorRole: 'Student & Citizen',
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.post) {
          setCommunityPosts(prev => [data.post, ...prev]);
        }
      }
    } catch (err) {
      console.error('Add post failed:', err);
    }
  };

  const addReplyToPost = (postId: string, content: string) => {
    const author = profile.name || 'Community Member';
    const newReply = {
      id: `rep-${Date.now()}`,
      authorName: author,
      authorRole: 'Member',
      authorAvatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(author)}`,
      timeAgo: 'Just now',
      content: content.trim(),
      helpfulCount: 0,
      isHelpfulByMe: false,
    };
    setCommunityPosts(prev =>
      prev.map(p => {
        if (p.id !== postId) return p;
        return {
          ...p,
          repliesCount: (p.repliesCount || 0) + 1,
          replies: [...(p.replies || []), newReply],
        };
      })
    );
  };

  // Navigation
  const navigateTo = (
    screen: ScreenType,
    options?: {
      oppId?: string;
      postId?: string;
      tab?: BottomTabType;
      searchQuery?: string;
      stream?: OpportunityStream;
    }
  ) => {
    if (options?.oppId) setSelectedOpportunityId(options.oppId);
    if (options?.postId) setSelectedPostId(options.postId);
    if (options?.tab) setActiveBottomTab(options.tab);
    if (options?.searchQuery !== undefined) setSearchQuery(options.searchQuery);
    if (options?.stream) setActiveStream(options.stream);

    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Accessibility helpers
  const setLanguage = (lang: AppLanguage) => {
    setAccessibilityState(prev => {
      const updated = { ...prev, language: lang };
      try {
        localStorage.setItem('navpankh_accessibility', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const setTextScale = (scale: TextScale) => {
    setAccessibilityState(prev => {
      const updated = { ...prev, textScale: scale };
      try {
        localStorage.setItem('navpankh_accessibility', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const magnifyText = () => {
    const scales: TextScale[] = ['sm', 'base', 'lg', 'xl'];
    const idx = scales.indexOf(accessibility.textScale);
    if (idx < scales.length - 1) {
      setTextScale(scales[idx + 1]);
    }
  };

  const minimizeText = () => {
    const scales: TextScale[] = ['sm', 'base', 'lg', 'xl'];
    const idx = scales.indexOf(accessibility.textScale);
    if (idx > 0) {
      setTextScale(scales[idx - 1]);
    }
  };

  const toggleHighContrast = () => {
    setAccessibilityState(prev => {
      const next = !prev.highContrast;
      if (typeof document !== 'undefined') {
        if (next) {
          document.documentElement.classList.add('high-contrast-mode');
        } else {
          document.documentElement.classList.remove('high-contrast-mode');
        }
      }
      const updated = { ...prev, highContrast: next };
      try {
        localStorage.setItem('navpankh_accessibility', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const toggleDarkMode = (override?: boolean) => {
    setAccessibilityState(prev => {
      const next = typeof override === 'boolean' ? override : !prev.darkMode;
      if (typeof document !== 'undefined') {
        if (next) {
          document.documentElement.classList.add('dark-mode', 'dark');
          document.documentElement.setAttribute('data-theme', 'dark');
        } else {
          document.documentElement.classList.remove('dark-mode', 'dark');
          document.documentElement.removeAttribute('data-theme');
        }
      }
      const updated = { ...prev, darkMode: next };
      try {
        localStorage.setItem('navpankh_accessibility', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const toggleReadingRuler = (override?: boolean) => {
    setAccessibilityState(prev => {
      const next = typeof override === 'boolean' ? override : !prev.readingRuler;
      const updated = { ...prev, readingRuler: next };
      try {
        localStorage.setItem('navpankh_accessibility', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const setReadingRulerSettings = (
    settings: Partial<{ height: ReadingRulerHeight; color: ReadingRulerColor; dimBackdrop: boolean }>
  ) => {
    setAccessibilityState(prev => {
      const updated = {
        ...prev,
        ...(settings.height !== undefined ? { readingRulerHeight: settings.height } : {}),
        ...(settings.color !== undefined ? { readingRulerColor: settings.color } : {}),
        ...(settings.dimBackdrop !== undefined ? { readingRulerDimBackdrop: settings.dimBackdrop } : {}),
      };
      try {
        localStorage.setItem('navpankh_accessibility', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const setAccessibility = (updates: Partial<AccessibilitySettings>) => {
    setAccessibilityState(prev => {
      const updated = { ...prev, ...updates };
      try {
        localStorage.setItem('navpankh_accessibility', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  // Text to speech
  const speakText = (text: string, _language?: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-IN';
    u.rate = 0.95;
    u.onstart = () => setIsSpeaking(true);
    u.onend = () => setIsSpeaking(false);
    u.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(u);
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setAudioDigestPlaying(false);
  };

  const toggleAudioDigest = () => {
    if (audioDigestPlaying || isSpeaking) {
      stopSpeaking();
    } else {
      setAudioDigestPlaying(true);
      const greeting = profile.name ? `Welcome to NavPankh, ${profile.name}.` : 'Welcome to NavPankh.';
      const count = opportunities.length;
      const headline = `${greeting} Today there are ${count} live verified opportunities, including genuine remote jobs from Remotive and Arbeitnow, and official Government schemes under the RPwD Act.`;
      speakText(headline);
    }
  };

  // Voice assistant
  const toggleVoiceNav = () => setVoiceNavOpen(prev => !prev);
  const toggleVoiceAssistantWidget = (override?: boolean) => {
    setIsVoiceAssistantWidgetEnabled(prev => (typeof override === 'boolean' ? override : !prev));
  };
  const setVoiceWidgetPosition = (pos: { x: number; y: number } | null) => setVoiceWidgetPositionState(pos);
  const resetVoiceWidgetPosition = () => setVoiceWidgetPositionState(null);

  const executeVoiceCommand = (transcript: string): boolean => {
    const lower = transcript.toLowerCase();
    if (lower.includes('home') || lower.includes('feed')) {
      navigateTo('home', { tab: 'home' });
      return true;
    }
    if (lower.includes('job') || lower.includes('work') || lower.includes('earn')) {
      navigateTo('discover', { tab: 'discover', stream: 'earn' });
      return true;
    }
    if (lower.includes('scheme') || lower.includes('scholarship') || lower.includes('learn')) {
      navigateTo('discover', { tab: 'discover', stream: 'learn' });
      return true;
    }
    if (lower.includes('community') || lower.includes('discuss')) {
      navigateTo('community', { tab: 'community' });
      return true;
    }
    if (lower.includes('saved') || lower.includes('vault') || lower.includes('udid')) {
      navigateTo('profile', { tab: 'profile' });
      return true;
    }
    if (lower.includes('read') || lower.includes('listen') || lower.includes('speak')) {
      toggleAudioDigest();
      return true;
    }
    if (lower.includes('contrast')) {
      toggleHighContrast();
      return true;
    }
    return false;
  };

  // OCR & Application Form
  const updateApplicationFormData = (updates: Partial<ScholarshipApplicationFormData>) => {
    setApplicationFormData(prev => ({ ...prev, ...updates }));
  };

  const openScholarshipApplication = (opp?: Opportunity) => {
    if (opp) {
      setActiveApplicationOpp(opp);
      setApplicationFormData(prev => ({
        ...prev,
        scholarshipTitle: opp.title,
        scholarshipId: opp.id,
      }));
    }
    setScholarshipFormOpen(true);
  };

  const applyOcrResultToApplicationForm = (result: ScannedDocumentResult) => {
    setLastOcrResult(result);
    setApplicationFormData(prev => {
      const { form } = applyOcrToApplicationForm(prev, result);
      return form;
    });
    if (result.extractedFields.applicantName || result.extractedFields.udidNumber) {
      updateProfile({
        ...(result.extractedFields.applicantName ? { name: result.extractedFields.applicantName } : {}),
        ...(result.extractedFields.udidNumber ? { udidMaskedNumber: result.extractedFields.udidNumber, udidStatus: 'Verified (OCR Active)' } : {}),
      });
    }
    setScholarshipFormOpen(true);
  };

  // Authentication Methods (Supabase Auth Powered)
  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // 1. Direct Supabase Authentication
      const sbResult = await signInWithSupabase(email, password);
      if (sbResult.success && sbResult.user) {
        const meta = sbResult.user.user_metadata || {};
        const synchedUser: AuthUser = {
          id: sbResult.user.id,
          name: meta.full_name || meta.name || email.split('@')[0],
          email: sbResult.user.email || email,
          headline: meta.headline || profile.headline,
          location: meta.location || profile.location,
          udidNumber: meta.udid_number || profile.udidMaskedNumber,
          disabilityCategory: meta.disability_category || profile.disabilityCategory,
        };

        if (sbResult.session?.access_token) {
          localStorage.setItem('navpankh_auth_token', sbResult.session.access_token);
        }
        localStorage.setItem('navpankh_auth_user', JSON.stringify(synchedUser));
        setAuthUser(synchedUser);
        updateProfile({
          name: synchedUser.name,
          headline: synchedUser.headline,
          location: synchedUser.location,
          udidMaskedNumber: synchedUser.udidNumber,
          disabilityCategory: synchedUser.disabilityCategory,
          udidStatus: synchedUser.udidNumber ? 'UDID Verified' : profile.udidStatus,
        });
        setAuthModalOpen(false);

        // Also notify backend server
        fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        }).catch(() => {});

        return { success: true };
      }

      // 2. Local Backend Fallback / Sync
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.success && data.token && data.user) {
        localStorage.setItem('navpankh_auth_token', data.token);
        localStorage.setItem('navpankh_auth_user', JSON.stringify(data.user));
        setAuthUser(data.user);
        updateProfile({
          name: data.user.name,
          headline: data.user.headline || profile.headline,
          location: data.user.location || profile.location,
          udidMaskedNumber: data.user.udidNumber || profile.udidMaskedNumber,
          disabilityCategory: (data.user.disabilityCategory && data.user.disabilityCategory.length > 0) ? data.user.disabilityCategory : profile.disabilityCategory,
          udidStatus: data.user.udidNumber ? 'UDID Verified' : profile.udidStatus,
        });
        setAuthModalOpen(false);
        return { success: true };
      }
      return { success: false, error: sbResult.error || data.error || 'Authentication failed. Please check credentials.' };
    } catch (err: any) {
      return { success: false, error: err.message || 'Network connection failed.' };
    }
  };

  const register = async (formData: RegisterFormData): Promise<{ success: boolean; error?: string }> => {
    try {
      // 1. Direct Supabase Sign Up
      const sbResult = await signUpWithSupabase({
        email: formData.email,
        password: formData.password,
        fullName: formData.name,
        headline: formData.headline,
        location: formData.location,
        udidNumber: formData.udidNumber,
        disabilityCategory: formData.disabilityCategory,
      });

      if (sbResult.success && sbResult.user) {
        const meta = sbResult.user.user_metadata || {};
        const synchedUser: AuthUser = {
          id: sbResult.user.id,
          name: meta.full_name || formData.name,
          email: sbResult.user.email || formData.email,
          headline: meta.headline || formData.headline || 'NavPankh Citizen Member',
          location: meta.location || formData.location || 'India',
          udidNumber: meta.udid_number || formData.udidNumber || '',
          disabilityCategory: meta.disability_category || formData.disabilityCategory || [],
        };

        if (sbResult.session?.access_token) {
          localStorage.setItem('navpankh_auth_token', sbResult.session.access_token);
        }
        localStorage.setItem('navpankh_auth_user', JSON.stringify(synchedUser));
        setAuthUser(synchedUser);
        updateProfile({
          name: synchedUser.name,
          headline: synchedUser.headline,
          location: synchedUser.location,
          udidMaskedNumber: synchedUser.udidNumber,
          disabilityCategory: synchedUser.disabilityCategory,
          udidStatus: synchedUser.udidNumber ? 'UDID Verified' : profile.udidStatus,
        });
        setAuthModalOpen(false);

        // Also sync with backend
        fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        }).catch(() => {});

        return { success: true };
      }

      // 2. Local Backend Registration Fallback
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success && data.token && data.user) {
        localStorage.setItem('navpankh_auth_token', data.token);
        localStorage.setItem('navpankh_auth_user', JSON.stringify(data.user));
        setAuthUser(data.user);
        updateProfile({
          name: data.user.name,
          headline: data.user.headline || profile.headline,
          location: data.user.location || profile.location,
          udidMaskedNumber: data.user.udidNumber || profile.udidMaskedNumber,
          disabilityCategory: (data.user.disabilityCategory && data.user.disabilityCategory.length > 0) ? data.user.disabilityCategory : profile.disabilityCategory,
          udidStatus: data.user.udidNumber ? 'UDID Verified' : profile.udidStatus,
        });
        setAuthModalOpen(false);
        return { success: true };
      }
      return { success: false, error: sbResult.error || data.error || 'Registration failed.' };
    } catch (err: any) {
      return { success: false, error: err.message || 'Network connection failed.' };
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await signOutWithSupabase();
    } catch {}

    const token = typeof window !== 'undefined' ? localStorage.getItem('navpankh_auth_token') : null;
    if (token) {
      try {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch {}
    }
    if (typeof window !== 'undefined') {
      localStorage.removeItem('navpankh_auth_token');
      localStorage.removeItem('navpankh_auth_user');
    }
    setAuthUser(null);
  };

  const quickDemoLogin = async (): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/auth/demo', { method: 'POST' });
      const data = await res.json();
      if (data.success && data.token && data.user) {
        localStorage.setItem('navpankh_auth_token', data.token);
        localStorage.setItem('navpankh_auth_user', JSON.stringify(data.user));
        setAuthUser(data.user);
        updateProfile({
          name: data.user.name,
          headline: data.user.headline,
          location: data.user.location,
          udidMaskedNumber: data.user.udidNumber,
          disabilityCategory: data.user.disabilityCategory || [],
          udidStatus: 'UDID Verified',
        });
        setAuthModalOpen(false);
        return { success: true };
      }
      return { success: false, error: data.error || 'Demo login failed' };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  };

  const t = getTranslations(accessibility.language);

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        activeBottomTab,
        selectedOpportunityId,
        selectedPostId,
        profile,
        opportunities,
        newsArticles,
        communityPosts,
        savedOpportunityIds,
        savedPostIds,
        isLoadingData,
        activePincodeInfo,
        lookupPincode,
        accessibility,
        t,
        setLanguage,
        searchQuery,
        setSearchQuery,
        activeStream,
        setActiveStream,
        isSpeaking,
        audioDigestPlaying,
        isAskModalOpen,
        isSupportModalOpen,
        isVoiceNavOpen,
        setVoiceNavOpen,
        toggleVoiceNav,
        isVoiceAssistantWidgetEnabled,
        setVoiceAssistantWidgetEnabled: setIsVoiceAssistantWidgetEnabled,
        toggleVoiceAssistantWidget,
        voiceWidgetPosition,
        setVoiceWidgetPosition,
        resetVoiceWidgetPosition,
        isHandsFreeMode,
        setHandsFreeMode,
        voiceNavFeedback,
        setVoiceNavFeedback,
        executeVoiceCommand,
        isDocumentScannerOpen,
        setDocumentScannerOpen,
        isScholarshipFormOpen,
        setScholarshipFormOpen,
        activeApplicationOpp,
        openScholarshipApplication,
        lastOcrResult,
        setLastOcrResult,
        applicationFormData,
        updateApplicationFormData,
        applyOcrResultToApplicationForm,
        navigateTo,
        updateProfile,
        toggleSaveOpportunity,
        toggleSavePost,
        toggleHelpfulPost,
        toggleHelpfulReply,
        addCommunityPost,
        addReplyToPost,
        setTextScale,
        magnifyText,
        minimizeText,
        toggleHighContrast,
        toggleDarkMode,
        toggleReadingRuler,
        setReadingRulerSettings,
        setAccessibility,
        speakText,
        stopSpeaking,
        toggleAudioDigest,
        setAskModalOpen,
        setSupportModalOpen,
        refreshLiveFeed,
        startFreshSession,
        authUser,
        isAuthenticated: Boolean(authUser),
        isAuthModalOpen,
        setAuthModalOpen,
        login,
        register,
        logout,
        quickDemoLogin,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
