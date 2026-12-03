import React, { useState } from 'react';
import { useCareer } from '../../context/CareerContext';
import {
  Settings,
  Shield,
  Download,
  Trash2,
  Lock,
  Eye,
  Key,
  CheckCircle2,
  X,
  AlertTriangle,
} from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const {
    profile,
    updateProfile,
    currentUser,
    setCurrentUser,
    jobs,
    applications,
    courses,
    posts,
    resetAllToDefaults,
    showToast,
  } = useCareer();

  const [visibility, setVisibility] = useState(profile.visibility);
  const [twoFactor, setTwoFactor] = useState(currentUser.twoFactorEnabled);

  if (!isOpen) return null;

  const handleSaveVisibility = (vis: typeof visibility) => {
    setVisibility(vis);
    updateProfile({ visibility: vis });
    showToast(`Profile visibility updated to: ${vis.toUpperCase()}`);
  };

  const handleToggle2FA = () => {
    const next = !twoFactor;
    setTwoFactor(next);
    setCurrentUser(prev => ({ ...prev, twoFactorEnabled: next }));
    showToast(next ? 'Two-Factor Authentication (2FA) enabled.' : '2FA disabled.');
  };

  const handleExportData = () => {
    const exportBundle = {
      user: currentUser,
      profile,
      applications,
      coursesEnrolled: courses.filter(c => c.isEnrolled),
      postsCreated: posts.filter(p => p.authorName === currentUser.name),
      exportedAt: new Date().toISOString(),
      formatVersion: '1.0-GDPR-Compliant',
    };

    const blob = new Blob([JSON.stringify(exportBundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NavPankh_Data_Export_${currentUser.name.replace(/\s+/g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('User archive JSON exported successfully.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 overflow-y-auto">
      <div className="w-full max-w-lg bg-[var(--surface)] border border-[var(--line)] rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 animate-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
          <div className="flex items-center gap-2.5">
            <Settings className="w-5 h-5 text-[var(--brand)]" />
            <h3 className="font-bold text-base text-[var(--ink)]">Privacy, Security & Data Controls</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-[var(--muted)] hover:bg-[var(--bg)]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visibility Setting */}
        <div className="space-y-2 text-xs">
          <label className="font-bold text-[var(--ink)] flex items-center gap-1.5">
            <Eye className="w-4 h-4 text-[var(--brand)]" /> Profile Discoverability
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'public', label: 'Public (All)' },
              { id: 'connections', label: 'Connections' },
              { id: 'private', label: 'Private (Incognito)' },
            ].map(v => (
              <button
                key={v.id}
                type="button"
                onClick={() => handleSaveVisibility(v.id as any)}
                className={`p-2.5 rounded-xl border text-center font-semibold transition-all ${
                  visibility === v.id
                    ? 'border-[var(--brand)] bg-[var(--soft)] text-[var(--brand)] ring-2 ring-[var(--brand)]/20'
                    : 'border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-[var(--muted)]">
            Controls whether recruiters and fellow learners can view your verified skill badges and portfolio links.
          </p>
        </div>

        {/* 2FA Toggle */}
        <div className="p-4 rounded-2xl bg-[var(--bg)] border border-[var(--line)] flex items-center justify-between">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink)]">
              <Shield className="w-4 h-4 text-emerald-600" /> Two-Factor Authentication (2FA)
            </div>
            <p className="text-[11px] text-[var(--muted)]">Requires authenticator app code during sign in.</p>
          </div>
          <button
            onClick={handleToggle2FA}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              twoFactor ? 'bg-emerald-600 text-white' : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--muted)]'
            }`}
          >
            {twoFactor ? 'Enabled' : 'Disabled'}
          </button>
        </div>

        {/* Data Export (GDPR / Indian DPDP Act) */}
        <div className="space-y-2 text-xs">
          <label className="font-bold text-[var(--ink)] flex items-center gap-1.5">
            <Download className="w-4 h-4 text-[var(--brand)]" /> Data Portability & Export
          </label>
          <p className="text-[11px] text-[var(--muted)]">
            Download your entire professional profile, job applications history, earned certificates, and messages in compliant JSON format.
          </p>
          <button
            onClick={handleExportData}
            className="w-full py-2.5 rounded-xl text-xs font-bold bg-[var(--bg)] border border-[var(--line)] hover:bg-[var(--soft)] text-[var(--ink)] flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4 text-[var(--brand)]" /> Export Complete Archive (JSON)
          </button>
        </div>

        {/* Reset / Account Deletion */}
        <div className="pt-3 border-t border-[var(--line)] space-y-2 text-xs">
          <label className="font-bold text-red-600 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" /> Reset / Clear Session Cache
          </label>
          <p className="text-[11px] text-[var(--muted)]">
            Clears all locally cached applications, custom posts, and resumes to guarantee a clean slate.
          </p>
          <button
            onClick={() => {
              if (window.confirm('Reset all cached test state and restore pristine baseline data?')) {
                resetAllToDefaults();
                onClose();
              }
            }}
            className="w-full py-2 rounded-xl text-xs font-semibold text-red-600 border border-red-500/30 hover:bg-red-50 dark:hover:bg-red-950/20"
          >
            Restore Fresh Baseline State
          </button>
        </div>

      </div>
    </div>
  );
};
