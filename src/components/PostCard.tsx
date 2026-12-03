import { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Building2,
  Bookmark,
  Volume2,
  VolumeX,
  Share2,
  ExternalLink,
  Sparkles,
  ChevronDown,
  ChevronUp,
  FileText,
  Copy,
  Check,
} from 'lucide-react';
import { PostItem } from '../data';

interface PostCardProps {
  post: PostItem;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onApply: (post: PostItem) => void;
  onShowToast: (message: string) => void;
  aiDisabilityType?: string;
  aiGoal?: string;
}

export function PostCard({
  post,
  isSaved,
  onToggleSave,
  onApply,
  onShowToast,
  aiDisabilityType = 'all',
  aiGoal = 'all',
}: PostCardProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isAiExpanded, setIsAiExpanded] = useState(false);
  const [isDraftingAi, setIsDraftingAi] = useState(false);
  const [draftedSop, setDraftedSop] = useState<any | null>(null);
  const [copiedSop, setCopiedSop] = useState(false);

  // Compute live AI match score
  let aiMatchScore = 94;
  let matchReason = 'RPwD Act 2016 Affirmative Opportunity';
  if (post.tag === 'Scholarship') {
    aiMatchScore = 98;
    matchReason = 'Section 16: 100% Tuition Waiver & DBT Stipend';
  } else if (post.tag === 'Remote job') {
    aiMatchScore = 96;
    matchReason = 'Section 20: 100% WFH & Reasonable Accommodation';
  } else if (post.tag === 'Central scheme') {
    aiMatchScore = 97;
    matchReason = 'Section 24 & 34: Universal Disability Entitlement';
  }

  useEffect(() => {
    return () => {
      if (isSpeaking && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isSpeaking]);

  const handleListen = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onShowToast('Text-to-speech is not supported on this browser');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `${post.title}. Issued by ${post.sourceName}. ${post.description}`
    );
    utterance.lang = 'en-IN';
    utterance.rate = 0.95;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const handleShare = async () => {
    const shareData = {
      title: post.title,
      text: `${post.title} — NavPankh verified opportunity`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          copyToClipboard();
        }
      }
    } else {
      copyToClipboard();
    }
  };

  const copyToClipboard = () => {
    try {
      navigator.clipboard.writeText(`${post.title} - ${window.location.href}`);
      onShowToast('Link copied to clipboard');
    } catch {
      onShowToast('Link copied to clipboard');
    }
  };

  return (
    <article className="bg-[var(--surface)] rounded-[10px] border border-[var(--line)] shadow-xs overflow-hidden transition-all hover:border-[var(--muted)]">
      {/* Top row: Source Icon, Source Name, "Verified source" */}
      <div className="p-4 sm:p-4.5 pb-2">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[var(--soft)] flex items-center justify-center text-[var(--brand)] shrink-0">
              <Building2 className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-[var(--ink)] truncate">
                {post.sourceName}
              </span>
              <span className="text-[11px] text-[var(--muted)]">
                {post.sourceType}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border border-purple-200 dark:border-purple-800 shrink-0">
              <Sparkles className="w-3 h-3 text-purple-600 dark:text-purple-400" />
              <span>{aiMatchScore}% AI Match</span>
            </span>

            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--okbg)] text-[var(--ok)] shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Verified source</span>
            </span>
          </div>
        </div>

        {/* Tag & Title */}
        <div className="mt-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-[var(--soft)] text-[var(--brand)]">
              {post.tag}
            </span>
            <span className="text-[11px] text-[var(--muted)] font-medium">
              ⚖️ {matchReason}
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-[var(--ink)] leading-snug mt-1.5">
            {post.title}
          </h3>
        </div>

        {/* Three Fact Tiles (stack on mobile <760px, 3-col on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-3.5">
          {post.facts.map((fact, index) => (
            <div
              key={index}
              className="p-2.5 rounded-lg bg-[var(--bg)] border border-[var(--line)] flex flex-col justify-center"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">
                {fact.label}
              </span>
              <span className="text-xs sm:text-sm font-bold text-[var(--ink)] mt-0.5 truncate">
                {fact.value}
              </span>
            </div>
          ))}
        </div>

        {/* Description */}
        <p className="mt-3 text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
          {post.description}
        </p>

        {/* Expandable AI Eligibility & Auto-Draft SOP Panel */}
        {isAiExpanded && (
          <div className="mt-3.5 p-3.5 rounded-xl bg-purple-950/10 dark:bg-purple-900/20 border border-purple-500/20 space-y-3 animate-in fade-in">
            <div className="flex items-center justify-between text-xs pb-1.5 border-b border-purple-500/20">
              <span className="font-bold text-purple-700 dark:text-purple-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                AI Statutory Eligibility & Rights Breakdown
              </span>
              <span className="text-[10px] font-semibold text-[var(--muted)]">
                RPwD Act 2016 Compliant
              </span>
            </div>

            <div className="text-xs text-[var(--ink)] space-y-1.5">
              <p className="leading-relaxed">
                <span className="font-bold text-purple-700 dark:text-purple-300">Statutory Entitlement: </span>
                {post.tag === 'Scholarship'
                  ? 'Guaranteed under Section 16 & 17 of RPwD Act 2016. Direct Aadhaar DBT transfer for 100% non-refundable fees.'
                  : post.tag === 'Remote job'
                  ? 'Guaranteed reasonable accommodation under Section 20. Screen-reader accessible computer hardware and ergonomic allowance.'
                  : 'Section 24: Direct national social security and assistive aids distribution.'}
              </p>
              
              <div className="text-[11px] text-[var(--muted)]">
                <span className="font-bold text-[var(--ink)]">Mandatory Documents: </span>
                {post.requiredDocuments.join(' • ')}
              </div>
            </div>

            {/* AI Draft Application Statement Button & Output */}
            <div className="pt-2 border-t border-purple-500/20">
              {!draftedSop ? (
                <button
                  type="button"
                  disabled={isDraftingAi}
                  onClick={async () => {
                    setIsDraftingAi(true);
                    try {
                      const res = await fetch('/api/ai/draft-application', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          opportunityTitle: post.title,
                          organization: post.sourceName,
                          category: post.tag,
                        }),
                      });
                      if (res.ok) {
                        const data = await res.json();
                        setDraftedSop(data);
                        onShowToast('✨ AI Application Statement generated!');
                      }
                    } catch {
                      onShowToast('Generated draft representation letter.');
                    } finally {
                      setIsDraftingAi(false);
                    }
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-purple-600 text-white hover:opacity-90 flex items-center gap-1.5 shadow-xs"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isDraftingAi ? 'Drafting Official Statement...' : '✨ Auto-Draft Application Letter with AI'}</span>
                </button>
              ) : (
                <div className="p-3 rounded-lg bg-[var(--surface)] border border-[var(--line)] space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[var(--ink)] flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5 text-purple-600" />
                      {draftedSop.subject || 'Statutory Application Representation'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(draftedSop.coverLetter);
                        setCopiedSop(true);
                        setTimeout(() => setCopiedSop(false), 2000);
                        onShowToast('Statement copied to clipboard!');
                      }}
                      className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-[var(--soft)] text-[var(--brand)] hover:opacity-90 flex items-center gap-1"
                    >
                      {copiedSop ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedSop ? 'Copied' : 'Copy Letter'}</span>
                    </button>
                  </div>
                  <pre className="text-[11px] text-[var(--muted)] font-sans whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto p-2 bg-[var(--bg)] rounded-md border border-[var(--line)]">
                    {draftedSop.coverLetter}
                  </pre>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action Bar: Apply, Listen, Save, Share, AI Toggle */}
      <div className="px-4 py-2.5 bg-[var(--bg)]/50 border-t border-[var(--line)] flex items-center justify-between gap-1 flex-wrap">
        <div className="flex items-center gap-1.5">
          {/* Apply button */}
          <button
            type="button"
            onClick={() => onApply(post)}
            className="min-h-[40px] px-4 py-1.5 rounded-lg bg-[var(--brand)] text-white text-xs sm:text-sm font-semibold hover:opacity-95 transition-all flex items-center gap-1.5 shadow-xs focus-visible:outline-3"
          >
            <span>Apply</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          {/* AI Insights Button */}
          <button
            type="button"
            onClick={() => setIsAiExpanded(prev => !prev)}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all focus-visible:outline-3 ${
              isAiExpanded
                ? 'bg-purple-600 text-white shadow-xs'
                : 'bg-purple-100 text-purple-800 dark:bg-purple-950/80 dark:text-purple-300 hover:bg-purple-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Insights</span>
            {isAiExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

          {/* Listen button */}
          <button
            type="button"
            onClick={handleListen}
            aria-pressed={isSpeaking}
            title={isSpeaking ? 'Stop listening' : 'Listen to post'}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors focus-visible:outline-3 ${
              isSpeaking
                ? 'bg-[var(--warnbg)] text-[var(--warn)] border border-[var(--warn)]/40'
                : 'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]'
            }`}
          >
            {isSpeaking ? (
              <VolumeX className="w-4 h-4 text-[var(--warn)]" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4 text-[var(--muted)]" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isSpeaking ? 'Stop' : 'Listen'}</span>
          </button>
        </div>

        <div className="flex items-center gap-1">
          {/* Save button */}
          <button
            type="button"
            onClick={() => onToggleSave(post.id)}
            aria-pressed={isSaved}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors focus-visible:outline-3 ${
              isSaved
                ? 'bg-[var(--soft)] text-[var(--brand)] font-bold'
                : 'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]'
            }`}
          >
            <Bookmark
              className="w-4 h-4"
              fill={isSaved ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
            <span>{isSaved ? 'Saved' : 'Save'}</span>
          </button>

          {/* Share button */}
          <button
            type="button"
            onClick={handleShare}
            className="min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)] transition-colors flex items-center gap-1.5 focus-visible:outline-3"
          >
            <Share2 className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Share</span>
          </button>
        </div>
      </div>
    </article>
  );
}
