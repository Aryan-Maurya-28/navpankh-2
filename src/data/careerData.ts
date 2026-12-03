import {
  AuthUser,
  CandidateProfile,
  JobListing,
  JobApplication,
  Course,
  FeedPost,
  NetworkConnection,
  MessageThread,
  AppNotification,
  MockInterviewQuestion,
} from '../types/career';

export const INITIAL_AUTH_USER: AuthUser = {
  id: '',
  name: '',
  email: '',
  role: 'candidate',
  avatar: '',
  headline: '',
  authProvider: 'email',
  twoFactorEnabled: false,
  onboardingCompleted: false,
};

export const INITIAL_PROFILE: CandidateProfile = {
  id: '',
  name: '',
  headline: '',
  bio: '',
  location: '',
  avatar: '',
  banner: '',
  portfolioUrl: '',
  githubUrl: '',
  linkedinUrl: '',
  openToWork: true,
  visibility: 'public',
  experiences: [],
  education: [],
  skills: [],
  vaultDocuments: [],
  savedJobIds: [],
  savedCourseIds: [],
};

export const INITIAL_JOBS: JobListing[] = [];

export const INITIAL_APPLICATIONS: JobApplication[] = [];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'crs-sidh-01',
    title: 'Skill India Digital: Accessible Digital Literacy & Assistive Computing for Divyangjan',
    instructorName: 'Prof. Sunita Sharma',
    instructorTitle: 'Master Trainer · Sector Skill Council for Persons with Disabilities (SCPwD)',
    instructorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80',
    organization: 'Skill India Digital Hub • National Skill Development Corporation (NSDC)',
    sourcePlatform: 'Skill India Digital',
    category: 'Skill India Digital',
    level: 'Beginner',
    durationHours: 16.0,
    rating: 4.96,
    reviewsCount: 3820,
    enrolledCount: 14500,
    thumbnail: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=500&auto=format&fit=crop&q=80',
    shortDescription: 'Government-certified digital skills curriculum covering screen-reading software (NVDA), speech recognition, and accessible office computing.',
    fullDescription: 'Official Skill India Digital Hub masterclass specifically formulated for persons with visual, hearing, or locomotor benchmark disabilities. Learn NVDA keyboard navigation, accessible MS Word/Excel document creation, secure internet browsing, and digital payment operations via Aadhaar enabled tools.',
    skillsGained: ['NVDA Screen Reader', 'Assistive Computing', 'Accessible Office Tools', 'Digital India Literacy'],
    isEnrolled: false,
    progressPercent: 0,
    completedLessonIds: [],
    youtubeVideoId: 'aAh1PFsgcBY',
    externalPortalUrl: 'https://www.skillindiadigital.gov.in',
    isGovtCertified: true,
    modules: [
      {
        id: 'mod-sidh-1',
        title: 'Module 1: Foundations of Assistive Technology & NVDA Shortcuts',
        lessons: [
          {
            id: 'les-sidh-1',
            title: '1.1 YouTube Video: NVDA Screen Reader Complete Tutorial & Accessibility Testing',
            durationMinutes: 20,
            type: 'video',
            videoUrl: 'https://www.youtube-nocookie.com/embed/aAh1PFsgcBY',
            summary: 'Comprehensive video lecture walking through installation, voice speech synthesis, keyboard navigation, and web testing.',
          },
          {
            id: 'les-sidh-2',
            title: '1.2 Interactive Knowledge Quiz: Digital Accessibility Standards in India',
            durationMinutes: 15,
            type: 'quiz',
            summary: 'Assess your understanding of RPwD Act 2016 digital guidelines and screen reader commands.',
            quiz: [
              {
                id: 'q-sidh-1',
                question: 'Which key shortcut is universally used to toggle NVDA speech on Windows?',
                options: ['Insert + Q', 'Ctrl + Alt + N', 'Shift + Esc', 'Alt + F4'],
                correctIndex: 0,
                explanation: 'Insert + Q safely quits or restarts the NVDA screen reader, while Insert acts as the primary NVDA modifier key.',
              },
              {
                id: 'q-sidh-2',
                question: 'Under the RPwD Act 2016, which section guarantees accessible websites and electronic media for all citizens with disabilities?',
                options: ['Section 42 & Section 46', 'Section 5', 'Section 12', 'Section 2'],
                correctIndex: 0,
                explanation: 'Section 42 mandates electronic media accessibility, and Section 46 ensures time-bound barrier-free access in all digital portals.',
              },
            ],
          },
        ],
      },
      {
        id: 'mod-sidh-2',
        title: 'Module 2: Practical Office Automation & Accessible Data Handling',
        lessons: [
          {
            id: 'les-sidh-3',
            title: '2.1 Google Chrome Accessibility Walkthrough (A11ycasts)',
            durationMinutes: 25,
            type: 'video',
            videoUrl: 'https://www.youtube-nocookie.com/embed/cOmehxAU_4s',
            summary: 'Live hands-on walkthrough checking headings, color contrast, keyboard focus rings, and ARIA landmarks.',
          },
        ],
      },
    ],
  },
  {
    id: 'crs-isl-02',
    title: 'Certified Indian Sign Language (ISL) Level 1 for Divyangjan & Allies',
    instructorName: 'Pragya Gupta & ISLRTC Certified Mentors',
    instructorTitle: 'Certified Deaf Educator & ISL Master Trainer',
    instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    organization: 'Indian Sign Language Research and Training Centre (ISLRTC) • DEPwD',
    sourcePlatform: 'Skill India Digital',
    category: 'Indian Sign Language',
    level: 'Beginner',
    durationHours: 20.0,
    rating: 4.98,
    reviewsCount: 4200,
    enrolledCount: 18900,
    thumbnail: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&auto=format&fit=crop&q=80',
    shortDescription: 'Learn certified Indian Sign Language (ISL) vocabulary, alphabets, syntax, and workplace communication protocols with native Deaf instructors.',
    fullDescription: 'Developed by ISLRTC under the Ministry of Social Justice and Empowerment. Covers basic fingerspelling, conversational signs, emergency signals, workplace greetings, and professional interview interpretation in Indian Sign Language.',
    skillsGained: ['Indian Sign Language (ISL)', 'Visual Communication', 'Deaf Culture & Etiquette', 'Inclusive Workplace Dialogue'],
    isEnrolled: false,
    progressPercent: 0,
    youtubeVideoId: 'qcdivQfA41Y',
    externalPortalUrl: 'https://islrtc.nic.in',
    isGovtCertified: true,
    modules: [
      {
        id: 'mod-isl-1',
        title: 'Module 1: Alphabets, Numbers & Everyday Greetings in ISL',
        lessons: [
          {
            id: 'les-isl-1',
            title: '1.1 YouTube Video: Indian Sign Language 101 - Two-Handed Alphabet Fingerspelling (A to Z)',
            durationMinutes: 30,
            type: 'video',
            videoUrl: 'https://www.youtube-nocookie.com/embed/qcdivQfA41Y',
            summary: 'High-definition video lessons with native instructors demonstrating fingerspelling from A to Z and numbers 1 to 100.',
          },
        ],
      },
    ],
  },
  {
    id: 'crs-yt-a11y-03',
    title: 'YouTube Masterclass: Web Accessibility (WCAG 2.2 AAA) for Software Developers with Disabilities',
    instructorName: 'W3C Web Accessibility Initiative & Google Accessibility Pod',
    instructorTitle: 'Open Source Accessibility Educators',
    instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    organization: 'YouTube Education & W3C Web Accessibility Initiative',
    sourcePlatform: 'YouTube Courses',
    category: 'Accessible Tech',
    level: 'Intermediate',
    durationHours: 12.0,
    rating: 4.95,
    reviewsCount: 5600,
    enrolledCount: 22000,
    thumbnail: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=500&auto=format&fit=crop&q=80',
    shortDescription: 'Free, complete YouTube masterclass on building accessible applications, testing with NVDA and axe-core, and implementing ARIA landmarks.',
    fullDescription: 'Comprehensive video series hosted on YouTube Edu. Learn keyboard traps prevention, color contrast verification, semantic HTML, WAI-ARIA 1.2 design patterns, and automated accessibility CI/CD test automation.',
    skillsGained: ['WCAG 2.2 AAA', 'WAI-ARIA 1.2', 'NVDA / JAWS Testing', 'Accessible Frontend'],
    isEnrolled: false,
    progressPercent: 0,
    completedLessonIds: [],
    youtubeVideoId: '20SHvU2PKsM',
    externalPortalUrl: 'https://www.youtube.com/watch?v=20SHvU2PKsM',
    isGovtCertified: false,
    modules: [
      {
        id: 'mod-yt-1',
        title: 'Module 1: Building with WAI-ARIA & Accessible DOM Nodes',
        lessons: [
          {
            id: 'les-yt-1',
            title: '1.1 YouTube Video: Introduction to Web Accessibility and W3C Standards (WCAG 2.2)',
            durationMinutes: 45,
            type: 'video',
            videoUrl: 'https://www.youtube-nocookie.com/embed/20SHvU2PKsM',
            summary: 'Full length interactive video tutorial demonstrating live code refactoring for screen-reader parity.',
          },
        ],
      },
    ],
  },
  {
    id: 'crs-sidh-bpo-04',
    title: 'Skill India: Customer Relations & Digital Operations for Persons with Disabilities',
    instructorName: 'Dr. Alok Verma',
    instructorTitle: 'Director of Training · SCPwD',
    instructorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    organization: 'Skill India Digital Hub • SCPwD',
    sourcePlatform: 'Skill India Digital',
    category: 'Office & BPO',
    level: 'Beginner',
    durationHours: 14.0,
    rating: 4.89,
    reviewsCount: 1980,
    enrolledCount: 8900,
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=80',
    shortDescription: 'Job-linked curriculum preparing Divyangjan candidates for voice and non-voice BPO, email support, and CRM desk operations.',
    fullDescription: 'Accredited by National Council for Vocational Education and Training (NCVET). Learn CRM ticketing workflows, phone etiquette, speech-to-text live transcription software, and problem resolution with major Indian corporate affirmative recruiters.',
    skillsGained: ['CRM Software', 'Customer Support', 'Speech-to-Text Software', 'Professional Communication'],
    isEnrolled: false,
    progressPercent: 0,
    youtubeVideoId: 's7SNEgsPGmM',
    externalPortalUrl: 'https://www.skillindiadigital.gov.in',
    isGovtCertified: true,
    modules: [
      {
        id: 'mod-bpo-1',
        title: 'Module 1: Skill India Digital Platform & Job Operations',
        lessons: [
          {
            id: 'les-bpo-1',
            title: '1.1 YouTube Video: Skill India Digital 2.0 App & Course Operations Walkthrough',
            durationMinutes: 25,
            type: 'video',
            videoUrl: 'https://www.youtube-nocookie.com/embed/s7SNEgsPGmM',
            summary: 'Practical walkthrough of Skill India Digital Hub courses, certifications, and center navigation.',
          },
        ],
      },
    ],
  },
];

export const INITIAL_POSTS: FeedPost[] = [];

export const INITIAL_CONNECTIONS: NetworkConnection[] = [];

export const INITIAL_THREADS: MessageThread[] = [];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [];

export const MOCK_INTERVIEW_QUESTIONS: MockInterviewQuestion[] = [
  {
    id: 'mi-1',
    category: 'Technical',
    question: 'How do you design a high-performance combobox with virtualized list rendering while ensuring screen-reader announcements stay synchronized as the user arrows through options?',
    suggestedPoints: [
      'Use aria-activedescendant pointing to the active virtual option id to prevent focus-thrashing.',
      'Maintain aria-expanded="true/false" on the input role="combobox".',
      'Ensure listbox container has role="listbox" and each item has role="option" with aria-selected.',
      'Announce matching item counts via aria-live="polite" status region.',
    ],
  },
  {
    id: 'mi-2',
    category: 'Behavioral (STAR)',
    question: 'Tell me about a time when product and engineering deadlines were tight, and stakeholders suggested deprioritizing accessibility requirements. How did you handle it?',
    suggestedPoints: [
      'Situation: Enterprise client deadline with tight delivery timeline.',
      'Task: Defend inclusive design standards without jeopardizing release velocity.',
      'Action: Demonstrated automated axe-core regression checks, calculated legal/compliance risk, and prioritized core P0 user journeys first.',
      'Result: Released on time with 0 blocker a11y bugs and built reusable accessible tokens for future sprints.',
    ],
  },
  {
    id: 'mi-3',
    category: 'System Design',
    question: 'How would you architect a real-time collaborative document editor (like Google Docs) with offline synchronization and keyboard shortcut parity?',
    suggestedPoints: [
      'Operational Transformation (OT) or CRDTs (Conflict-free Replicated Data Types) for distributed concurrent edits.',
      'WebSocket connections with IndexedDB local cache for offline write resilience.',
      'Custom keybinding map avoiding OS and screen-reader shortcut collisions (e.g., avoiding NVDA/JAWS key conflicts).',
    ],
  },
];
