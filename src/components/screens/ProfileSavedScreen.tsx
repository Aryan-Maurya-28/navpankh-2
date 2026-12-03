import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { HeaderNav } from '../HeaderNav';
import { BottomNav } from '../BottomNav';
import { UserExperience, UserEducation } from '../../types';

export function ProfileSavedScreen() {
  const {
    profile,
    updateProfile,
    opportunities,
    communityPosts,
    savedOpportunityIds,
    savedPostIds,
    toggleSaveOpportunity,
    accessibility,
    magnifyText,
    minimizeText,
    toggleHighContrast,
    toggleDarkMode,
    toggleReadingRuler,
    setDocumentScannerOpen,
    activePincodeInfo,
    authUser,
    isAuthenticated,
    setAuthModalOpen,
    logout,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'profile' | 'vault' | 'saved'>('profile');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [modalActiveTab, setModalActiveTab] = useState<'basic' | 'career' | 'udid' | 'accommodations' | 'experience' | 'education'>('basic');

  // Form states for profile editing
  const [name, setName] = useState(profile.name || '');
  const [pronouns, setPronouns] = useState(profile.pronouns || '');
  const [headline, setHeadline] = useState(profile.headline || '');
  const [bio, setBio] = useState(profile.bio || '');
  const [location, setLocation] = useState(profile.location || '');
  const [udidNumber, setUdidNumber] = useState(profile.udidMaskedNumber || '');
  const [railwayCardNumber, setRailwayCardNumber] = useState(profile.railwayCardNumber || '');
  const [educationLevel, setEducationLevel] = useState(profile.educationLevel || '');
  const [disabilityCategory, setDisabilityCategory] = useState(profile.disabilityCategory.join(', '));
  const [openToWork, setOpenToWork] = useState(profile.openToWork ?? true);
  const [targetRole, setTargetRole] = useState(profile.targetRole || '');
  const [accommodations, setAccommodations] = useState((profile.accommodations || []).join(', '));
  const [skills, setSkills] = useState((profile.skills || []).join(', '));

  // Temporary Experience and Education form states for modal
  const [experiences, setExperiences] = useState<UserExperience[]>(profile.experiences || []);
  const [newExpTitle, setNewExpTitle] = useState('');
  const [newExpCompany, setNewExpCompany] = useState('');
  const [newExpDates, setNewExpDates] = useState('');
  const [newExpDesc, setNewExpDesc] = useState('');

  const [educations, setEducations] = useState<UserEducation[]>(profile.educations || []);
  const [newEduDegree, setNewEduDegree] = useState('');
  const [newEduInst, setNewEduInst] = useState('');
  const [newEduDates, setNewEduDates] = useState('');
  const [newEduGrade, setNewEduGrade] = useState('');

  const savedOpportunities = opportunities.filter(o => savedOpportunityIds.includes(o.id));
  const savedPosts = communityPosts.filter(p => savedPostIds.includes(p.id));

  // Profile strength calculation
  const strengthChecks = [
    Boolean(profile.name),
    Boolean(profile.headline),
    Boolean(profile.udidMaskedNumber),
    Boolean(profile.location),
    Boolean(profile.accommodations && profile.accommodations.length > 0),
  ];
  const strengthScore = Math.round((strengthChecks.filter(Boolean).length / strengthChecks.length) * 100);

  const handleOpenEdit = (tab: typeof modalActiveTab = 'basic') => {
    setName(profile.name || '');
    setPronouns(profile.pronouns || '');
    setHeadline(profile.headline || '');
    setBio(profile.bio || '');
    setLocation(profile.location || '');
    setUdidNumber(profile.udidMaskedNumber || '');
    setRailwayCardNumber(profile.railwayCardNumber || '');
    setEducationLevel(profile.educationLevel || '');
    setDisabilityCategory(profile.disabilityCategory.join(', '));
    setOpenToWork(profile.openToWork ?? true);
    setTargetRole(profile.targetRole || '');
    setAccommodations((profile.accommodations || []).join(', '));
    setSkills((profile.skills || []).join(', '));
    setExperiences(profile.experiences || []);
    setEducations(profile.educations || []);
    setModalActiveTab(tab);
    setIsEditModalOpen(true);
  };

  const handleAddExperience = () => {
    if (!newExpTitle.trim() || !newExpCompany.trim()) return;
    const newExp: UserExperience = {
      id: `exp-${Date.now()}`,
      title: newExpTitle.trim(),
      company: newExpCompany.trim(),
      startDate: newExpDates.trim(),
      description: newExpDesc.trim(),
    };
    setExperiences(prev => [...prev, newExp]);
    setNewExpTitle('');
    setNewExpCompany('');
    setNewExpDates('');
    setNewExpDesc('');
  };

  const handleRemoveExperience = (id: string) => {
    setExperiences(prev => prev.filter(e => e.id !== id));
  };

  const handleAddEducation = () => {
    if (!newEduDegree.trim() || !newEduInst.trim()) return;
    const newEdu: UserEducation = {
      id: `edu-${Date.now()}`,
      degree: newEduDegree.trim(),
      institution: newEduInst.trim(),
      startYear: newEduDates.trim(),
      grade: newEduGrade.trim(),
    };
    setEducations(prev => [...prev, newEdu]);
    setNewEduDegree('');
    setNewEduInst('');
    setNewEduDates('');
    setNewEduGrade('');
  };

  const handleRemoveEducation = (id: string) => {
    setEducations(prev => prev.filter(e => e.id !== id));
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: name.trim(),
      pronouns: pronouns.trim(),
      headline: headline.trim(),
      bio: bio.trim(),
      location: location.trim(),
      udidMaskedNumber: udidNumber.trim(),
      udidStatus: udidNumber.trim() ? 'UDID Verified' : 'Not Linked',
      railwayCardNumber: railwayCardNumber.trim(),
      educationLevel: educationLevel.trim(),
      disabilityCategory: disabilityCategory ? disabilityCategory.split(',').map(c => c.trim()).filter(Boolean) : [],
      openToWork,
      targetRole: targetRole.trim(),
      accommodations: accommodations ? accommodations.split(',').map(a => a.trim()).filter(Boolean) : [],
      skills: skills ? skills.split(',').map(s => s.trim()).filter(Boolean) : [],
      experiences,
      educations,
    });
    setIsEditModalOpen(false);
  };

  const handleShareProfile = async () => {
    const url = window.location.href;
    const shareText = `${profile.name || 'Citizen'} - Accessible Professional Profile on NavPankh`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'NavPankh Profile', text: shareText, url });
      } catch {}
    } else {
      try {
        await navigator.clipboard.writeText(url);
        alert('Profile link copied to clipboard!');
      } catch {}
    }
  };

  return (
    <div className="flex flex-col relative w-full bg-[#f3f2ef] dark:bg-[#1d2226] min-h-screen text-[#191919] dark:text-[#f3f2ef] transition-colors">
      <HeaderNav title="Professional Profile" />

      {/* 2-Column Responsive Desktop & Mobile LinkedIn Layout */}
      <div className="w-full max-w-6xl mx-auto px-2.5 sm:px-4 pt-16 pb-24 flex flex-col lg:flex-row justify-center gap-5">
        
        {/* Left / Main Profile Column */}
        <main className="flex-1 max-w-3xl flex flex-col gap-3">
          
          {/* 1. LinkedIn Profile Hero Card */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] shadow-xs overflow-hidden relative">
            
            {/* Cover Banner */}
            <div className="h-32 sm:h-44 w-full bg-gradient-to-r from-[#004182] via-[#0a66c2] to-[#0073b1] relative">
              <div className="absolute inset-0 bg-black/10 opacity-30" />
              <button
                type="button"
                onClick={() => handleOpenEdit('basic')}
                className="absolute top-3 right-3 px-3 py-1.5 bg-white/95 hover:bg-white text-[#191919] rounded-full text-xs font-bold shadow-sm flex items-center gap-1.5 transition-all"
                title="Edit Intro and Details"
              >
                <span className="material-symbols-outlined text-[16px]">edit</span>
                <span>Edit Profile</span>
              </button>
            </div>

            {/* Profile Intro Header */}
            <div className="px-4 sm:px-6 pb-5 pt-0 relative">
              <div className="flex justify-between items-end -mt-14 sm:-mt-18 mb-3">
                <div className="relative">
                  <div className="w-26 h-26 sm:w-32 sm:h-32 rounded-full bg-white dark:bg-[#242526] p-1 shadow-md">
                    <div className="w-full h-full rounded-full overflow-hidden bg-[#0a66c2]/10 flex items-center justify-center font-bold text-[#0a66c2] text-3xl border border-[#e0dfdc] dark:border-[#383b40]">
                      <img
                        src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(profile.name || 'Citizen')}`}
                        alt={profile.name || 'Citizen'}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  {profile.openToWork && (
                    <span className="absolute bottom-1 right-1 px-2 py-0.5 rounded-full bg-[#057642] text-white text-[10px] font-bold tracking-tight border-2 border-white shadow-xs">
                      #OPEN TO WORK
                    </span>
                  )}
                </div>

                {/* Mobile / Quick Tab Pills */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('profile')}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                      activeTab === 'profile'
                        ? 'bg-[#0a66c2] text-white shadow-xs'
                        : 'bg-[#edf3f8] dark:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0] hover:bg-[#e4ebf1]'
                    }`}
                  >
                    Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('vault')}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                      activeTab === 'vault'
                        ? 'bg-[#0a66c2] text-white shadow-xs'
                        : 'bg-[#edf3f8] dark:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0] hover:bg-[#e4ebf1]'
                    }`}
                  >
                    UDID Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('saved')}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                      activeTab === 'saved'
                        ? 'bg-[#0a66c2] text-white shadow-xs'
                        : 'bg-[#edf3f8] dark:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0] hover:bg-[#e4ebf1]'
                    }`}
                  >
                    Saved ({savedOpportunityIds.length})
                  </button>
                </div>
              </div>

              {/* Name, Headline, Pronouns, and Location */}
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-bold text-[#191919] dark:text-white leading-tight">
                    {profile.name || 'Your Legal Name (Click Edit to Set)'}
                  </h1>
                  {profile.pronouns && (
                    <span className="text-xs text-[#666666] dark:text-[#a0a0a0] font-normal">
                      ({profile.pronouns})
                    </span>
                  )}
                  {profile.udidMaskedNumber && (
                    <span
                      className="material-symbols-outlined text-[20px] text-[#0a66c2]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      title="Swavlamban UDID Verified Citizen"
                    >
                      verified
                    </span>
                  )}
                </div>

                <p className="text-sm sm:text-base text-[#4d4d4d] dark:text-[#cccccc] font-medium mt-1 leading-snug">
                  {profile.headline || 'Add your professional headline, field of study, or accessibility expertise'}
                </p>

                <div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-[#666666] dark:text-[#a0a0a0]">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] text-[#0a66c2]">pin_drop</span>
                    <span>{activePincodeInfo ? `${activePincodeInfo.district}, ${activePincodeInfo.state}` : (profile.location || 'Pan-India')}</span>
                  </span>
                  <span>•</span>
                  <span className="text-[#0a66c2] dark:text-[#70b5f9] font-bold">
                    {profile.udidStatus}
                  </span>
                  <span>•</span>
                  <button
                    type="button"
                    onClick={() => handleOpenEdit('basic')}
                    className="text-[#0a66c2] font-bold hover:underline"
                  >
                    Contact Info
                  </button>
                </div>

                {/* Badges Row */}
                <div className="flex flex-wrap items-center gap-1.5 mt-3">
                  {profile.udidMaskedNumber ? (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#f0fdf4] text-[#057642] border border-[#bbf7d0] flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">verified</span>
                      UDID: {profile.udidMaskedNumber}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleOpenEdit('udid')}
                      className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#edf3f8] text-[#0a66c2] hover:underline"
                    >
                      + Link UDID Card
                    </button>
                  )}

                  {profile.disabilityCategory.map((cat, idx) => (
                    <span key={idx} className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#edf3f8] dark:bg-[#1d2226] text-[#0a66c2] dark:text-[#70b5f9]">
                      {cat}
                    </span>
                  ))}

                  {profile.openToWork && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#057642]/10 text-[#057642] dark:text-[#34d399] border border-[#057642]/20">
                      Open to Remote & Accessible Roles
                    </span>
                  )}
                </div>

                {/* LinkedIn Action Buttons Row */}
                <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-[#e0dfdc]/60 dark:border-[#383b40]/60">
                  {!isAuthenticated ? (
                    <button
                      type="button"
                      onClick={() => setAuthModalOpen(true)}
                      className="px-4 py-1.5 rounded-full bg-[#0a66c2] hover:bg-[#004182] text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-[16px]">login</span>
                      <span>Sign In / Create Account</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#057642] dark:text-[#34d399] font-semibold flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">verified</span>
                        <span>{authUser?.email}</span>
                      </span>
                      <button
                        type="button"
                        onClick={logout}
                        className="px-3 py-1 rounded-full text-xs font-bold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 border border-red-200 dark:border-red-900/50 transition-colors"
                      >
                        Sign Out
                      </button>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => handleOpenEdit('career')}
                    className="px-4 py-1.5 rounded-full bg-[#edf3f8] dark:bg-[#1d2226] text-[#0a66c2] dark:text-[#70b5f9] text-xs font-bold hover:bg-[#0a66c2]/10 transition-colors"
                  >
                    Open to Work
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenEdit('experience')}
                    className="px-4 py-1.5 rounded-full bg-white dark:bg-[#1d2226] text-[#0a66c2] dark:text-[#70b5f9] border border-[#0a66c2] text-xs font-bold hover:bg-[#0a66c2]/10 transition-colors"
                  >
                    Add Experience
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenEdit('education')}
                    className="px-4 py-1.5 rounded-full bg-white dark:bg-[#1d2226] text-[#0a66c2] dark:text-[#70b5f9] border border-[#0a66c2] text-xs font-bold hover:bg-[#0a66c2]/10 transition-colors"
                  >
                    Add Education
                  </button>
                  <button
                    type="button"
                    onClick={handleShareProfile}
                    className="px-3 py-1.5 rounded-full bg-[#edf3f8] dark:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0] hover:text-[#191919] dark:hover:text-white text-xs font-bold transition-colors flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-[16px]">share</span>
                    <span>Share</span>
                  </button>
                </div>

                {/* Profile Strength Meter */}
                <div className="mt-4 p-3 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40]">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-[#191919] dark:text-white flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px] text-[#0a66c2]">trending_up</span>
                      Profile Strength: {strengthScore === 100 ? 'All-Star (Fully Verified)' : `${strengthScore}% Completed`}
                    </span>
                    <span className="text-xs font-bold text-[#0a66c2]">{strengthScore}%</span>
                  </div>
                  <div className="w-full bg-[#d0d7de] dark:bg-[#383b40] h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-[#0a66c2] h-full rounded-full transition-all duration-500"
                      style={{ width: `${strengthScore}%` }}
                    />
                  </div>
                  <span className="text-[11px] text-[#666666] dark:text-[#a0a0a0] mt-1 block">
                    {strengthScore === 100
                      ? 'Your profile is fully verified for affirmative action job placements and direct benefit transfers.'
                      : 'Complete your workplace accommodations, headline, and UDID card to reach All-Star status.'}
                  </span>
                </div>

              </div>
            </div>
          </div>

          {/* TAB 1: Profile Detailed Sections */}
          {activeTab === 'profile' && (
            <div className="flex flex-col gap-3">
              
              {/* Analytics / Private to You Card */}
              <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 shadow-xs">
                <div className="flex items-center justify-between pb-2 border-b border-[#e0dfdc] dark:border-[#383b40]">
                  <div>
                    <h2 className="text-sm font-bold text-[#191919] dark:text-white">Analytics</h2>
                    <span className="text-[11px] text-[#666666] dark:text-[#a0a0a0] flex items-center gap-1">
                      <span className="material-symbols-outlined text-[13px]">lock</span>
                      Private to you
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-3 text-center sm:text-left">
                  <div className="p-2 sm:p-3 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226]">
                    <div className="flex items-center gap-1 text-[#0a66c2] font-bold text-base sm:text-lg">
                      <span className="material-symbols-outlined text-[18px]">visibility</span>
                      <span>42</span>
                    </div>
                    <span className="text-[10px] sm:text-xs text-[#666666] dark:text-[#a0a0a0] block mt-0.5">
                      Profile views
                    </span>
                  </div>
                  <div className="p-2 sm:p-3 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226]">
                    <div className="flex items-center gap-1 text-[#057642] font-bold text-base sm:text-lg">
                      <span className="material-symbols-outlined text-[18px]">bar_chart</span>
                      <span>{savedOpportunityIds.length + 18}</span>
                    </div>
                    <span className="text-[10px] sm:text-xs text-[#666666] dark:text-[#a0a0a0] block mt-0.5">
                      Scheme matches
                    </span>
                  </div>
                  <div className="p-2 sm:p-3 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226]">
                    <div className="flex items-center gap-1 text-[#d97706] font-bold text-base sm:text-lg">
                      <span className="material-symbols-outlined text-[18px]">search</span>
                      <span>{profile.udidMaskedNumber ? 'Verified' : 'Pending'}</span>
                    </div>
                    <span className="text-[10px] sm:text-xs text-[#666666] dark:text-[#a0a0a0] block mt-0.5">
                      UDID status
                    </span>
                  </div>
                </div>
              </div>

              {/* About & Inclusive Summary Card */}
              <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 shadow-xs">
                <div className="flex items-center justify-between pb-2 border-b border-[#e0dfdc] dark:border-[#383b40]">
                  <h2 className="text-sm font-bold text-[#191919] dark:text-white">About & Summary</h2>
                  <button
                    type="button"
                    onClick={() => handleOpenEdit('basic')}
                    className="p-1 text-[#666666] hover:text-[#0a66c2]"
                    title="Edit About"
                  >
                    <span className="material-symbols-outlined text-[18px]">edit</span>
                  </button>
                </div>
                <p className="mt-2.5 text-xs sm:text-sm text-[#4d4d4d] dark:text-[#cccccc] leading-relaxed whitespace-pre-line">
                  {profile.bio || 'Share your professional background, qualifications, career goals, and how inclusive accommodations help you do your best work.'}
                </p>
              </div>

              {/* Professional Experience Section */}
              <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 shadow-xs">
                <div className="flex items-center justify-between pb-2 border-b border-[#e0dfdc] dark:border-[#383b40]">
                  <h2 className="text-sm font-bold text-[#191919] dark:text-white">Experience</h2>
                  <button
                    type="button"
                    onClick={() => handleOpenEdit('experience')}
                    className="px-2.5 py-1 rounded-full text-xs font-bold text-[#0a66c2] hover:bg-[#0a66c2]/10 flex items-center gap-1 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">add</span>
                    <span>Add</span>
                  </button>
                </div>

                <div className="mt-3 flex flex-col gap-3">
                  {(profile.experiences && profile.experiences.length > 0) ? (
                    profile.experiences.map(exp => (
                      <div key={exp.id} className="flex items-start justify-between pb-3 border-b border-[#e0dfdc]/60 dark:border-[#383b40]/60 last:border-none last:pb-0">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-[#0a66c2] text-[20px]">business</span>
                          </div>
                          <div>
                            <h3 className="text-xs sm:text-sm font-bold text-[#191919] dark:text-white leading-tight">
                              {exp.title}
                            </h3>
                            <span className="text-xs text-[#4d4d4d] dark:text-[#cccccc] font-medium block mt-0.5">
                              {exp.company}
                            </span>
                            {exp.startDate && (
                              <span className="text-[11px] text-[#666666] dark:text-[#a0a0a0] block">
                                {exp.startDate}
                              </span>
                            )}
                            {exp.description && (
                              <p className="text-xs text-[#4d4d4d] dark:text-[#cccccc] mt-1.5 leading-relaxed">
                                {exp.description}
                              </p>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const updated = (profile.experiences || []).filter(e => e.id !== exp.id);
                            updateProfile({ experiences: updated });
                          }}
                          className="text-[#666666] hover:text-red-500 p-1"
                          title="Remove Experience"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="py-3 text-center">
                      <p className="text-xs text-[#666666] dark:text-[#a0a0a0]">
                        No experience added yet. Add your employment history, accessible internships, or freelance work.
                      </p>
                      <button
                        type="button"
                        onClick={() => handleOpenEdit('experience')}
                        className="mt-2 text-xs font-bold text-[#0a66c2] hover:underline"
                      >
                        + Add Experience
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Education Section */}
              <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 shadow-xs">
                <div className="flex items-center justify-between pb-2 border-b border-[#e0dfdc] dark:border-[#383b40]">
                  <h2 className="text-sm font-bold text-[#191919] dark:text-white">Education</h2>
                  <button
                    type="button"
                    onClick={() => handleOpenEdit('education')}
                    className="px-2.5 py-1 rounded-full text-xs font-bold text-[#0a66c2] hover:bg-[#0a66c2]/10 flex items-center gap-1 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">add</span>
                    <span>Add</span>
                  </button>
                </div>

                <div className="mt-3 flex flex-col gap-3">
                  {(profile.educations && profile.educations.length > 0) ? (
                    profile.educations.map(edu => (
                      <div key={edu.id} className="flex items-start justify-between pb-3 border-b border-[#e0dfdc]/60 dark:border-[#383b40]/60 last:border-none last:pb-0">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-[#0a66c2] text-[20px]">school</span>
                          </div>
                          <div>
                            <h3 className="text-xs sm:text-sm font-bold text-[#191919] dark:text-white leading-tight">
                              {edu.institution}
                            </h3>
                            <span className="text-xs text-[#4d4d4d] dark:text-[#cccccc] font-medium block mt-0.5">
                              {edu.degree}
                            </span>
                            {edu.startYear && (
                              <span className="text-[11px] text-[#666666] dark:text-[#a0a0a0] block">
                                {edu.startYear} {edu.grade ? `• Grade: ${edu.grade}` : ''}
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const updated = (profile.educations || []).filter(e => e.id !== edu.id);
                            updateProfile({ educations: updated });
                          }}
                          className="text-[#666666] hover:text-red-500 p-1"
                          title="Remove Education"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="py-3 text-center">
                      <p className="text-xs text-[#666666] dark:text-[#a0a0a0]">
                        {profile.educationLevel ? `Current Level: ${profile.educationLevel}` : 'No formal education details added yet.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleOpenEdit('education')}
                        className="mt-2 text-xs font-bold text-[#0a66c2] hover:underline"
                      >
                        + Add Education
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Workplace Accommodations & Assistive Tooling */}
              <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 shadow-xs">
                <div className="flex items-center justify-between pb-2 border-b border-[#e0dfdc] dark:border-[#383b40]">
                  <div>
                    <h2 className="text-sm font-bold text-[#191919] dark:text-white">Workplace & Interview Accommodations</h2>
                    <span className="text-[11px] text-[#666666] dark:text-[#a0a0a0]">Disclosed for equal opportunity interview environments under RPwD Act 2016</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenEdit('accommodations')}
                    className="p-1 text-[#666666] hover:text-[#0a66c2]"
                    title="Edit Accommodations"
                  >
                    <span className="material-symbols-outlined text-[18px]">edit</span>
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {(profile.accommodations && profile.accommodations.length > 0) ? (
                    profile.accommodations.map((acc, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#edf3f8] dark:bg-[#1d2226] text-[#191919] dark:text-white border border-[#e0dfdc] dark:border-[#383b40]"
                      >
                        <span className="material-symbols-outlined text-[16px] text-[#057642]">check_circle</span>
                        <span>{acc}</span>
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-[#666666] dark:text-[#a0a0a0]">
                      No accommodations specified. Click edit to choose screen reader support, quiet room, remote flexibility, or switch controls.
                    </span>
                  )}
                </div>
              </div>

              {/* Skills Section */}
              <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 shadow-xs">
                <div className="flex items-center justify-between pb-2 border-b border-[#e0dfdc] dark:border-[#383b40]">
                  <h2 className="text-sm font-bold text-[#191919] dark:text-white">Skills & Endorsements</h2>
                  <button
                    type="button"
                    onClick={() => handleOpenEdit('career')}
                    className="px-2.5 py-1 rounded-full text-xs font-bold text-[#0a66c2] hover:bg-[#0a66c2]/10 flex items-center gap-1 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">add</span>
                    <span>Add Skill</span>
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {(profile.skills && profile.skills.length > 0) ? (
                    profile.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#edf3f8] dark:bg-[#1d2226] text-[#0a66c2] dark:text-[#70b5f9] border border-[#e0dfdc] dark:border-[#383b40]"
                      >
                        <span>{skill}</span>
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-[#666666] dark:text-[#a0a0a0]">
                      No skills added yet. Click Add Skill to highlight your competencies.
                    </span>
                  )}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: UDID Pass & Government Concessions (Mobile View) */}
          {activeTab === 'vault' && (
            <div className="flex flex-col gap-3 lg:hidden">
              {/* Digital UDID Card */}
              <div className="bg-gradient-to-br from-[#0a66c2] to-[#004182] text-white rounded-xl p-4 shadow-md relative overflow-hidden">
                <div className="flex items-center justify-between pb-2 border-b border-white/20">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[24px]">verified</span>
                    <div>
                      <span className="text-[10px] tracking-wider uppercase opacity-80 block">Republic of India • DEPwD</span>
                      <span className="text-xs font-bold">Unique Disability Identity Card (UDID)</span>
                    </div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/20 font-mono font-bold">
                    SWAVLAMBAN
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="text-sm font-bold">{profile.name || 'Citizen Name (Unset)'}</div>
                    <div className="text-xs text-white/90">Category: {profile.disabilityCategory.join(', ') || 'Not Specified'}</div>
                    <div className="text-xs font-mono tracking-wider font-semibold text-white/90">
                      Card No: {profile.udidMaskedNumber || 'Click Edit to Link UDID'}
                    </div>
                    <div className="text-[11px] text-white/80">Valid: Permanent (All India)</div>
                  </div>

                  {profile.udidMaskedNumber && (
                    <div className="bg-white p-1.5 rounded-lg shrink-0">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=90x90&data=UDID_${encodeURIComponent(profile.udidMaskedNumber)}`}
                        alt="UDID QR Code"
                        className="w-16 h-16 object-contain"
                      />
                      <span className="text-[8px] text-black text-center block font-bold mt-0.5">DigiLocker QR</span>
                    </div>
                  )}
                </div>

                <div className="mt-3 pt-2 border-t border-white/20 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-white/80">RPwD Act 2016 Compliant</span>
                  {profile.udidMaskedNumber && (
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="px-2.5 py-1 rounded bg-white text-[#0a66c2] text-xs font-bold hover:bg-white/90"
                    >
                      Print Card
                    </button>
                  )}
                </div>
              </div>

              {/* Indian Railways 75% Disability Concession Pass */}
              <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 shadow-xs">
                <div className="flex items-center justify-between pb-2 border-b border-[#e0dfdc] dark:border-[#383b40]">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#0a66c2] text-[22px]">train</span>
                    <div>
                      <span className="text-[10px] text-[#666666] uppercase font-bold tracking-wider block">Indian Railways</span>
                      <span className="text-xs font-bold text-[#191919] dark:text-white">Divyangjan Concession e-Pass (75%)</span>
                    </div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#f0fdf4] text-[#057642] font-bold border border-[#bbf7d0]">
                    IRCTC Valid
                  </span>
                </div>

                <div className="py-2.5 space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#666666] dark:text-[#a0a0a0]">Concession Level:</span>
                    <span className="font-bold text-[#057642]">75% in AC 3-Tier, AC Chair Car & Sleeper</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#666666] dark:text-[#a0a0a0]">Companion / Escort:</span>
                    <span className="font-bold text-[#191919] dark:text-white">1 Companion Eligible for 75% concession</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#666666] dark:text-[#a0a0a0]">Linked UDID:</span>
                    <span className="font-mono font-semibold text-[#191919] dark:text-white">
                      {profile.udidMaskedNumber || 'Pending Configuration'}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => window.open('https://divyangjanid.indianrail.gov.in', '_blank')}
                  className="w-full py-2 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] text-[#0a66c2] dark:text-[#70b5f9] text-xs font-bold hover:bg-[#0a66c2]/10 transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Book Concessional Tickets on IRCTC</span>
                  <span className="material-symbols-outlined text-[15px]">arrow_outward</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: Saved Bookmarks */}
          {activeTab === 'saved' && (
            <div className="flex flex-col gap-3">
              <h2 className="text-xs font-bold text-[#666666] dark:text-[#a0a0a0] uppercase tracking-wider px-1">
                Saved Live Opportunities ({savedOpportunities.length})
              </h2>

              {savedOpportunities.length === 0 ? (
                <div className="bg-white dark:bg-[#242526] rounded-xl p-8 text-center border border-[#e0dfdc] dark:border-[#383b40]">
                  <span className="material-symbols-outlined text-[32px] text-[#666666]">bookmark_border</span>
                  <p className="text-xs text-[#666666] dark:text-[#a0a0a0] mt-1">
                    No saved opportunities yet. Click the bookmark icon on any job or scheme card in the live feed.
                  </p>
                </div>
              ) : (
                savedOpportunities.map(item => (
                  <article
                    key={item.id}
                    className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-3 shadow-xs flex flex-col gap-2"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-bold text-[#0a66c2] uppercase tracking-wide block">
                          {item.categoryLabel}
                        </span>
                        <h3 className="text-xs sm:text-sm font-bold text-[#191919] dark:text-white leading-tight mt-0.5">
                          {item.title}
                        </h3>
                        <span className="text-[11px] text-[#666666] dark:text-[#a0a0a0]">
                          {item.organization} • {item.amountOrSalary}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleSaveOpportunity(item.id)}
                        className="text-[#0a66c2] p-1"
                        title="Remove Bookmark"
                      >
                        <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                          bookmark
                        </span>
                      </button>
                    </div>
                    <div className="flex items-center justify-end gap-2 pt-1.5 border-t border-[#e0dfdc]/60">
                      <a
                        href={item.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 rounded bg-[#0a66c2] text-white text-xs font-bold flex items-center gap-1"
                      >
                        <span>Open Link</span>
                        <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
                      </a>
                    </div>
                  </article>
                ))
              )}
            </div>
          )}

        </main>

        {/* Right Column: Digital UDID Pass & Government Concessions (Always visible on Desktop) */}
        <aside className="w-full lg:w-80 shrink-0 hidden lg:flex flex-col gap-3">
          
          {/* Digital UDID Card */}
          <div className="bg-gradient-to-br from-[#0a66c2] to-[#004182] text-white rounded-xl p-4 shadow-md relative overflow-hidden">
            <div className="flex items-center justify-between pb-2 border-b border-white/20">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[22px]">verified</span>
                <div>
                  <span className="text-[9px] tracking-wider uppercase opacity-80 block">Republic of India • DEPwD</span>
                  <span className="text-xs font-bold">Unique Disability ID (UDID)</span>
                </div>
              </div>
              <span className="text-[9px] px-2 py-0.5 rounded-full bg-white/20 font-mono font-bold">
                SWAVLAMBAN
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-sm font-bold">{profile.name || 'Citizen Name (Unset)'}</div>
                <div className="text-xs text-white/90">Category: {profile.disabilityCategory.join(', ') || 'Not Specified'}</div>
                <div className="text-xs font-mono tracking-wider font-semibold text-white/90">
                  {profile.udidMaskedNumber || 'Click Edit to Link UDID'}
                </div>
                <div className="text-[11px] text-white/80">Valid: Permanent (Pan-India)</div>
              </div>

              {profile.udidMaskedNumber && (
                <div className="bg-white p-1 rounded-lg shrink-0">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=UDID_${encodeURIComponent(profile.udidMaskedNumber)}`}
                    alt="UDID QR Code"
                    className="w-14 h-14 object-contain"
                  />
                  <span className="text-[7px] text-black text-center block font-bold mt-0.5">DigiLocker</span>
                </div>
              )}
            </div>

            <div className="mt-3 pt-2 border-t border-white/20 flex items-center justify-between text-xs">
              <span className="text-[10px] text-white/80">RPwD Act 2016</span>
              {profile.udidMaskedNumber && (
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-2 py-0.5 rounded bg-white text-[#0a66c2] text-xs font-bold hover:bg-white/90"
                >
                  Print Card
                </button>
              )}
            </div>
          </div>

          {/* Indian Railways 75% Disability Concession Pass */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 shadow-xs">
            <div className="flex items-center justify-between pb-2 border-b border-[#e0dfdc] dark:border-[#383b40]">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#0a66c2] text-[20px]">train</span>
                <div>
                  <span className="text-[9px] text-[#666666] uppercase font-bold tracking-wider block">Indian Railways</span>
                  <span className="text-xs font-bold text-[#191919] dark:text-white">Divyangjan Concession e-Pass (75%)</span>
                </div>
              </div>
              <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#f0fdf4] text-[#057642] font-bold border border-[#bbf7d0]">
                IRCTC
              </span>
            </div>

            <div className="py-2.5 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[#666666] dark:text-[#a0a0a0]">Concession:</span>
                <span className="font-bold text-[#057642]">75% in 3AC, CC & Sleeper</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666] dark:text-[#a0a0a0]">Escort/Companion:</span>
                <span className="font-bold text-[#191919] dark:text-white">Eligible for 75%</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.open('https://divyangjanid.indianrail.gov.in', '_blank')}
              className="w-full mt-1 py-1.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] text-[#0a66c2] dark:text-[#70b5f9] text-xs font-bold hover:bg-[#0a66c2]/10 transition-colors flex items-center justify-center gap-1.5"
            >
              <span>IRCTC Concession Portal</span>
              <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
            </button>
          </div>

          {/* AI Document & Medical Board OCR Scanner */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-4 shadow-xs text-center">
            <span className="material-symbols-outlined text-[28px] text-[#0a66c2]">document_scanner</span>
            <h3 className="text-xs font-bold text-[#191919] dark:text-white mt-1">Upload Real Document / UDID Card</h3>
            <p className="text-[11px] text-[#666666] dark:text-[#a0a0a0] mt-1">
              Upload your genuine UDID certificate or disability board evaluation for automatic verification.
            </p>
            <button
              type="button"
              onClick={() => setDocumentScannerOpen(true)}
              className="mt-2.5 w-full py-1.5 rounded-lg bg-[#0a66c2] text-white text-xs font-bold hover:bg-[#004182] transition-colors"
            >
              Upload & Scan Document
            </button>
          </div>

        </aside>

      </div>

      {/* Multi-Tabbed Professional Profile Edit Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-[#242526] rounded-2xl border border-[#e0dfdc] dark:border-[#383b40] w-full max-w-xl max-h-[90vh] overflow-y-auto p-5 shadow-2xl flex flex-col">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#e0dfdc] dark:border-[#383b40]">
              <h2 className="text-base font-bold text-[#191919] dark:text-white flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#0a66c2] text-[20px]">manage_accounts</span>
                <span>Edit Professional Profile</span>
              </h2>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="text-[#666666] hover:text-[#191919] dark:hover:text-white p-1"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {/* Modal Navigation Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto scrollbar-none py-2 border-b border-[#e0dfdc] dark:border-[#383b40]">
              <button
                type="button"
                onClick={() => setModalActiveTab('basic')}
                className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-colors ${
                  modalActiveTab === 'basic' ? 'bg-[#0a66c2] text-white' : 'bg-[#edf3f8] dark:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0]'
                }`}
              >
                Intro & Bio
              </button>
              <button
                type="button"
                onClick={() => setModalActiveTab('career')}
                className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-colors ${
                  modalActiveTab === 'career' ? 'bg-[#0a66c2] text-white' : 'bg-[#edf3f8] dark:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0]'
                }`}
              >
                Career & Skills
              </button>
              <button
                type="button"
                onClick={() => setModalActiveTab('udid')}
                className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-colors ${
                  modalActiveTab === 'udid' ? 'bg-[#0a66c2] text-white' : 'bg-[#edf3f8] dark:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0]'
                }`}
              >
                UDID & Rights
              </button>
              <button
                type="button"
                onClick={() => setModalActiveTab('accommodations')}
                className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-colors ${
                  modalActiveTab === 'accommodations' ? 'bg-[#0a66c2] text-white' : 'bg-[#edf3f8] dark:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0]'
                }`}
              >
                Accommodations
              </button>
              <button
                type="button"
                onClick={() => setModalActiveTab('experience')}
                className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-colors ${
                  modalActiveTab === 'experience' ? 'bg-[#0a66c2] text-white' : 'bg-[#edf3f8] dark:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0]'
                }`}
              >
                Experience ({experiences.length})
              </button>
              <button
                type="button"
                onClick={() => setModalActiveTab('education')}
                className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-colors ${
                  modalActiveTab === 'education' ? 'bg-[#0a66c2] text-white' : 'bg-[#edf3f8] dark:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0]'
                }`}
              >
                Education ({educations.length})
              </button>
            </div>

            {/* Modal Body Forms */}
            <form onSubmit={handleSaveProfile} className="mt-3 flex flex-col gap-3 text-xs flex-1">
              
              {/* TAB 1: BASIC INTRO */}
              {modalActiveTab === 'basic' && (
                <div className="flex flex-col gap-3 animate-in fade-in">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div className="sm:col-span-2">
                      <label className="font-bold text-[#191919] dark:text-white block mb-1">Full Legal Name:</label>
                      <input
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Your full name..."
                        className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-[#191919] dark:text-white block mb-1">Pronouns:</label>
                      <input
                        type="text"
                        value={pronouns}
                        onChange={e => setPronouns(e.target.value)}
                        placeholder="e.g. they/them"
                        className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-[#191919] dark:text-white block mb-1">Professional Headline:</label>
                    <input
                      type="text"
                      value={headline}
                      onChange={e => setHeadline(e.target.value)}
                      placeholder="e.g. Accessibility Engineer • Frontend Developer"
                      className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-[#191919] dark:text-white block mb-1">Location (City, State, Country):</label>
                    <input
                      type="text"
                      value={location}
                      onChange={e => setLocation(e.target.value)}
                      placeholder="e.g. Bengaluru, Karnataka, India"
                      className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-[#191919] dark:text-white block mb-1">About / Bio:</label>
                    <textarea
                      rows={3}
                      value={bio}
                      onChange={e => setBio(e.target.value)}
                      placeholder="Describe your qualifications, career goals, and experience..."
                      className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                    />
                  </div>
                </div>
              )}

              {/* TAB 2: CAREER & SKILLS */}
              {modalActiveTab === 'career' && (
                <div className="flex flex-col gap-3 animate-in fade-in">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40]">
                    <div>
                      <span className="font-bold text-[#191919] dark:text-white block">#OpenToWork Status:</span>
                      <span className="text-[11px] text-[#666666] dark:text-[#a0a0a0]">Show employers you are available for inclusive roles</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={openToWork}
                      onChange={e => setOpenToWork(e.target.checked)}
                      className="w-5 h-5 text-[#0a66c2] rounded cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-[#191919] dark:text-white block mb-1">Target Roles:</label>
                    <input
                      type="text"
                      value={targetRole}
                      onChange={e => setTargetRole(e.target.value)}
                      placeholder="e.g. Accessibility Analyst, Software Engineer, Content Writer"
                      className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-[#191919] dark:text-white block mb-1">Skills (comma-separated):</label>
                    <input
                      type="text"
                      value={skills}
                      onChange={e => setSkills(e.target.value)}
                      placeholder="e.g. Screen Readers, NVDA, JAWS, Python, React, WCAG 2.2, Assistive Tech"
                      className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                    />
                  </div>
                </div>
              )}

              {/* TAB 3: UDID & RIGHTS */}
              {modalActiveTab === 'udid' && (
                <div className="flex flex-col gap-3 animate-in fade-in">
                  <div>
                    <label className="font-bold text-[#191919] dark:text-white block mb-1">UDID Card Number:</label>
                    <input
                      type="text"
                      value={udidNumber}
                      onChange={e => setUdidNumber(e.target.value)}
                      placeholder="e.g. MH2710119980004821"
                      className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-[#191919] dark:text-white block mb-1">Disability Categories (comma-separated):</label>
                    <input
                      type="text"
                      value={disabilityCategory}
                      onChange={e => setDisabilityCategory(e.target.value)}
                      placeholder="e.g. Locomotor Disability, Visual Impairment, Hearing Impairment"
                      className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-[#191919] dark:text-white block mb-1">Indian Railways Concession Pass Number:</label>
                    <input
                      type="text"
                      value={railwayCardNumber}
                      onChange={e => setRailwayCardNumber(e.target.value)}
                      placeholder="e.g. IR-DIVYANG-2024-XXXX"
                      className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white font-mono"
                    />
                  </div>
                </div>
              )}

              {/* TAB 4: ACCOMMODATIONS */}
              {modalActiveTab === 'accommodations' && (
                <div className="flex flex-col gap-3 animate-in fade-in">
                  <div>
                    <label className="font-bold text-[#191919] dark:text-white block mb-1">
                      Reasonable Accommodations & Assistive Tools:
                    </label>
                    <p className="text-[11px] text-[#666666] dark:text-[#a0a0a0] mb-2">
                      Comma-separated list of working aids you utilize.
                    </p>
                    <input
                      type="text"
                      value={accommodations}
                      onChange={e => setAccommodations(e.target.value)}
                      placeholder="e.g. Screen Reader (NVDA), Ergonomic Keypad, Flexible Hours, Wheelchair Ramp"
                      className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                    />
                  </div>

                  {/* Pre-suggested Common Accommodations Pills */}
                  <div className="pt-2">
                    <span className="text-[11px] font-bold text-[#666666] dark:text-[#a0a0a0] block mb-1.5">
                      Quick Add Suggestions:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        'Screen Reader Support',
                        'Extended Time for Exams',
                        'Quiet Sensory Space',
                        'Ergonomic Workstation',
                        'Speech-to-Text Software',
                        'Wheelchair Accessible Restrooms',
                        'Remote / Hybrid Flexibility',
                        'Live Captioning / Subtitles',
                      ].map(sugg => (
                        <button
                          key={sugg}
                          type="button"
                          onClick={() => {
                            const list = accommodations ? accommodations.split(',').map(s => s.trim()).filter(Boolean) : [];
                            if (!list.includes(sugg)) {
                              setAccommodations([...list, sugg].join(', '));
                            }
                          }}
                          className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#edf3f8] dark:bg-[#1d2226] text-[#0a66c2] dark:text-[#70b5f9] border border-[#e0dfdc] dark:border-[#383b40] hover:bg-[#0a66c2]/10"
                        >
                          + {sugg}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: EXPERIENCE */}
              {modalActiveTab === 'experience' && (
                <div className="flex flex-col gap-3 animate-in fade-in">
                  {/* Add New Experience Box */}
                  <div className="p-3 rounded-xl bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] flex flex-col gap-2">
                    <span className="font-bold text-[#191919] dark:text-white text-xs">Add New Experience:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Job Title / Role..."
                        value={newExpTitle}
                        onChange={e => setNewExpTitle(e.target.value)}
                        className="p-2 rounded bg-white dark:bg-[#242526] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                      />
                      <input
                        type="text"
                        placeholder="Organization / Company..."
                        value={newExpCompany}
                        onChange={e => setNewExpCompany(e.target.value)}
                        className="p-2 rounded bg-white dark:bg-[#242526] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Dates (e.g. Jan 2023 - Present)..."
                      value={newExpDates}
                      onChange={e => setNewExpDates(e.target.value)}
                      className="p-2 rounded bg-white dark:bg-[#242526] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="Summary of responsibilities & accommodations used..."
                      value={newExpDesc}
                      onChange={e => setNewExpDesc(e.target.value)}
                      className="p-2 rounded bg-white dark:bg-[#242526] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                    />
                    <button
                      type="button"
                      onClick={handleAddExperience}
                      disabled={!newExpTitle.trim() || !newExpCompany.trim()}
                      className="self-end px-3 py-1.5 rounded-lg bg-[#0a66c2] text-white text-xs font-bold hover:bg-[#004182] disabled:opacity-40"
                    >
                      + Add to Profile
                    </button>
                  </div>

                  {/* List of Existing Experiences */}
                  <div className="flex flex-col gap-2 mt-1">
                    <span className="font-bold text-[#191919] dark:text-white text-xs">Current List:</span>
                    {experiences.length === 0 ? (
                      <span className="text-xs text-[#666666] dark:text-[#a0a0a0]">No experiences in list.</span>
                    ) : (
                      experiences.map(exp => (
                        <div key={exp.id} className="p-2.5 rounded-lg bg-white dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] flex items-center justify-between">
                          <div>
                            <span className="font-bold text-[#191919] dark:text-white block">{exp.title}</span>
                            <span className="text-[11px] text-[#666666] dark:text-[#a0a0a0]">{exp.company} • {exp.startDate}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveExperience(exp.id)}
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB 6: EDUCATION */}
              {modalActiveTab === 'education' && (
                <div className="flex flex-col gap-3 animate-in fade-in">
                  {/* Add New Education Box */}
                  <div className="p-3 rounded-xl bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] flex flex-col gap-2">
                    <span className="font-bold text-[#191919] dark:text-white text-xs">Add New Education:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Degree / Certificate..."
                        value={newEduDegree}
                        onChange={e => setNewEduDegree(e.target.value)}
                        className="p-2 rounded bg-white dark:bg-[#242526] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                      />
                      <input
                        type="text"
                        placeholder="College / University / School..."
                        value={newEduInst}
                        onChange={e => setNewEduInst(e.target.value)}
                        className="p-2 rounded bg-white dark:bg-[#242526] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Dates (e.g. 2020 - 2024)..."
                        value={newEduDates}
                        onChange={e => setNewEduDates(e.target.value)}
                        className="p-2 rounded bg-white dark:bg-[#242526] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                      />
                      <input
                        type="text"
                        placeholder="Grade / Percentage (optional)..."
                        value={newEduGrade}
                        onChange={e => setNewEduGrade(e.target.value)}
                        className="p-2 rounded bg-white dark:bg-[#242526] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleAddEducation}
                      disabled={!newEduDegree.trim() || !newEduInst.trim()}
                      className="self-end px-3 py-1.5 rounded-lg bg-[#0a66c2] text-white text-xs font-bold hover:bg-[#004182] disabled:opacity-40"
                    >
                      + Add to Profile
                    </button>
                  </div>

                  {/* List of Existing Educations */}
                  <div className="flex flex-col gap-2 mt-1">
                    <span className="font-bold text-[#191919] dark:text-white text-xs">Current List:</span>
                    {educations.length === 0 ? (
                      <span className="text-xs text-[#666666] dark:text-[#a0a0a0]">No education records in list.</span>
                    ) : (
                      educations.map(edu => (
                        <div key={edu.id} className="p-2.5 rounded-lg bg-white dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] flex items-center justify-between">
                          <div>
                            <span className="font-bold text-[#191919] dark:text-white block">{edu.degree}</span>
                            <span className="text-[11px] text-[#666666] dark:text-[#a0a0a0]">{edu.institution} • {edu.startYear}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveEducation(edu.id)}
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* Modal Footer */}
              <div className="pt-3 border-t border-[#e0dfdc] dark:border-[#383b40] flex items-center justify-end gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0] font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#0a66c2] hover:bg-[#004182] text-white font-bold text-xs shadow-xs transition-colors"
                >
                  Save All Changes
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
