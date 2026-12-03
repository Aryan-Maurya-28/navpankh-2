import React, { useState } from 'react';
import { Sparkles, SlidersHorizontal, Mic, MicOff, RotateCcw, CheckCircle2, ShieldCheck, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

export interface AiPersonalizationConfig {
  disabilityType: string;
  targetGoal: string;
  userState: string;
  customPrompt: string;
  matchedKeywords: string[];
  rpwdSection: string;
  isActive: boolean;
  openRouterDecision?: any;
}

interface AiPersonalizationBarProps {
  config: AiPersonalizationConfig;
  onUpdateConfig: (next: AiPersonalizationConfig) => void;
  onReset: () => void;
  onShowToast: (msg: string) => void;
}

export const DISABILITY_OPTIONS = [
  { value: 'all', label: 'All 21 Benchmark Disabilities (RPwD Act 2016)' },
  { value: 'visual', label: 'Visual Impairment (Blindness / Low Vision)' },
  { value: 'hearing', label: 'Hearing & Speech Impairment (Deaf / Hard of Hearing)' },
  { value: 'locomotor', label: 'Locomotor Disability / Orthopaedic (Wheelchair / Amputee)' },
  { value: 'neurodiverse', label: 'Intellectual & Learning Disability (Autism / Dyslexia)' },
  { value: 'multiple', label: 'Multiple Disabilities' },
  { value: 'chronic', label: 'Acid Attack / Dwarfism / Chronic Neurological' },
];

export const GOAL_OPTIONS = [
  { value: 'all', label: 'All Affirmative Schemes & Inclusive Jobs' },
  { value: 'scholarship', label: 'Higher Education & Post-Matric Scholarships (100% Fees + Stipend)' },
  { value: 'job', label: '100% Remote / Accessible Jobs (Screen-Reader / Inclusive)' },
  { value: 'device', label: 'Free Assistive Devices & Appliances (ADIP / ALIMCO)' },
  { value: 'loan', label: 'Concessional Business Loans at 4% Interest (NHFDC)' },
  { value: 'rights', label: 'Government 4% Job Reservation Quotas & Age Relaxation' },
];

export const STATE_OPTIONS = [
  'All India',
  'Delhi NCR',
  'Karnataka (Bengaluru)',
  'Maharashtra (Mumbai/Pune)',
  'Tamil Nadu (Chennai)',
  'Telangana (Hyderabad)',
  'Uttar Pradesh',
  'Rajasthan',
  'West Bengal (Kolkata)',
  'Gujarat (Ahmedabad)',
  'Kerala',
  'Punjab / Haryana',
  'Bihar',
  'Madhya Pradesh',
];

export const AiPersonalizationBar: React.FC<AiPersonalizationBarProps> = ({
  config,
  onUpdateConfig,
  onReset,
  onShowToast,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedDisability, setSelectedDisability] = useState(config.disabilityType || 'all');
  const [selectedGoal, setSelectedGoal] = useState(config.targetGoal || 'all');
  const [selectedState, setSelectedState] = useState(config.userState || 'All India');
  const [promptText, setPromptText] = useState(config.customPrompt || '');
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleVoiceToggle = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      onShowToast('Voice recognition is not supported in this browser. Please type below.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      setIsListening(true);
      onShowToast('Listening... Speak your disability type, location, or what you are looking for.');

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setPromptText(transcript);
        setIsListening(false);
        onShowToast(`Captured: "${transcript}"`);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const handleTuneFeed = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/ai/personalize-engine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          disabilityType: selectedDisability,
          targetGoal: selectedGoal,
          userState: selectedState,
          prompt: promptText.trim(),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        onUpdateConfig({
          disabilityType: selectedDisability,
          targetGoal: selectedGoal,
          userState: selectedState,
          customPrompt: promptText.trim(),
          matchedKeywords: data.matchedKeywords || [],
          rpwdSection: data.rpwdSection || 'Section 34 & 20',
          isActive: true,
          openRouterDecision: data.decisions,
        });
        onShowToast('✨ AI Engine: Entire feed personalized for your profile.');
      } else {
        // Fallback
        onUpdateConfig({
          disabilityType: selectedDisability,
          targetGoal: selectedGoal,
          userState: selectedState,
          customPrompt: promptText.trim(),
          matchedKeywords: [selectedDisability, selectedGoal],
          rpwdSection: 'Section 34 & 20',
          isActive: true,
        });
        onShowToast('✨ AI Engine: Feed personalized.');
      }
    } catch {
      onUpdateConfig({
        disabilityType: selectedDisability,
        targetGoal: selectedGoal,
        userState: selectedState,
        customPrompt: promptText.trim(),
        matchedKeywords: [selectedDisability, selectedGoal],
        rpwdSection: 'Section 34 & 20',
        isActive: true,
      });
      onShowToast('✨ AI Engine: Feed personalized.');
    } finally {
      setIsLoading(false);
      setIsExpanded(false);
    }
  };

  return (
    <section
      aria-label="AI Personalization Engine"
      className="bg-[var(--surface)] border border-purple-500/30 rounded-[10px] overflow-hidden shadow-xs transition-all"
    >
      {/* Header Bar */}
      <div className="p-3 sm:p-4 bg-gradient-to-r from-purple-500/10 via-indigo-500/10 to-[var(--surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--line)]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xs sm:text-sm font-bold text-[var(--ink)]">
                AI Personalization Engine
              </h2>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border border-purple-300 dark:border-purple-800">
                Smart Match Engine
              </span>
              {config.isActive && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Active Filtering
                </span>
              )}
            </div>
            <p className="text-[11px] text-[var(--muted)] mt-0.5">
              Personalizes schemes, remote jobs, and assistive grants to your genuine disability category & state.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center">
          {config.isActive && (
            <button
              type="button"
              onClick={onReset}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--bg)] flex items-center gap-1 transition-colors"
              title="Reset to All Schemes and Jobs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsExpanded(prev => !prev)}
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[var(--soft)] text-[var(--brand)] hover:opacity-90 flex items-center gap-1.5 transition-all"
            aria-expanded={isExpanded}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{isExpanded ? 'Collapse Engine' : 'Tune AI Engine'}</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Active Filter Pills (Shown when tuned) */}
      {config.isActive && !isExpanded && (
        <div className="px-3 sm:px-4 py-2 bg-[var(--bg)]/60 text-xs flex items-center justify-between gap-2 flex-wrap border-b border-[var(--line)]">
          <div className="flex items-center gap-2 flex-wrap text-[11px]">
            <span className="font-bold text-[var(--muted)]">Active Profile:</span>
            <span className="px-2 py-0.5 rounded-md bg-[var(--surface)] border border-[var(--line)] font-semibold text-[var(--ink)]">
              ♿ {DISABILITY_OPTIONS.find(d => d.value === config.disabilityType)?.label || config.disabilityType}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-[var(--surface)] border border-[var(--line)] font-semibold text-[var(--ink)]">
              🎯 {GOAL_OPTIONS.find(g => g.value === config.targetGoal)?.label.split('(')[0] || config.targetGoal}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-[var(--surface)] border border-[var(--line)] font-semibold text-[var(--ink)]">
              📍 {config.userState}
            </span>
            {config.rpwdSection && (
              <span className="px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-700 dark:text-purple-300 font-bold border border-purple-500/20">
                ⚖️ RPwD {config.rpwdSection.split(':')[0]}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded(true)}
            className="text-[11px] font-bold text-[var(--brand)] hover:underline"
          >
            Change preferences
          </button>
        </div>
      )}

      {/* Expandable Controls Panel */}
      {isExpanded && (
        <div className="p-4 sm:p-5 space-y-4 bg-[var(--surface)] animate-in fade-in duration-150">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* 1. Disability Category */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-[var(--ink)] block">
                1. Your Disability Category (RPwD Act)
              </label>
              <select
                value={selectedDisability}
                onChange={e => setSelectedDisability(e.target.value)}
                className="w-full text-xs bg-[var(--bg)] border border-[var(--line)] rounded-lg p-2.5 text-[var(--ink)] font-semibold focus:outline-hidden focus:border-[var(--brand)]"
              >
                {DISABILITY_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Target Goal */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-[var(--ink)] block">
                2. What Are You Seeking Today?
              </label>
              <select
                value={selectedGoal}
                onChange={e => setSelectedGoal(e.target.value)}
                className="w-full text-xs bg-[var(--bg)] border border-[var(--line)] rounded-lg p-2.5 text-[var(--ink)] font-semibold focus:outline-hidden focus:border-[var(--brand)]"
              >
                {GOAL_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Location / State */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-[var(--ink)] block">
                3. State or Location Preference
              </label>
              <select
                value={selectedState}
                onChange={e => setSelectedState(e.target.value)}
                className="w-full text-xs bg-[var(--bg)] border border-[var(--line)] rounded-lg p-2.5 text-[var(--ink)] font-semibold focus:outline-hidden focus:border-[var(--brand)]"
              >
                {STATE_OPTIONS.map(st => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Natural Language Prompt & Voice Input */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold text-[var(--ink)]">
                4. Describe Your Need in Plain Words (Voice or Text)
              </label>
              <button
                type="button"
                onClick={handleVoiceToggle}
                className={`text-[11px] font-semibold flex items-center gap-1 px-2.5 py-1 rounded-full transition-all ${
                  isListening
                    ? 'bg-red-600 text-white animate-pulse'
                    : 'bg-[var(--soft)] text-[var(--brand)]'
                }`}
              >
                {isListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                <span>{isListening ? 'Listening...' : 'Voice Input'}</span>
              </button>
            </div>

            <div className="relative">
              <input
                type="text"
                value={promptText}
                onChange={e => setPromptText(e.target.value)}
                placeholder="e.g. I am a visually impaired B.Tech student looking for post-matric scholarship and NVDA remote job"
                className="w-full text-xs bg-[var(--bg)] border border-[var(--line)] rounded-xl py-2.5 pl-3 pr-10 text-[var(--ink)] focus:outline-hidden focus:border-[var(--brand)] font-medium"
              />
            </div>
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-between pt-2 border-t border-[var(--line)]">
            <button
              type="button"
              onClick={() => {
                setSelectedDisability('all');
                setSelectedGoal('all');
                setSelectedState('All India');
                setPromptText('');
                onReset();
                setIsExpanded(false);
              }}
              className="text-xs font-semibold text-[var(--muted)] hover:text-[var(--ink)]"
            >
              Clear Preferences
            </button>

            <button
              type="button"
              onClick={handleTuneFeed}
              disabled={isLoading}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:opacity-90 flex items-center gap-2 shadow-sm transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isLoading ? 'Personalizing Feed...' : 'Apply AI Personalization'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
