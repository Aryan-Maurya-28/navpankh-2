import { useState } from 'react';
import { useApp } from '../../context/AppContext';

export function ApplicationSupportModal() {
  const { isSupportModalOpen, setSupportModalOpen, profile } = useApp();

  const [assistanceType, setAssistanceType] = useState('NSP Scholarship Form Filling');
  const [preferredMode, setPreferredMode] = useState<'whatsapp' | 'audio-call' | 'sign-language'>('whatsapp');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isSupportModalOpen) return null;

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setSupportModalOpen(false);
    }, 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="support-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in"
    >
      <div className="relative w-full max-w-md bg-[#ffffff] rounded-2xl shadow-2xl border border-[#d9e4ed] p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between pb-2 border-b border-[#d9e4ed]">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#a0f3d4] text-[#002117] flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">support_agent</span>
            </span>
            <h2 id="support-modal-title" className="text-base font-bold text-[#131d23]">
              NavPankh Saathi Support
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={() => setSupportModalOpen(false)}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#6f7a74] hover:bg-[#eaf5ff]"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {isSubmitted ? (
          <div className="py-8 flex flex-col items-center text-center gap-2">
            <span className="w-12 h-12 rounded-full bg-[#a0f3d4] text-[#002117] flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">check_circle</span>
            </span>
            <h3 className="text-sm font-bold text-[#131d23]">Support Request Logged</h3>
            <p className="text-xs text-[#3f4944] max-w-xs">
              A trained NavPankh Saathi volunteer will reach out to you via {preferredMode} within 2 business hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleRequest} className="flex flex-col gap-3.5">
            <p className="text-xs text-[#3f4944] leading-relaxed">
              Volunteer peers guide you through portal uploads, UDID verification, and certificate attestation. Free and non-commercial.
            </p>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-[#131d23]" htmlFor="support-assistance-type">
                What do you need help with?
              </label>
              <select
                id="support-assistance-type"
                value={assistanceType}
                onChange={e => setAssistanceType(e.target.value)}
                className="w-full h-11 px-3 bg-[#f5faff] rounded-lg text-xs font-medium text-[#131d23] border border-[#bec9c3]/50 focus:outline-none focus:ring-2 focus:ring-[#005440]"
              >
                <option value="NSP Scholarship Form Filling">NSP Scholarship Form Filling</option>
                <option value="UDID Card Application / Renewal">UDID Card Application / Renewal</option>
                <option value="Assistive Tech Grant (ALIMCO ADIP)">Assistive Tech Grant (ALIMCO ADIP)</option>
                <option value="Resume Accessibility Review">Resume Accessibility Review</option>
                <option value="RPwD Quota Grievance Guidance">RPwD Quota Grievance Guidance</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-[#131d23]">Preferred Contact Mode</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'whatsapp', label: 'WhatsApp', icon: 'chat' },
                  { id: 'audio-call', label: 'Audio Call', icon: 'call' },
                  { id: 'sign-language', label: 'Sign Lang', icon: 'sign_language' },
                ].map(m => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPreferredMode(m.id as typeof preferredMode)}
                    className={`py-2 px-1 rounded-lg text-xs font-bold flex flex-col items-center gap-1 transition-colors ${
                      preferredMode === m.id
                        ? 'bg-[#005440] text-white'
                        : 'bg-[#e5eff9] text-[#131d23]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">{m.icon}</span>
                    <span>{m.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-[#131d23]" htmlFor="support-contact-number">
                Contact Number
              </label>
              <input
                id="support-contact-number"
                type="tel"
                value={phoneNumber}
                onChange={e => setPhoneNumber(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full h-11 px-3 bg-[#f5faff] rounded-lg text-xs font-medium text-[#131d23] border border-[#bec9c3]/50 focus:outline-none focus:ring-2 focus:ring-[#005440]"
              />
              <span className="text-[10px] text-[#3f4944]">Name linked: {profile.name}</span>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#d9e4ed]">
              <button
                type="button"
                onClick={() => setSupportModalOpen(false)}
                className="px-4 py-2 rounded-lg text-xs font-bold text-[#44617c] hover:bg-[#eaf5ff]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-[#005440] text-white text-xs font-bold shadow-sm hover:bg-[#0f6e56]"
              >
                Request Free Volunteer
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
