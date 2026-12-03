import { Shield, ShieldAlert, ShieldCheck, ChevronRight, Bookmark, Sparkles, LogIn, Briefcase, FileText } from 'lucide-react';
import { useCareer } from '../context/CareerContext';

interface ProfileCardProps {
  onOpenLinkUdid: () => void;
  onViewProfile?: () => void;
  onOpenSignIn?: () => void;
  isUdidLinked?: boolean;
}

export function ProfileCard({ onOpenLinkUdid, onViewProfile, onOpenSignIn, isUdidLinked = false }: ProfileCardProps) {
  const { profile, savedJobIds, applications, currentUser, isLoggedIn } = useCareer();

  // If there is NO real login, DO NOT show a fake user with fake data!
  if (!isLoggedIn) {
    return (
      <div className="bg-[var(--surface)] rounded-[10px] border border-[var(--line)] overflow-hidden shadow-xs p-5 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-[var(--soft)] text-[var(--brand)] flex items-center justify-center font-bold">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-[var(--ink)]">Welcome to NavPankh</h3>
            <p className="text-[11px] text-[var(--muted)]">Civic & Career Portal for PwD</p>
          </div>
        </div>

        <p className="text-xs text-[var(--muted)] leading-relaxed">
          Platform exclusively for Persons with Disabilities in India under the RPwD Act 2016. Sign in to link your UDID card, track applications, and unlock affirmative opportunities.
        </p>

        <div className="space-y-2 pt-1">
          {onOpenSignIn && (
            <button
              type="button"
              onClick={onOpenSignIn}
              className="w-full py-2.5 px-3 rounded-xl text-xs font-bold bg-[var(--brand)] text-white hover:opacity-95 shadow-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In / Create Account</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenLinkUdid}
            className="w-full py-2 px-3 rounded-xl text-xs font-semibold border border-[var(--line)] bg-[var(--bg)] hover:bg-[var(--soft)] text-[var(--ink)] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Verify UDID Card</span>
          </button>
        </div>

        <div className="pt-3 border-t border-[var(--line)] flex items-center justify-between text-[11px] text-[var(--muted)]">
          <span>Mode: Guest Visitor</span>
          <span className="font-semibold text-emerald-600">Zero Synthetic Data</span>
        </div>
      </div>
    );
  }

  // When real user IS logged in: show genuine details and REAL metrics only
  const displayName = currentUser.name || profile.name;
  const displayHeadline = currentUser.headline || profile.headline || 'Divyangjan Member';
  const displayAvatar = currentUser.avatar || profile.avatar;

  // Genuine Completeness Score based on user's real input
  const hasExperience = profile.experiences.length > 0;
  const hasEducation = profile.education.length > 0;
  const hasSkills = profile.skills.length >= 3;
  const hasBio = Boolean(profile.bio);
  const hasDocs = profile.vaultDocuments.length > 0;

  let completeness = 20;
  if (isUdidLinked) completeness += 30;
  if (hasExperience) completeness += 15;
  if (hasEducation) completeness += 15;
  if (hasSkills) completeness += 10;
  if (hasBio) completeness += 5;
  if (hasDocs) completeness += 5;
  completeness = Math.min(100, completeness);

  return (
    <div className="bg-[var(--surface)] rounded-[10px] border border-[var(--line)] overflow-hidden shadow-xs hover:border-[var(--brand)]/30 transition-all">
      {/* Header Banner */}
      <div className="h-16 w-full bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 relative overflow-hidden">
        {profile.banner && (
          <img src={profile.banner} alt="Profile Cover" className="w-full h-full object-cover opacity-60" />
        )}
      </div>

      {/* Profile Overview */}
      <div className="px-4 pb-4 -mt-8 text-center relative flex flex-col items-center">
        {/* Avatar */}
        <button
          type="button"
          onClick={onViewProfile}
          className="relative group focus-visible:outline-3 rounded-full cursor-pointer"
          aria-label="View and edit your profile"
        >
          <div className="w-16 h-16 rounded-full p-0.5 bg-[var(--surface)] border-2 border-[var(--surface)] shadow-md overflow-hidden flex items-center justify-center">
            {displayAvatar ? (
              <img src={displayAvatar} alt={displayName} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full rounded-full bg-[var(--soft)] flex items-center justify-center font-bold text-[var(--brand)] text-lg">
                {displayName.slice(0, 2).toUpperCase()}
              </div>
            )}
          </div>
          {isUdidLinked && (
            <span
              className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[var(--surface)] flex items-center justify-center text-white text-[9px] font-bold"
              title="UDID Verified Citizen"
            >
              ✓
            </span>
          )}
        </button>

        {/* Name and Headline */}
        <button
          type="button"
          onClick={onViewProfile}
          className="text-sm font-bold text-[var(--ink)] hover:text-[var(--brand)] transition-colors mt-2 text-center"
        >
          {displayName}
        </button>
        
        <p className="text-[11px] text-[var(--muted)] line-clamp-2 mt-0.5 leading-snug">
          {displayHeadline}
        </p>

        {/* Profile Strength */}
        <div className="w-full mt-3 pt-3 border-t border-[var(--line)] text-left">
          <div className="flex items-center justify-between text-xs font-semibold mb-1">
            <span className="text-[var(--muted)]">Profile strength</span>
            <span className="text-[var(--brand)] font-bold">{completeness}%</span>
          </div>
          <div className="w-full bg-[var(--line)] h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-[var(--brand)] to-emerald-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${completeness}%` }}
            />
          </div>
        </div>

        {/* UDID Verification Status Badge */}
        <div className="w-full mt-3">
          {isUdidLinked ? (
            <div className="w-full py-1.5 px-2.5 rounded-lg bg-[var(--okbg)] border border-[var(--ok)]/30 text-[var(--ok)] text-xs font-semibold flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>UDID Verified</span>
              </div>
              <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded bg-emerald-600 text-white">Active</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenLinkUdid}
              className="w-full py-1.5 px-2.5 rounded-lg bg-[var(--warnbg)] border border-[var(--warn)]/30 text-[var(--warn)] text-xs font-semibold flex items-center justify-between hover:bg-[var(--warnbg)]/80 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Link UDID Card</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* REAL METRICS ONLY - ZERO FAKE DATA */}
        <div className="w-full mt-3 pt-3 border-t border-[var(--line)] text-left space-y-2 text-xs">
          <button
            type="button"
            onClick={onViewProfile}
            className="w-full flex items-center justify-between text-[var(--muted)] hover:text-[var(--ink)]"
          >
            <span className="flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5 text-amber-500" /> Saved Opportunities
            </span>
            <span className="font-bold text-[var(--ink)]">{savedJobIds.length}</span>
          </button>

          <button
            type="button"
            onClick={onViewProfile}
            className="w-full flex items-center justify-between text-[var(--muted)] hover:text-[var(--ink)]"
          >
            <span className="flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-[var(--brand)]" /> Job Applications
            </span>
            <span className="font-bold text-[var(--ink)]">{applications.length}</span>
          </button>

          <button
            type="button"
            onClick={onViewProfile}
            className="w-full flex items-center justify-between text-[var(--muted)] hover:text-[var(--ink)]"
          >
            <span className="flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-purple-500" /> Vault Documents
            </span>
            <span className="font-bold text-[var(--ink)]">{profile.vaultDocuments.length}</span>
          </button>
        </div>

        {/* 1-Click Profile Action */}
        <button
          type="button"
          onClick={onViewProfile}
          className="w-full mt-3 py-2 px-3 rounded-lg text-xs font-bold bg-[var(--soft)] text-[var(--brand)] hover:bg-[var(--brand)] hover:text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" /> View & Edit Profile
        </button>
      </div>
    </div>
  );
}
