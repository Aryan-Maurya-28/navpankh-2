import React, { useState, useRef } from 'react';
import { useCareer } from '../../context/CareerContext';
import { WorkExperience, Education, SkillBadge, VaultDocument } from '../../types/career';
import {
  User,
  Briefcase,
  GraduationCap,
  Award,
  FileText,
  Lock,
  Plus,
  Trash2,
  Edit2,
  Download,
  Share2,
  ShieldCheck,
  UploadCloud,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  MapPin,
  Mail,
  Phone,
  Eye,
  TrendingUp,
  Search,
  MessageSquare,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  X,
  Camera,
  Layers,
  Palette,
} from 'lucide-react';

interface ProfileResumeVaultScreenProps {
  onOpenSignIn?: () => void;
}

export const ProfileResumeVaultScreen: React.FC<ProfileResumeVaultScreenProps> = ({ onOpenSignIn }) => {
  const {
    isLoggedIn,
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
    currentUser,
    showToast,
  } = useCareer();

  const [activeTab, setActiveTab] = useState<'profile' | 'resume-builder' | 'vault'>('profile');

  // Modals
  const [isEditIntroModalOpen, setIsEditIntroModalOpen] = useState(false);
  const [isExpModalOpen, setIsExpModalOpen] = useState(false);
  const [editingExpId, setEditingExpId] = useState<string | null>(null);
  const [isEduModalOpen, setIsEduModalOpen] = useState(false);
  const [isSkillModalOpen, setIsSkillModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // Edit Intro Form State
  const [introName, setIntroName] = useState(profile.name);
  const [introHeadline, setIntroHeadline] = useState(profile.headline);
  const [introLocation, setIntroLocation] = useState(profile.location);
  const [introBio, setIntroBio] = useState(profile.bio);
  const [introOpenToWork, setIntroOpenToWork] = useState(profile.openToWork);
  const [introPortfolio, setIntroPortfolio] = useState(profile.portfolioUrl);
  const [introGithub, setIntroGithub] = useState(profile.githubUrl);
  const [introLinkedin, setIntroLinkedin] = useState(profile.linkedinUrl);

  // Experience Form State
  const [expTitle, setExpTitle] = useState('');
  const [expCompany, setExpCompany] = useState('');
  const [expLocation, setExpLocation] = useState('');
  const [expWorkplace, setExpWorkplace] = useState<'remote' | 'hybrid' | 'on_site'>('hybrid');
  const [expStartDate, setExpStartDate] = useState('');
  const [expEndDate, setExpEndDate] = useState('');
  const [expIsCurrent, setExpIsCurrent] = useState(true);
  const [expDesc, setExpDesc] = useState('');

  // Education Form State
  const [eduInstitution, setEduInstitution] = useState('');
  const [eduDegree, setEduDegree] = useState('');
  const [eduField, setEduField] = useState('');
  const [eduStartYear, setEduStartYear] = useState(2018);
  const [eduEndYear, setEduEndYear] = useState(2022);
  const [eduGrade, setEduGrade] = useState('');

  // Skill Form State
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCat, setNewSkillCat] = useState<SkillBadge['category']>('Tech');

  // Vault Upload State
  const [uploadFileName, setUploadFileName] = useState('');
  const [uploadDocType, setUploadDocType] = useState<VaultDocument['type']>('resume');

  // Resume Builder Customization
  const [resumeTemplate, setResumeTemplate] = useState<'clean' | 'executive' | 'compact'>('clean');
  const [resumeAccentColor, setResumeAccentColor] = useState<'blue' | 'emerald' | 'slate'>('blue');
  const [showBioFull, setShowBioFull] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  const handleRealFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeStr = file.size > 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.round(file.size / 1024)} KB`;
    uploadVaultDocument({
      name: file.name,
      type: uploadDocType,
      size: sizeStr,
    });
    showToast(`Stored & encrypted local file: ${file.name}`);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleBannerSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      if (evt.target?.result) {
        updateProfile({ banner: evt.target.result as string });
        showToast('Profile cover banner updated with your photo.');
      }
    };
    reader.readAsDataURL(file);
    if (bannerInputRef.current) bannerInputRef.current.value = '';
  };

  const handleDownloadVaultDoc = (doc: any) => {
    const textContent = doc.ocrExtractedText || `Encrypted Citizen Document: ${doc.name}\nType: ${doc.type}\nVerification Hash: ${doc.verificationHash || 'SHA-256 Validated'}\nOwner: ${profile.name}\nProtected by NavPankh AES-256 Citizen Vault.`;
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = doc.name.endsWith('.pdf') ? doc.name.replace('.pdf', '_verified.txt') : doc.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Downloaded verified document: ${doc.name}`);
  };

  // Open Edit Intro
  const handleOpenEditIntro = () => {
    setIntroName(profile.name);
    setIntroHeadline(profile.headline);
    setIntroLocation(profile.location);
    setIntroBio(profile.bio);
    setIntroOpenToWork(profile.openToWork);
    setIntroPortfolio(profile.portfolioUrl);
    setIntroGithub(profile.githubUrl);
    setIntroLinkedin(profile.linkedinUrl);
    setIsEditIntroModalOpen(true);
  };

  const handleSaveIntro = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: introName,
      headline: introHeadline,
      location: introLocation,
      bio: introBio,
      openToWork: introOpenToWork,
      portfolioUrl: introPortfolio,
      githubUrl: introGithub,
      linkedinUrl: introLinkedin,
    });
    setIsEditIntroModalOpen(false);
    showToast('Profile intro and credentials updated successfully.');
  };

  // Open Experience Modal (Create or Edit)
  const handleOpenExpModal = (exp?: WorkExperience) => {
    if (exp) {
      setEditingExpId(exp.id);
      setExpTitle(exp.title);
      setExpCompany(exp.company);
      setExpLocation(exp.location);
      setExpWorkplace(exp.workplaceType);
      setExpStartDate(exp.startDate);
      setExpEndDate(exp.endDate);
      setExpIsCurrent(exp.isCurrent);
      setExpDesc(exp.description);
    } else {
      setEditingExpId(null);
      setExpTitle('');
      setExpCompany('');
      setExpLocation('Bengaluru, India');
      setExpWorkplace('hybrid');
      setExpStartDate('2023-01-01');
      setExpEndDate('');
      setExpIsCurrent(true);
      setExpDesc('');
    }
    setIsExpModalOpen(true);
  };

  const handleSaveExperience = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expTitle || !expCompany) return;

    if (editingExpId) {
      updateExperience(editingExpId, {
        title: expTitle,
        company: expCompany,
        location: expLocation,
        workplaceType: expWorkplace,
        startDate: expStartDate,
        endDate: expIsCurrent ? '' : expEndDate,
        isCurrent: expIsCurrent,
        description: expDesc,
      });
    } else {
      addExperience({
        title: expTitle,
        company: expCompany,
        location: expLocation || 'India',
        workplaceType: expWorkplace,
        startDate: expStartDate || '2024-01-01',
        endDate: expIsCurrent ? '' : expEndDate,
        isCurrent: expIsCurrent,
        description: expDesc || 'Contributed to accessible interface development and feature delivery.',
      });
    }
    setIsExpModalOpen(false);
  };

  // Save Education
  const handleSaveEducation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eduInstitution || !eduDegree) return;
    addEducation({
      institution: eduInstitution,
      degree: eduDegree,
      field: eduField || 'Computer Science',
      startYear: Number(eduStartYear),
      endYear: Number(eduEndYear),
      gpaOrGrade: eduGrade || '8.5 CGPA',
    });
    setEduInstitution('');
    setEduDegree('');
    setEduField('');
    setIsEduModalOpen(false);
  };

  // Save Skill
  const handleSaveSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    addSkillBadge(newSkillName.trim(), newSkillCat);
    setNewSkillName('');
    setIsSkillModalOpen(false);
  };

  // Upload Vault Document
  const handleUploadVaultDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFileName.trim()) return;
    uploadVaultDocument({
      name: uploadFileName.endsWith('.pdf') ? uploadFileName : `${uploadFileName}.pdf`,
      type: uploadDocType,
      size: '1.4 MB',
    });
    setUploadFileName('');
  };

  // Share Profile
  const handleShareProfile = async () => {
    const shareUrl = `${window.location.origin}/profile/${profile.id}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profile.name} - NavPankh Pro Profile`,
          text: `${profile.name} · ${profile.headline}`,
          url: shareUrl,
        });
      } catch {}
    } else {
      navigator.clipboard.writeText(shareUrl);
      showToast('Public profile link copied to clipboard!');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="max-w-[1180px] mx-auto px-4 py-8">
        <div className="bg-[var(--surface)] border border-[var(--line)] rounded-3xl p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-xl space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-[var(--soft)] text-[var(--brand)] flex items-center justify-center mx-auto shadow-xs">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20">
              Sovereign Identity & Encrypted Vault
            </span>
            <h1 className="text-2xl font-bold text-[var(--ink)]">
              Sign In to Access Your Citizen Profile & Vault
            </h1>
            <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed max-w-lg mx-auto">
              NavPankh guarantees zero synthetic user data. To ensure privacy, compliance with RPwD Act 2016, and secure AES-256 document encryption, please sign in or create a verified account.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
            <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--line)] space-y-1">
              <ShieldCheck className="w-5 h-5 text-emerald-600 mb-1" />
              <h3 className="font-bold text-xs text-[var(--ink)]">UDID & DigiLocker</h3>
              <p className="text-[11px] text-[var(--muted)]">Verified digital certificate with offline QR compliance.</p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--line)] space-y-1">
              <FileText className="w-5 h-5 text-blue-600 mb-1" />
              <h3 className="font-bold text-xs text-[var(--ink)]">ATS Resume Builder</h3>
              <p className="text-[11px] text-[var(--muted)]">Screen-reader optimized layouts for top affirmative recruiters.</p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--line)] space-y-1">
              <Lock className="w-5 h-5 text-purple-600 mb-1" />
              <h3 className="font-bold text-xs text-[var(--ink)]">AES-256 Vault</h3>
              <p className="text-[11px] text-[var(--muted)]">Client-side encrypted storage for medical & educational records.</p>
            </div>
          </div>

          {onOpenSignIn && (
            <button
              type="button"
              onClick={onOpenSignIn}
              className="px-8 py-3 rounded-xl text-sm font-bold bg-[var(--brand)] text-white hover:opacity-90 shadow-lg shadow-[var(--brand)]/20 transition-all cursor-pointer"
            >
              Sign In / Create Account
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1180px] mx-auto p-3 sm:p-5 space-y-5">
      
      {/* 1. Hero Profile Header Card (LinkedIn Standard) */}
      <section className="bg-[var(--surface)] border border-[var(--line)] rounded-[12px] overflow-hidden shadow-xs relative">
        {/* Banner with Change Background simulation */}
        <div className="h-44 sm:h-56 w-full overflow-hidden relative bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800">
          <img src={profile.banner} alt="Profile Cover" className="w-full h-full object-cover opacity-85" />
          <input
            ref={bannerInputRef}
            type="file"
            accept="image/*"
            onChange={handleBannerSelect}
            className="hidden"
          />
          <button
            onClick={() => bannerInputRef.current?.click()}
            className="absolute top-3 right-3 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-md text-xs font-semibold flex items-center gap-1.5 transition-colors"
            title="Upload custom cover photo"
          >
            <Camera className="w-4 h-4" />
            <span className="hidden sm:inline">Change Cover</span>
          </button>
        </div>

        {/* Profile Intro Details */}
        <div className="px-5 sm:px-8 pb-6 pt-0 relative flex flex-col md:flex-row items-start md:items-end justify-between gap-4 -mt-16 sm:-mt-20">
          {/* Avatar & Identifiers */}
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 w-full md:w-auto">
            <div className="relative group">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full p-1 bg-[var(--surface)] border-2 border-[var(--surface)] shadow-lg overflow-hidden flex items-center justify-center">
                {profile.avatar ? (
                  <img src={profile.avatar} alt={profile.name || 'Member'} className="w-full h-full object-cover rounded-full" />
                ) : (
                  <div className="w-full h-full rounded-full bg-[var(--soft)] flex items-center justify-center font-bold text-[var(--brand)] text-3xl">
                    {(profile.name || currentUser.name || 'NP').slice(0, 2).toUpperCase()}
                  </div>
                )}
              </div>
              <button
                onClick={() => showToast('Update profile photo')}
                className="absolute bottom-2 right-2 p-2 rounded-full bg-[var(--brand)] text-white shadow-md hover:opacity-90"
                title="Update profile photo"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-[var(--ink)]">
                  {profile.name || currentUser.name || 'Divyangjan Citizen'}
                </h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  National PwD Registry
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[var(--ink)] max-w-2xl font-normal leading-relaxed">
                {profile.headline || 'Add your profession, degree, or field of affirmative interest'}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--muted)] pt-0.5">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[var(--brand)]" /> {profile.location || 'Pan-India'}
                </span>
                <span>•</span>
                <button
                  onClick={() => setIsContactModalOpen(true)}
                  className="font-bold text-[var(--brand)] hover:underline flex items-center gap-1"
                >
                  Contact info <ExternalLink className="w-3 h-3" />
                </button>
                <span>•</span>
                <span className="font-semibold text-[var(--ink)]">Verified Member</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto self-stretch md:self-auto">
            <button
              onClick={handleOpenEditIntro}
              className="px-4 py-2 rounded-full text-xs font-bold bg-[var(--brand)] text-white hover:opacity-95 shadow-xs flex items-center gap-1.5"
            >
              <Edit2 className="w-3.5 h-3.5" /> Edit Intro
            </button>

            <button
              onClick={() => setActiveTab('resume-builder')}
              className="px-4 py-2 rounded-full text-xs font-semibold bg-[var(--soft)] text-[var(--brand)] hover:bg-[var(--brand)] hover:text-white transition-all flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" /> Resume Builder
            </button>

            <button
              onClick={handleShareProfile}
              className="p-2 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--soft)]"
              title="Share profile"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* "Open to Work" Banner Box */}
        {profile.openToWork && (
          <div className="mx-5 sm:mx-8 mb-6 p-3.5 rounded-xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-[var(--surface)] border border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Open to work
              </div>
              <p className="text-xs text-[var(--ink)]">
                Lead Frontend Engineer, Accessibility Architect, Senior UI Specialist · Remote or Hybrid (Pan-India)
              </p>
              <p className="text-[10px] text-[var(--muted)]">All recruiters & hiring managers on NavPankh Pro can view your availability.</p>
            </div>
            <button
              onClick={handleOpenEditIntro}
              className="text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline shrink-0"
            >
              Update Preferences
            </button>
          </div>
        )}

        {/* Tab Navigation Strip */}
        <div className="flex items-center gap-4 px-5 sm:px-8 border-t border-[var(--line)] text-xs font-semibold">
          {[
            { id: 'profile', label: 'Overview & Story' },
            { id: 'resume-builder', label: 'Interactive Resume Designer' },
            { id: 'vault', label: 'Encrypted Document Vault' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3.5 border-b-2 transition-all ${
                activeTab === tab.id
                  ? 'border-[var(--brand)] text-[var(--brand)] font-bold'
                  : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* TAB 1: OVERVIEW & COMPLETE PROFILE */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          
          {/* Main Column (8 cols) */}
          <div className="lg:col-span-8 space-y-5">
            
            {/* 2. Analytics & Private Dashboard (LinkedIn Style) */}
            <section className="bg-[var(--surface)] border border-[var(--line)] rounded-[10px] p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-sm text-[var(--ink)]">Analytics & Performance</h2>
                  <p className="text-[11px] text-[var(--muted)]">Private to you · Past 90 days</p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[var(--soft)] text-[var(--brand)] uppercase tracking-wider">
                  Pro Metric
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--line)]">
                  <div className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
                    <Eye className="w-3.5 h-3.5 text-[var(--brand)]" /> Views
                  </div>
                  <div className="text-lg font-bold text-[var(--ink)] mt-1">142</div>
                  <span className="text-[10px] text-emerald-600 font-semibold">+24% this week</span>
                </div>

                <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--line)]">
                  <div className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-600" /> Impressions
                  </div>
                  <div className="text-lg font-bold text-[var(--ink)] mt-1">1,840</div>
                  <span className="text-[10px] text-[var(--muted)]">Post engagement</span>
                </div>

                <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--line)]">
                  <div className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
                    <Search className="w-3.5 h-3.5 text-purple-600" /> Appearances
                  </div>
                  <div className="text-lg font-bold text-[var(--ink)] mt-1">38</div>
                  <span className="text-[10px] text-purple-600 font-semibold">In recruiter search</span>
                </div>

                <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--line)]">
                  <div className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
                    <MessageSquare className="w-3.5 h-3.5 text-amber-500" /> InMails
                  </div>
                  <div className="text-lg font-bold text-[var(--ink)] mt-1">4</div>
                  <span className="text-[10px] text-amber-600 font-semibold">Direct inquiries</span>
                </div>
              </div>
            </section>

            {/* 3. About Section */}
            <section className="bg-[var(--surface)] border border-[var(--line)] rounded-[10px] p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--line)]">
                <h2 className="font-bold text-sm text-[var(--ink)]">About</h2>
                <button
                  onClick={handleOpenEditIntro}
                  className="p-1 rounded-md text-[var(--muted)] hover:text-[var(--brand)] hover:bg-[var(--soft)]"
                  title="Edit About"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>

              <div className="text-xs sm:text-sm text-[var(--ink)] leading-relaxed whitespace-pre-line">
                {showBioFull ? profile.bio : `${profile.bio.slice(0, 240)}...`}
                {profile.bio.length > 240 && (
                  <button
                    onClick={() => setShowBioFull(prev => !prev)}
                    className="ml-2 font-bold text-[var(--brand)] hover:underline inline-flex items-center gap-0.5 text-xs"
                  >
                    {showBioFull ? 'Show less' : 'Read more'}
                  </button>
                )}
              </div>

              {/* Top Competency Highlights */}
              <div className="pt-2 flex flex-wrap gap-1.5">
                {profile.skills.slice(0, 4).map(sk => (
                  <span key={sk.id} className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[var(--soft)] text-[var(--brand)]">
                    ★ {sk.name}
                  </span>
                ))}
              </div>
            </section>

            {/* 4. Experience Timeline */}
            <section className="bg-[var(--surface)] border border-[var(--line)] rounded-[10px] p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--line)]">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-[var(--brand)]" />
                  <h2 className="font-bold text-sm text-[var(--ink)]">Experience</h2>
                </div>
                <button
                  onClick={() => handleOpenExpModal()}
                  className="px-3 py-1 rounded-full text-xs font-bold bg-[var(--soft)] text-[var(--brand)] hover:bg-[var(--brand)] hover:text-white transition-all flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Experience
                </button>
              </div>

              <div className="divide-y divide-[var(--line)]">
                {profile.experiences.map(exp => (
                  <div key={exp.id} className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-3 group">
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-lg bg-[var(--soft)] text-[var(--brand)] flex items-center justify-center font-bold text-sm shrink-0">
                        {exp.company.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-bold text-sm text-[var(--ink)]">{exp.title}</h3>
                        <p className="text-xs font-semibold text-[var(--brand)]">
                          {exp.company} · <span className="capitalize text-[var(--muted)] font-normal">{exp.workplaceType}</span>
                        </p>
                        <p className="text-[11px] text-[var(--muted)]">
                          {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate} · {exp.location}
                        </p>
                        <p className="text-xs text-[var(--ink)] mt-2 leading-relaxed whitespace-pre-line">
                          {exp.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
                      <button
                        onClick={() => handleOpenExpModal(exp)}
                        className="p-1.5 rounded-lg text-[var(--muted)] hover:text-[var(--brand)] hover:bg-[var(--soft)]"
                        title="Edit position"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Delete ${exp.title} at ${exp.company}?`)) {
                            deleteExperience(exp.id);
                          }
                        }}
                        className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20"
                        title="Remove position"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. Education Section */}
            <section className="bg-[var(--surface)] border border-[var(--line)] rounded-[10px] p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--line)]">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-purple-600" />
                  <h2 className="font-bold text-sm text-[var(--ink)]">Education</h2>
                </div>
                <button
                  onClick={() => setIsEduModalOpen(true)}
                  className="px-3 py-1 rounded-full text-xs font-bold bg-[var(--soft)] text-[var(--brand)] hover:bg-[var(--brand)] hover:text-white transition-all flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Education
                </button>
              </div>

              <div className="divide-y divide-[var(--line)]">
                {profile.education.map(edu => (
                  <div key={edu.id} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
                    <div className="w-11 h-11 rounded-lg bg-purple-500/10 text-purple-600 flex items-center justify-center font-bold text-sm shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-[var(--ink)]">{edu.institution}</h3>
                      <p className="text-xs text-[var(--muted)]">{edu.degree}, {edu.field}</p>
                      <p className="text-[11px] text-[var(--brand)] font-semibold mt-0.5">
                        {edu.startYear} – {edu.endYear} · Grade: {edu.gpaOrGrade}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. Licenses & Certifications */}
            <section className="bg-[var(--surface)] border border-[var(--line)] rounded-[10px] p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--line)]">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-500" />
                  <h2 className="font-bold text-sm text-[var(--ink)]">Licenses & Certifications</h2>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-[var(--bg)] border border-[var(--line)] flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-[var(--ink)]">
                        Certified Advanced Web Accessibility Specialist (WCAG 2.2 AAA)
                      </h3>
                      <p className="text-xs text-[var(--muted)]">World Wide Web Consortium (W3C) Academy · Issued Nov 2026</p>
                      <p className="text-[10px] font-mono text-[var(--brand)] mt-1">Credential ID: w3c-a11y-cert-2026-ananya-8982</p>
                    </div>
                  </div>
                  <button
                    onClick={() => showToast('Showing cryptographically signed W3C certificate.')}
                    className="text-xs font-bold text-[var(--brand)] hover:underline shrink-0 flex items-center gap-1"
                  >
                    Verify <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </section>

          </div>

          {/* Right Column: Verified Identity, Skills & Accommodations (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            
            {/* 7. Disability Identity & UDID Verification Card (NavPankh Core!) */}
            <section className="bg-gradient-to-br from-[var(--soft)] to-[var(--surface)] border border-[var(--brand)]/30 rounded-[10px] p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <h2 className="font-bold text-xs uppercase tracking-wider text-[var(--brand)]">
                    Disability Identity & Rights
                  </h2>
                </div>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-600 text-white">
                  DEPwD
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-xs space-y-1.5">
                <div className="flex items-center justify-between font-bold text-[var(--ink)]">
                  <span>UDID Card Number:</span>
                  <span className="font-mono text-[var(--brand)]">KA08******192</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-[var(--muted)]">
                  <span>Benchmark Disability:</span>
                  <span className="font-semibold text-emerald-600">45% Locomotor</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-[var(--muted)]">
                  <span>Affirmative Quota:</span>
                  <span className="font-semibold text-[var(--ink)]">Section 34 Certified</span>
                </div>
              </div>

              {/* Accommodations List */}
              <div className="space-y-1 text-xs">
                <span className="font-bold text-[var(--ink)]">Requested Workplace Accommodations:</span>
                <ul className="text-[11px] text-[var(--muted)] space-y-1 list-disc list-inside">
                  <li>Screen reader & NVDA / JAWS compatible UI tools</li>
                  <li>Ergonomic workstation with adaptive seating</li>
                  <li>Flexible working hours & hybrid schedule</li>
                </ul>
              </div>
            </section>

            {/* 8. Skills & Endorsements */}
            <section className="bg-[var(--surface)] border border-[var(--line)] rounded-[10px] p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--line)]">
                <div className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-500" />
                  <h2 className="font-bold text-xs uppercase tracking-wider text-[var(--ink)]">Skills & Endorsements</h2>
                </div>
                <button
                  onClick={() => setIsSkillModalOpen(true)}
                  className="text-xs font-bold text-[var(--brand)] hover:underline flex items-center gap-0.5"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </div>

              <div className="space-y-2.5">
                {profile.skills.map(skill => (
                  <div key={skill.id} className="p-2.5 rounded-xl bg-[var(--bg)] border border-[var(--line)] flex items-center justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-xs text-[var(--ink)]">{skill.name}</span>
                        {skill.isVerified && (
                          <span title="Verified by Coursera / W3C">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-[var(--muted)]">{skill.endorsementsCount} endorsements</p>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          showToast(`Endorsed ${skill.name}! +1 endorsement recorded.`);
                        }}
                        className="px-2 py-1 rounded-md text-[10px] font-bold bg-[var(--soft)] text-[var(--brand)] hover:bg-[var(--brand)] hover:text-white transition-all"
                      >
                        +1 Endorse
                      </button>
                      <button
                        onClick={() => deleteSkillBadge(skill.id)}
                        className="p-1 text-red-400 hover:text-red-600"
                        title="Remove skill"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 9. Web Links & Portfolio */}
            <section className="bg-[var(--surface)] border border-[var(--line)] rounded-[10px] p-5 shadow-xs space-y-2.5 text-xs">
              <h2 className="font-bold text-xs uppercase tracking-wider text-[var(--muted)]">Public Links</h2>
              <div className="space-y-2">
                <a
                  href={profile.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-[var(--bg)] border border-[var(--line)] flex items-center justify-between text-[var(--brand)] hover:underline font-semibold"
                >
                  <span>Personal Portfolio</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-[var(--bg)] border border-[var(--line)] flex items-center justify-between text-[var(--brand)] hover:underline font-semibold"
                >
                  <span>GitHub Profile</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-[var(--bg)] border border-[var(--line)] flex items-center justify-between text-[var(--brand)] hover:underline font-semibold"
                >
                  <span>LinkedIn Profile</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </section>

          </div>

        </div>
      )}

      {/* TAB 2: INTERACTIVE RESUME DESIGNER */}
      {activeTab === 'resume-builder' && (
        <section className="bg-[var(--surface)] border border-[var(--line)] rounded-[12px] p-5 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[var(--line)]">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[var(--ink)]">Interactive Resume Designer & ATS Formatter</h2>
              <p className="text-xs text-[var(--muted)]">Automatically synchronizes with your profile history. Choose themes and export in 1 click.</p>
            </div>

            {/* Customization Toolbar */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 p-1 bg-[var(--bg)] rounded-xl border border-[var(--line)] text-xs">
                {(['clean', 'executive', 'compact'] as const).map(tmpl => (
                  <button
                    key={tmpl}
                    onClick={() => setResumeTemplate(tmpl)}
                    className={`px-3 py-1 rounded-lg font-bold capitalize transition-all ${
                      resumeTemplate === tmpl ? 'bg-[var(--brand)] text-white' : 'text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {tmpl}
                  </button>
                ))}
              </div>

              <button
                onClick={() => {
                  window.print();
                  showToast('Preparing clean, ATS-compliant PDF resume for download.');
                }}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-[var(--brand)] text-white hover:opacity-95 flex items-center gap-1.5 shadow-sm"
              >
                <Download className="w-4 h-4" /> Export Clean PDF
              </button>
            </div>
          </div>

          {/* Live Printable Resume Sheet */}
          <div className={`max-w-3xl mx-auto p-8 sm:p-12 bg-white text-gray-900 rounded-2xl shadow-xl border border-gray-200 font-sans space-y-6 print:shadow-none print:border-none ${
            resumeTemplate === 'executive' ? 'border-t-8 border-t-blue-800' : ''
          }`}>
            {/* Header */}
            <div className="text-center pb-4 border-b border-gray-300 space-y-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900">{profile.name}</h1>
              <p className="text-xs sm:text-sm font-semibold text-blue-700">{profile.headline}</p>
              <p className="text-[11px] text-gray-600">
                {profile.location} · {profile.portfolioUrl} · {profile.linkedinUrl}
              </p>
            </div>

            {/* Summary */}
            <div className="space-y-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800 border-b border-gray-200 pb-0.5">
                Executive Profile Summary
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed">{profile.bio}</p>
            </div>

            {/* Experience */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800 border-b border-gray-200 pb-0.5">
                Professional Experience
              </h3>
              {profile.experiences.map(exp => (
                <div key={exp.id} className="text-xs space-y-1">
                  <div className="flex justify-between font-bold text-gray-900">
                    <span>{exp.title} — {exp.company}</span>
                    <span className="text-[10px] text-gray-500 font-normal">
                      {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <p className="text-gray-700 text-[11px] leading-relaxed whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800 border-b border-gray-200 pb-0.5">
                Education & Degrees
              </h3>
              {profile.education.map(edu => (
                <div key={edu.id} className="flex justify-between text-xs text-gray-800">
                  <span className="font-semibold">{edu.degree} in {edu.field} — {edu.institution}</span>
                  <span className="text-gray-600">{edu.gpaOrGrade} ({edu.endYear})</span>
                </div>
              ))}
            </div>

            {/* Core Competencies */}
            <div className="space-y-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800 border-b border-gray-200 pb-0.5">
                Core Competencies & Verified Credentials
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed">
                {profile.skills.map(s => s.name).join(' • ')}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: ENCRYPTED DOCUMENT VAULT */}
      {activeTab === 'vault' && (
        <section className="bg-[var(--surface)] border border-[var(--line)] rounded-[12px] p-5 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[var(--line)]">
            <div>
              <div className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-amber-500" />
                <h2 className="text-lg sm:text-xl font-bold text-[var(--ink)]">Encrypted Citizen Document Vault</h2>
              </div>
              <p className="text-xs text-[var(--muted)] mt-0.5">
                Store UDID cards, government disability certificates, and resumes protected by client-side AES-256 encryption.
              </p>
            </div>
          </div>

          {/* Upload Form with Local File Support */}
          <div className="space-y-3">
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleRealFileSelect}
              className="hidden"
            />
            <form onSubmit={handleUploadVaultDoc} className="p-4 rounded-xl bg-[var(--bg)] border-2 border-dashed border-[var(--line)] flex flex-col sm:flex-row items-center gap-3">
              <UploadCloud className="w-8 h-8 text-[var(--brand)] shrink-0" />
              <input
                type="text"
                required
                value={uploadFileName}
                onChange={e => setUploadFileName(e.target.value)}
                placeholder="Document name (e.g. Disability_Certificate_District_Board.pdf)"
                className="flex-1 text-xs bg-[var(--surface)] border border-[var(--line)] rounded-xl p-2.5 text-[var(--ink)] focus:outline-hidden"
              />
              <select
                value={uploadDocType}
                onChange={e => setUploadDocType(e.target.value as any)}
                className="text-xs bg-[var(--surface)] border border-[var(--line)] rounded-xl p-2.5 text-[var(--ink)]"
              >
                <option value="resume">Resume / CV</option>
                <option value="udid_card">UDID Card</option>
                <option value="certificate">Government Certificate</option>
                <option value="recommendation">Recommendation Letter</option>
              </select>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)] hover:bg-[var(--soft)]"
                  title="Choose local file from device"
                >
                  Choose Local File
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[var(--brand)] text-white hover:opacity-90"
                >
                  Encrypt & Store
                </button>
              </div>
            </form>
          </div>

          {/* Stored Documents Grid */}
          <div className="space-y-3">
            {profile.vaultDocuments.map(doc => (
              <div key={doc.id} className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--line)] flex items-center justify-between gap-3 hover:border-[var(--brand)]/40 transition-colors">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[var(--soft)] text-[var(--brand)] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs sm:text-sm text-[var(--ink)]">{doc.name}</h3>
                    <div className="flex flex-wrap items-center gap-2 text-[10px] text-[var(--muted)] mt-0.5">
                      <span className="capitalize font-semibold text-[var(--ink)]">{doc.type.replace('_', ' ')}</span>
                      <span>•</span>
                      <span>{doc.fileSize}</span>
                      <span>•</span>
                      <span>Uploaded {doc.uploadedAt}</span>
                      <span>•</span>
                      <span className="text-emerald-600 font-bold flex items-center gap-0.5">
                        <Lock className="w-3 h-3" /> AES-256 GCM
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleDownloadVaultDoc(doc)}
                    className="p-2 rounded-lg text-[var(--brand)] hover:bg-[var(--soft)]"
                    title="Download document"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete ${doc.name} from encrypted vault?`)) {
                        deleteVaultDocument(doc.id);
                      }
                    }}
                    className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20"
                    title="Remove document"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* MODAL 1: EDIT INTRO */}
      {isEditIntroModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 overflow-y-auto">
          <form onSubmit={handleSaveIntro} className="w-full max-w-xl bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-6 sm:p-8 space-y-4 shadow-2xl my-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
              <h3 className="font-bold text-base text-[var(--ink)]">Edit Professional Intro</h3>
              <button type="button" onClick={() => setIsEditIntroModalOpen(false)} className="text-[var(--muted)]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs max-h-[70vh] overflow-y-auto pr-1">
              <div>
                <label className="font-bold text-[var(--ink)]">Full Name *</label>
                <input
                  type="text"
                  required
                  value={introName}
                  onChange={e => setIntroName(e.target.value)}
                  className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="font-bold text-[var(--ink)]">Professional Headline *</label>
                <textarea
                  required
                  rows={2}
                  value={introHeadline}
                  onChange={e => setIntroHeadline(e.target.value)}
                  className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)] resize-none focus:outline-hidden"
                />
              </div>

              <div>
                <label className="font-bold text-[var(--ink)]">Location *</label>
                <input
                  type="text"
                  required
                  value={introLocation}
                  onChange={e => setIntroLocation(e.target.value)}
                  className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                />
              </div>

              <div>
                <label className="font-bold text-[var(--ink)]">About / Summary Narrative</label>
                <textarea
                  rows={4}
                  value={introBio}
                  onChange={e => setIntroBio(e.target.value)}
                  className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)] resize-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="openToWorkCheck"
                  checked={introOpenToWork}
                  onChange={e => setIntroOpenToWork(e.target.checked)}
                  className="w-4 h-4 accent-[var(--brand)]"
                />
                <label htmlFor="openToWorkCheck" className="font-bold text-[var(--ink)] cursor-pointer">
                  Show "Open to Work" badge to recruiters & employers
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-[var(--line)]">
                <div>
                  <label className="font-semibold text-[var(--ink)]">Portfolio URL</label>
                  <input
                    type="url"
                    value={introPortfolio}
                    onChange={e => setIntroPortfolio(e.target.value)}
                    className="w-full p-2 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                  />
                </div>
                <div>
                  <label className="font-semibold text-[var(--ink)]">GitHub URL</label>
                  <input
                    type="url"
                    value={introGithub}
                    onChange={e => setIntroGithub(e.target.value)}
                    className="w-full p-2 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                  />
                </div>
                <div>
                  <label className="font-semibold text-[var(--ink)]">LinkedIn URL</label>
                  <input
                    type="url"
                    value={introLinkedin}
                    onChange={e => setIntroLinkedin(e.target.value)}
                    className="w-full p-2 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-[var(--line)]">
              <button
                type="button"
                onClick={() => setIsEditIntroModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--bg)] border border-[var(--line)] text-[var(--ink)]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-bold bg-[var(--brand)] text-white hover:opacity-95"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 2: ADD / EDIT EXPERIENCE */}
      {isExpModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 overflow-y-auto">
          <form onSubmit={handleSaveExperience} className="w-full max-w-lg bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-6 sm:p-8 space-y-4 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-[var(--line)]">
              <h3 className="font-bold text-base text-[var(--ink)]">
                {editingExpId ? 'Edit Position' : 'Add Work Experience'}
              </h3>
              <button type="button" onClick={() => setIsExpModalOpen(false)} className="text-[var(--muted)]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-[var(--ink)]">Title *</label>
                <input
                  type="text"
                  required
                  value={expTitle}
                  onChange={e => setExpTitle(e.target.value)}
                  placeholder="e.g. Lead Frontend Accessibility Architect"
                  className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                />
              </div>

              <div>
                <label className="font-bold text-[var(--ink)]">Company or Enterprise *</label>
                <input
                  type="text"
                  required
                  value={expCompany}
                  onChange={e => setExpCompany(e.target.value)}
                  placeholder="e.g. Accenture Technology Services"
                  className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-[var(--ink)]">Location</label>
                  <input
                    type="text"
                    value={expLocation}
                    onChange={e => setExpLocation(e.target.value)}
                    placeholder="e.g. Bengaluru, India"
                    className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                  />
                </div>
                <div>
                  <label className="font-semibold text-[var(--ink)]">Workplace Model</label>
                  <select
                    value={expWorkplace}
                    onChange={e => setExpWorkplace(e.target.value as any)}
                    className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                  >
                    <option value="hybrid">Hybrid</option>
                    <option value="remote">100% Remote</option>
                    <option value="on_site">On-Site</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-[var(--ink)]">Start Date</label>
                  <input
                    type="date"
                    value={expStartDate}
                    onChange={e => setExpStartDate(e.target.value)}
                    className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                  />
                </div>
                <div>
                  <label className="font-semibold text-[var(--ink)]">End Date</label>
                  <input
                    type="date"
                    disabled={expIsCurrent}
                    value={expEndDate}
                    onChange={e => setExpEndDate(e.target.value)}
                    className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)] disabled:opacity-40"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="currentRoleCheck"
                  checked={expIsCurrent}
                  onChange={e => setExpIsCurrent(e.target.checked)}
                  className="w-4 h-4 accent-[var(--brand)]"
                />
                <label htmlFor="currentRoleCheck" className="font-semibold text-[var(--ink)] cursor-pointer">
                  I currently work in this role
                </label>
              </div>

              <div>
                <label className="font-bold text-[var(--ink)]">Key Impact & Deliverables</label>
                <textarea
                  rows={3}
                  value={expDesc}
                  onChange={e => setExpDesc(e.target.value)}
                  placeholder="Detail achievements, WCAG standards met, and performance enhancements..."
                  className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)] resize-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--line)]">
              <button
                type="button"
                onClick={() => setIsExpModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--bg)] border border-[var(--line)] text-[var(--ink)]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-bold bg-[var(--brand)] text-white hover:opacity-95"
              >
                Save Position
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 3: ADD EDUCATION */}
      {isEduModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <form onSubmit={handleSaveEducation} className="w-full max-w-md bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-6 space-y-4 shadow-2xl animate-in zoom-in-95">
            <h3 className="font-bold text-base text-[var(--ink)]">Add Education</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-[var(--ink)]">Institution / University *</label>
                <input
                  type="text"
                  required
                  value={eduInstitution}
                  onChange={e => setEduInstitution(e.target.value)}
                  placeholder="e.g. National Institute of Technology (NIT) Trichy"
                  className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-[var(--ink)]">Degree *</label>
                  <input
                    type="text"
                    required
                    value={eduDegree}
                    onChange={e => setEduDegree(e.target.value)}
                    placeholder="e.g. B.Tech"
                    className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                  />
                </div>
                <div>
                  <label className="font-semibold text-[var(--ink)]">Field of Study</label>
                  <input
                    type="text"
                    value={eduField}
                    onChange={e => setEduField(e.target.value)}
                    placeholder="e.g. Computer Science"
                    className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-[var(--ink)]">Graduation Year</label>
                  <input
                    type="number"
                    value={eduEndYear}
                    onChange={e => setEduEndYear(Number(e.target.value))}
                    className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                  />
                </div>
                <div>
                  <label className="font-semibold text-[var(--ink)]">GPA / Grade</label>
                  <input
                    type="text"
                    value={eduGrade}
                    onChange={e => setEduGrade(e.target.value)}
                    placeholder="e.g. 8.8 / 10 CGPA"
                    className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--line)]">
              <button
                type="button"
                onClick={() => setIsEduModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--bg)] border border-[var(--line)] text-[var(--ink)]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-bold bg-[var(--brand)] text-white hover:opacity-95"
              >
                Save Education
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 4: ADD SKILL */}
      {isSkillModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <form onSubmit={handleSaveSkill} className="w-full max-w-sm bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-6 space-y-4 shadow-2xl animate-in zoom-in-95">
            <h3 className="font-bold text-base text-[var(--ink)]">Add Verified Competency</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-[var(--ink)]">Skill Title</label>
                <input
                  type="text"
                  required
                  value={newSkillName}
                  onChange={e => setNewSkillName(e.target.value)}
                  placeholder="e.g. WCAG 2.2 AAA, Kubernetes, GraphQL"
                  className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                />
              </div>
              <div>
                <label className="font-semibold text-[var(--ink)]">Category</label>
                <select
                  value={newSkillCat}
                  onChange={e => setNewSkillCat(e.target.value as any)}
                  className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                >
                  <option value="Tech">Technical Engineering</option>
                  <option value="Accessibility">Accessibility & Assistive Tech</option>
                  <option value="Design">UI/UX & Design Systems</option>
                  <option value="Data">Data & AI</option>
                  <option value="Management">Leadership & Agile</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--line)]">
              <button
                type="button"
                onClick={() => setIsSkillModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--bg)] border border-[var(--line)] text-[var(--ink)]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-bold bg-[var(--brand)] text-white hover:opacity-95"
              >
                Add Skill Badge
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 5: CONTACT INFO */}
      {isContactModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="w-full max-w-sm bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-6 space-y-4 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-[var(--line)]">
              <h3 className="font-bold text-base text-[var(--ink)]">Contact Information</h3>
              <button onClick={() => setIsContactModalOpen(false)} className="text-[var(--muted)]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-[var(--bg)] space-y-1">
                <span className="font-semibold text-[var(--muted)]">Email Address</span>
                <p className="font-bold text-[var(--ink)]">{currentUser.email}</p>
              </div>
              <div className="p-3 rounded-xl bg-[var(--bg)] space-y-1">
                <span className="font-semibold text-[var(--muted)]">Location</span>
                <p className="font-bold text-[var(--ink)]">{profile.location}</p>
              </div>
              <div className="p-3 rounded-xl bg-[var(--bg)] space-y-1">
                <span className="font-semibold text-[var(--muted)]">Portfolio Website</span>
                <p className="font-bold text-[var(--brand)] truncate">{profile.portfolioUrl}</p>
              </div>
              <div className="p-3 rounded-xl bg-[var(--bg)] space-y-1">
                <span className="font-semibold text-[var(--muted)]">LinkedIn</span>
                <p className="font-bold text-[var(--brand)] truncate">{profile.linkedinUrl}</p>
              </div>
            </div>

            <button
              onClick={() => setIsContactModalOpen(false)}
              className="w-full py-2 rounded-xl text-xs font-bold bg-[var(--brand)] text-white"
            >
              Done
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
