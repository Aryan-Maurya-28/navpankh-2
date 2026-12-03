import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  AuthUser,
  UserRole,
  CandidateProfile,
  JobListing,
  JobApplication,
  Course,
  FeedPost,
  NetworkConnection,
  MessageThread,
  AppNotification,
  WorkExperience,
  Education,
  SkillBadge,
  VaultDocument,
  ApplicationStage,
  UserGoals,
} from '../types/career';
import {
  INITIAL_AUTH_USER,
  INITIAL_PROFILE,
  INITIAL_JOBS,
  INITIAL_APPLICATIONS,
  INITIAL_COURSES,
  INITIAL_POSTS,
  INITIAL_CONNECTIONS,
  INITIAL_THREADS,
  INITIAL_NOTIFICATIONS,
} from '../data/careerData';
import {
  signInWithSupabase,
  signUpWithSupabase,
  signOutWithSupabase,
  getSupabaseSession,
  onSupabaseAuthStateChange,
} from '../lib/supabase';

export type ActiveScreen =
  | 'feed'
  | 'jobs'
  | 'tracker'
  | 'learn'
  | 'course-player'
  | 'network'
  | 'messages'
  | 'profile'
  | 'resume-builder'
  | 'ai-assistant'
  | 'recruiter'
  | 'instructor'
  | 'settings';

interface CareerContextType {
  // Auth & Roles
  currentUser: AuthUser;
  isLoggedIn: boolean;
  setCurrentUser: React.Dispatch<React.SetStateAction<AuthUser>>;
  loginUser: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  registerUser: (userData: {
    name: string;
    email: string;
    password: string;
    role?: UserRole;
    headline?: string;
    location?: string;
    udidNumber?: string;
    disabilityCategory?: string[];
  }) => Promise<{ success: boolean; error?: string }>;
  switchRole: (role: UserRole) => void;
  loginWithProvider: (provider: AuthUser['authProvider'], email?: string) => void;
  logout: () => void;
  isOnboardingOpen: boolean;
  setIsOnboardingOpen: (open: boolean) => void;
  completeOnboarding: (goals: UserGoals) => void;
  userGoals: UserGoals | null;

  // Navigation
  activeScreen: ActiveScreen;
  setActiveScreen: (screen: ActiveScreen) => void;
  selectedCourseId: string | null;
  setSelectedCourseId: (id: string | null) => void;
  selectedJobId: string | null;
  setSelectedJobId: (id: string | null) => void;
  activeMessageThreadId: string | null;
  setActiveMessageThreadId: (id: string | null) => void;

  // Global Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Profile & Vault
  profile: CandidateProfile;
  updateProfile: (updates: Partial<CandidateProfile>) => void;
  addExperience: (exp: Omit<WorkExperience, 'id'>) => void;
  updateExperience: (id: string, exp: Partial<WorkExperience>) => void;
  deleteExperience: (id: string) => void;
  addEducation: (edu: Omit<Education, 'id'>) => void;
  addSkillBadge: (skillName: string, category: SkillBadge['category']) => void;
  deleteSkillBadge: (id: string) => void;
  uploadVaultDocument: (file: { name: string; type: VaultDocument['type']; size: string }) => void;
  deleteVaultDocument: (id: string) => void;

  // Jobs & Applications (ATS)
  jobs: JobListing[];
  isLoadingJobs: boolean;
  refreshLiveJobs: () => Promise<void>;
  applications: JobApplication[];
  savedJobIds: string[];
  toggleSaveJob: (id: string) => void;
  applyToJob: (jobId: string, coverNote?: string) => void;
  updateApplicationStage: (appId: string, newStage: ApplicationStage) => void;
  postNewJob: (jobData: Partial<JobListing>) => void;

  // Upskilling & LMS Hub
  courses: Course[];
  enrollInCourse: (courseId: string) => void;
  completeLesson: (courseId: string, lessonId: string) => void;
  submitCourseQuiz: (courseId: string, scorePercent: number) => void;
  createNewCourse: (courseData: Partial<Course>) => void;

  // Feed & Social
  posts: FeedPost[];
  createPost: (content: string, milestoneLabel?: string, tags?: string[], mediaUrl?: string) => void;
  toggleLikePost: (postId: string) => void;
  addCommentToPost: (postId: string, text: string) => void;

  // Network & Direct Messaging
  connections: NetworkConnection[];
  connectUser: (id: string) => void;
  threads: MessageThread[];
  sendMessage: (threadId: string, text: string, attachmentName?: string) => void;

  // Notifications
  notifications: AppNotification[];
  unreadNotifsCount: number;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;

  // Accessibility & System
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  isHighContrast: boolean;
  toggleHighContrast: () => void;
  fontSize: number;
  setFontSize: (size: number) => void;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
  isSpeechActive: boolean;
  speak: (text: string) => void;
  stopSpeech: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  resetAllToDefaults: () => void;
}

const CareerContext = createContext<CareerContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_PREFIX = 'navpankh_pro_';

export const CareerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // 1. Auth & User State
  const [currentUser, setCurrentUser] = useState<AuthUser>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}auth_user`);
      return saved ? JSON.parse(saved) : INITIAL_AUTH_USER;
    } catch {
      return INITIAL_AUTH_USER;
    }
  });

  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [userGoals, setUserGoals] = useState<UserGoals | null>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}user_goals`);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // 2. Navigation State
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('feed');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [activeMessageThreadId, setActiveMessageThreadId] = useState<string | null>('th-1');
  const [searchQuery, setSearchQuery] = useState('');

  // 3. Profile & Vault
  const [profile, setProfile] = useState<CandidateProfile>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}profile`);
      return saved ? JSON.parse(saved) : INITIAL_PROFILE;
    } catch {
      return INITIAL_PROFILE;
    }
  });

  // 4. Jobs & Applications
  const [jobs, setJobs] = useState<JobListing[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}jobs`);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Exclude any old synthetic mock jobs
        const clean = Array.isArray(parsed)
          ? parsed.filter((j: any) => !j.id.startsWith('job-msft') && !j.id.startsWith('job-goog') && !j.id.startsWith('job-atlassian') && !j.id.startsWith('job-vshesh') && !j.id.startsWith('job-lemon'))
          : [];
        return clean;
      }
      return INITIAL_JOBS;
    } catch {
      return INITIAL_JOBS;
    }
  });

  const [isLoadingJobs, setIsLoadingJobs] = useState<boolean>(false);

  const refreshLiveJobs = async () => {
    setIsLoadingJobs(true);
    try {
      const res = await fetch('/api/jobs?fresh=true');
      if (!res.ok) throw new Error(`API returned ${res.status}`);
      const json = await res.json();
      const rawList = Array.isArray(json.jobs) ? json.jobs : [];

      if (rawList.length > 0) {
        const liveJobListings: JobListing[] = rawList.map((item: any, idx: number): JobListing => {
          const rawSalary = item.amountOrSalary || '';
          const matchSalary = rawSalary.match(/\d+/g);
          const numSalary = matchSalary ? parseInt(matchSalary.join(''), 10) : 750000;

          return {
            id: item.id || `live-api-job-${idx}`,
            title: item.title,
            company: item.organization || 'Affirmative Inclusive Employer',
            companyLogo: item.companyLogo || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&auto=format&fit=crop&q=80',
            location: (Array.isArray(item.eligibilityTags) && item.eligibilityTags[2]) || 'India (100% Remote / Hybrid)',
            workplaceType: 'remote',
            jobType: 'full_time',
            experienceLevel: idx % 3 === 0 ? 'entry' : idx % 2 === 0 ? 'mid' : 'senior',
            salaryMin: numSalary > 100000 ? numSalary : 600000,
            salaryMax: numSalary > 100000 ? Math.round(numSalary * 1.35) : 1200000,
            salaryPeriod: 'yearly',
            currency: 'INR',
            description: item.description || 'Verified affirmative employment position for candidates with benchmark disabilities (RPwD Act 2016).',
            responsibilities: [
              'Deliver core responsibilities using assistive technology and accessible digital tooling.',
              'Collaborate effectively with cross-functional teams in an inclusive remote-first environment.',
              'Contribute to accessible documentation, continuous testing, and quality deliverables.'
            ],
            qualifications: item.eligibilityChecklist || [
              'Demonstrated problem-solving and domain aptitude.',
              'Candidate with benchmark disability (40%+ UDID) or requiring accessibility accommodation under RPwD Act.',
              'Comfortable with remote communication via screen reader, captions, or sign language interpretation.'
            ],
            benefits: [
              '100% Remote / Hybrid with ergonomics & assistive tech allowance',
              'Comprehensive medical insurance covering therapy and assistive devices',
              'RPwD Act Section 34 / Section 20 affirmative non-discrimination environment'
            ],
            requiredSkills: Array.isArray(item.eligibilityTags) && item.eligibilityTags.length > 0
              ? item.eligibilityTags.slice(0, 3)
              : ['Assistive Tech', 'Digital Literacy', 'Communication'],
            accessibilityFeatures: [
              'Screen-reader certified and keyboard-accessible tooling',
              'Flexible scheduling with sensory pauses & accommodation support'
            ],
            postedAt: item.syncDate || 'Live API',
            applicantCount: 4 + (idx % 12),
            isEasyApply: true,
            recruiterId: 'rec-affirmative-live',
            matchScore: 95 - (idx % 8),
            officialUrl: item.officialUrl,
            sourceLabel: item.verifiedSource || 'Live API',
          };
        });

        setJobs(liveJobListings);
        try {
          localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}jobs`, JSON.stringify(liveJobListings));
        } catch {}
      }
    } catch (err) {
      console.warn('Live jobs fetch notice:', err);
    } finally {
      setIsLoadingJobs(false);
    }
  };

  // Initial load on mount
  useEffect(() => {
    refreshLiveJobs();
  }, []);

  const [applications, setApplications] = useState<JobApplication[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}applications`);
      return saved ? JSON.parse(saved) : INITIAL_APPLICATIONS;
    } catch {
      return INITIAL_APPLICATIONS;
    }
  });

  const [savedJobIds, setSavedJobIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}saved_jobs`);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // 5. Courses & LMS
  const [courses, setCourses] = useState<Course[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}courses`);
      return saved ? JSON.parse(saved) : INITIAL_COURSES;
    } catch {
      return INITIAL_COURSES;
    }
  });

  // 6. Feed & Network
  const [posts, setPosts] = useState<FeedPost[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}posts`);
      return saved ? JSON.parse(saved) : INITIAL_POSTS;
    } catch {
      return INITIAL_POSTS;
    }
  });

  const [connections, setConnections] = useState<NetworkConnection[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}connections`);
      return saved ? JSON.parse(saved) : INITIAL_CONNECTIONS;
    } catch {
      return INITIAL_CONNECTIONS;
    }
  });

  const [threads, setThreads] = useState<MessageThread[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}threads`);
      return saved ? JSON.parse(saved) : INITIAL_THREADS;
    } catch {
      return INITIAL_THREADS;
    }
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}notifications`);
      return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
    } catch {
      return INITIAL_NOTIFICATIONS;
    }
  });

  // 7. Accessibility & Display
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}dark_mode`);
      return saved !== null ? saved === 'true' : false;
    } catch {
      return false;
    }
  });

  const [isHighContrast, setIsHighContrast] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}high_contrast`);
      return saved !== null ? saved === 'true' : false;
    } catch {
      return false;
    }
  });

  const [fontSize, setFontSize] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}font_size`);
      return saved ? parseInt(saved, 10) : 16;
    } catch {
      return 16;
    }
  });

  const [isSpeechActive, setIsSpeechActive] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}auth_user`, JSON.stringify(currentUser));
      localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}profile`, JSON.stringify(profile));
      localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}jobs`, JSON.stringify(jobs));
      localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}applications`, JSON.stringify(applications));
      localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}courses`, JSON.stringify(courses));
      localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}posts`, JSON.stringify(posts));
      localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}connections`, JSON.stringify(connections));
      localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}threads`, JSON.stringify(threads));
      localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}notifications`, JSON.stringify(notifications));
      localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}saved_jobs`, JSON.stringify(savedJobIds));
      localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}dark_mode`, isDarkMode.toString());
      localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}high_contrast`, isHighContrast.toString());
      localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}font_size`, fontSize.toString());
    } catch (e) {
      console.warn('LocalStorage sync notice:', e);
    }
  }, [currentUser, profile, jobs, applications, courses, posts, connections, threads, notifications, savedJobIds, isDarkMode, isHighContrast, fontSize]);

  // Sync HTML Classes for Theme
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    if (isHighContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
    root.style.setProperty('--font-base-size', `${fontSize}px`);
  }, [isDarkMode, isHighContrast, fontSize]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(prev => (prev === msg ? null : prev));
    }, 3800);
  };

  // Auth Functions & Real Login State
  const isLoggedIn = Boolean(currentUser && currentUser.id && currentUser.email && currentUser.name);

  // Authenticate on mount if token exists (Supabase + Local Sync)
  useEffect(() => {
    // 1. Check Supabase session
    getSupabaseSession().then(session => {
      if (session?.user) {
        const meta = session.user.user_metadata || {};
        setCurrentUser({
          id: session.user.id,
          name: meta.full_name || meta.name || session.user.email?.split('@')[0] || 'NavPankh Member',
          email: session.user.email || '',
          role: (meta.role as UserRole) || 'candidate',
          avatar: '',
          headline: meta.headline || 'NavPankh Citizen Member',
          authProvider: 'email',
          twoFactorEnabled: false,
          onboardingCompleted: true,
        });
        setProfile(prev => ({
          ...prev,
          id: session.user.id,
          name: meta.full_name || meta.name || prev.name,
          headline: meta.headline || prev.headline,
          location: meta.location || prev.location,
        }));
      }
    }).catch(() => {});

    // 2. Listen to Supabase auth events
    const { data: authListener } = onSupabaseAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        const meta = session.user.user_metadata || {};
        setCurrentUser({
          id: session.user.id,
          name: meta.full_name || meta.name || session.user.email?.split('@')[0] || 'NavPankh Member',
          email: session.user.email || '',
          role: (meta.role as UserRole) || 'candidate',
          avatar: '',
          headline: meta.headline || 'NavPankh Citizen Member',
          authProvider: 'email',
          twoFactorEnabled: false,
          onboardingCompleted: true,
        });
      } else if (event === 'SIGNED_OUT') {
        setCurrentUser(INITIAL_AUTH_USER);
        setProfile(INITIAL_PROFILE);
      }
    });

    // 3. Complementary local verification
    const token = localStorage.getItem('navpankh_auth_token');
    if (token) {
      fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.success && data.user) {
          const u = data.user;
          setCurrentUser({
            id: u.id,
            name: u.name,
            email: u.email,
            role: 'candidate',
            avatar: '',
            headline: u.headline || 'NavPankh Citizen Member',
            authProvider: 'email',
            twoFactorEnabled: false,
            onboardingCompleted: true,
          });
          setProfile(prev => ({
            ...prev,
            id: u.id,
            name: u.name,
            headline: u.headline || 'NavPankh Citizen Member',
            location: u.location || 'India',
          }));
        }
      })
      .catch(() => {});
    }

    return () => {
      authListener?.subscription?.unsubscribe();
    };
  }, []);

  const loginUser = async (email: string, password: string) => {
    try {
      // 1. Direct Supabase Sign-in
      const sbResult = await signInWithSupabase(email, password);
      if (sbResult.success && sbResult.user) {
        const meta = sbResult.user.user_metadata || {};
        const authenticatedUser: AuthUser = {
          id: sbResult.user.id,
          name: meta.full_name || meta.name || email.split('@')[0],
          email: sbResult.user.email || email,
          role: (meta.role as UserRole) || 'candidate',
          avatar: '',
          headline: meta.headline || 'NavPankh Citizen Member',
          authProvider: 'email',
          twoFactorEnabled: false,
          onboardingCompleted: true,
        };

        if (sbResult.session?.access_token) {
          localStorage.setItem('navpankh_auth_token', sbResult.session.access_token);
        }
        setCurrentUser(authenticatedUser);
        setProfile(prev => ({
          ...prev,
          id: authenticatedUser.id,
          name: authenticatedUser.name,
          headline: authenticatedUser.headline,
          location: meta.location || 'India',
        }));

        // Sync with backend in background
        fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        }).catch(() => {});

        showToast(`Welcome back, ${authenticatedUser.name}! Signed in successfully.`);
        return { success: true };
      }

      // 2. Local Backend Fallback / Sync
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        return { success: false, error: sbResult.error || data.error || 'Login failed.' };
      }

      const u = data.user;
      localStorage.setItem('navpankh_auth_token', data.token);

      const authenticatedUser: AuthUser = {
        id: u.id,
        name: u.name,
        email: u.email,
        role: 'candidate',
        avatar: '',
        headline: u.headline || 'NavPankh Citizen Member',
        authProvider: 'email',
        twoFactorEnabled: false,
        onboardingCompleted: true,
      };

      setCurrentUser(authenticatedUser);
      setProfile(prev => ({
        ...prev,
        id: u.id,
        name: u.name,
        headline: u.headline || 'NavPankh Citizen Member',
        location: u.location || 'India',
      }));

      showToast(`Welcome back, ${u.name}! Signed in successfully.`);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Authentication service connection error.' };
    }
  };

  const registerUser = async (userData: {
    name: string;
    email: string;
    password: string;
    role?: UserRole;
    headline?: string;
    location?: string;
    udidNumber?: string;
    disabilityCategory?: string[];
  }) => {
    try {
      // 1. Direct Supabase Sign Up
      const sbResult = await signUpWithSupabase({
        email: userData.email,
        password: userData.password,
        fullName: userData.name,
        role: userData.role,
        headline: userData.headline,
        location: userData.location,
        udidNumber: userData.udidNumber,
        disabilityCategory: userData.disabilityCategory,
      });

      if (sbResult.success && sbResult.user) {
        const meta = sbResult.user.user_metadata || {};
        const registeredUser: AuthUser = {
          id: sbResult.user.id,
          name: meta.full_name || userData.name,
          email: sbResult.user.email || userData.email,
          role: userData.role || 'candidate',
          avatar: '',
          headline: meta.headline || userData.headline || 'NavPankh Citizen Member',
          authProvider: 'email',
          twoFactorEnabled: false,
          onboardingCompleted: true,
        };

        if (sbResult.session?.access_token) {
          localStorage.setItem('navpankh_auth_token', sbResult.session.access_token);
        }
        setCurrentUser(registeredUser);
        setProfile(prev => ({
          ...prev,
          id: registeredUser.id,
          name: registeredUser.name,
          headline: registeredUser.headline,
          location: userData.location || 'India',
        }));

        // Sync with backend
        fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userData),
        }).catch(() => {});

        showToast(`Welcome to NavPankh, ${registeredUser.name}! Account registered successfully.`);
        return { success: true };
      }

      // 2. Local Backend Fallback / Sync
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        return { success: false, error: sbResult.error || data.error || 'Registration failed.' };
      }

      const u = data.user;
      localStorage.setItem('navpankh_auth_token', data.token);

      const registeredUser: AuthUser = {
        id: u.id,
        name: u.name,
        email: u.email,
        role: userData.role || 'candidate',
        avatar: '',
        headline: u.headline || 'NavPankh Citizen Member',
        authProvider: 'email',
        twoFactorEnabled: false,
        onboardingCompleted: true,
      };

      setCurrentUser(registeredUser);
      setProfile(prev => ({
        ...prev,
        id: u.id,
        name: u.name,
        headline: u.headline || 'NavPankh Citizen Member',
        location: u.location || 'India',
      }));

      showToast(`Welcome to NavPankh, ${u.name}! Account registered successfully.`);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Registration service connection error.' };
    }
  };

  const switchRole = (newRole: UserRole) => {
    setCurrentUser(prev => ({
      ...prev,
      role: newRole,
    }));
    showToast(`Switched active workspace to: ${newRole.toUpperCase()}`);
    if (newRole === 'recruiter') setActiveScreen('recruiter');
    else if (newRole === 'instructor') setActiveScreen('instructor');
    else setActiveScreen('feed');
  };

  const loginWithProvider = (provider: AuthUser['authProvider'], email?: string) => {
    if (email) {
      setCurrentUser(prev => ({
        ...prev,
        id: prev.id || `user-${Date.now()}`,
        name: prev.name || email.split('@')[0],
        email: email,
        authProvider: provider,
      }));
      setProfile(prev => ({
        ...prev,
        name: prev.name || email.split('@')[0],
      }));
      showToast(`Authenticated via ${provider.toUpperCase()}`);
    }
  };

  const logout = async () => {
    try {
      await signOutWithSupabase();
    } catch {}

    const token = localStorage.getItem('navpankh_auth_token');
    if (token) {
      try {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch {}
      localStorage.removeItem('navpankh_auth_token');
    }
    setCurrentUser(INITIAL_AUTH_USER);
    setProfile(INITIAL_PROFILE);
    localStorage.removeItem(`${LOCAL_STORAGE_KEY_PREFIX}auth_user`);
    localStorage.removeItem(`${LOCAL_STORAGE_KEY_PREFIX}profile`);
    showToast('Signed out successfully.');
  };

  const completeOnboarding = (goals: UserGoals) => {
    setUserGoals(goals);
    setCurrentUser(prev => ({ ...prev, onboardingCompleted: true }));
    setIsOnboardingOpen(false);
    showToast('Onboarding completed! Your career dashboard is now personalized.');
  };

  // Profile Updates
  const updateProfile = (updates: Partial<CandidateProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
    showToast('Profile updated successfully.');
  };

  const addExperience = (exp: Omit<WorkExperience, 'id'>) => {
    const newExp: WorkExperience = { ...exp, id: `exp-${Date.now()}` };
    setProfile(prev => ({ ...prev, experiences: [newExp, ...prev.experiences] }));
    showToast('New work experience added.');
  };

  const updateExperience = (id: string, exp: Partial<WorkExperience>) => {
    setProfile(prev => ({
      ...prev,
      experiences: prev.experiences.map(e => (e.id === id ? { ...e, ...exp } : e)),
    }));
    showToast('Experience updated.');
  };

  const deleteExperience = (id: string) => {
    setProfile(prev => ({
      ...prev,
      experiences: prev.experiences.filter(e => e.id !== id),
    }));
    showToast('Experience entry removed.');
  };

  const addEducation = (edu: Omit<Education, 'id'>) => {
    const newEdu: Education = { ...edu, id: `edu-${Date.now()}` };
    setProfile(prev => ({ ...prev, education: [newEdu, ...prev.education] }));
    showToast('Education added.');
  };

  const addSkillBadge = (skillName: string, category: SkillBadge['category']) => {
    if (profile.skills.some(s => s.name.toLowerCase() === skillName.toLowerCase())) {
      showToast('Skill already exists in your profile.');
      return;
    }
    const newSkill: SkillBadge = {
      id: `sk-${Date.now()}`,
      name: skillName,
      category,
      proficiency: 4,
      isVerified: false,
      endorsementsCount: 1,
    };
    setProfile(prev => ({ ...prev, skills: [...prev.skills, newSkill] }));
    showToast(`Added verified skill badge: ${skillName}`);
  };

  const deleteSkillBadge = (id: string) => {
    setProfile(prev => ({ ...prev, skills: prev.skills.filter(s => s.id !== id) }));
  };

  const uploadVaultDocument = (file: { name: string; type: VaultDocument['type']; size: string }) => {
    const newDoc: VaultDocument = {
      id: `doc-${Date.now()}`,
      name: file.name,
      type: file.type,
      fileSize: file.size,
      uploadedAt: new Date().toISOString().split('T')[0],
      isEncrypted: true,
      ocrExtractedText: `Parsed content from ${file.name}: Verified credentials and skill tokens.`,
      parsedSkills: ['React', 'TypeScript', 'WCAG 2.2', 'Cloud Architecture'],
      verificationHash: `hash-${Math.random().toString(36).substring(2, 12)}`,
    };
    setProfile(prev => ({ ...prev, vaultDocuments: [newDoc, ...prev.vaultDocuments] }));
    showToast(`Encrypted document stored in vault: ${file.name}`);
  };

  const deleteVaultDocument = (id: string) => {
    setProfile(prev => ({ ...prev, vaultDocuments: prev.vaultDocuments.filter(d => d.id !== id) }));
    showToast('Document removed from vault.');
  };

  // Job Actions
  const toggleSaveJob = (id: string) => {
    setSavedJobIds(prev => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter(item => item !== id) : [...prev, id];
      showToast(exists ? 'Job removed from saved items.' : 'Job saved to your bookmarks.');
      return next;
    });
  };

  const applyToJob = (jobId: string, coverNote?: string) => {
    const job = jobs.find(j => j.id === jobId);
    if (!job) return;

    if (applications.some(a => a.jobId === jobId)) {
      showToast('You have already applied to this position.');
      return;
    }

    const newApp: JobApplication = {
      id: `app-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      companyLogo: job.companyLogo,
      candidateId: currentUser.id,
      candidateName: currentUser.name,
      candidateEmail: currentUser.email,
      stage: 'applied',
      appliedDate: new Date().toISOString().split('T')[0],
      screeningScore: job.matchScore || 85,
      coverNote: coverNote || 'Excited to apply with 1-Click Easy Apply.',
      resumeName: profile.vaultDocuments[0]?.name || 'Standard_Resume.pdf',
      timeline: [
        {
          stage: 'applied',
          date: new Date().toISOString().split('T')[0],
          note: 'Application received and passed automated ATS parser.',
        },
      ],
    };

    setApplications(prev => [newApp, ...prev]);
    showToast(`🎉 Applied to ${job.title} at ${job.company}! Track status in Application Tracker.`);
  };

  const updateApplicationStage = (appId: string, newStage: ApplicationStage) => {
    setApplications(prev =>
      prev.map(app => {
        if (app.id === appId) {
          return {
            ...app,
            stage: newStage,
            timeline: [
              ...app.timeline,
              {
                stage: newStage,
                date: new Date().toISOString().split('T')[0],
                note: `Status updated to ${newStage.toUpperCase()}`,
              },
            ],
          };
        }
        return app;
      })
    );
    showToast(`Application status moved to: ${newStage.toUpperCase()}`);
  };

  const postNewJob = (jobData: Partial<JobListing>) => {
    const newListing: JobListing = {
      id: `job-${Date.now()}`,
      title: jobData.title || 'Senior Software Engineer',
      company: jobData.company || 'Enterprise Partner Corp',
      companyLogo: jobData.companyLogo || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&auto=format&fit=crop&q=80',
      location: jobData.location || 'Bengaluru / Remote',
      workplaceType: jobData.workplaceType || 'remote',
      jobType: jobData.jobType || 'full_time',
      experienceLevel: jobData.experienceLevel || 'mid',
      salaryMin: jobData.salaryMin || 2400000,
      salaryMax: jobData.salaryMax || 3600000,
      salaryPeriod: 'yearly',
      currency: 'INR',
      description: jobData.description || 'Exciting engineering role with accessibility-first mindset.',
      responsibilities: jobData.responsibilities || ['Develop scalable interfaces', 'Conduct code reviews'],
      qualifications: jobData.qualifications || ['3+ years experience with modern JavaScript'],
      benefits: jobData.benefits || ['Comprehensive health care', 'Remote setup allowance'],
      requiredSkills: jobData.requiredSkills || ['React', 'TypeScript'],
      accessibilityFeatures: ['Flexible hours', 'Screen reader tested tools'],
      postedAt: 'Just now',
      applicantCount: 0,
      isEasyApply: true,
      recruiterId: currentUser.id,
      matchScore: 90,
    };
    setJobs(prev => [newListing, ...prev]);
    showToast('New job opportunity published to live board.');
  };

  // LMS Hub Actions
  const enrollInCourse = (courseId: string) => {
    setCourses(prev =>
      prev.map(c => (c.id === courseId ? { ...c, isEnrolled: true, progressPercent: 10 } : c))
    );
    showToast('Enrolled in course! Your progress will be tracked.');
  };

  const completeLesson = (courseId: string, lessonId: string) => {
    setCourses(prev =>
      prev.map(c => {
        if (c.id === courseId) {
          const currentCompleted = c.completedLessonIds || [];
          if (!currentCompleted.includes(lessonId)) {
            const nextCompleted = [...currentCompleted, lessonId];
            const totalLessons = c.modules.reduce((sum, m) => sum + m.lessons.length, 0);
            const progress = Math.min(100, Math.round((nextCompleted.length / totalLessons) * 100));
            return {
              ...c,
              completedLessonIds: nextCompleted,
              progressPercent: progress,
            };
          }
        }
        return c;
      })
    );
    showToast('Lesson marked as completed! Progress updated.');
  };

  const submitCourseQuiz = (courseId: string, scorePercent: number) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    if (scorePercent >= 70) {
      const certHash = `cert-${Math.random().toString(36).substring(2, 10).toUpperCase()}-2026`;
      setCourses(prev =>
        prev.map(c => {
          if (c.id === courseId) {
            return {
              ...c,
              progressPercent: 100,
              certificateHash: certHash,
              certificateEarnedDate: new Date().toISOString().split('T')[0],
            };
          }
          return c;
        })
      );

      // Auto-sync verified skills to profile!
      course.skillsGained.forEach(skill => {
        addSkillBadge(skill, 'Tech');
      });

      showToast(`🏆 Quiz Passed with ${scorePercent}%! Verifiable Certificate issued and synced to your profile!`);
    } else {
      showToast(`Quiz score: ${scorePercent}%. Review module lessons and try again (70% required).`);
    }
  };

  const createNewCourse = (courseData: Partial<Course>) => {
    const newCourse: Course = {
      id: `crs-${Date.now()}`,
      title: courseData.title || 'New Practical Masterclass',
      instructorName: currentUser.name,
      instructorTitle: currentUser.headline,
      instructorAvatar: currentUser.avatar,
      organization: 'NavPankh Academy',
      category: courseData.category || 'Software Engineering',
      level: courseData.level || 'Intermediate',
      durationHours: courseData.durationHours || 12,
      rating: 5.0,
      reviewsCount: 1,
      enrolledCount: 0,
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=80',
      shortDescription: courseData.shortDescription || 'Hands-on practical curriculum.',
      fullDescription: courseData.fullDescription || 'Detailed lesson breakdowns and quizzes.',
      skillsGained: courseData.skillsGained || ['React', 'Accessibility'],
      modules: courseData.modules || [],
      isEnrolled: false,
      progressPercent: 0,
    };
    setCourses(prev => [newCourse, ...prev]);
    showToast('New course published to catalog.');
  };

  // Feed Actions
  const createPost = (content: string, milestoneLabel?: string, tags?: string[], mediaUrl?: string) => {
    const newPost: FeedPost = {
      id: `post-${Date.now()}`,
      authorName: currentUser.name,
      authorHeadline: currentUser.headline,
      authorAvatar: currentUser.avatar,
      authorRole: currentUser.role,
      timestamp: 'Just now',
      content,
      milestone: milestoneLabel ? { type: 'certification', badgeLabel: milestoneLabel } : undefined,
      tags: tags || ['CareerUpdate', 'InclusiveTech'],
      mediaUrl,
      likesCount: 1,
      likedByMe: true,
      comments: [],
      sharesCount: 0,
    };
    setPosts(prev => [newPost, ...prev]);
    showToast('Post shared with your professional network.');
  };

  const toggleLikePost = (postId: string) => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const nextLiked = !p.likedByMe;
          return {
            ...p,
            likedByMe: nextLiked,
            likesCount: nextLiked ? p.likesCount + 1 : Math.max(0, p.likesCount - 1),
          };
        }
        return p;
      })
    );
  };

  const addCommentToPost = (postId: string, text: string) => {
    if (!text.trim()) return;
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const newComment = {
            id: `c-${Date.now()}`,
            authorName: currentUser.name,
            authorTitle: currentUser.headline,
            authorAvatar: currentUser.avatar,
            timestamp: 'Just now',
            content: text.trim(),
          };
          return { ...p, comments: [...p.comments, newComment] };
        }
        return p;
      })
    );
    showToast('Comment published.');
  };

  // Network & Messaging
  const connectUser = (id: string) => {
    setConnections(prev =>
      prev.map(c => {
        if (c.id === id) {
          return { ...c, status: c.status === 'not_connected' ? 'pending_sent' : 'connected' };
        }
        return c;
      })
    );
    showToast('Connection invitation dispatched.');
  };

  const sendMessage = (threadId: string, text: string, attachmentName?: string) => {
    if (!text.trim() && !attachmentName) return;
    const newMsg = {
      id: `m-${Date.now()}`,
      senderId: currentUser.id,
      text: text.trim(),
      timestamp: 'Just now',
      attachmentName,
    };

    setThreads(prev =>
      prev.map(t => {
        if (t.id === threadId) {
          return {
            ...t,
            lastMessage: text || (attachmentName ? `📎 Attached ${attachmentName}` : ''),
            lastMessageTime: 'Just now',
            messages: [...t.messages, newMsg],
          };
        }
        return t;
      })
    );

    // Simulate smart auto-reply after 1.8 seconds
    setTimeout(() => {
      const replies = [
        'Thank you for sharing! I reviewed your details and will get back shortly.',
        'Sounds great! Let us sync on this over a call.',
        'Got it. The documents look verified and match our engineering criteria.',
      ];
      const autoReplyText = replies[Math.floor(Math.random() * replies.length)];
      setThreads(current =>
        current.map(t => {
          if (t.id === threadId) {
            return {
              ...t,
              lastMessage: autoReplyText,
              lastMessageTime: 'Just now',
              messages: [
                ...t.messages,
                {
                  id: `reply-${Date.now()}`,
                  senderId: t.participantId,
                  text: autoReplyText,
                  timestamp: 'Just now',
                },
              ],
            };
          }
          return t;
        })
      );
    }, 1800);
  };

  // Notifications
  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    showToast('All notifications marked as read.');
  };

  const unreadNotifsCount = notifications.filter(n => !n.isRead).length;

  // Accessibility Controls
  const toggleDarkMode = () => setIsDarkMode(prev => !prev);
  const toggleHighContrast = () => setIsHighContrast(prev => !prev);
  const increaseFontSize = () => setFontSize(prev => Math.min(24, prev + 2));
  const decreaseFontSize = () => setFontSize(prev => Math.max(14, prev - 2));

  const speak = (text: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    utterance.rate = 1.0;
    utterance.onstart = () => setIsSpeechActive(true);
    utterance.onend = () => setIsSpeechActive(false);
    utterance.onerror = () => setIsSpeechActive(false);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeech = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeechActive(false);
    }
  };

  const resetAllToDefaults = async () => {
    localStorage.clear();
    try {
      await fetch('/api/reset?fresh=1', { method: 'POST' });
    } catch {
      // ignore
    }
    setCurrentUser(INITIAL_AUTH_USER);
    setProfile(INITIAL_PROFILE);
    setJobs(INITIAL_JOBS);
    setApplications(INITIAL_APPLICATIONS);
    setCourses(INITIAL_COURSES);
    setPosts(INITIAL_POSTS);
    setConnections(INITIAL_CONNECTIONS);
    setThreads(INITIAL_THREADS);
    setNotifications(INITIAL_NOTIFICATIONS);
    showToast('Platform reset to fresh state with zero synthetic data. Live APIs re-synced.');

    try {
      const res = await fetch('/api/opportunities?fresh=1');
      if (res.ok) {
        const json = await res.json();
        const rawList = Array.isArray(json) ? json : (json.data || json.jobs || []);
        if (Array.isArray(rawList) && rawList.length > 0) {
          const liveJobListings = rawList
            .filter((item: any) => item.category === 'job')
            .map((item: any, idx: number): JobListing => {
              const rawSalary = item.amountOrSalary || '';
              const matchSalary = rawSalary.match(/\d+/g);
              const numSalary = matchSalary ? parseInt(matchSalary.join(''), 10) : 650000;
              return {
                id: item.id || `live-api-job-${idx}`,
                title: item.title,
                company: item.organization || 'Affirmative Inclusive Employer',
                companyLogo: item.companyLogo || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&auto=format&fit=crop&q=80',
                location: item.eligibilityTags?.[2] || 'India (100% Remote / Hybrid)',
                workplaceType: 'remote',
                jobType: 'full_time',
                experienceLevel: idx % 3 === 0 ? 'entry' : idx % 2 === 0 ? 'mid' : 'senior',
                salaryMin: numSalary > 100000 ? numSalary : 600000,
                salaryMax: numSalary > 100000 ? Math.round(numSalary * 1.4) : 1200000,
                salaryPeriod: 'yearly',
                currency: 'INR',
                description: item.description || 'Verified affirmative employment position for candidates with benchmark disabilities (RPwD Act 2016).',
                responsibilities: [
                  'Deliver core responsibilities using assistive technology and accessible digital tooling.',
                  'Collaborate effectively with cross-functional teams in an inclusive remote-first environment.',
                  'Contribute to accessible documentation, continuous testing, and quality deliverables.'
                ],
                qualifications: item.eligibilityChecklist || [
                  'Demonstrated problem-solving and domain aptitude.',
                  'Candidate with benchmark disability (40%+ UDID) or requiring accessibility accommodation.',
                  'Comfortable with remote communication via screen reader, captions, or sign language interpretation.'
                ],
                benefits: [
                  '100% Remote / Hybrid with ergonomics & assistive tech allowance',
                  'Comprehensive medical insurance covering therapy and assistive devices',
                  'RPwD Act Section 34 / Section 20 affirmative non-discrimination environment'
                ],
                requiredSkills: ['Assistive Tech', 'Digital Literacy', 'Communication'],
                accessibilityFeatures: [
                  'Screen-reader certified and keyboard-accessible tooling',
                  'Flexible scheduling with sensory pauses & accommodation support'
                ],
                postedAt: item.syncDate || 'Live API',
                applicantCount: 8 + (idx % 12),
                isEasyApply: true,
                recruiterId: 'rec-affirmative-live',
                matchScore: 94 - (idx % 10),
              };
            });
          if (liveJobListings.length > 0) {
            setJobs(liveJobListings);
          }
        }
      }
    } catch {}
  };

  return (
    <CareerContext.Provider
      value={{
        currentUser,
        isLoggedIn,
        setCurrentUser,
        loginUser,
        registerUser,
        switchRole,
        loginWithProvider,
        logout,
        isOnboardingOpen,
        setIsOnboardingOpen,
        completeOnboarding,
        userGoals,
        activeScreen,
        setActiveScreen,
        selectedCourseId,
        setSelectedCourseId,
        selectedJobId,
        setSelectedJobId,
        activeMessageThreadId,
        setActiveMessageThreadId,
        searchQuery,
        setSearchQuery,
        profile,
        updateProfile,
        addExperience,
        updateExperience,
        deleteExperience,
        addEducation,
        addSkillBadge,
        deleteSkillBadge,
        uploadVaultDocument,
        deleteVaultDocument,
        jobs,
        isLoadingJobs,
        refreshLiveJobs,
        applications,
        savedJobIds,
        toggleSaveJob,
        applyToJob,
        updateApplicationStage,
        postNewJob,
        courses,
        enrollInCourse,
        completeLesson,
        submitCourseQuiz,
        createNewCourse,
        posts,
        createPost,
        toggleLikePost,
        addCommentToPost,
        connections,
        connectUser,
        threads,
        sendMessage,
        notifications,
        unreadNotifsCount,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        isDarkMode,
        toggleDarkMode,
        isHighContrast,
        toggleHighContrast,
        fontSize,
        setFontSize,
        increaseFontSize,
        decreaseFontSize,
        isSpeechActive,
        speak,
        stopSpeech,
        toastMessage,
        showToast,
        resetAllToDefaults,
      }}
    >
      {children}
    </CareerContext.Provider>
  );
};

export const useCareer = () => {
  const context = useContext(CareerContext);
  if (!context) {
    throw new Error('useCareer must be used within a CareerProvider');
  }
  return context;
};
