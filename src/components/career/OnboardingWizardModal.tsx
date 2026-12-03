import React, { useState } from 'react';
import { useCareer } from '../../context/CareerContext';
import { UserGoals, WorkplaceType } from '../../types/career';
import {
  Sparkles,
  Briefcase,
  GraduationCap,
  Users,
  Building2,
  CheckCircle2,
  Eye,
  Sliders,
  ArrowRight,
  ArrowLeft,
  X,
} from 'lucide-react';

interface OnboardingWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OnboardingWizardModal: React.FC<OnboardingWizardModalProps> = ({ isOpen, onClose }) => {
  const { completeOnboarding, userGoals } = useCareer();
  const [step, setStep] = useState(1);

  // Form State
  const [primaryGoal, setPrimaryGoal] = useState<UserGoals['primaryGoal']>(
    userGoals?.primaryGoal || 'job_hunting'
  );
  const [skillLevel, setSkillLevel] = useState<UserGoals['skillLevel']>(
    userGoals?.skillLevel || 'intermediate'
  );
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>(
    userGoals?.targetIndustries || []
  );
  const [workplacePrefs, setWorkplacePrefs] = useState<WorkplaceType[]>(
    userGoals?.preferredWorkplace || ['remote']
  );
  const [salaryMin, setSalaryMin] = useState<number>(userGoals?.targetSalaryMin || 500000);
  const [accessibilityNeeds, setAccessibilityNeeds] = useState<string[]>(
    userGoals?.accessibilityNeeds || []
  );

  if (!isOpen) return null;

  const toggleIndustry = (ind: string) => {
    setSelectedIndustries(prev =>
      prev.includes(ind) ? prev.filter(i => i !== ind) : [...prev, ind]
    );
  };

  const toggleWorkplace = (wp: WorkplaceType) => {
    setWorkplacePrefs(prev =>
      prev.includes(wp) ? prev.filter(w => w !== wp) : [...prev, wp]
    );
  };

  const toggleA11y = (item: string) => {
    setAccessibilityNeeds(prev =>
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  const handleFinish = () => {
    completeOnboarding({
      primaryGoal,
      skillLevel,
      targetIndustries: selectedIndustries,
      preferredWorkplace: workplacePrefs,
      targetSalaryMin: salaryMin,
      accessibilityNeeds,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 overflow-y-auto">
      <div className="w-full max-w-xl bg-[var(--surface)] border border-[var(--line)] rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 animate-in zoom-in-95">
        
        {/* Progress Bar Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--brand)]">
              Personalized Career Setup · Step {step} of 4
            </span>
            <h2 className="text-lg font-bold text-[var(--ink)]">
              {step === 1 && 'What is your primary career goal?'}
              {step === 2 && 'What is your current experience level?'}
              {step === 3 && 'Target industries & workplace preference'}
              {step === 4 && 'Accessibility & learning accommodations'}
            </h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-[var(--muted)] hover:bg-[var(--bg)]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator dots */}
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4].map(s => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-all ${
                s <= step ? 'bg-[var(--brand)]' : 'bg-[var(--line)]'
              }`}
            />
          ))}
        </div>

        {/* Step 1: Goals */}
        {step === 1 && (
          <div className="space-y-3">
            {[
              { id: 'job_hunting', label: 'Job Hunting & Career Transition', desc: 'Discover high-paying inclusive roles, Easy Apply, and track interviews', icon: Briefcase },
              { id: 'upskilling', label: 'Upskilling & Certifications', desc: 'Master WCAG accessibility, Cloud, and AI with verifiable certificates', icon: GraduationCap },
              { id: 'networking', label: 'Professional Networking & Mentorship', desc: 'Connect with peers, mentors, and diversity champions', icon: Users },
              { id: 'hiring', label: 'Hiring & Recruiting Diverse Talent', desc: 'Post jobs, review qualified applicant pipelines, and schedule rounds', icon: Building2 },
            ].map(item => {
              const Icon = item.icon;
              const isSelected = primaryGoal === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPrimaryGoal(item.id as any)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3.5 ${
                    isSelected
                      ? 'border-[var(--brand)] bg-[var(--soft)] ring-2 ring-[var(--brand)]/20'
                      : 'border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--bg)]'
                  }`}
                >
                  <div className={`p-2.5 rounded-xl ${isSelected ? 'bg-[var(--brand)] text-white' : 'bg-[var(--bg)] text-[var(--brand)]'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[var(--ink)]">{item.label}</h4>
                    <p className="text-[11px] text-[var(--muted)] mt-0.5">{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Step 2: Experience & Skills */}
        {step === 2 && (
          <div className="space-y-4">
            <label className="text-xs font-bold text-[var(--ink)]">Select Seniority Level:</label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'beginner', label: 'Beginner (0-2 yrs)' },
                { id: 'intermediate', label: 'Mid-Level (3-5 yrs)' },
                { id: 'advanced', label: 'Senior / Lead (6+ yrs)' },
              ].map(lvl => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setSkillLevel(lvl.id as any)}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all text-center ${
                    skillLevel === lvl.id
                      ? 'border-[var(--brand)] bg-[var(--soft)] text-[var(--brand)] ring-2 ring-[var(--brand)]/20'
                      : 'border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-[var(--line)] space-y-2">
              <label className="text-xs font-bold text-[var(--ink)]">Focus Competencies:</label>
              <div className="flex flex-wrap gap-2">
                {[
                  'React 19 & Next.js',
                  'WCAG 2.2 AAA Accessibility',
                  'Cloud Architecture (AWS / GCP)',
                  'TypeScript & Node.js',
                  'Inclusive UI/UX Systems',
                  'Data Science & AI',
                ].map(sk => (
                  <span
                    key={sk}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--soft)] text-[var(--brand)] border border-[var(--brand)]/20"
                  >
                    ✓ {sk}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Industries & Workplaces */}
        {step === 3 && (
          <div className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-[var(--ink)]">Preferred Workplace Setup:</label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {(['remote', 'hybrid', 'on_site'] as WorkplaceType[]).map(wp => {
                  const isChecked = workplacePrefs.includes(wp);
                  return (
                    <button
                      key={wp}
                      type="button"
                      onClick={() => toggleWorkplace(wp)}
                      className={`p-2.5 rounded-xl border font-bold capitalize transition-all ${
                        isChecked
                          ? 'border-[var(--brand)] bg-[var(--soft)] text-[var(--brand)]'
                          : 'border-[var(--line)] bg-[var(--bg)] text-[var(--muted)]'
                      }`}
                    >
                      {isChecked ? '✓ ' : ''}{wp.replace('_', ' ')}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-[var(--line)]">
              <label className="font-bold text-[var(--ink)]">Target Industry Domains:</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  'Software & Cloud Technology',
                  'Accessibility Engineering',
                  'Financial Tech & Banking',
                  'Healthcare & Life Sciences',
                  'Inclusive Hospitality',
                  'Government & Civic Tech',
                ].map(ind => {
                  const isSelected = selectedIndustries.includes(ind);
                  return (
                    <button
                      key={ind}
                      type="button"
                      onClick={() => toggleIndustry(ind)}
                      className={`p-2 rounded-xl text-left border text-[11px] font-semibold transition-all ${
                        isSelected
                          ? 'border-[var(--brand)] bg-[var(--soft)] text-[var(--brand)]'
                          : 'border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]'
                      }`}
                    >
                      {isSelected ? '✓ ' : ''}{ind}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-[var(--line)]">
              <div className="flex justify-between font-bold text-[var(--ink)] mb-1">
                <span>Minimum Target Annual CTC:</span>
                <span className="text-[var(--ok)]">₹{(salaryMin / 100000).toFixed(0)} Lakh / year</span>
              </div>
              <input
                type="range"
                min={500000}
                max={6000000}
                step={250000}
                value={salaryMin}
                onChange={e => setSalaryMin(Number(e.target.value))}
                className="w-full accent-[var(--brand)]"
              />
            </div>
          </div>
        )}

        {/* Step 4: Accessibility Accommodations */}
        {step === 4 && (
          <div className="space-y-3 text-xs">
            <p className="text-[var(--muted)]">
              Select any assistive technology optimizations so NavPankh Pro configures your screen reader, keyboard focus, and contrast defaults automatically:
            </p>

            <div className="space-y-2">
              {[
                'Screen Reader Optimization (NVDA, JAWS, VoiceOver)',
                'High Contrast Dark Mode (WCAG AAA)',
                'Keyboard Focus Indicators (3px Gold Ring)',
                'Closed Captions & Transcripts on Masterclasses',
                'Sensory-Friendly Reduced Animations',
              ].map(opt => {
                const isSelected = accessibilityNeeds.includes(opt);
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggleA11y(opt)}
                    className={`w-full text-left p-3 rounded-xl border flex items-center justify-between font-semibold transition-all ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                        : 'border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]'
                    }`}
                  >
                    <span>{opt}</span>
                    <span className="text-xs">{isSelected ? '✓ Active' : '+ Enable'}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer Navigation */}
        <div className="flex items-center justify-between pt-3 border-t border-[var(--line)]">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(prev => prev - 1)}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--bg)] border border-[var(--line)] text-[var(--ink)] hover:bg-[var(--soft)] flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep(prev => prev + 1)}
              className="px-5 py-2 rounded-xl text-xs font-bold bg-[var(--brand)] text-white hover:opacity-90 flex items-center gap-1.5 shadow-sm"
            >
              Next Step <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="px-6 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:opacity-90 flex items-center gap-1.5 shadow-md shadow-emerald-600/20"
            >
              Complete Onboarding <CheckCircle2 className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
