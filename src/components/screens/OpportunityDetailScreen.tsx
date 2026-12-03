import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { HeaderNav } from '../HeaderNav';
import { BottomNav } from '../BottomNav';

interface ApplicationStep {
  id: string;
  stepNumber: number;
  title: string;
  category: string;
  description: string;
  tip?: string;
  actionUrl?: string;
  actionLabel?: string;
}

export function OpportunityDetailScreen() {
  const {
    opportunities,
    selectedOpportunityId,
    savedOpportunityIds,
    toggleSaveOpportunity,
    navigateTo,
    setSupportModalOpen,
    speakText,
    isSpeaking,
    stopSpeaking,
    setDocumentScannerOpen,
    openScholarshipApplication,
  } = useApp();

  const opp =
    opportunities.find(o => o.id === selectedOpportunityId) ||
    opportunities[0];

  const isSaved = opp ? savedOpportunityIds.includes(opp.id) : false;
  const isLearnOrScholarship =
    opp?.stream === 'learn' ||
    opp?.category === 'scholarship' ||
    opp?.category === 'grant' ||
    opp?.category === 'fellowship';

  // Checklist steps tailored to Indian PwD schemes vs Careers
  const steps: ApplicationStep[] = isLearnOrScholarship
    ? [
        {
          id: 'step-1-eligibility',
          stepNumber: 1,
          category: 'Eligibility Check',
          title: 'UDID & Academic Criteria Verification',
          description: 'Verify 40%+ disability on your UDID card, enrolled student status, and family income certificate (< ₹2,50,000).',
          tip: 'Ensure disability percentage and category in UDID match official guidelines.',
          actionUrl: 'https://swavlambancard.gov.in',
          actionLabel: 'Verify UDID on Swavlamban',
        },
        {
          id: 'step-2-documents',
          stepNumber: 2,
          category: 'Document Prep',
          title: 'Scan & Collate Mandatory Certificates',
          description: 'Prepare clear PDF/JPEG scans under 200KB of UDID card (both sides), college fee receipt, and latest marksheet.',
          tip: 'Scan documents with good contrast and legible official seals.',
        },
        {
          id: 'step-3-bank',
          stepNumber: 3,
          category: 'Banking / DBT',
          title: 'Aadhaar-Seeded Bank Passbook & DBT Check',
          description: 'Confirm your bank savings account is linked to Aadhaar via NPCI mapping to receive Direct Benefit Transfer without rejection.',
          tip: 'Scholarships cannot be disbursed to non-seeded or joint accounts.',
          actionUrl: 'https://resident.uidai.gov.in/bank-mapper',
          actionLabel: 'Check Bank Aadhaar Seeding',
        },
        {
          id: 'step-4-portal-submit',
          stepNumber: 4,
          category: 'Portal Submission',
          title: 'National Scholarship Portal (NSP) Online Application',
          description: 'Submit online form on scholarships.gov.in (or official ministry portal), upload scanned files, and record Application ID.',
          tip: 'Save your Application ID and password immediately upon registration.',
          actionUrl: opp?.officialUrl,
          actionLabel: 'Open Official Portal',
        },
        {
          id: 'step-5-nodal-verification',
          stepNumber: 5,
          category: 'Institute Verification',
          title: 'Institutional Nodal Officer (INO) Physical Verification',
          description: 'Hand over printed application copy & fee receipt to your college/university PwD nodal officer for final portal approval.',
          tip: 'Institutional verification must be completed at least 5 days prior to state cutoff.',
        },
      ]
    : [
        {
          id: 'step-1-resume',
          stepNumber: 1,
          category: 'Preparation',
          title: 'RPwD Affirmative Action CV Preparation',
          description: 'Highlight assistive technology proficiency (e.g., NVDA, JAWS, ZoomText) and Section 34 4% quota eligibility.',
          tip: 'Include your UDID registration number on the header of your CV.',
        },
        {
          id: 'step-2-medical-certificate',
          stepNumber: 2,
          category: 'Documentation',
          title: 'UDID / Medical Board Certificate Readiness',
          description: 'Keep CMO/Medical Board issued disability certificate ready for affirmative recruitment document check.',
          tip: 'Ensure certificate is valid and certified by competent medical authority.',
          actionUrl: 'https://swavlambancard.gov.in',
          actionLabel: 'Swavlamban Portal',
        },
        {
          id: 'step-3-application-form',
          stepNumber: 3,
          category: 'Submission',
          title: 'Submit Online DEI Career Application',
          description: 'Complete employer application form, attach portfolio or certifications, and submit before vacancy closing.',
          tip: 'Double check contact details and accommodation preferences.',
          actionUrl: opp?.officialUrl,
          actionLabel: 'Apply on Company Portal',
        },
        {
          id: 'step-4-accommodation',
          stepNumber: 4,
          category: 'Accommodation',
          title: 'Confirm Reasonable Workplace Accommodation',
          description: 'Specify interview and workstation requirements (e.g. screen reader compatible IDE, ramp access, or remote setup).',
          tip: 'Employers with DEI mandate provide assistive equipment upon request.',
        },
        {
          id: 'step-5-joining-formalities',
          stepNumber: 5,
          category: 'Onboarding',
          title: 'Background Verification & Final Joining',
          description: 'Complete pre-employment medical review, submit Aadhaar/PAN, and review accessible onboarding pack.',
          tip: 'Request any specialized hardware during the pre-joining briefing.',
        },
      ];

  const storageKey = opp ? `navpankh_tracker_${opp.id}` : 'navpankh_tracker_default';
  const memoKey = opp ? `navpankh_app_id_${opp.id}` : 'navpankh_app_id_default';

  const [completedStepIds, setCompletedStepIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const [applicationIdMemo, setApplicationIdMemo] = useState<string>(() => {
    try {
      return localStorage.getItem(memoKey) || '';
    } catch {
      return '';
    }
  });

  const [activeTab, setActiveTab] = useState<'tracker' | 'benefits' | 'eligibility' | 'documents'>('tracker');
  const [isSavedMemoToast, setIsSavedMemoToast] = useState(false);

  if (!opp) {
    return (
      <div className="flex flex-col relative w-full bg-[#f3f2ef] dark:bg-[#1d2226] min-h-screen text-[#191919] dark:text-[#f3f2ef]">
        <HeaderNav title="Opportunity Details" showBack={true} onBack={() => navigateTo('home')} />
        <div className="pt-24 text-center p-8">
          <p className="text-sm font-bold">No opportunity selected.</p>
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="mt-3 px-4 py-2 bg-[#0a66c2] text-white rounded-lg text-xs font-bold"
          >
            Back to Feed
          </button>
        </div>
      </div>
    );
  }

  const toggleStep = (stepId: string) => {
    setCompletedStepIds(prev => {
      const next = prev.includes(stepId) ? prev.filter(id => id !== stepId) : [...prev, stepId];
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleSaveMemo = (val: string) => {
    setApplicationIdMemo(val);
    try {
      localStorage.setItem(memoKey, val);
    } catch {}
    setIsSavedMemoToast(true);
    setTimeout(() => setIsSavedMemoToast(false), 2000);
  };

  const totalSteps = steps.length;
  const completedCount = completedStepIds.filter(id => steps.some(s => s.id === id)).length;
  const progressPercentage = Math.round((completedCount / totalSteps) * 100);

  const handleReadDetails = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      speakText(`${opp.title}. ${opp.organization}. Remuneration or Aid: ${opp.amountOrSalary}. Deadline: ${opp.deadline}. ${opp.description}`);
    }
  };

  return (
    <div className="flex flex-col relative w-full bg-[#f3f2ef] dark:bg-[#1d2226] min-h-screen text-[#191919] dark:text-[#f3f2ef] transition-colors">
      <HeaderNav
        title={opp.categoryLabel || 'Opportunity Details'}
        showBack={true}
        onBack={() => navigateTo('home')}
      />

      {/* 2-Column Responsive Layout */}
      <div className="w-full max-w-6xl mx-auto px-2.5 sm:px-4 pt-16 pb-28 flex flex-col lg:flex-row justify-center gap-5">
        
        {/* Main Content Area */}
        <main className="flex-1 max-w-3xl flex flex-col gap-3">
          
          {/* 1. Header Card */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 sm:p-5 shadow-xs flex flex-col gap-3">
            
            {/* Top Gazette & Back Breadcrumb Strip */}
            <div className="flex items-center justify-between pb-2 border-b border-[#e0dfdc]/60 dark:border-[#383b40]/60 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigateTo('home')}
                  className="flex items-center gap-1 text-xs font-bold text-[#0a66c2] hover:underline"
                >
                  <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                  <span>Back to Feed</span>
                </button>
                <span className="text-[#666666] dark:text-[#a0a0a0]">•</span>
                <span className="text-[11px] font-bold text-[#057642] flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">verified</span>
                  <span>Gazette Verified</span>
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReadDetails}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#666666] dark:text-[#a0a0a0] hover:bg-[#edf3f8] dark:hover:bg-[#1d2226]"
                  title="Read aloud"
                >
                  <span className="material-symbols-outlined text-[18px]">volume_up</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleSaveOpportunity(opp.id)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#666666] dark:text-[#a0a0a0] hover:bg-[#edf3f8] dark:hover:bg-[#1d2226]"
                  title={isSaved ? 'Remove from Saved' : 'Save'}
                >
                  <span
                    className={`material-symbols-outlined text-[18px] ${isSaved ? 'text-[#0a66c2]' : ''}`}
                    style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}
                  >
                    bookmark
                  </span>
                </button>
              </div>
            </div>

            {/* Title & Ministry */}
            <div>
              <div className="flex items-center gap-1.5 mb-1.5 flex-wrap">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#0a66c2]/10 text-[#0a66c2] dark:text-[#70b5f9]">
                  {opp.categoryLabel || opp.category}
                </span>
                <span className="text-xs text-[#dc2626] font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">schedule</span>
                  <span>{opp.deadline}</span>
                </span>
              </div>

              <h1 className="text-base sm:text-xl font-bold text-[#191919] dark:text-white leading-snug">
                {opp.title}
              </h1>
              <p className="text-xs text-[#666666] dark:text-[#a0a0a0] font-medium mt-1">
                {opp.organization} • {opp.verifiedSource}
              </p>
            </div>

            {/* Structured 3 Key Metrics Bar */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="p-2.5 rounded-lg bg-[#edf3f8]/70 dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] flex flex-col justify-center">
                <span className="text-[10px] font-bold text-[#666666] dark:text-[#a0a0a0] uppercase tracking-wider flex items-center gap-1">
                  <span className="material-symbols-outlined text-[13px] text-[#0a66c2]">payments</span>
                  <span>Amount / Pay</span>
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#0a66c2] dark:text-[#70b5f9] mt-0.5 truncate">
                  {opp.amountOrSalary}
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-[#edf3f8]/70 dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] flex flex-col justify-center">
                <span className="text-[10px] font-bold text-[#666666] dark:text-[#a0a0a0] uppercase tracking-wider flex items-center gap-1">
                  <span className="material-symbols-outlined text-[13px] text-[#d97706]">event</span>
                  <span>Deadline</span>
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#191919] dark:text-white mt-0.5 truncate">
                  {opp.deadline}
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-[#edf3f8]/70 dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] flex flex-col justify-center">
                <span className="text-[10px] font-bold text-[#666666] dark:text-[#a0a0a0] uppercase tracking-wider flex items-center gap-1">
                  <span className="material-symbols-outlined text-[13px] text-[#057642]">verified_user</span>
                  <span>Safeguard</span>
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#057642] dark:text-[#34d399] mt-0.5 truncate">
                  {isLearnOrScholarship ? 'Direct DBT Transfer' : 'Reasonable Accommodation'}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-[#4d4d4d] dark:text-[#cccccc] leading-relaxed pt-1">
              {opp.description}
            </p>

            {/* Eligibility Badges */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {opp.eligibilityTags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#f3f2ef] dark:bg-[#1d2226] text-[#555555] dark:text-[#a0a0a0] border border-[#e0dfdc] dark:border-[#383b40]"
                >
                  {tag}
                </span>
              ))}
            </div>

          </div>

          {/* 2. Navigation Tabs (Tracker, Benefits, Eligibility, Documents) */}
          <div className="flex items-center gap-1 bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-1.5 shadow-xs overflow-x-auto scrollbar-none">
            <button
              type="button"
              onClick={() => setActiveTab('tracker')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 ${
                activeTab === 'tracker'
                  ? 'bg-[#0a66c2] text-white shadow-xs'
                  : 'text-[#666666] dark:text-[#a0a0a0] hover:bg-[#edf3f8] dark:hover:bg-[#1d2226]'
              }`}
            >
              Milestone Tracker ({completedCount}/{totalSteps})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('benefits')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 ${
                activeTab === 'benefits'
                  ? 'bg-[#0a66c2] text-white shadow-xs'
                  : 'text-[#666666] dark:text-[#a0a0a0] hover:bg-[#edf3f8] dark:hover:bg-[#1d2226]'
              }`}
            >
              Benefits & Aid
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('eligibility')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 ${
                activeTab === 'eligibility'
                  ? 'bg-[#0a66c2] text-white shadow-xs'
                  : 'text-[#666666] dark:text-[#a0a0a0] hover:bg-[#edf3f8] dark:hover:bg-[#1d2226]'
              }`}
            >
              Eligibility Criteria
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('documents')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 ${
                activeTab === 'documents'
                  ? 'bg-[#0a66c2] text-white shadow-xs'
                  : 'text-[#666666] dark:text-[#a0a0a0] hover:bg-[#edf3f8] dark:hover:bg-[#1d2226]'
              }`}
            >
              Required Documents
            </button>
          </div>

          {/* TAB 1: Milestone Application Tracker */}
          {activeTab === 'tracker' && (
            <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 shadow-xs flex flex-col gap-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#e0dfdc]/60 dark:border-[#383b40]/60">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0a66c2] dark:text-[#70b5f9]">
                    Step-by-Step Application Readiness
                  </h3>
                  <span className="text-xs text-[#666666] dark:text-[#a0a0a0]">
                    Click each step as you complete it to monitor your submission readiness.
                  </span>
                </div>
                <span className="text-sm font-bold text-[#057642] font-mono">
                  {progressPercentage}% Completed
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-[#edf3f8] dark:bg-[#1d2226] h-2.5 rounded-full overflow-hidden border border-[#e0dfdc] dark:border-[#383b40]">
                <div
                  className="h-full bg-[#057642] rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>

              {/* Steps List */}
              <div className="flex flex-col gap-2 pt-1">
                {steps.map(step => {
                  const isDone = completedStepIds.includes(step.id);
                  return (
                    <div
                      key={step.id}
                      onClick={() => toggleStep(step.id)}
                      className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                        isDone
                          ? 'bg-[#f0fdf4] dark:bg-[#1b2f23] border-[#bbf7d0] dark:border-[#2a5e3f]'
                          : 'bg-[#fafaf9] dark:bg-[#1d2226] border-[#e0dfdc] dark:border-[#383b40] hover:border-[#0a66c2]/50'
                      }`}
                    >
                      <button
                        type="button"
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 border ${
                          isDone
                            ? 'bg-[#057642] text-white border-[#057642]'
                            : 'bg-white dark:bg-[#242526] text-[#666666] border-[#e0dfdc] dark:border-[#383b40]'
                        }`}
                      >
                        {isDone ? '✓' : step.stepNumber}
                      </button>

                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#191919] dark:text-white">
                            {step.title}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            isDone ? 'bg-[#dcfce7] text-[#057642]' : 'bg-[#edf3f8] dark:bg-[#283038] text-[#666666] dark:text-[#a0a0a0]'
                          }`}>
                            {isDone ? 'Completed' : 'Pending'}
                          </span>
                        </div>
                        <p className="text-xs text-[#555555] dark:text-[#cccccc] mt-1 leading-relaxed">
                          {step.description}
                        </p>
                        {step.actionUrl && (
                          <a
                            href={step.actionUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={e => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0a66c2] hover:underline mt-1.5"
                          >
                            <span>{step.actionLabel || 'Open Link'}</span>
                            <span className="material-symbols-outlined text-[12px]">arrow_outward</span>
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: Benefits Breakdown */}
          {activeTab === 'benefits' && (
            <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 shadow-xs flex flex-col gap-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0a66c2] dark:text-[#70b5f9]">
                Financial Benefits & Provisions
              </h3>
              <p className="text-xs sm:text-sm text-[#4d4d4d] dark:text-[#cccccc] leading-relaxed">
                {opp.detailedBenefits?.overview || opp.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                <div className="p-3 rounded-lg bg-[#edf3f8]/70 dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40]">
                  <span className="text-[10px] font-bold uppercase text-[#666666] dark:text-[#a0a0a0] block">Hosteler Stipend</span>
                  <span className="text-xs sm:text-sm font-bold text-[#057642] mt-0.5 block">
                    {opp.detailedBenefits?.hostelersAllowance || '₹4,000 / month'}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-[#edf3f8]/70 dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40]">
                  <span className="text-[10px] font-bold uppercase text-[#666666] dark:text-[#a0a0a0] block">Day Scholar Stipend</span>
                  <span className="text-xs sm:text-sm font-bold text-[#057642] mt-0.5 block">
                    {opp.detailedBenefits?.dayScholarsAllowance || '₹2,500 / month'}
                  </span>
                </div>
              </div>

              {opp.detailedBenefits?.bookGrant && (
                <div className="p-3 rounded-lg bg-[#edf3f8]/70 dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-xs">
                  <strong className="text-[#191919] dark:text-white">Assistive Equipment & Book Grant: </strong>
                  <span className="text-[#555555] dark:text-[#cccccc]">{opp.detailedBenefits.bookGrant}</span>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Eligibility Criteria */}
          {activeTab === 'eligibility' && (
            <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 shadow-xs flex flex-col gap-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#057642] dark:text-[#34d399]">
                Eligibility Verification Checklist
              </h3>
              <ul className="space-y-2 text-xs text-[#333333] dark:text-[#cccccc]">
                {(
                  opp.eligibilityChecklist || [
                    'Holding valid UDID card or CMO disability certificate with 40% or more benchmark disability.',
                    'Studying in a recognized post-matriculation, undergraduate, postgraduate, or technical course.',
                    'Annual family income from all sources not exceeding ₹2,50,000 certified by a Revenue Authority.',
                  ]
                ).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 p-2 rounded-lg bg-[#fafaf9] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40]">
                    <span className="material-symbols-outlined text-[16px] text-[#057642] shrink-0 mt-0.5">check_circle</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* TAB 4: Required Documents */}
          {activeTab === 'documents' && (
            <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 shadow-xs flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0a66c2] dark:text-[#70b5f9]">
                    Mandatory Documents for Upload
                  </h3>
                  <span className="text-[11px] text-[#666666] dark:text-[#a0a0a0]">
                    Keep clear scans under 200KB ready before portal submission.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDocumentScannerOpen(true)}
                  className="px-3 py-1.5 rounded-lg bg-[#0a66c2] text-white text-xs font-bold hover:bg-[#004182] flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[14px]">photo_camera</span>
                  <span>Scan Now</span>
                </button>
              </div>

              <div className="flex flex-col gap-2 pt-1">
                {(
                  opp.documentsRequired || [
                    { name: 'Disability Certificate / UDID Card', type: 'PDF / JPEG', isMandatory: true },
                    { name: 'Income Certificate from Tehsildar', type: 'PDF / JPEG', isMandatory: true },
                    { name: 'Fee Receipt / College Bonafide Letter', type: 'PDF / JPEG', isMandatory: true },
                    { name: 'Aadhaar-Seeded Bank Passbook', type: 'Active Account', isMandatory: true },
                  ]
                ).map((doc, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-[#fafaf9] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#0a66c2] text-[18px]">description</span>
                      <div>
                        <span className="text-xs font-bold text-[#191919] dark:text-white block">{doc.name}</span>
                        <span className="text-[10px] text-[#666666] dark:text-[#a0a0a0]">{doc.type}</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-[#057642] bg-[#f0fdf4] border border-[#bbf7d0] px-2 py-0.5 rounded-full">
                      Mandatory
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>

        {/* Right Rail Sidebar (Actions, Application ID Memo, Saathi Assistance) */}
        <aside className="w-full lg:w-80 shrink-0 flex flex-col gap-3">
          
          {/* Official Portal Action Card */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 shadow-xs flex flex-col gap-2.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#666666] dark:text-[#a0a0a0]">
              Official Action
            </span>
            <a
              href={opp.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-lg bg-[#0a66c2] hover:bg-[#004182] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
            >
              <span>Apply on Official Portal</span>
              <span className="material-symbols-outlined text-[15px]">arrow_outward</span>
            </a>

            {isLearnOrScholarship && (
              <button
                type="button"
                onClick={() => openScholarshipApplication(opp)}
                className="w-full py-2 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] text-[#0a66c2] dark:text-[#70b5f9] text-xs font-bold hover:bg-[#0a66c2]/10 transition-colors flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[15px]">edit_document</span>
                <span>Pre-Fill with Saved UDID</span>
              </button>
            )}
          </div>

          {/* Application ID Memo Card (Persisted to LocalStorage) */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 shadow-xs flex flex-col gap-2">
            <span className="text-xs font-bold text-[#191919] dark:text-white flex items-center gap-1">
              <span className="material-symbols-outlined text-[#0a66c2] text-[18px]">pin</span>
              <span>Application ID Memo</span>
            </span>
            <p className="text-[11px] text-[#666666] dark:text-[#a0a0a0]">
              Save your portal application number here so you never lose it for tracking.
            </p>
            <div className="flex items-center gap-1.5 mt-1">
              <input
                type="text"
                value={applicationIdMemo}
                onChange={e => handleSaveMemo(e.target.value)}
                placeholder="e.g. NSP-2025-998811"
                className="flex-1 bg-[#edf3f8] dark:bg-[#1d2226] text-xs px-3 py-1.5 rounded-lg border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#0a66c2] font-mono"
              />
              {isSavedMemoToast && (
                <span className="text-[10px] text-[#057642] font-bold">Saved!</span>
              )}
            </div>
          </div>

          {/* Volunteer Assistance Card */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 shadow-xs flex flex-col gap-2">
            <span className="text-xs font-bold text-[#191919] dark:text-white flex items-center gap-1">
              <span className="material-symbols-outlined text-[#057642] text-[18px]">support_agent</span>
              <span>Need Verification Help?</span>
            </span>
            <p className="text-[11px] text-[#666666] dark:text-[#a0a0a0] leading-relaxed">
              NavPankh Saathi volunteers can assist you with your college nodal desk verification or help clarify RPwD reservation rules.
            </p>
            <button
              type="button"
              onClick={() => setSupportModalOpen(true)}
              className="w-full mt-1 py-1.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] text-[#057642] text-xs font-bold hover:bg-[#057642]/10 transition-colors"
            >
              Request Free Saathi Audio Support
            </button>
          </div>

        </aside>

      </div>

      <BottomNav />
    </div>
  );
}
