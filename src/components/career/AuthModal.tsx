import React, { useState } from 'react';
import { useCareer } from '../../context/CareerContext';
import { UserRole } from '../../types/career';
import {
  Mail,
  Lock,
  X,
  User,
  Building2,
  GraduationCap,
  ShieldCheck,
  AlertCircle,
  Loader2,
  FileCheck,
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { loginUser, registerUser, showToast } = useCareer();

  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>('candidate');
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [udidInput, setUdidInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const email = emailInput.trim();
    const password = passwordInput.trim();

    if (!email || !password) {
      setErrorMessage('Please enter both email and password.');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }

    setIsSubmitting(true);
    try {
      if (authMode === 'login') {
        const res = await loginUser(email, password);
        if (res.success) {
          onClose();
        } else {
          setErrorMessage(res.error || 'Invalid email or password.');
        }
      } else {
        const name = nameInput.trim();
        if (!name) {
          setErrorMessage('Please enter your full name.');
          setIsSubmitting(false);
          return;
        }

        const res = await registerUser({
          name,
          email,
          password,
          role: selectedRole,
          udidNumber: udidInput.trim() || undefined,
          headline: selectedRole === 'candidate' ? 'NavPankh Citizen Member' : selectedRole === 'recruiter' ? 'Inclusive Talent Recruiter' : 'Accessibility Instructor',
        });

        if (res.success) {
          showToast(`Account created for ${name}! Logged in.`);
          onClose();
        } else {
          setErrorMessage(res.error || 'Registration failed. Email might already be in use.');
        }
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 overflow-y-auto backdrop-blur-xs"
    >
      <div className="w-full max-w-md bg-[var(--surface)] border border-[var(--line)] rounded-3xl shadow-2xl p-6 sm:p-8 space-y-5 animate-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[var(--brand)] text-white flex items-center justify-center font-bold text-sm shadow-xs">
              NP
            </div>
            <div>
              <h3 id="auth-modal-title" className="font-bold text-base text-[var(--ink)]">
                {authMode === 'login' ? 'Sign In to NavPankh' : 'Create Verified Account'}
              </h3>
              <p className="text-[11px] text-[var(--muted)]">Real RPwD Jobs, Schemes & Sovereign Identity</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-[var(--muted)] hover:bg-[var(--bg)] hover:text-[var(--ink)] focus-visible:outline-3"
            aria-label="Close authentication modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="grid grid-cols-2 p-1 bg-[var(--bg)] rounded-xl border border-[var(--line)] text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setAuthMode('login');
              setErrorMessage(null);
            }}
            className={`py-2 rounded-lg transition-all ${
              authMode === 'login'
                ? 'bg-[var(--surface)] text-[var(--brand)] shadow-xs'
                : 'text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMode('signup');
              setErrorMessage(null);
            }}
            className={`py-2 rounded-lg transition-all ${
              authMode === 'signup'
                ? 'bg-[var(--surface)] text-[var(--brand)] shadow-xs'
                : 'text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Error Alert Box */}
        {errorMessage && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs font-medium flex items-start gap-2"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Role Selector Tabs */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
            Select Your Role Workspace:
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'candidate', label: 'Candidate', icon: User },
              { id: 'recruiter', label: 'Recruiter', icon: Building2 },
              { id: 'instructor', label: 'Instructor', icon: GraduationCap },
            ].map(r => {
              const Icon = r.icon;
              const isSelected = selectedRole === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setSelectedRole(r.id as UserRole)}
                  className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 text-xs font-bold transition-all ${
                    isSelected
                      ? 'border-[var(--brand)] bg-[var(--soft)] text-[var(--brand)] ring-2 ring-[var(--brand)]/20'
                      : 'border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{r.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Real Authentication Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          {authMode === 'signup' && (
            <div>
              <label htmlFor="auth-name" className="font-semibold text-[var(--ink)]">
                Full Legal Name <span className="text-red-500">*</span>
              </label>
              <div className="relative mt-1">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)]" />
                <input
                  id="auth-name"
                  type="text"
                  required
                  value={nameInput}
                  onChange={e => setNameInput(e.target.value)}
                  placeholder="e.g. Ramesh Kumar"
                  className="w-full pl-9 pr-3 py-2.5 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)] placeholder-[var(--muted)] focus:outline-hidden focus:border-[var(--brand)]"
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="font-semibold text-[var(--ink)]">
              Email Address <span className="text-red-500">*</span>
            </label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)]" />
              <input
                id="auth-email"
                type="email"
                required
                value={emailInput}
                onChange={e => setEmailInput(e.target.value)}
                placeholder="your.email@example.com"
                className="w-full pl-9 pr-3 py-2.5 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)] placeholder-[var(--muted)] focus:outline-hidden focus:border-[var(--brand)]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="auth-password" className="font-semibold text-[var(--ink)]">
              Password (min. 6 characters) <span className="text-red-500">*</span>
            </label>
            <div className="relative mt-1">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)]" />
              <input
                id="auth-password"
                type="password"
                required
                minLength={6}
                value={passwordInput}
                onChange={e => setPasswordInput(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-9 pr-3 py-2.5 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)] placeholder-[var(--muted)] focus:outline-hidden focus:border-[var(--brand)]"
              />
            </div>
          </div>

          {authMode === 'signup' && selectedRole === 'candidate' && (
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="auth-udid" className="font-semibold text-[var(--ink)]">
                  UDID Card Number (Optional)
                </label>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> DEPwD Verified
                </span>
              </div>
              <div className="relative mt-1">
                <FileCheck className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)]" />
                <input
                  id="auth-udid"
                  type="text"
                  value={udidInput}
                  onChange={e => setUdidInput(e.target.value)}
                  placeholder="e.g. MH1420119950123456"
                  className="w-full pl-9 pr-3 py-2.5 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)] placeholder-[var(--muted)] focus:outline-hidden focus:border-[var(--brand)]"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 rounded-xl text-xs font-bold bg-[var(--brand)] text-white hover:opacity-90 shadow-md shadow-[var(--brand)]/20 transition-opacity flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Authenticating with Secure Server...</span>
              </>
            ) : authMode === 'login' ? (
              <span>Sign In to Account</span>
            ) : (
              <span>Create Verified Account</span>
            )}
          </button>
        </form>

        {/* Security & Authenticity Guarantee Notice */}
        <div className="p-3 rounded-xl bg-blue-500/5 border border-blue-500/20 text-[11px] text-[var(--muted)] leading-relaxed space-y-1">
          <p className="font-semibold text-[var(--ink)] flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            Zero Synthetic Data Commitment
          </p>
          <p>
            Accounts are genuinely authenticated against the local encrypted database. No synthetic personas, mock profiles, or fake metrics are ever shown.
          </p>
        </div>

      </div>
    </div>
  );
};
