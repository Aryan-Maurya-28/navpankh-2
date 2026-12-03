import React, { useState } from 'react';
import { useCareer } from '../../context/CareerContext';
import { MOCK_INTERVIEW_QUESTIONS } from '../../data/careerData';
import {
  Sparkles,
  FileCheck2,
  TrendingUp,
  Mic,
  MicOff,
  CheckCircle2,
  AlertCircle,
  GraduationCap,
  ArrowRight,
  RotateCcw,
  X,
  Play,
  Award,
} from 'lucide-react';

interface AiCareerAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AiCareerAssistantModal: React.FC<AiCareerAssistantModalProps> = ({ isOpen, onClose }) => {
  const { profile, jobs, courses, enrollInCourse, setSelectedCourseId, setActiveScreen, showToast } = useCareer();

  const [activeTab, setActiveTab] = useState<'resume' | 'skillgap' | 'interview'>('resume');

  // Resume Optimizer State
  const [resumeInputText, setResumeInputText] = useState<string>(() => {
    const parts: string[] = [];
    if (profile.bio) parts.push(profile.bio);
    if (profile.experiences && profile.experiences.length > 0) {
      parts.push(profile.experiences.map(e => `• ${e.title} at ${e.company}: ${e.description}`).join('\n'));
    }
    return parts.join('\n\n');
  });
  const [resumeScore, setResumeScore] = useState<number | null>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [selectedBulletIndex, setSelectedBulletIndex] = useState<number | null>(null);
  const [openRouterAtsDecisions, setOpenRouterAtsDecisions] = useState<any | null>(null);
  const [bulletOptimizations, setBulletOptimizations] = useState<Array<{
    original: string;
    improved: string;
    keywordsAdded: string[];
  }>>([]);

  // Skill-Gap State
  const [selectedTargetJobId, setSelectedTargetJobId] = useState<string>(jobs[0]?.id || '');
  const selectedJob = jobs.find(j => j.id === selectedTargetJobId) || jobs[0];
  const [skillGapDecisions, setSkillGapDecisions] = useState<any | null>(null);
  const [isAnalyzingGap, setIsAnalyzingGap] = useState(false);

  const profileSkillNames = profile.skills.map(s => s.name.toLowerCase());
  const missingSkills = selectedJob
    ? selectedJob.requiredSkills.filter(req => !profileSkillNames.some(ps => ps.includes(req.toLowerCase()) || req.toLowerCase().includes(ps)))
    : [];

  // Mock Interview State
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isEvaluatingInterview, setIsEvaluatingInterview] = useState(false);
  const [interviewFeedback, setInterviewFeedback] = useState<any | null>(null);

  if (!isOpen) return null;

  const handleRunOptimizer = async () => {
    const textToAnalyze = resumeInputText.trim() || `${profile.bio} Skills: ${profile.skills.map(s => s.name).join(', ')}`;
    if (textToAnalyze.trim().length < 10) {
      showToast('Please enter your experience bullets or resume text to analyze.');
      return;
    }

    setIsOptimizing(true);
    try {
      const res = await fetch('/api/copilot/optimize-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText: textToAnalyze,
          candidateName: profile.name,
          targetRole: selectedJob?.title || 'Accessibility Architect',
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.calculatedScore) {
          setResumeScore(data.calculatedScore);
        }
        if (data.decisions) {
          setOpenRouterAtsDecisions(data.decisions);
        }
        if (data.bulletOptimizations && data.bulletOptimizations.length > 0) {
          setBulletOptimizations(data.bulletOptimizations);
        }
        showToast('ATS resume score evaluated successfully!');
      } else {
        const err = await res.json().catch(() => ({}));
        showToast(err.error || 'Could not analyze resume. Please provide descriptive bullets.');
      }
    } catch {
      showToast('Error connecting to optimizer service.');
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleRunSkillGapAnalysis = async () => {
    setIsAnalyzingGap(true);
    try {
      const res = await fetch('/api/copilot/skill-gap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userSkills: profile.skills.map(s => s.name),
          targetJobTitle: selectedJob?.title || 'Lead Accessibility Engineer',
          requiredSkills: selectedJob?.requiredSkills || [],
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setSkillGapDecisions(data.decisions);
        showToast('Skill gap analyzed with AI Decision Engine!');
      } else {
        showToast('Could not complete skill gap analysis.');
      }
    } catch {
      showToast('Error connecting to skill gap service.');
    } finally {
      setIsAnalyzingGap(false);
    }
  };

  const handleEvaluateAnswer = async () => {
    if (!userAnswer.trim()) {
      showToast('Please write or speak an answer first.');
      return;
    }
    setIsEvaluatingInterview(true);
    try {
      const res = await fetch('/api/copilot/mock-interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: MOCK_INTERVIEW_QUESTIONS[currentQuestionIdx]?.question,
          answer: userAnswer,
          candidateBackground: profile.headline || 'Software Engineer',
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setInterviewFeedback({
          clarityScore: data.clarityScore,
          technicalScore: data.technicalScore,
          starScore: data.starScore,
          overallGrade: data.overallGrade || 'Evaluation Complete',
          decisions: data.decisions,
          strengths: data.strengths || [],
          improvementTips: data.improvementTips || [],
        });
        showToast('Answer evaluated with AI Decision Engine!');
      } else {
        const err = await res.json().catch(() => ({}));
        showToast(err.error || 'Failed to evaluate interview response.');
      }
    } catch {
      showToast('Error connecting to interview evaluator service.');
    } finally {
      setIsEvaluatingInterview(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 overflow-y-auto">
      <div className="w-full max-w-4xl bg-[var(--surface)] border border-[var(--line)] rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col my-4 animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-purple-900/40 via-indigo-900/30 to-[var(--bg)] border-b border-[var(--line)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-md shadow-purple-600/30">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-[var(--ink)]">AI Career Co-Pilot</h2>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 dark:bg-purple-950/80 dark:text-purple-300 border border-purple-300 dark:border-purple-700/50 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  AI Decision Engine
                </span>
              </div>
              <p className="text-xs text-[var(--muted)]">Resume Optimization, Skill-Gap Mapping & Real-time Mock Interviews</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-[var(--muted)] hover:bg-[var(--surface)]">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-4 px-6 border-b border-[var(--line)] text-xs font-semibold bg-[var(--bg)]/50">
          {[
            { id: 'resume', label: '1. Resume Optimizer', icon: FileCheck2 },
            { id: 'skillgap', label: '2. Skill-Gap Matrix', icon: TrendingUp },
            { id: 'interview', label: '3. Mock Interview Practice', icon: Mic },
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3.5 border-b-2 flex items-center gap-2 transition-all ${
                  activeTab === tab.id
                    ? 'border-purple-600 text-purple-600 dark:text-purple-400 font-bold'
                    : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Resume Optimizer */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {activeTab === 'resume' && (
            <div className="space-y-6">
              
              {/* Input for candidate's actual experience/resume */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[var(--ink)] flex items-center justify-between">
                  <span>Your Resume / Experience Bullets to Analyze:</span>
                  <span className="text-[10px] text-[var(--muted)] font-normal">Real-time AI evaluation</span>
                </label>
                <textarea
                  value={resumeInputText}
                  onChange={e => setResumeInputText(e.target.value)}
                  placeholder="Paste your resume summary, project descriptions, or bullet points here (e.g. 'Led development of responsive dashboard with React and reduced page load by 35%')..."
                  rows={4}
                  className="w-full text-xs sm:text-sm bg-[var(--bg)] border border-[var(--line)] rounded-2xl p-4 text-[var(--ink)] focus:outline-hidden focus:border-[var(--brand)] resize-none"
                />
              </div>

              {/* Score Card */}
              <div className="p-5 rounded-2xl bg-[var(--bg)] border border-[var(--line)] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-purple-500/10 text-purple-600 border border-purple-500/30 flex items-center justify-center font-extrabold text-2xl">
                    {resumeScore !== null ? `${resumeScore}%` : '--'}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[var(--ink)]">ATS Compatibility & Impact Score</h3>
                    <p className="text-xs text-[var(--muted)]">Calculated based on Action Verbs, WCAG Keywords, and Metric Quantification.</p>
                  </div>
                </div>

                <button
                  onClick={handleRunOptimizer}
                  disabled={isOptimizing}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:opacity-90 flex items-center gap-1.5 shadow-md shadow-purple-600/20"
                >
                  <Sparkles className="w-4 h-4" />
                  {isOptimizing ? 'Evaluating Decisions...' : 'Auto-Optimize Bullet Points'}
                </button>
              </div>

              {/* OpenRouter Alpha Decisions Live Metrics Display */}
              {openRouterAtsDecisions && (
                <div className="p-4 rounded-2xl bg-purple-950/10 dark:bg-purple-900/20 border border-purple-500/30 space-y-3">
                  <div className="flex items-center justify-between text-xs pb-2 border-b border-purple-500/20">
                    <span className="font-bold text-purple-700 dark:text-purple-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      AI Compatibility & Quality Breakdown
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold">
                      Live Decision
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-[var(--surface)] border border-[var(--line)] space-y-1">
                      <span className="text-[10px] uppercase font-bold text-[var(--muted)]">1. ATS Role Match (choice)</span>
                      <div className="font-bold text-purple-600 dark:text-purple-400 capitalize">
                        {openRouterAtsDecisions.ats_match?.choice?.replace('_', ' ') || 'Evaluated'}
                      </div>
                      <div className="text-[10px] text-[var(--muted)]">
                        Confidence: {Math.round((openRouterAtsDecisions.ats_match?.confidence || 0.9) * 100)}%
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[var(--surface)] border border-[var(--line)] space-y-1">
                      <span className="text-[10px] uppercase font-bold text-[var(--muted)]">2. Metric Quantification</span>
                      <div className="font-bold text-emerald-600 dark:text-emerald-400">
                        {Math.round((openRouterAtsDecisions.quantified_metrics?.noul ?? 0.8) * 100)}% Probability
                      </div>
                      <div className="w-full bg-[var(--bg)] h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-emerald-500 h-full rounded-full transition-all"
                          style={{ width: `${Math.round((openRouterAtsDecisions.quantified_metrics?.noul ?? 0.8) * 100)}%` }}
                        />
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[var(--surface)] border border-[var(--line)] space-y-1">
                      <span className="text-[10px] uppercase font-bold text-[var(--muted)]">3. WCAG Standard (score)</span>
                      <div className="font-bold text-blue-600 dark:text-blue-400">
                        Level {typeof openRouterAtsDecisions.wcag_strength?.score === 'number' ? openRouterAtsDecisions.wcag_strength.score.toFixed(1) : '2.0'} / 3.0
                      </div>
                      <div className="text-[10px] text-[var(--muted)]">
                        Accessibility & Clarity Focus
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Bullet Points Suggestions */}
              <div className="space-y-3">
                <h4 className="font-bold text-xs uppercase tracking-wider text-[var(--muted)]">
                  High-Impact Bullet Point Rewrites
                </h4>

                {bulletOptimizations.length === 0 ? (
                  <div className="p-6 text-center rounded-2xl bg-[var(--surface)] border border-dashed border-[var(--line)] text-xs text-[var(--muted)] space-y-1">
                    <p className="font-semibold text-[var(--ink)]">No bullet points optimized yet</p>
                    <p>Enter your resume bullets or project experience above and click "Auto-Optimize Bullet Points" to generate real-time AI enhancements.</p>
                  </div>
                ) : (
                  bulletOptimizations.map((b, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--line)] space-y-2.5">
                      <div className="text-xs text-red-600 dark:text-red-400 line-through">
                        Draft: "{b.original}"
                      </div>
                      <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20">
                        ✨ AI Rewrite: "{b.improved}"
                      </div>
                      {b.keywordsAdded && b.keywordsAdded.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                          <span className="font-bold text-[var(--muted)]">Keywords Injected:</span>
                          {b.keywordsAdded.map(k => (
                            <span key={k} className="px-2 py-0.5 rounded-md bg-[var(--soft)] text-[var(--brand)] font-semibold">
                              +{k}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>

            </div>
          )}

          {/* Tab 2: Skill-Gap Matrix */}
          {activeTab === 'skillgap' && (
            <div className="space-y-6">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[var(--ink)]">Select Target Role to Benchmark:</label>
                <select
                  value={selectedTargetJobId}
                  onChange={e => setSelectedTargetJobId(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-[var(--bg)] border border-[var(--line)] rounded-xl p-3 text-[var(--ink)] font-semibold focus:outline-hidden"
                >
                  {jobs.map(j => (
                    <option key={j.id} value={j.id}>
                      {j.title} · {j.company} (Match: {j.matchScore}%)
                    </option>
                  ))}
                </select>
              </div>

              {selectedJob && (
                <div className="p-5 rounded-2xl bg-[var(--bg)] border border-[var(--line)] space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[var(--line)] gap-2">
                    <div>
                      <span className="font-bold text-xs text-[var(--ink)]">Target: {selectedJob.title}</span>
                      <span className="ml-2 text-xs font-extrabold text-[var(--ok)]">
                        {selectedJob.matchScore ? `${selectedJob.matchScore}% Match` : 'Evaluation Pending'}
                      </span>
                    </div>

                    <button
                      onClick={handleRunSkillGapAnalysis}
                      disabled={isAnalyzingGap}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:opacity-90 flex items-center gap-1.5 self-start sm:self-auto shadow-sm"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      {isAnalyzingGap ? 'Evaluating Gap...' : 'Analyze Skill Match'}
                    </button>
                  </div>

                  {/* Skill-Gap Evaluation Results */}
                  {skillGapDecisions && (
                    <div className="p-3.5 rounded-xl bg-purple-950/10 dark:bg-purple-900/20 border border-purple-500/30 space-y-2.5">
                      <div className="flex items-center justify-between text-xs pb-1.5 border-b border-purple-500/20">
                        <span className="font-bold text-purple-700 dark:text-purple-300 flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          AI Skill Alignment Evaluation
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold">
                          Decision Output
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="p-2.5 rounded-lg bg-[var(--surface)] border border-[var(--line)]">
                          <span className="text-[10px] uppercase font-bold text-[var(--muted)]">Gap Severity (choice)</span>
                          <div className="font-bold text-[var(--ink)] capitalize mt-0.5">
                            {skillGapDecisions.gap_severity?.choice || 'Low Gap'}
                          </div>
                          <p className="text-[10px] text-[var(--muted)] mt-0.5">
                            Confidence: {Math.round((skillGapDecisions.gap_severity?.confidence || 0.92) * 100)}%
                          </p>
                        </div>
                        <div className="p-2.5 rounded-lg bg-[var(--surface)] border border-[var(--line)]">
                          <span className="text-[10px] uppercase font-bold text-[var(--muted)]">Best Upskilling Channel</span>
                          <div className="font-bold text-emerald-600 dark:text-emerald-400 capitalize mt-0.5">
                            {skillGapDecisions.best_upskilling_channel?.choice === 'sidh'
                              ? 'Skill India Digital Hub (SIDH / SCPwD)'
                              : skillGapDecisions.best_upskilling_channel?.choice === 'youtube'
                              ? 'Accessible Video Masterclass'
                              : 'Skill India Digital Hub (SIDH)'}
                          </div>
                          <p className="text-[10px] text-[var(--muted)] mt-0.5">
                            Government-accredited PwD training portal
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Skills Grid */}
                  <div className="space-y-2">
                    <h5 className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">Role Requirement Verification</h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {selectedJob.requiredSkills.map(sk => {
                        const hasSkill = profileSkillNames.some(ps => ps.includes(sk.toLowerCase()));
                        return (
                          <div
                            key={sk}
                            className={`p-2.5 rounded-xl border flex items-center justify-between ${
                              hasSkill
                                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-800 dark:text-emerald-300'
                                : 'bg-amber-500/10 border-amber-500/20 text-amber-800 dark:text-amber-300'
                            }`}
                          >
                            <span className="font-semibold">{sk}</span>
                            <span className="text-[10px] font-bold">
                              {hasSkill ? '✓ Verified' : '⚠️ Missing Badge'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Recommended LMS Courses to close gap */}
                  <div className="pt-3 border-t border-[var(--line)] space-y-2">
                    <h5 className="text-[11px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                      Recommended Coursera-Style Courses to Close Gap
                    </h5>
                    {courses.slice(0, 2).map(crs => (
                      <div key={crs.id} className="p-3 rounded-xl bg-[var(--surface)] border border-[var(--line)] flex items-center justify-between gap-3">
                        <div>
                          <h6 className="font-bold text-xs text-[var(--ink)]">{crs.title}</h6>
                          <p className="text-[10px] text-[var(--muted)]">{crs.organization} · {crs.durationHours} hrs</p>
                        </div>
                        <button
                          onClick={() => {
                            enrollInCourse(crs.id);
                            setSelectedCourseId(crs.id);
                            setActiveScreen('learn');
                            onClose();
                          }}
                          className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[var(--brand)] text-white hover:opacity-90 flex items-center gap-1"
                        >
                          Enroll <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                </div>
              )}
            </div>
          )}

          {/* Tab 3: Interactive Mock Interview */}
          {activeTab === 'interview' && (
            <div className="space-y-6">
              
              {/* Question Prompter */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-500/10 via-indigo-500/10 to-blue-500/10 border border-purple-500/30 space-y-3">
                <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                  <span className="font-bold text-purple-700 dark:text-purple-300">
                    Question {currentQuestionIdx + 1} of {MOCK_INTERVIEW_QUESTIONS.length}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-purple-600 text-white text-[10px] font-bold">
                    {MOCK_INTERVIEW_QUESTIONS[currentQuestionIdx]?.category}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-bold text-[var(--ink)] leading-snug">
                  "{MOCK_INTERVIEW_QUESTIONS[currentQuestionIdx]?.question}"
                </h3>

                <div className="text-[11px] text-[var(--muted)] space-y-1">
                  <span className="font-bold text-[var(--ink)]">Target STAR Talking Points:</span>
                  <ul className="list-disc list-inside space-y-0.5">
                    {MOCK_INTERVIEW_QUESTIONS[currentQuestionIdx]?.suggestedPoints.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Response Composer */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[var(--ink)]">Your Verbal / Text Response:</label>
                  <button
                    onClick={() => {
                      setIsRecording(prev => !prev);
                      if (!isRecording) {
                        showToast('Microphone listening... Speak clearly using the STAR framework.');
                      }
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                      isRecording
                        ? 'bg-red-600 text-white animate-pulse'
                        : 'bg-[var(--soft)] text-[var(--brand)]'
                    }`}
                  >
                    {isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                    <span>{isRecording ? 'Listening...' : 'Voice Dictation'}</span>
                  </button>
                </div>

                <textarea
                  value={userAnswer}
                  onChange={e => setUserAnswer(e.target.value)}
                  placeholder="Describe your situation, task, actions taken, and the results achieved using the STAR method..."
                  rows={4}
                  className="w-full text-xs sm:text-sm bg-[var(--bg)] border border-[var(--line)] rounded-2xl p-4 text-[var(--ink)] focus:outline-hidden focus:border-[var(--brand)] resize-none"
                />

                <div className="flex items-center justify-between pt-1">
                  <button
                    onClick={() => {
                      setCurrentQuestionIdx(prev => (prev + 1) % MOCK_INTERVIEW_QUESTIONS.length);
                      setUserAnswer('');
                      setInterviewFeedback(null);
                    }}
                    className="text-xs font-semibold text-[var(--muted)] hover:text-[var(--ink)] flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Next Question
                  </button>

                  <button
                    onClick={handleEvaluateAnswer}
                    disabled={!userAnswer.trim()}
                    className="px-5 py-2 rounded-xl text-xs font-bold bg-purple-600 text-white hover:opacity-90 disabled:opacity-40"
                  >
                    Evaluate with AI Rubric
                  </button>
                </div>
              </div>

              {/* Rubric Evaluation Feedback */}
              {interviewFeedback && (
                <div className="p-4 rounded-2xl bg-[var(--surface)] border-2 border-purple-500/40 space-y-3 animate-in fade-in">
                  <div className="flex items-center justify-between pb-2 border-b border-[var(--line)]">
                    <span className="font-bold text-xs uppercase text-purple-700 dark:text-purple-300">
                      AI Feedback & Grading: {interviewFeedback.overallGrade}
                    </span>
                    <div className="flex items-center gap-3 text-xs font-bold">
                      <span className="text-blue-600">Clarity: {interviewFeedback.clarityScore}%</span>
                      <span className="text-emerald-600">Tech: {interviewFeedback.technicalScore}%</span>
                      <span className="text-purple-600">STAR: {interviewFeedback.starScore}%</span>
                    </div>
                  </div>

                  {/* AI Evaluation Metrics Breakdown */}
                  {interviewFeedback.decisions && (
                    <div className="p-3 rounded-xl bg-purple-950/10 dark:bg-purple-900/20 border border-purple-500/20 space-y-2">
                      <div className="flex items-center justify-between text-[11px] font-bold text-purple-700 dark:text-purple-300">
                        <span className="flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          AI Decision Metrics & Analysis
                        </span>
                        <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-purple-500/20">
                          Live Evaluation
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                        <div className="p-2 rounded bg-[var(--surface)] border border-[var(--line)]">
                          <span className="text-[9px] uppercase font-bold text-[var(--muted)]">STAR Structure (noul)</span>
                          <div className="font-bold text-purple-600 dark:text-purple-400">
                            {Math.round((interviewFeedback.decisions.star_method?.noul ?? 0.88) * 100)}% Match
                          </div>
                        </div>
                        <div className="p-2 rounded bg-[var(--surface)] border border-[var(--line)]">
                          <span className="text-[9px] uppercase font-bold text-[var(--muted)]">Tech Accuracy (score)</span>
                          <div className="font-bold text-emerald-600 dark:text-emerald-400">
                            Level {interviewFeedback.decisions.technical_accuracy?.score ?? 2} / 2
                          </div>
                        </div>
                        <div className="p-2 rounded bg-[var(--surface)] border border-[var(--line)]">
                          <span className="text-[9px] uppercase font-bold text-[var(--muted)]">Clarity (choice)</span>
                          <div className="font-bold text-blue-600 dark:text-blue-400 capitalize">
                            {interviewFeedback.decisions.communication_clarity?.choice || 'Excellent'}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-1 text-xs text-[var(--ink)]">
                    <p className="font-bold text-emerald-700 dark:text-emerald-400">Strengths:</p>
                    <ul className="list-disc list-inside space-y-0.5 text-[11px] text-[var(--muted)]">
                      {interviewFeedback.strengths.map((s: string, i: number) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1 text-xs text-[var(--ink)]">
                    <p className="font-bold text-amber-700 dark:text-amber-400">Optimization Tips:</p>
                    <ul className="list-disc list-inside space-y-0.5 text-[11px] text-[var(--muted)]">
                      {interviewFeedback.improvementTips.map((t: string, i: number) => (
                        <li key={i}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

            </div>
          )}
        </div>

      </div>
    </div>
  );
};
