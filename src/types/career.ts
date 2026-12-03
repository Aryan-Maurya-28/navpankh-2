export type UserRole = 'candidate' | 'recruiter' | 'instructor' | 'admin';

export type WorkplaceType = 'remote' | 'hybrid' | 'on_site';
export type JobType = 'full_time' | 'part_time' | 'contract' | 'internship';
export type ExperienceLevel = 'entry' | 'mid' | 'senior' | 'lead';
export type ApplicationStage = 'applied' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  headline: string;
  authProvider: 'email' | 'google' | 'github' | 'biometric' | 'phone_otp';
  twoFactorEnabled: boolean;
  onboardingCompleted: boolean;
}

export interface UserGoals {
  primaryGoal: 'job_hunting' | 'upskilling' | 'networking' | 'hiring';
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
  targetIndustries: string[];
  preferredWorkplace: WorkplaceType[];
  targetSalaryMin: number;
  accessibilityNeeds: string[];
}

export interface WorkExperience {
  id: string;
  title: string;
  company: string;
  location: string;
  workplaceType: WorkplaceType;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startYear: number;
  endYear: number;
  gpaOrGrade?: string;
}

export interface SkillBadge {
  id: string;
  name: string;
  category: 'Tech' | 'Design' | 'Data' | 'Management' | 'Accessibility';
  proficiency: number; // 1 to 5
  isVerified: boolean;
  verificationSource?: string;
  endorsementsCount: number;
}

export interface VaultDocument {
  id: string;
  name: string;
  type: 'resume' | 'certificate' | 'udid_card' | 'recommendation';
  fileSize: string;
  uploadedAt: string;
  isEncrypted: boolean;
  ocrExtractedText?: string;
  parsedSkills?: string[];
  verificationHash?: string;
}

export interface CandidateProfile {
  id: string;
  name: string;
  headline: string;
  bio: string;
  location: string;
  avatar: string;
  banner: string;
  portfolioUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  openToWork: boolean;
  visibility: 'public' | 'connections' | 'private';
  experiences: WorkExperience[];
  education: Education[];
  skills: SkillBadge[];
  vaultDocuments: VaultDocument[];
  savedJobIds: string[];
  savedCourseIds: string[];
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  workplaceType: WorkplaceType;
  jobType: JobType;
  experienceLevel: ExperienceLevel;
  salaryMin: number;
  salaryMax: number;
  salaryPeriod: 'yearly' | 'monthly';
  currency: string;
  description: string;
  responsibilities: string[];
  qualifications: string[];
  benefits: string[];
  requiredSkills: string[];
  accessibilityFeatures: string[];
  postedAt: string;
  applicantCount: number;
  isEasyApply: boolean;
  recruiterId: string;
  matchScore?: number; // Calculated dynamically based on profile skills
  officialUrl?: string;
  sourceLabel?: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  companyLogo: string;
  candidateId: string;
  candidateName: string;
  candidateEmail: string;
  stage: ApplicationStage;
  appliedDate: string;
  interviewDate?: string;
  interviewMeetLink?: string;
  screeningScore: number;
  coverNote?: string;
  resumeName: string;
  timeline: { stage: ApplicationStage; date: string; note: string }[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CourseLesson {
  id: string;
  title: string;
  durationMinutes: number;
  type: 'video' | 'reading' | 'quiz' | 'assignment';
  videoUrl?: string;
  summary: string;
  quiz?: QuizQuestion[];
  assignmentPrompt?: string;
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: CourseLesson[];
}

export interface Course {
  id: string;
  title: string;
  instructorName: string;
  instructorTitle: string;
  instructorAvatar: string;
  organization: string;
  sourcePlatform?: 'Skill India Digital' | 'YouTube Courses' | 'DEPwD Academy';
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  durationHours: number;
  rating: number;
  reviewsCount: number;
  enrolledCount: number;
  thumbnail: string;
  shortDescription: string;
  fullDescription: string;
  skillsGained: string[];
  modules: CourseModule[];
  isEnrolled?: boolean;
  progressPercent?: number;
  completedLessonIds?: string[];
  certificateHash?: string;
  certificateEarnedDate?: string;
  youtubeVideoId?: string;
  externalPortalUrl?: string;
  isGovtCertified?: boolean;
}

export interface PostComment {
  id: string;
  authorName: string;
  authorTitle: string;
  authorAvatar: string;
  timestamp: string;
  content: string;
}

export interface FeedPost {
  id: string;
  authorName: string;
  authorHeadline: string;
  authorAvatar: string;
  authorRole: UserRole;
  timestamp: string;
  content: string;
  milestone?: {
    type: 'new_job' | 'certification' | 'promotion' | 'award';
    badgeLabel: string;
  };
  tags: string[];
  mediaUrl?: string;
  likesCount: number;
  likedByMe: boolean;
  comments: PostComment[];
  sharesCount: number;
}

export interface NetworkConnection {
  id: string;
  name: string;
  headline: string;
  avatar: string;
  company: string;
  mutualConnections: number;
  status: 'connected' | 'pending_sent' | 'pending_received' | 'not_connected';
  isMentor?: boolean;
  mentorDomain?: string;
}

export interface DirectMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  attachmentName?: string;
}

export interface MessageThread {
  id: string;
  participantId: string;
  participantName: string;
  participantTitle?: string;
  participantHeadline?: string;
  participantAvatar: string;
  online: boolean;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: DirectMessage[];
}

export interface MockInterviewQuestion {
  id: string;
  category: 'Technical' | 'Behavioral (STAR)' | 'System Design' | 'Accessibility';
  question: string;
  suggestedPoints: string[];
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  timeAgo: string;
  category: 'jobs' | 'courses' | 'network' | 'system';
  isRead: boolean;
  actionUrl?: string;
}
