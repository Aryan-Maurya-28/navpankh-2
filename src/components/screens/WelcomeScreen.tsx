import { useApp } from '../../context/AppContext';
import { ASSETS } from '../../data/assets';
import { AppLanguage } from '../../data/translations';

export function WelcomeScreen() {
  const {
    navigateTo,
    accessibility,
    t,
    setLanguage,
    magnifyText,
    minimizeText,
    toggleHighContrast,
    toggleReadingRuler,
    speakText,
    isSpeaking,
    stopSpeaking,
  } = useApp();

  const handleTTS = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      speakText(
        `${t.welcomeTitle}. ${t.welcomeSubtitle}. ${t.getStarted}`,
        accessibility.language
      );
    }
  };

  const languages: AppLanguage[] = ['English', 'हिन्दी', 'தமிழ்', 'বাংলা'];

  return (
    <main className="flex flex-col relative w-full bg-[#f8fafc] min-h-screen text-[#0f172a]">
      <div className="flex flex-col w-full">
        {/* Sticky Accessibility Utility Bar */}
        <div className="sticky top-0 z-30 flex items-center justify-between px-4 py-1.5 bg-[#ffffff]/95 backdrop-blur-md shadow-2xs border-b border-[#cbd5e1]">
          {/* Zoom controls */}
          <div
            className="flex items-center bg-[#f1f5f9] rounded-full border border-[#cbd5e1] p-0.5"
            role="group"
            aria-label={t.magnifyText}
          >
            <button
              type="button"
              aria-label={t.minimizeText}
              title={t.minimizeText}
              disabled={accessibility.textScale === 'sm'}
              onClick={minimizeText}
              className="w-8 h-8 flex items-center justify-center rounded-full text-[#0f172a] hover:bg-[#e2e8f0] disabled:opacity-30 transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">zoom_out</span>
            </button>
            <span className="text-[11px] font-bold text-[#004d38] font-mono px-1.5 min-w-[34px] text-center select-none">
              {accessibility.textScale === 'sm'
                ? '90%'
                : accessibility.textScale === 'base'
                ? '100%'
                : accessibility.textScale === 'lg'
                ? '115%'
                : '130%'}
            </span>
            <button
              type="button"
              aria-label={t.magnifyText}
              title={t.magnifyText}
              disabled={accessibility.textScale === 'xl'}
              onClick={magnifyText}
              className="w-8 h-8 flex items-center justify-center rounded-full text-[#0f172a] hover:bg-[#e2e8f0] disabled:opacity-30 transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">zoom_in</span>
            </button>
          </div>

          <div className="flex items-center space-x-1.5">
            <button
              type="button"
              role="switch"
              aria-checked={accessibility.highContrast}
              aria-label={t.highContrast}
              onClick={toggleHighContrast}
              className={`h-9 px-2.5 flex items-center space-x-1 rounded-full text-xs font-bold transition-colors ${
                accessibility.highContrast
                  ? 'bg-[#000000] text-white ring-2 ring-black'
                  : 'bg-[#f1f5f9] text-[#0f172a] hover:bg-[#e2e8f0]'
              }`}
            >
              <span className="material-symbols-outlined text-base">contrast</span>
              <span className="hidden sm:inline">Contrast</span>
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={accessibility.readingRuler}
              aria-label={t.readingRuler}
              onClick={() => toggleReadingRuler()}
              className={`w-9 h-9 flex items-center justify-center rounded-full transition-colors ${
                accessibility.readingRuler
                  ? 'bg-[#004d38] text-white'
                  : 'bg-[#f1f5f9] text-[#0f172a] hover:bg-[#e2e8f0]'
              }`}
              title={t.readingRuler}
            >
              <span className="material-symbols-outlined text-base">straighten</span>
            </button>

            <button
              type="button"
              aria-label={isSpeaking ? t.pauseTTS : t.listenTTS}
              onClick={handleTTS}
              className={`w-9 h-9 flex items-center justify-center rounded-full transition-transform active:scale-95 ${
                isSpeaking
                  ? 'bg-[#b91c1c] text-white animate-pulse'
                  : 'bg-[#004d38] text-white'
              }`}
            >
              <span className="material-symbols-outlined text-base">
                {isSpeaking ? 'pause' : 'volume_up'}
              </span>
            </button>
          </div>
        </div>

        {/* Content Container */}
        <div className="flex flex-col px-4 pt-4 pb-12 space-y-6 max-w-lg mx-auto w-full">
          {/* Interactive Language Selector Tabs with Active Feedback */}
          <div className="flex flex-col items-center gap-1.5">
            <div className="text-[11px] font-bold text-[#64748b] uppercase tracking-wider flex items-center gap-1">
              <span className="material-symbols-outlined text-sm text-[#004d38]">translate</span>
              <span>{t.changeLanguage}</span>
            </div>
            <div
              role="tablist"
              aria-label="Language selection"
              className="inline-flex items-center p-1 rounded-full bg-[#f1f5f9] border border-[#cbd5e1] shadow-2xs"
            >
              {languages.map(lang => {
                const isSelected = accessibility.language === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setLanguage(lang)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-[#004d38] text-white shadow-xs'
                        : 'text-[#475569] hover:text-[#0f172a]'
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Emblem & Hero Section */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="relative w-32 h-32 flex items-center justify-center p-3 rounded-full bg-[#ffffff] shadow-xs border border-[#cbd5e1]">
              <img
                src={ASSETS.logo}
                alt="NavPankh Emblem"
                className="w-full h-full object-contain rounded-full"
              />
            </div>

            <div className="space-y-1.5">
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#f0fdf4] text-[#004d38] border border-[#bbf7d0] text-xs font-bold">
                <span className="material-symbols-outlined text-sm">verified</span>
                <span>{t.nationalInitiative}</span>
              </div>
              <h1 className="text-3xl font-extrabold text-[#0f172a] pt-1 tracking-tight">
                {t.welcomeTitle}
              </h1>
              <p className="text-base text-[#004d38] font-bold">
                {t.welcomeSubtitle}
              </p>
            </div>
          </div>

          {/* 3 Core Streams Highlights */}
          <div className="grid grid-cols-3 gap-2">
            <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-white border border-[#cbd5e1] text-center shadow-2xs">
              <div className="w-9 h-9 rounded-full bg-[#f0fdf4] text-[#004d38] flex items-center justify-center mb-1">
                <span className="material-symbols-outlined text-lg">school</span>
              </div>
              <span className="text-xs font-bold text-[#004d38]">{t.learnScholarshipsTab}</span>
              <span className="text-[10px] text-[#64748b]">₹31k/mo Grants</span>
            </div>

            <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-white border border-[#cbd5e1] text-center shadow-2xs">
              <div className="w-9 h-9 rounded-full bg-[#fff7ed] text-[#89250a] flex items-center justify-center mb-1">
                <span className="material-symbols-outlined text-lg">work</span>
              </div>
              <span className="text-xs font-bold text-[#89250a]">{t.earnCareersTab}</span>
              <span className="text-[10px] text-[#64748b]">4% Quota Roles</span>
            </div>

            <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-white border border-[#cbd5e1] text-center shadow-2xs">
              <div className="w-9 h-9 rounded-full bg-[#f1f5f9] text-[#475569] flex items-center justify-center mb-1">
                <span className="material-symbols-outlined text-lg">forum</span>
              </div>
              <span className="text-xs font-bold text-[#475569]">{t.navCommunity}</span>
              <span className="text-[10px] text-[#64748b]">28 States</span>
            </div>
          </div>

          {/* Verified Guarantee Cards */}
          <div className="flex flex-col space-y-2.5">
            <div className="flex items-start space-x-3 p-3.5 rounded-xl bg-white shadow-2xs border border-[#cbd5e1]">
              <div className="w-9 h-9 flex-shrink-0 rounded-lg bg-[#f0fdf4] text-[#004d38] flex items-center justify-center">
                <span className="material-symbols-outlined text-xl">verified_user</span>
              </div>
              <div className="space-y-0.5">
                <h2 className="text-xs font-bold text-[#0f172a] uppercase tracking-wider">{t.aadhaarDbtVerified}</h2>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Every scheme cited directly from the Ministry of Social Justice & Empowerment (DEPwD), UGC, and verified PSUs.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3.5 rounded-xl bg-white shadow-2xs border border-[#cbd5e1]">
              <div className="w-9 h-9 flex-shrink-0 rounded-lg bg-[#f1f5f9] text-[#0f172a] flex items-center justify-center">
                <span className="material-symbols-outlined text-xl">accessibility_new</span>
              </div>
              <div className="space-y-0.5">
                <h2 className="text-xs font-bold text-[#0f172a] uppercase tracking-wider">{t.screenReaderOptimized}</h2>
                <p className="text-xs text-[#475569] leading-relaxed">
                  High-contrast typography, text magnifier, line reading ruler, and native SpeechSynthesis voice readouts.
                </p>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col space-y-2.5 pt-2">
            <button
              type="button"
              aria-label={`${t.getStarted} - ${t.quickProfileSetup}`}
              onClick={() => navigateTo('onboarding')}
              className="w-full h-12 rounded-xl bg-[#004d38] hover:bg-[#003828] text-white font-bold text-sm flex items-center justify-center space-x-2 shadow-xs active:scale-[0.98] transition-all focus:outline-none focus:ring-2 focus:ring-[#004d38]"
            >
              <span>{t.getStarted} ({t.quickProfileSetup})</span>
              <span className="material-symbols-outlined text-lg" aria-hidden="true">arrow_forward</span>
            </button>

            <button
              type="button"
              aria-label={t.viewAllInDirectory}
              onClick={() => navigateTo('home')}
              className="w-full h-11 rounded-xl bg-white border border-[#cbd5e1] text-[#0f172a] font-bold text-xs flex items-center justify-center space-x-2 hover:bg-[#f8fafc] active:scale-[0.98] transition-all focus:outline-none focus:ring-2 focus:ring-[#004d38]"
            >
              <span>{t.viewAllInDirectory}</span>
            </button>

            <p className="text-center text-[11px] text-[#64748b] flex items-center justify-center space-x-1 pt-1">
              <span className="material-symbols-outlined text-xs text-[#004d38]" aria-hidden="true">shield</span>
              <span>Rights of Persons with Disabilities (RPwD) Act 2016 Compliant</span>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
