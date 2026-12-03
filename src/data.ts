export interface FactTile {
  label: string;
  value: string;
}

export interface PostItem {
  id: string;
  sourceName: string;
  sourceType: string;
  tag: 'Scholarship' | 'Remote job' | 'Central scheme';
  category: 'all' | 'jobs' | 'schemes' | 'scholarships';
  title: string;
  facts: [FactTile, FactTile, FactTile];
  description: string;
  officialUrl: string;
  requiredDocuments: string[];
}

export interface NewsItem {
  id: string;
  headline: string;
  source: string;
  date: string;
  url?: string;
}

export interface RightSectionItem {
  section: string;
  title: string;
  description: string;
  act: string;
}

export const INITIAL_POSTS: PostItem[] = [
  {
    id: 'post-1-scholarship',
    sourceName: 'Department of Empowerment of Persons with Disabilities',
    sourceType: 'Govt Ministry',
    tag: 'Scholarship',
    category: 'scholarships',
    title: 'Post-Matric Scholarship for Students with Disabilities',
    facts: [
      { label: 'Benefit', value: '₹4,000 / month + fees' },
      { label: 'Deadline', value: '31 October 2026' },
      { label: 'Payment', value: 'Direct Aadhaar DBT' },
    ],
    description:
      'Provides full non-refundable tuition fee reimbursement and a monthly maintenance stipend for undergraduate and postgraduate studies across recognized Indian colleges. Open to students with 40% or more benchmark disability.',
    officialUrl: 'https://scholarships.gov.in',
    requiredDocuments: [
      'UDID card or disability certificate (40%+)',
      'Income certificate from Tehsildar (under ₹2.5 Lakh)',
      'Current academic year bonafide fee receipt',
      'Aadhaar-seeded active bank passbook',
    ],
  },
  {
    id: 'post-2-customer-support',
    sourceName: 'InclusiveTech India',
    sourceType: 'Affirmative Employer',
    tag: 'Remote job',
    category: 'jobs',
    title: 'Customer Support Specialist (100% Work from Home)',
    facts: [
      { label: 'Pay', value: '₹35,000 - ₹45,000 / mo' },
      { label: 'Deadline', value: '15 December 2026' },
      { label: 'Equipment', value: 'Screen reader laptop provided' },
    ],
    description:
      'Handle inbound customer support via email and chat. Employer provides company-issued laptop with pre-configured NVDA/JAWS screen readers, flexible scheduling, and ergonomic allowances under Section 20 reasonable accommodation.',
    officialUrl: 'https://remotive.com',
    requiredDocuments: [
      'Updated resume / curriculum vitae',
      'UDID registration number for affirmative action quota',
      'Proof of 12th standard or graduate degree completion',
    ],
  },
  {
    id: 'post-3-adip-scheme',
    sourceName: 'ALIMCO & Ministry of Social Justice',
    sourceType: 'Public Sector Enterprise',
    tag: 'Central scheme',
    category: 'schemes',
    title: 'ADIP Scheme — Free Motorized Wheelchairs & Assistive Tech',
    facts: [
      { label: 'Benefit', value: '100% free aids up to ₹50,000' },
      { label: 'Distribution', value: 'District camp on 25 Nov' },
      { label: 'Safeguard', value: 'Free lifetime repair & fitment' },
    ],
    description:
      'Assistance to Disabled Persons for Purchase/Fitting of Aids and Appliances. Distributes motorized tri-cycles, smart electronic canes, digital hearing aids, daisy book readers, and prosthetic limbs free of cost to eligible citizens.',
    officialUrl: 'https://alimco.in',
    requiredDocuments: [
      'Unique Disability ID (UDID) card',
      'Monthly income verification under ₹22,500',
      'Proof of residence (Aadhaar or Voter ID card)',
    ],
  },
  {
    id: 'post-4-data-entry',
    sourceName: 'Vividhata Foundation',
    sourceType: 'Section 34 Inclusive Partner',
    tag: 'Remote job',
    category: 'jobs',
    title: 'Data Entry & Digital Operations Associate (Remote)',
    facts: [
      { label: 'Stipend', value: '₹28,000 / month' },
      { label: 'Deadline', value: 'Rolling admissions' },
      { label: 'Shift', value: 'Flexible 6-hour daily shift' },
    ],
    description:
      'Review digital documents, perform data cataloging, and verify government application records. Full keyboard-only shortcuts supported, tailored for candidates with locomotor or hearing disabilities.',
    officialUrl: 'https://www.skillindiadigital.gov.in',
    requiredDocuments: [
      'Updated resume',
      '10th or 12th passing marksheet',
      'Disability certificate or UDID copy',
    ],
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'news-1',
    headline: 'Government expands UDID integration with DigiLocker and IRCTC 75% rail e-passes',
    source: 'PIB Delhi',
    date: '20 Nov 2026',
    url: 'https://pib.gov.in',
  },
  {
    id: 'news-2',
    headline: 'Supreme Court directs mandatory web accessibility audits for all national portals',
    source: 'The Hindu',
    date: '18 Nov 2026',
    url: 'https://thehindu.com',
  },
  {
    id: 'news-3',
    headline: 'New affirmative skill and assistive tech centers inaugurated across 12 districts',
    source: 'MoSJE Gazette',
    date: '15 Nov 2026',
    url: 'https://disabilityaffairs.gov.in',
  },
];

export const RPWD_RIGHTS: RightSectionItem[] = [
  {
    section: 'Section 34',
    title: '4% Mandatory Employment Quota',
    description: 'Every government establishment must reserve not less than 4% of total vacancies for persons with benchmark disabilities across Central and State services.',
    act: 'RPwD Act 2016',
  },
  {
    section: 'Section 20',
    title: 'Reasonable Accommodation at Work',
    description: 'No establishment shall discriminate against any person with disability in matters relating to employment. Employers must provide necessary assistive tech and workstation modifications.',
    act: 'RPwD Act 2016',
  },
];

export const HELPLINE_LINKS = [
  {
    name: '14456 National Grievance Helpline',
    detail: 'DEPwD Toll-Free Support (9:30 AM - 6:00 PM)',
    href: 'tel:14456',
    iconName: 'phone',
  },
  {
    name: 'Swavlamban UDID Portal',
    detail: 'Apply, track and download your digital UDID card',
    href: 'https://swavlambancard.gov.in',
    iconName: 'external',
  },
  {
    name: 'National Scholarship Portal',
    detail: 'Central scholarships & DBT fee reimbursement',
    href: 'https://scholarships.gov.in',
    iconName: 'external',
  },
];
