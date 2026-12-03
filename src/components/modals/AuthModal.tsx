import { useState } from 'react';
import { useApp } from '../../context/AppContext';

export function AuthModal() {
  const {
    isAuthModalOpen,
    setAuthModalOpen,
    login,
    register,
    quickDemoLogin,
    authUser,
  } = useApp();

  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  
  // Sign In states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Register states
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regHeadline, setRegHeadline] = useState('');
  const [regLocation, setRegLocation] = useState('');
  const [regUdid, setRegUdid] = useState('');
  const [regDisability, setRegDisability] = useState('');

  // UI status
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!isAuthModalOpen) return null;

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    if (!loginEmail.trim() || !loginPassword.trim()) {
      setErrorMessage('Please enter both your email and password.');
      return;
    }
    setLoading(true);
    const res = await login(loginEmail.trim(), loginPassword);
    setLoading(false);
    if (!res.success) {
      setErrorMessage(res.error || 'Invalid credentials. Please try again.');
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    if (!regName.trim() || !regEmail.trim() || !regPassword.trim()) {
      setErrorMessage('Please provide your name, email, and password.');
      return;
    }
    if (regPassword.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }
    setLoading(true);
    const res = await register({
      name: regName.trim(),
      email: regEmail.trim(),
      password: regPassword,
      headline: regHeadline.trim(),
      location: regLocation.trim(),
      udidNumber: regUdid.trim(),
      disabilityCategory: regDisability ? regDisability.split(',').map(s => s.trim()).filter(Boolean) : [],
    });
    setLoading(false);
    if (!res.success) {
      setErrorMessage(res.error || 'Registration failed.');
    }
  };

  const handleDemo = async () => {
    setLoading(true);
    setErrorMessage(null);
    const res = await quickDemoLogin();
    setLoading(false);
    if (!res.success) {
      setErrorMessage(res.error || 'Demo sign-in failed.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white dark:bg-[#242526] rounded-2xl border border-[#e0dfdc] dark:border-[#383b40] w-full max-w-md max-h-[92vh] overflow-y-auto p-5 sm:p-6 shadow-2xl relative">
        
        {/* Header with Close Button */}
        <div className="flex items-start justify-between pb-3 border-b border-[#e0dfdc] dark:border-[#383b40]">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#0a66c2] text-white flex items-center justify-center shadow-xs">
              <span className="material-symbols-outlined text-[24px]">diversity_3</span>
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#191919] dark:text-white leading-tight">
                {mode === 'signin' ? 'Sign in to NavPankh' : 'Join the PwD Network'}
              </h2>
              <span className="text-[11px] text-[#666666] dark:text-[#a0a0a0]">
                {mode === 'signin'
                  ? 'Access your saved UDID credentials & job matches'
                  : 'Empowering Persons with Disabilities across India'}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setAuthModalOpen(false)}
            className="text-[#666666] hover:text-[#191919] dark:hover:text-white p-1 rounded-full hover:bg-[#edf3f8] dark:hover:bg-[#1d2226] transition-colors"
            aria-label="Close dialog"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex p-1 bg-[#edf3f8] dark:bg-[#1d2226] rounded-xl mt-4 border border-[#e0dfdc] dark:border-[#383b40]">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setErrorMessage(null);
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              mode === 'signin'
                ? 'bg-white dark:bg-[#242526] text-[#0a66c2] dark:text-[#70b5f9] shadow-xs'
                : 'text-[#666666] dark:text-[#a0a0a0] hover:text-[#191919] dark:hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setErrorMessage(null);
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              mode === 'register'
                ? 'bg-white dark:bg-[#242526] text-[#0a66c2] dark:text-[#70b5f9] shadow-xs'
                : 'text-[#666666] dark:text-[#a0a0a0] hover:text-[#191919] dark:hover:text-white'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Error Alert Box */}
        {errorMessage && (
          <div className="mt-3 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-400 text-xs flex items-center gap-2 animate-in fade-in">
            <span className="material-symbols-outlined text-[18px]">error</span>
            <span>{errorMessage}</span>
          </div>
        )}

        {/* SIGN IN FORM */}
        {mode === 'signin' && (
          <form onSubmit={handleSignIn} className="mt-4 flex flex-col gap-3 text-xs">
            <div>
              <label className="font-bold text-[#191919] dark:text-white block mb-1">Email Address:</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={e => setLoginEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0a66c2]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-bold text-[#191919] dark:text-white">Password:</label>
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => !prev)}
                  className="text-[11px] font-semibold text-[#0a66c2] dark:text-[#70b5f9] hover:underline"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={loginPassword}
                onChange={e => setLoginPassword(e.target.value)}
                placeholder="Enter password..."
                className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0a66c2]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-2.5 rounded-lg bg-[#0a66c2] hover:bg-[#004182] text-white font-bold text-xs shadow-xs transition-colors disabled:opacity-50 flex items-center justify-center gap-1.5"
            >
              {loading ? (
                <>
                  <span className="material-symbols-outlined text-[16px] animate-spin">refresh</span>
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>

            {/* Quick Demo Login Option */}
            <div className="pt-2 border-t border-[#e0dfdc]/60 dark:border-[#383b40]/60 flex flex-col gap-2">
              <span className="text-[11px] text-center text-[#666666] dark:text-[#a0a0a0]">
                Or test instantly without typing:
              </span>
              <button
                type="button"
                onClick={handleDemo}
                disabled={loading}
                className="w-full py-2 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] text-[#0a66c2] dark:text-[#70b5f9] font-bold text-xs hover:bg-[#0a66c2]/10 transition-colors border border-[#e0dfdc] dark:border-[#383b40] flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px]">verified</span>
                <span>One-Click Demo Citizen Account</span>
              </button>
            </div>
          </form>
        )}

        {/* REGISTER FORM */}
        {mode === 'register' && (
          <form onSubmit={handleRegister} className="mt-4 flex flex-col gap-3 text-xs">
            <div>
              <label className="font-bold text-[#191919] dark:text-white block mb-1">Full Name:</label>
              <input
                type="text"
                required
                value={regName}
                onChange={e => setRegName(e.target.value)}
                placeholder="e.g. Sanya Iyer"
                className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="font-bold text-[#191919] dark:text-white block mb-1">Email Address:</label>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={e => setRegEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                />
              </div>
              <div>
                <label className="font-bold text-[#191919] dark:text-white block mb-1">Password (6+ chars):</label>
                <input
                  type="password"
                  required
                  value={regPassword}
                  onChange={e => setRegPassword(e.target.value)}
                  placeholder="Create password..."
                  className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-[#191919] dark:text-white block mb-1">Professional Headline / Role:</label>
              <input
                type="text"
                value={regHeadline}
                onChange={e => setRegHeadline(e.target.value)}
                placeholder="e.g. Accessibility Analyst • BCA Graduate"
                className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="font-bold text-[#191919] dark:text-white block mb-1">Location (City, State):</label>
                <input
                  type="text"
                  value={regLocation}
                  onChange={e => setRegLocation(e.target.value)}
                  placeholder="e.g. Pune, Maharashtra"
                  className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
                />
              </div>
              <div>
                <label className="font-bold text-[#191919] dark:text-white block mb-1">UDID Number (Optional):</label>
                <input
                  type="text"
                  value={regUdid}
                  onChange={e => setRegUdid(e.target.value)}
                  placeholder="e.g. MH2710119980004821"
                  className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white font-mono"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-[#191919] dark:text-white block mb-1">Disability Category (Optional):</label>
              <input
                type="text"
                value={regDisability}
                onChange={e => setRegDisability(e.target.value)}
                placeholder="e.g. Locomotor Disability, Visual Impairment"
                className="w-full p-2.5 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] border border-[#e0dfdc] dark:border-[#383b40] text-[#191919] dark:text-white"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-2.5 rounded-lg bg-[#0a66c2] hover:bg-[#004182] text-white font-bold text-xs shadow-xs transition-colors disabled:opacity-50 flex items-center justify-center gap-1.5"
            >
              {loading ? (
                <>
                  <span className="material-symbols-outlined text-[16px] animate-spin">refresh</span>
                  <span>Creating Account...</span>
                </>
              ) : (
                <span>Agree & Join NavPankh</span>
              )}
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
