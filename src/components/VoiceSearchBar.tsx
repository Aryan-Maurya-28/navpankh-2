import { useState } from 'react';
import { useVoiceRecognition } from '../hooks/useVoiceRecognition';
import { useApp } from '../context/AppContext';
import { OpportunityStream } from '../types';

interface VoiceSearchBarProps {
  id: string;
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  onSearchSubmit?: (query: string, detectedStream?: OpportunityStream) => void;
  showQuickPrompts?: boolean;
  activeStream?: OpportunityStream;
  onStreamChange?: (stream: OpportunityStream) => void;
  autoFocusOnVoiceResult?: boolean;
  className?: string;
}

export function VoiceSearchBar({
  id,
  label = 'Search Opportunities',
  placeholder = 'Search central scholarships, inclusive jobs, or quota...',
  value,
  onChange,
  onSearchSubmit,
  showQuickPrompts = true,
  activeStream,
  onStreamChange,
  className = '',
}: VoiceSearchBarProps) {
  const { accessibility } = useApp();
  const [voiceAnnouncement, setVoiceAnnouncement] = useState('');
  const [showVoiceHelp, setShowVoiceHelp] = useState(false);
  const [showSuggestionsModal, setShowSuggestionsModal] = useState(false);
  const [suggestionTab, setSuggestionTab] = useState<'schemes' | 'careers' | 'disability' | 'voice_commands'>('schemes');

  // Map app's selected language to BCP 47 language code for SpeechRecognition
  const recognitionLang = (() => {
    switch (accessibility.language) {
      case 'हिन्दी':
        return 'hi-IN';
      case 'தமிழ்':
        return 'ta-IN';
      case 'বাংলা':
        return 'bn-IN';
      default:
        return 'en-IN';
    }
  })();

  const handleVoiceFinal = (finalText: string) => {
    let cleanText = finalText.trim();
    setVoiceAnnouncement(`Voice captured: "${cleanText}"`);

    // Voice command stream intelligence
    const lower = cleanText.toLowerCase();
    let detectedStream: OpportunityStream | undefined = undefined;

    if (
      lower.includes('scholarship') ||
      lower.includes('learn') ||
      lower.includes('fellowship') ||
      lower.includes('education') ||
      lower.includes('tuition') ||
      lower.includes('grant') ||
      lower.includes('adip')
    ) {
      detectedStream = 'learn';
    } else if (
      lower.includes('job') ||
      lower.includes('earn') ||
      lower.includes('work') ||
      lower.includes('hiring') ||
      lower.includes('vacancy') ||
      lower.includes('salary') ||
      lower.includes('officer') ||
      lower.includes('analyst') ||
      lower.includes('engineer')
    ) {
      detectedStream = 'earn';
    }

    // Strip common leading trigger phrases like "search for", "find me", "show me"
    const cleanedQuery = cleanText
      .replace(/^(search for|find me|look for|show me|search|find|give me)\s+/i, '')
      .trim();

    if (cleanedQuery) {
      cleanText = cleanedQuery;
    }

    onChange(cleanText);

    if (detectedStream && onStreamChange && activeStream !== detectedStream) {
      onStreamChange(detectedStream);
    }

    if (onSearchSubmit) {
      onSearchSubmit(cleanText, detectedStream);
    }
  };

  const {
    isListening,
    interimTranscript,
    error: voiceError,
    isSupported,
    startListening,
    stopListening,
    resetTranscript,
  } = useVoiceRecognition({
    lang: recognitionLang,
    onFinalTranscript: handleVoiceFinal,
    onError: errMsg => {
      setVoiceAnnouncement(`Voice search error: ${errMsg}`);
    },
  });

  const toggleListening = () => {
    if (isListening) {
      stopListening();
      setVoiceAnnouncement('Stopped voice listening.');
    } else {
      resetTranscript();
      setVoiceAnnouncement(
        `Microphone activated. Listening in ${accessibility.language} (SpeechRecognition API)... Speak your search query now.`
      );
      startListening(recognitionLang);
    }
  };

  const handleClear = () => {
    onChange('');
    resetTranscript();
    setVoiceAnnouncement('Search cleared.');
  };

  const handleApplySuggestion = (text: string, stream?: OpportunityStream) => {
    onChange(text);
    if (stream && onStreamChange) {
      onStreamChange(stream);
    }
    if (onSearchSubmit) {
      onSearchSubmit(text, stream);
    }
    setShowSuggestionsModal(false);
    setVoiceAnnouncement(`Applied search filter: ${text}`);
  };

  // Structured high-value suggestions categorized for clarity & professionalism
  const schemeSuggestions = [
    {
      title: 'Post-Matric Scholarship (DEPwD)',
      query: 'Post-Matric Scholarship',
      stream: 'learn' as OpportunityStream,
      amount: '₹50,000/yr + Allowance',
      authority: 'Ministry of Social Justice & Empowerment',
      badge: 'Direct Benefit Transfer (DBT)',
    },
    {
      title: 'National Fellowship for PwD (NFPwD)',
      query: 'National Fellowship',
      stream: 'learn' as OpportunityStream,
      amount: '₹31,000 - ₹35,000/mo',
      authority: 'UGC & DEPwD Doctoral Fellowship',
      badge: 'JRF / Ph.D. Research',
    },
    {
      title: 'Top Class Education (IIT / IIM / AIIMS)',
      query: 'Top Class Education',
      stream: 'learn' as OpportunityStream,
      amount: 'Full Tuition (Up to ₹2.0L) + Living',
      authority: 'Premier National Institutions',
      badge: 'Merit-Based Quota',
    },
    {
      title: 'ADIP Free Assistive Equipment Grant',
      query: 'ADIP Scheme',
      stream: 'learn' as OpportunityStream,
      amount: '100% Free Subsidy (Wheelchairs / Braille)',
      authority: 'ALIMCO & DEPwD',
      badge: 'Modern Aids & Appliances',
    },
  ];

  const careerSuggestions = [
    {
      title: 'Accessibility QA & Tester (100% Remote)',
      query: 'Accessibility QA',
      stream: 'earn' as OpportunityStream,
      amount: '₹6.5 - 8.5 LPA',
      authority: 'Infosys Diversity & Inclusion',
      badge: 'Screen Reader Stack',
    },
    {
      title: 'Specialist Cadre Officer (4% PwD Quota)',
      query: 'Specialist Cadre Officer',
      stream: 'earn' as OpportunityStream,
      amount: '₹11.5 - 14.8 LPA',
      authority: 'State Bank of India (Public Sector)',
      badge: 'Sec. 34 Govt Quota',
    },
    {
      title: 'Systems Engineer — Neurodiversity Track',
      query: 'Systems Engineer',
      stream: 'earn' as OpportunityStream,
      amount: '₹7.2 - 9.6 LPA',
      authority: 'Tata Consultancy Services (TCS)',
      badge: 'Sensory-Friendly / Flexible',
    },
    {
      title: 'Associate Data Analyst (Remote)',
      query: 'Data Analyst',
      stream: 'earn' as OpportunityStream,
      amount: '₹6.5 - 8.5 LPA',
      authority: 'TechMahindra Inclusion Cell',
      badge: 'Work From Home',
    },
  ];

  const disabilitySuggestions = [
    {
      title: 'Locomotor & Physical Disability',
      query: 'Locomotor',
      desc: 'Wheelchair access, zero-step campuses, ergonomic desks, and transit accommodations',
      stream: undefined,
    },
    {
      title: 'Visual Impairment & Low Vision',
      query: 'Visual Impairment',
      desc: 'Screen reader (NVDA/JAWS) workflows, Braille materials, and reader allowances',
      stream: undefined,
    },
    {
      title: 'Hearing & Speech Impairment',
      query: 'Hearing',
      desc: 'Indian Sign Language (ISL) interpreters, digital captioning, and text-based channels',
      stream: undefined,
    },
    {
      title: 'Neurodivergence (ADHD / Autism / Dyslexia)',
      query: 'Neurodiversity',
      desc: 'Quiet workstations, structured routines, assistive dyslexia fonts, and buddy mentors',
      stream: undefined,
    },
  ];

  const voiceCommandTips = [
    {
      command: '"Search Post-Matric scholarship"',
      action: 'Automatically sets search query and selects Learn stream',
    },
    {
      command: '"Remote software jobs"',
      action: 'Finds work-from-home vacancies and selects Earn stream',
    },
    {
      command: '"National fellowship for Ph.D."',
      action: 'Loads UGC doctoral research grants with stipend details',
    },
    {
      command: '"Assistive equipment grants"',
      action: 'Searches ALIMCO ADIP motorized wheelchair & Braille grants',
    },
    {
      command: '"State Bank of India specialist officer"',
      action: 'Filters government 4% Section 34 reserved public officer roles',
    },
  ];

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {/* Live announcement region for Screen Readers */}
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {voiceAnnouncement}
      </div>

      {/* Header Label, Suggestions Trigger, and Voice Indicator */}
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-xs font-bold text-[#0f172a] flex items-center gap-1.5">
          <span>{label}</span>
          <span className="px-2 py-0.5 rounded-md bg-[#004d38]/10 text-[#004d38] text-[10px] font-bold border border-[#004d38]/20 inline-flex items-center gap-1">
            <span className="material-symbols-outlined text-[12px]" aria-hidden="true">mic</span>
            <span>Voice & Text</span>
          </span>
        </label>

        <div className="flex items-center gap-2">
          {/* Smart Suggestions Modal Button */}
          <button
            type="button"
            onClick={() => setShowSuggestionsModal(true)}
            aria-haspopup="dialog"
            aria-expanded={showSuggestionsModal}
            className="text-[11px] text-[#004d38] hover:text-[#003828] font-bold flex items-center gap-1 bg-[#eaf5ff] px-2 py-0.5 rounded-md border border-[#c4dcf2] transition-colors focus:outline-none focus:ring-1 focus:ring-[#004d38]"
          >
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">auto_awesome</span>
            <span>Explore Suggestions</span>
          </button>

          {/* Voice Tips Trigger */}
          <button
            type="button"
            onClick={() => setShowVoiceHelp(!showVoiceHelp)}
            className="text-[11px] text-[#475569] hover:text-[#0f172a] font-medium flex items-center gap-0.5 focus:outline-none focus:ring-1 focus:ring-[#004d38] rounded"
            aria-expanded={showVoiceHelp}
            aria-controls={`${id}-voice-help`}
            aria-label="Toggle voice search tips and instructions"
          >
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">help_outline</span>
            <span>Tips</span>
          </button>
        </div>
      </div>

      {/* Search Input Box with Mic button */}
      <div
        className={`relative flex items-center bg-[#ffffff] rounded-xl transition-all border ${
          isListening
            ? 'border-[#b91c1c] ring-2 ring-[#fee2e2] shadow-sm'
            : 'border-[#cbd5e1] hover:border-[#94a3b8] focus-within:border-[#004d38] focus-within:ring-2 focus-within:ring-[#004d38]/20 shadow-2xs'
        }`}
      >
        <button
          type="button"
          aria-label={value ? `Search for ${value}` : 'Search'}
          onClick={() => {
            if (onSearchSubmit && value.trim()) {
              onSearchSubmit(value.trim());
            }
          }}
          className="absolute left-2.5 p-1 rounded-md text-[#64748b] hover:text-[#004d38] transition-colors focus:outline-none focus:ring-1 focus:ring-[#004d38]"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            search
          </span>
        </button>

        <input
          id={id}
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && onSearchSubmit) {
              onSearchSubmit(value);
            }
          }}
          placeholder={isListening ? `Listening in ${accessibility.language}... speak now` : placeholder}
          className="w-full bg-transparent pl-11 pr-24 py-3 text-[#0f172a] text-sm font-medium focus:outline-none placeholder:text-[#94a3b8]"
          aria-label={label}
        />

        <div className="absolute right-1.5 flex items-center gap-1">
          {/* Clear text button */}
          {value && !isListening && (
            <button
              type="button"
              aria-label="Clear search query text"
              onClick={handleClear}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-[#64748b] hover:bg-[#f1f5f9] hover:text-[#0f172a] transition-colors focus:outline-none focus:ring-1 focus:ring-[#004d38]"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
            </button>
          )}

          {/* SpeechRecognition Microphone Button */}
          <button
            type="button"
            role="switch"
            aria-checked={isListening}
            aria-label={
              isListening
                ? 'Speech recognition active. Click to stop voice input.'
                : `Search by voice command (${accessibility.language}) using browser SpeechRecognition API`
            }
            title={
              isListening
                ? 'Listening now... Click to stop.'
                : `Click to speak search query in ${accessibility.language}`
            }
            onClick={toggleListening}
            className={`min-w-[40px] min-h-[40px] px-2 flex items-center justify-center rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#004d38] ${
              isListening
                ? 'bg-[#b91c1c] text-white shadow-sm animate-pulse'
                : 'bg-[#f0fdf4] text-[#004d38] border border-[#bbf7d0] hover:bg-[#004d38] hover:text-white'
            }`}
          >
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
              style={{ fontVariationSettings: isListening ? "'FILL' 1" : "'FILL' 0" }}
            >
              {isListening ? 'graphic_eq' : 'mic'}
            </span>
          </button>
        </div>
      </div>

      {/* Active Listening Status Card */}
      {isListening && (
        <div
          role="status"
          aria-live="assertive"
          aria-atomic="true"
          className="p-3 rounded-xl bg-[#fff1f2] border border-[#fecdd3] shadow-xs flex flex-col gap-2 animate-in fade-in"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e11d48] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#e11d48]"></span>
              </span>
              <span className="text-xs font-bold text-[#9f1239]">
                Listening ({recognitionLang}) — Browser SpeechRecognition
              </span>
            </div>

            {/* Audio Waveform visualization */}
            <div className="flex items-center gap-1 h-3.5" aria-hidden="true">
              <span className="w-1 bg-[#e11d48] rounded-full animate-bounce [animation-delay:-0.3s] h-2.5"></span>
              <span className="w-1 bg-[#e11d48] rounded-full animate-bounce [animation-delay:-0.15s] h-3.5"></span>
              <span className="w-1 bg-[#e11d48] rounded-full animate-bounce [animation-delay:-0.45s] h-2"></span>
              <span className="w-1 bg-[#e11d48] rounded-full animate-bounce h-3.5"></span>
            </div>

            <button
              type="button"
              onClick={stopListening}
              aria-label="Finish speaking and process captured query"
              className="px-2.5 py-1 rounded bg-[#9f1239] text-white text-[11px] font-bold hover:bg-[#881337] transition-colors focus:outline-none focus:ring-1 focus:ring-white"
            >
              Finish Speaking
            </button>
          </div>

          {/* Real-time Transcript Preview */}
          <div className="bg-white/90 p-2 rounded-lg border border-[#fecdd3]">
            <p className="text-xs text-[#0f172a] leading-relaxed">
              {interimTranscript ? (
                <span>
                  <strong className="text-[#9f1239] font-bold">Transcribing: </strong>
                  {interimTranscript}
                </span>
              ) : (
                <span className="text-[#64748b] italic">
                  Speak clearly into microphone... e.g. "Post-Matric scholarship" or "Remote accessibility tester"
                </span>
              )}
            </p>
          </div>
        </div>
      )}

      {/* Voice Error Notice */}
      {voiceError && !isListening && (
        <div
          role="alert"
          aria-live="assertive"
          className="p-2.5 rounded-lg bg-[#fff1f2] border border-[#fecdd3] flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="material-symbols-outlined text-[#e11d48] text-[18px] shrink-0" aria-hidden="true">
              mic_off
            </span>
            <span className="text-xs text-[#9f1239] leading-tight font-medium truncate">
              {voiceError}
            </span>
          </div>
          <button
            type="button"
            onClick={() => startListening(recognitionLang)}
            className="text-[11px] font-bold text-[#e11d48] underline hover:no-underline shrink-0 focus:outline-none"
            aria-label="Retry microphone speech recognition"
          >
            Retry Mic
          </button>
        </div>
      )}

      {/* Browser Support Fallback Badge if not natively available */}
      {!isSupported && (
        <div className="text-[11px] text-[#475569] bg-[#f8fafc] px-3 py-1.5 rounded-lg border border-[#e2e8f0] flex items-center gap-1.5" role="note">
          <span className="material-symbols-outlined text-[15px] text-[#004d38]" aria-hidden="true">info</span>
          <span>Web Speech API is running in emulation mode. Click any suggestion below to test queries.</span>
        </div>
      )}

      {/* Voice Help Tips Dropdown */}
      {showVoiceHelp && (
        <section
          id={`${id}-voice-help`}
          aria-label="Voice search tips and guidance"
          className="p-3 bg-[#f8fafc] rounded-xl border border-[#cbd5e1] flex flex-col gap-2 text-xs text-[#0f172a]"
        >
          <div className="flex items-center justify-between">
            <strong className="font-bold flex items-center gap-1.5 text-[#004d38]">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">record_voice_over</span>
              Voice Search Guidance
            </strong>
            <button
              type="button"
              onClick={() => setShowVoiceHelp(false)}
              className="text-[#64748b] hover:text-[#0f172a] focus:outline-none focus:ring-1 focus:ring-[#004d38] rounded"
              aria-label="Close voice search tips"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">close</span>
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#334155] text-[11px]">
            <div className="p-2 bg-white rounded-lg border border-[#e2e8f0]">
              <span className="font-bold text-[#004d38] block mb-0.5">Scholarships & Education</span>
              <span>Say "Post-Matric", "National Fellowship", or "College tuition" to automatically filter scholarships.</span>
            </div>
            <div className="p-2 bg-white rounded-lg border border-[#e2e8f0]">
              <span className="font-bold text-[#89250a] block mb-0.5">Corporate & Quota Jobs</span>
              <span>Say "Remote jobs", "Specialist officer", or "Inclusive hiring" to automatically filter careers.</span>
            </div>
          </div>
        </section>
      )}

      {/* Quick Suggestion Pills */}
      {showQuickPrompts && (
        <nav aria-label="Suggested search filters" className="pt-1">
          <ul
            role="list"
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 -mx-1 px-1 scrollbar-none list-none m-0"
          >
            <li className="shrink-0 flex items-center gap-0.5 text-[10px] uppercase font-bold text-[#64748b] tracking-wider mr-0.5" aria-hidden="true">
              <span className="material-symbols-outlined text-[12px] text-[#004d38]">bolt</span>
              Suggested:
            </li>
            {[
              { text: 'Post-Matric Scholarship', label: 'Post-Matric (DEPwD)', stream: 'learn' as OpportunityStream },
              { text: 'National Fellowship', label: 'National Fellowship (JRF)', stream: 'learn' as OpportunityStream },
              { text: 'Accessibility QA', label: 'Remote QA (Infosys)', stream: 'earn' as OpportunityStream },
              { text: 'Specialist Cadre Officer', label: 'SBI 4% Quota', stream: 'earn' as OpportunityStream },
              { text: 'ADIP Scheme', label: 'Assistive Tech Grant', stream: 'learn' as OpportunityStream },
              { text: 'Locomotor', label: 'Wheelchair / Locomotor', stream: undefined },
            ].map(item => (
              <li key={item.text} role="listitem" className="shrink-0">
                <button
                  type="button"
                  aria-label={`Search for ${item.text}`}
                  onClick={() => handleApplySuggestion(item.text, item.stream)}
                  className="whitespace-nowrap px-2.5 py-1 rounded-lg bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#0f172a] text-[11px] font-semibold transition-colors border border-[#cbd5e1]/60 active:scale-95 focus:outline-none focus:ring-1 focus:ring-[#004d38]"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Comprehensive Smart Suggestions Modal */}
      {showSuggestionsModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="suggestions-modal-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
        >
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl border border-[#cbd5e1] overflow-hidden flex flex-col max-h-[85vh]">
            {/* Modal Header */}
            <div className="p-4 bg-[#f8fafc] border-b border-[#e2e8f0] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-[#004d38]/10 text-[#004d38] flex items-center justify-center font-bold" aria-hidden="true">
                  <span className="material-symbols-outlined text-[20px]">manage_search</span>
                </span>
                <div>
                  <h3 id="suggestions-modal-title" className="text-sm font-bold text-[#0f172a]">
                    Verified Opportunity & Search Directory
                  </h3>
                  <p className="text-[11px] text-[#64748b]">
                    Categorized government schemes, corporate DEI roles, and disability filters
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowSuggestionsModal(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#64748b] hover:bg-[#e2e8f0] hover:text-[#0f172a] transition-colors focus:outline-none focus:ring-1 focus:ring-[#004d38]"
                aria-label="Close suggestions directory"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">close</span>
              </button>
            </div>

            {/* Category Navigation Tabs */}
            <div
              role="tablist"
              aria-label="Suggestion directory categories"
              className="flex border-b border-[#e2e8f0] bg-white overflow-x-auto scrollbar-none px-2 pt-2 gap-1"
            >
              {[
                { id: 'schemes', label: 'Central Schemes', icon: 'school' },
                { id: 'careers', label: 'DEI & Quota Jobs', icon: 'work' },
                { id: 'disability', label: 'RPwD Categories', icon: 'accessible' },
                { id: 'voice_commands', label: 'Voice Commands', icon: 'mic' },
              ].map(t => (
                <button
                  key={t.id}
                  id={`sugg-tab-${t.id}`}
                  type="button"
                  role="tab"
                  aria-selected={suggestionTab === t.id}
                  aria-controls={`sugg-panel-${t.id}`}
                  onClick={() => setSuggestionTab(t.id as any)}
                  className={`py-2 px-3 text-xs font-bold border-b-2 whitespace-nowrap flex items-center gap-1.5 transition-colors focus:outline-none focus:ring-1 focus:ring-[#004d38] ${
                    suggestionTab === t.id
                      ? 'border-[#004d38] text-[#004d38]'
                      : 'border-transparent text-[#64748b] hover:text-[#0f172a]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">{t.icon}</span>
                  <span>{t.label}</span>
                </button>
              ))}
            </div>

            {/* Modal Body / Tab Content */}
            <div className="p-4 overflow-y-auto flex flex-col gap-3">
              {/* Tab 1: Central Government Schemes */}
              {suggestionTab === 'schemes' && (
                <div
                  id="sugg-panel-schemes"
                  role="tabpanel"
                  aria-labelledby="sugg-tab-schemes"
                  className="flex flex-col gap-2.5 focus:outline-none"
                  tabIndex={0}
                >
                  <span className="text-[11px] font-bold text-[#475569] uppercase tracking-wider">
                    Gazette Notified Scholarships (Direct Benefit Transfer)
                  </span>
                  <ul role="list" aria-label="Central government scholarship suggestions" className="flex flex-col gap-2.5 list-none p-0 m-0">
                    {schemeSuggestions.map(s => (
                      <li
                        key={s.title}
                        role="listitem"
                        className="p-3 rounded-xl border border-[#e2e8f0] hover:border-[#004d38] bg-white hover:bg-[#f0fdf4]/30 transition-all flex items-start justify-between gap-3 group"
                      >
                        <div className="flex flex-col min-w-0">
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a]">
                              {s.badge}
                            </span>
                          </div>
                          <h4 className="text-xs font-bold text-[#0f172a] leading-snug group-hover:text-[#004d38]">
                            {s.title}
                          </h4>
                          <span className="text-[11px] text-[#64748b] mt-0.5">{s.authority}</span>
                          <span className="text-xs font-mono font-bold text-[#004d38] mt-1">
                            {s.amount}
                          </span>
                        </div>
                        <button
                          type="button"
                          aria-label={`Search for ${s.title}`}
                          onClick={() => handleApplySuggestion(s.query, s.stream)}
                          className="shrink-0 px-3 py-1.5 rounded-lg bg-[#004d38] text-white text-xs font-bold hover:bg-[#003828] transition-colors shadow-2xs focus:outline-none focus:ring-1 focus:ring-[#004d38]"
                        >
                          Search
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tab 2: Corporate DEI & Public Quota */}
              {suggestionTab === 'careers' && (
                <div
                  id="sugg-panel-careers"
                  role="tabpanel"
                  aria-labelledby="sugg-tab-careers"
                  className="flex flex-col gap-2.5 focus:outline-none"
                  tabIndex={0}
                >
                  <span className="text-[11px] font-bold text-[#475569] uppercase tracking-wider">
                    Inclusive Employers & Section 34 Quotas
                  </span>
                  <ul role="list" aria-label="Inclusive career and quota suggestions" className="flex flex-col gap-2.5 list-none p-0 m-0">
                    {careerSuggestions.map(c => (
                      <li
                        key={c.title}
                        role="listitem"
                        className="p-3 rounded-xl border border-[#e2e8f0] hover:border-[#89250a] bg-white hover:bg-[#fff7ed]/40 transition-all flex items-start justify-between gap-3 group"
                      >
                        <div className="flex flex-col min-w-0">
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#fed7aa] text-[#7c2d12]">
                              {c.badge}
                            </span>
                          </div>
                          <h4 className="text-xs font-bold text-[#0f172a] leading-snug group-hover:text-[#89250a]">
                            {c.title}
                          </h4>
                          <span className="text-[11px] text-[#64748b] mt-0.5">{c.authority}</span>
                          <span className="text-xs font-mono font-bold text-[#89250a] mt-1">
                            {c.amount}
                          </span>
                        </div>
                        <button
                          type="button"
                          aria-label={`Search for ${c.title}`}
                          onClick={() => handleApplySuggestion(c.query, c.stream)}
                          className="shrink-0 px-3 py-1.5 rounded-lg bg-[#89250a] text-white text-xs font-bold hover:bg-[#6c1c06] transition-colors shadow-2xs focus:outline-none focus:ring-1 focus:ring-[#89250a]"
                        >
                          Search
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tab 3: RPwD Act Categories */}
              {suggestionTab === 'disability' && (
                <div
                  id="sugg-panel-disability"
                  role="tabpanel"
                  aria-labelledby="sugg-tab-disability"
                  className="flex flex-col gap-2.5 focus:outline-none"
                  tabIndex={0}
                >
                  <span className="text-[11px] font-bold text-[#475569] uppercase tracking-wider">
                    Filter by Certified Disability Profile
                  </span>
                  <ul role="list" aria-label="RPwD disability category filters" className="flex flex-col gap-2.5 list-none p-0 m-0">
                    {disabilitySuggestions.map(d => (
                      <li
                        key={d.title}
                        role="listitem"
                        className="p-3 rounded-xl border border-[#e2e8f0] hover:border-[#0284c7] bg-white hover:bg-[#f0f9ff] transition-all flex items-start justify-between gap-3 group"
                      >
                        <div className="flex flex-col min-w-0">
                          <h4 className="text-xs font-bold text-[#0f172a] leading-snug group-hover:text-[#0284c7]">
                            {d.title}
                          </h4>
                          <p className="text-[11px] text-[#64748b] mt-1 leading-relaxed">{d.desc}</p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Filter by ${d.title}`}
                          onClick={() => handleApplySuggestion(d.query, d.stream)}
                          className="shrink-0 px-3 py-1.5 rounded-lg bg-[#0284c7] text-white text-xs font-bold hover:bg-[#0369a1] transition-colors shadow-2xs focus:outline-none focus:ring-1 focus:ring-[#0284c7]"
                        >
                          Filter
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tab 4: Voice Search Commands */}
              {suggestionTab === 'voice_commands' && (
                <div
                  id="sugg-panel-voice_commands"
                  role="tabpanel"
                  aria-labelledby="sugg-tab-voice_commands"
                  className="flex flex-col gap-2.5 focus:outline-none"
                  tabIndex={0}
                >
                  <span className="text-[11px] font-bold text-[#475569] uppercase tracking-wider">
                    Voice Recognition Commands & Trigger Phrases
                  </span>
                  <p className="text-xs text-[#64748b]">
                    Tap the microphone button on the search bar and speak any of these natural commands in {accessibility.language}:
                  </p>
                  <ul role="list" aria-label="Sample voice commands" className="flex flex-col gap-2 list-none p-0 m-0">
                    {voiceCommandTips.map(cmd => (
                      <li
                        key={cmd.command}
                        role="listitem"
                        className="p-3 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] flex flex-col gap-1"
                      >
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#004d38]">
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">mic</span>
                          <span>{cmd.command}</span>
                        </div>
                        <span className="text-[11px] text-[#475569]">{cmd.action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-3 bg-[#f8fafc] border-t border-[#e2e8f0] flex items-center justify-between">
              <span className="text-[11px] text-[#64748b]">
                Updated per Central Gazette & Direct Corporate DEI Partners
              </span>
              <button
                type="button"
                onClick={() => setShowSuggestionsModal(false)}
                className="px-3 py-1.5 rounded-lg bg-[#e2e8f0] hover:bg-[#cbd5e1] text-[#0f172a] text-xs font-bold transition-colors focus:outline-none focus:ring-1 focus:ring-[#004d38]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

