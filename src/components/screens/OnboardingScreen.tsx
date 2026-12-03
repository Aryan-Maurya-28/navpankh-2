import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AccessibilityBar } from '../AccessibilityBar';

export function OnboardingScreen() {
  const { profile, updateProfile, navigateTo } = useApp();

  const [fullName, setFullName] = useState(profile.name);
  const [location, setLocation] = useState(profile.location);
  const [selectedDisabilities, setSelectedDisabilities] = useState<string[]>(profile.disabilityCategory);
  const [education, setEducation] = useState(profile.educationLevel);
  const [goals, setGoals] = useState<('learn' | 'earn' | 'connect')[]>(profile.goals);
  const [isSaving, setIsSaving] = useState(false);

  const toggleDisability = (val: string) => {
    if (val === 'prefer_not_say') {
      setSelectedDisabilities(['prefer_not_say']);
      return;
    }
    const filtered = selectedDisabilities.filter(d => d !== 'prefer_not_say');
    if (filtered.includes(val)) {
      setSelectedDisabilities(filtered.filter(d => d !== val));
    } else {
      setSelectedDisabilities([...filtered, val]);
    }
  };

  const toggleGoal = (goal: 'learn' | 'earn' | 'connect') => {
    if (goals.includes(goal)) {
      setGoals(goals.filter(g => g !== goal));
    } else {
      setGoals([...goals, goal]);
    }
  };

  const handleContinue = () => {
    setIsSaving(true);
    updateProfile({
      name: fullName.trim() || 'Aarav Sharma',
      location,
      disabilityCategory: selectedDisabilities.length > 0 ? selectedDisabilities : ['locomotor'],
      educationLevel: education,
      goals,
    });

    setTimeout(() => {
      setIsSaving(false);
      navigateTo('home');
    }, 450);
  };

  return (
    <main className="flex flex-col relative w-full bg-[#f5faff] min-h-screen">
      <div className="flex flex-col w-full max-w-lg mx-auto">
        {/* Top Accessibility Bar */}
        <AccessibilityBar label="Assistive Tools" />

        {/* Header Progress & Title */}
        <header className="px-4 pt-4 pb-2 flex flex-col gap-2">
          {/* Brand & Step */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg aria-hidden="true" className="w-8 h-8 flex-shrink-0" fill="none" viewBox="0 0 100 100">
                <path d="M48 20 C56 32, 60 48, 42 62 C34 50, 36 30, 48 20 Z" fill="#89250A"></path>
                <path d="M58 28 C68 38, 72 54, 52 70 C48 54, 50 38, 58 28 Z" fill="#131D23"></path>
                <path d="M26 38 C42 46, 56 68, 50 82 C34 80, 24 60, 26 38 Z" fill="#005440"></path>
              </svg>
              <span className="text-xl font-bold text-[#005440] tracking-tight">NavPankh</span>
            </div>
            <span className="text-xs font-semibold text-[#3f4944] bg-[#e5eff9] px-3 py-1 rounded-full">
              Step 2 of 4
            </span>
          </div>

          {/* Progress Bar */}
          <div
            className="w-full flex flex-col gap-1.5 mt-1"
            role="progressbar"
            aria-label="Profile setup progress"
            aria-valuenow={50}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="flex items-center justify-between text-xs text-[#3f4944]">
              <span className="font-medium">Profile Setup</span>
              <span className="text-[#005440] font-bold">50% Completed</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#d9e4ed] overflow-hidden">
              <div className="h-full bg-[#005440] rounded-full w-1/2 transition-all duration-500 ease-out"></div>
            </div>
          </div>

          {/* Heading */}
          <div className="mt-2">
            <h1 className="text-2xl font-bold text-[#131d23]">Personalize Your Opportunities</h1>
            <p className="text-sm text-[#3f4944] mt-1 leading-relaxed">
              Tailoring scholarships, accessible career openings, and local mentor circles specifically for you.
            </p>
          </div>

          {/* Confidential Banner */}
          <div className="mt-1 flex items-start gap-3 p-3.5 rounded-xl bg-[#eaf5ff] shadow-sm border border-[#bec9c3]/30">
            <span className="material-symbols-outlined text-[#005440] text-[22px] flex-shrink-0 mt-0.5" aria-hidden="true">
              verified_user
            </span>
            <p className="text-xs text-[#3f4944] leading-relaxed">
              <strong className="text-[#131d23] font-semibold">100% Confidential & Optional.</strong> We ask solely to filter verified quotas, legal reservations, and accommodations you are legally entitled to.
            </p>
          </div>
        </header>

        {/* Multi-step Form Content */}
        <form className="px-4 flex flex-col gap-5 pb-24 pt-2" onSubmit={e => e.preventDefault()}>
          {/* Section 1: Name & Location */}
          <fieldset className="flex flex-col gap-3.5 p-4 rounded-xl bg-[#ffffff] shadow-sm border border-[#d9e4ed]/60">
            <legend className="text-base font-bold text-[#131d23] flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[#a0f3d4] text-[#002117] flex items-center justify-center text-xs font-bold" aria-hidden="true">
                1
              </span>
              <span>Your Name & Location</span>
            </legend>

            {/* Name Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-[#131d23]" htmlFor="full-name">
                Full Name
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3.5 text-[#6f7a74] text-[20px] pointer-events-none" aria-hidden="true">
                  person
                </span>
                <input
                  id="full-name"
                  type="text"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full min-h-[50px] pl-11 pr-4 bg-[#f5faff] rounded-lg text-sm font-medium text-[#131d23] border border-[#bec9c3]/50 focus:outline-none focus:ring-2 focus:ring-[#005440]"
                />
              </div>
            </div>

            {/* Location Select */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-[#131d23]" htmlFor="state-city-select">
                State & District / City
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3.5 text-[#6f7a74] text-[20px] pointer-events-none" aria-hidden="true">
                  location_on
                </span>
                <select
                  id="state-city-select"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  className="w-full min-h-[50px] pl-11 pr-10 bg-[#f5faff] rounded-lg text-sm font-medium text-[#131d23] border border-[#bec9c3]/50 appearance-none focus:outline-none focus:ring-2 focus:ring-[#005440] cursor-pointer"
                >
                  <option value="Maharashtra — Mumbai">Maharashtra — Mumbai</option>
                  <option value="Maharashtra — Pune">Maharashtra — Pune</option>
                  <option value="Delhi — New Delhi NCR">Delhi — New Delhi NCR</option>
                  <option value="Karnataka — Bengaluru">Karnataka — Bengaluru</option>
                  <option value="Tamil Nadu — Chennai">Tamil Nadu — Chennai</option>
                  <option value="West Bengal — Kolkata">West Bengal — Kolkata</option>
                  <option value="Telangana — Hyderabad">Telangana — Hyderabad</option>
                  <option value="Gujarat — Ahmedabad">Gujarat — Ahmedabad</option>
                  <option value="Other District / Rural Zone">Other District / Rural Zone</option>
                </select>
                <span className="material-symbols-outlined absolute right-3.5 text-[#6f7a74] pointer-events-none" aria-hidden="true">
                  expand_more
                </span>
              </div>
              <span className="text-xs text-[#3f4944] flex items-center gap-1 mt-0.5">
                <span className="material-symbols-outlined text-[15px] text-[#005440]" aria-hidden="true">near_me</span>
                <span>Unlocks localized assistive camp grants and district quotas</span>
              </span>
            </div>
          </fieldset>

          {/* Section 2: Disability Category */}
          <fieldset className="flex flex-col gap-2 p-4 rounded-xl bg-[#ffffff] shadow-sm border border-[#d9e4ed]/60">
            <legend className="text-base font-bold text-[#131d23] flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[#a0f3d4] text-[#002117] flex items-center justify-center text-xs font-bold" aria-hidden="true">
                2
              </span>
              <span>Disability Category <span className="text-xs text-[#3f4944] font-normal">(Optional)</span></span>
            </legend>
            <p className="text-xs text-[#3f4944] pl-9">
              Helps filter quota-specific scholarships, exam accommodations, & RPwD reservation roles.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-2" role="group" aria-label="Disability categories">
              {[
                { id: 'locomotor', label: 'Locomotor / Orthopedic', icon: 'accessible' },
                { id: 'visual', label: 'Visual Impairment', icon: 'visibility' },
                { id: 'hearing', label: 'Hearing & Speech', icon: 'hearing' },
                { id: 'neuro', label: 'Neurodivergent / Autism', icon: 'psychology' },
                { id: 'multiple', label: 'Multiple / Others', icon: 'diversity_3' },
                { id: 'prefer_not_say', label: 'Prefer not to say', icon: 'lock' },
              ].map(opt => {
                const checked = selectedDisabilities.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    aria-label={opt.label}
                    onClick={() => toggleDisability(opt.id)}
                    className={`flex items-center gap-3 p-3.5 min-h-[50px] rounded-xl text-left transition-all focus:outline-none focus:ring-2 focus:ring-[#005440] ${
                      checked
                        ? 'bg-[#005440] text-white shadow-sm'
                        : 'bg-[#e5eff9] text-[#131d23] hover:bg-[#dfe9f3]'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 transition-colors ${
                        checked ? 'bg-white text-[#005440]' : 'bg-[#d9e4ed] text-transparent'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">check</span>
                    </div>
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">{opt.icon}</span>
                    <span className="text-xs font-bold truncate">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Section 3: Highest Education Level */}
          <fieldset className="flex flex-col gap-2 p-4 rounded-xl bg-[#ffffff] shadow-sm border border-[#d9e4ed]/60">
            <legend className="text-base font-bold text-[#131d23] flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[#a0f3d4] text-[#002117] flex items-center justify-center text-xs font-bold" aria-hidden="true">
                3
              </span>
              <span>Highest Education Level</span>
            </legend>
            <p className="text-xs text-[#3f4944] pl-9">
              Select your current qualification or degree in progress.
            </p>

            <div className="flex flex-wrap gap-2 pt-1" role="radiogroup" aria-label="Highest Education Level">
              {[
                { id: '10th', label: '10th / Matric', icon: 'school' },
                { id: '12th', label: '12th / Intermediate', icon: 'school' },
                { id: 'diploma', label: 'Diploma / ITI', icon: 'handyman' },
                { id: 'undergraduate', label: 'Undergraduate', icon: 'local_library' },
                { id: 'postgraduate', label: 'Postgraduate', icon: 'workspace_premium' },
              ].map(edu => {
                const active = education === edu.id;
                return (
                  <button
                    key={edu.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    aria-label={edu.label}
                    onClick={() => setEducation(edu.id)}
                    className={`min-h-[46px] px-4 py-2 rounded-full flex items-center gap-2 text-xs font-bold shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#005440] ${
                      active
                        ? 'bg-[#005440] text-white'
                        : 'bg-[#e5eff9] text-[#131d23] hover:bg-[#dfe9f3]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">{edu.icon}</span>
                    <span>{edu.label}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Section 4: Goals / Intent Cards */}
          <fieldset className="flex flex-col gap-2 p-4 rounded-xl bg-[#ffffff] shadow-sm border border-[#d9e4ed]/60">
            <legend className="text-base font-bold text-[#131d23] flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[#a0f3d4] text-[#002117] flex items-center justify-center text-xs font-bold" aria-hidden="true">
                4
              </span>
              <span>What are you looking for right now?</span>
            </legend>
            <p className="text-xs text-[#3f4944] pl-9">
              Select one or more streams. You can change these anytime in your hub.
            </p>

            <div className="flex flex-col gap-3 mt-1" role="group" aria-label="Target opportunity streams">
              {/* Card A: Learn */}
              <button
                type="button"
                role="checkbox"
                aria-checked={goals.includes('learn')}
                aria-label="Learn: Scholarships and skills, 340+ active grants"
                onClick={() => toggleGoal('learn')}
                className={`relative flex items-start gap-3.5 p-4 rounded-xl text-left transition-all focus:outline-none focus:ring-2 focus:ring-[#005440] ${
                  goals.includes('learn')
                    ? 'bg-[#e7f3ef] shadow-md ring-2 ring-[#005440]'
                    : 'bg-[#e7f3ef]/50 hover:bg-[#e7f3ef]'
                }`}
              >
                <div
                  className={`w-6 h-6 mt-0.5 rounded-md flex items-center justify-center flex-shrink-0 transition-colors ${
                    goals.includes('learn') ? 'bg-[#005440] text-white' : 'bg-white text-transparent border border-[#005440]/30'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">check</span>
                </div>
                <div className="flex-1 flex flex-col gap-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#005440] text-white">
                      <span className="material-symbols-outlined text-[14px]" aria-hidden="true">auto_stories</span>
                      Learn
                    </span>
                    <span className="text-xs text-[#0a4d3c] font-bold">Scholarships & Skills</span>
                  </div>
                  <p className="text-xs text-[#131d23] leading-snug">
                    Fee waivers, accessible online courses, digital literacy bootcamps, and government educational stipend schemes.
                  </p>
                  <div className="flex items-center gap-1 font-bold text-xs text-[#005440] mt-0.5">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">verified</span>
                    <span>340+ Active Grants Available</span>
                  </div>
                </div>
              </button>

              {/* Card B: Earn */}
              <button
                type="button"
                role="checkbox"
                aria-checked={goals.includes('earn')}
                aria-label="Earn: Remote and reserved jobs, 4% RPwD quota postings"
                onClick={() => toggleGoal('earn')}
                className={`relative flex items-start gap-3.5 p-4 rounded-xl text-left transition-all focus:outline-none focus:ring-2 focus:ring-[#89250a] ${
                  goals.includes('earn')
                    ? 'bg-[#fdf1ee] shadow-md ring-2 ring-[#89250a]'
                    : 'bg-[#fdf1ee]/50 hover:bg-[#fdf1ee]'
                }`}
              >
                <div
                  className={`w-6 h-6 mt-0.5 rounded-md flex items-center justify-center flex-shrink-0 transition-colors ${
                    goals.includes('earn') ? 'bg-[#89250a] text-white' : 'bg-white text-transparent border border-[#89250a]/30'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">check</span>
                </div>
                <div className="flex-1 flex flex-col gap-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#aa3c20] text-white">
                      <span className="material-symbols-outlined text-[14px]" aria-hidden="true">work</span>
                      Earn
                    </span>
                    <span className="text-xs text-[#9a3b22] font-bold">Remote & Reserved Jobs</span>
                  </div>
                  <p className="text-xs text-[#131d23] leading-snug">
                    Work-from-home gigs, 4% RPwD reservation PSU postings, inclusive corporate hiring drives, & freelancing gigs.
                  </p>
                  <div className="flex items-center gap-1 font-bold text-xs text-[#89250a] mt-0.5">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">schedule</span>
                    <span>120 New Roles added this week</span>
                  </div>
                </div>
              </button>

              {/* Card C: Connect */}
              <button
                type="button"
                role="checkbox"
                aria-checked={goals.includes('connect')}
                aria-label="Connect: Peer circles and mentorship"
                onClick={() => toggleGoal('connect')}
                className={`relative flex items-start gap-3.5 p-4 rounded-xl text-left transition-all focus:outline-none focus:ring-2 focus:ring-[#472e62] ${
                  goals.includes('connect')
                    ? 'bg-[#f5f0f8] shadow-md ring-2 ring-[#472e62]'
                    : 'bg-[#f5f0f8]/50 hover:bg-[#f5f0f8]'
                }`}
              >
                <div
                  className={`w-6 h-6 mt-0.5 rounded-md flex items-center justify-center flex-shrink-0 transition-colors ${
                    goals.includes('connect') ? 'bg-[#472e62] text-white' : 'bg-white text-transparent border border-[#472e62]/30'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">check</span>
                </div>
                <div className="flex-1 flex flex-col gap-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#472e62] text-white">
                      <span className="material-symbols-outlined text-[14px]" aria-hidden="true">diversity_1</span>
                      Connect
                    </span>
                    <span className="text-xs text-[#472e62] font-bold">Peer Circles & Mentors</span>
                  </div>
                  <p className="text-xs text-[#131d23] leading-snug">
                    Ask questions anonymously, read workplace accessibility reviews, find exam scribes, and connect with verified mentors.
                  </p>
                  <div className="flex items-center gap-1 font-bold text-xs text-[#472e62] mt-0.5">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">forum</span>
                    <span>28 Circles Active</span>
                  </div>
                </div>
              </button>
            </div>
          </fieldset>

          {/* Sticky Bottom Floating Tray */}
          <div role="region" aria-label="Form actions" className="sticky bottom-3 z-30 flex items-center justify-between gap-3 p-3 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-[#d9e4ed]">
            <button
              type="button"
              aria-label="Skip personalization for now and go to home"
              onClick={() => navigateTo('home')}
              className="min-h-[48px] px-4 flex items-center justify-center text-xs font-bold text-[#44617c] hover:text-[#131d23] active:scale-95 transition-transform focus:outline-none focus:ring-2 focus:ring-[#005440] rounded-lg"
            >
              Skip for now
            </button>

            <button
              type="button"
              aria-label={isSaving ? "Saving profile preferences..." : "Save and continue to home"}
              onClick={handleContinue}
              disabled={isSaving}
              className="min-h-[50px] flex-1 max-w-[240px] px-6 rounded-full bg-[#005440] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md hover:bg-[#0f6e56] active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-[#005440]"
            >
              {isSaving ? (
                <>
                  <span className="material-symbols-outlined text-[20px] animate-spin" aria-hidden="true">progress_activity</span>
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <span>Continue to Home</span>
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_forward</span>
                </>
              )}
            </button>
          </div>

          <p className="text-center text-[11px] text-[#3f4944] pt-1">
            Protected under the Digital Personal Data Protection Act (DPDP) & RPwD Act 2016.
          </p>
        </form>
      </div>
    </main>
  );
}
