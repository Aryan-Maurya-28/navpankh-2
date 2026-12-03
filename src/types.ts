export type ScreenType =
  | 'welcome'
  | 'onboarding'
  | 'home'
  | 'discover'
  | 'opportunity-detail'
  | 'community'
  | 'post-detail'
  | 'profile';

export type BottomTabType = 'home' | 'discover' | 'community' | 'profile';

export type TextScale = 'sm' | 'base' | 'lg' | 'xl';

export type OpportunityCategory = 'scholarship' | 'job' | 'grant' | 'fellowship';

export type OpportunityStream = 'learn' | 'earn';

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  stream: OpportunityStream;
  category: OpportunityCategory;
  categoryLabel: string;
  verifiedSource: string;
  syncDate: string;
  gazetteOrder?: string;
  officialUrl: string;
  amountOrSalary: string;
  deadline: string;
  daysRemaining?: number;
  eligibilityTags: string[];
  description: string;
  detailedBenefits?: {
    overview: string;
    hostelersAllowance?: string;
    dayScholarsAllowance?: string;
    bookGrant?: string;
  };
  eligibilityChecklist?: string[];
  documentsRequired?: {
    name: string;
    type: string;
    isMandatory: boolean;
  }[];
}

export interface CommunityReply {
  id: string;
  authorName: string;
  authorRole: string;
  authorBadge?: string;
  authorAvatar: string;
  timeAgo: string;
  content: string;
  helpfulCount: number;
  isHelpfulByMe?: boolean;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorRole: string;
  authorCategory: string;
  authorAvatar: string;
  timeAgo: string;
  topicTag: string;
  title: string;
  snippet: string;
  fullBody?: string;
  previewCard?: {
    icon: string;
    title: string;
    subtitle: string;
  };
  codeSnippet?: {
    icon: string;
    title: string;
    instruction: string;
  };
  eventBadge?: {
    month: string;
    date: string;
    title: string;
    details: string;
  };
  repliesCount: number;
  helpfulCount: number;
  isSaved?: boolean;
  isHelpfulByMe?: boolean;
  replies: CommunityReply[];
}

export interface UserExperience {
  id: string;
  title: string;
  company: string;
  employmentType?: string;
  startDate?: string;
  endDate?: string;
  isCurrent?: boolean;
  location?: string;
  description?: string;
}

export interface UserEducation {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startYear?: string;
  endYear?: string;
  grade?: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  headline?: string;
  location?: string;
  udidNumber?: string;
  disabilityCategory?: string[];
  phone?: string;
  role?: string;
  createdAt?: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  headline?: string;
  location?: string;
  udidNumber?: string;
  disabilityCategory?: string[];
}

export interface UserProfile {
  name: string;
  headline?: string;
  bio?: string;
  pronouns?: string;
  location: string;
  disabilityCategory: string[];
  educationLevel: string;
  goals: ('learn' | 'earn' | 'connect')[];
  udidStatus: string;
  udidMaskedNumber: string;
  railwayCardNumber?: string;
  openToWork?: boolean;
  targetRole?: string;
  skills?: string[];
  accommodations?: string[];
  experiences?: UserExperience[];
  educations?: UserEducation[];
}

export type ReadingRulerColor = 'yellow' | 'mint' | 'cyan' | 'amber' | 'neutral';
export type ReadingRulerHeight = 32 | 48 | 64 | 80;

export interface AccessibilitySettings {
  textScale: TextScale;
  highContrast: boolean;
  darkMode: boolean;
  screenReaderPriority: boolean;
  audioSummaries: boolean;
  language: 'English' | 'हिन्दी' | 'தமிழ்' | 'বাংলা';
  readingRuler: boolean;
  readingRulerHeight: ReadingRulerHeight;
  readingRulerColor: ReadingRulerColor;
  readingRulerDimBackdrop: boolean;
}

export interface ExtractedDocumentFields {
  applicantName?: string;
  dateOfBirth?: string;
  gender?: string;
  udidNumber?: string;
  aadhaarNumber?: string;
  disabilityType?: string;
  disabilityPercentage?: string;
  issuingAuthority?: string;
  issuingState?: string;
  annualIncome?: string;
  institutionName?: string;
  courseDegree?: string;
  marksPercentage?: string;
  bankAccountNumber?: string;
  ifscCode?: string;
  address?: string;
}

export interface ScannedDocumentResult {
  documentType: string;
  confidence: number;
  rawExtractedText: string;
  extractedFields: ExtractedDocumentFields;
  summary: string;
  source: string;
  capturedImageUrl?: string;
  timestamp: number;
}

export interface ScholarshipApplicationFormData {
  scholarshipTitle: string;
  scholarshipId?: string;
  applicantName: string;
  dateOfBirth: string;
  gender: string;
  email: string;
  phone: string;
  aadhaarNumber: string;
  udidNumber: string;
  disabilityType: string;
  disabilityPercentage: string;
  issuingAuthority: string;
  annualIncome: string;
  institutionName: string;
  courseDegree: string;
  marksPercentage: string;
  bankAccountNumber: string;
  ifscCode: string;
  address: string;
  attachedDocScan?: string;
  docScanConfidence?: number;
  autoFilledFields: string[];
}

