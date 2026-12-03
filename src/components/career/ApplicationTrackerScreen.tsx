import React, { useState } from 'react';
import { useCareer } from '../../context/CareerContext';
import { ApplicationStage, JobApplication } from '../../types/career';
import {
  CheckCircle2,
  Clock,
  Video,
  FileCheck,
  ChevronRight,
  Sparkles,
  Calendar,
  AlertCircle,
  ExternalLink,
  Briefcase,
  ArrowRight,
} from 'lucide-react';

export const ApplicationTrackerScreen: React.FC = () => {
  const { applications, updateApplicationStage, setActiveScreen, showToast } = useCareer();
  const [selectedApp, setSelectedApp] = useState<JobApplication | null>(applications[0] || null);

  const stages: { id: ApplicationStage; label: string; color: string; desc: string }[] = [
    { id: 'applied', label: '1. Applied', color: 'blue', desc: 'Application received by ATS' },
    { id: 'screening', label: '2. Screening', color: 'amber', desc: 'Recruiter profile evaluation' },
    { id: 'interview', label: '3. Interview', color: 'purple', desc: 'Technical & cultural rounds' },
    { id: 'offer', label: '4. Offer', color: 'emerald', desc: 'Formal employment offer issued' },
    { id: 'hired', label: '5. Hired', color: 'indigo', desc: 'Onboarded to company' },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[var(--line)]">
        <div>
          <h1 className="text-xl font-bold text-[var(--ink)]">Application Tracker (ATS Lifecycle)</h1>
          <p className="text-xs text-[var(--muted)]">Track status from initial screening to interview scheduling and formal offer acceptance.</p>
        </div>
        <button
          onClick={() => setActiveScreen('jobs')}
          className="px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--brand)] text-white hover:opacity-90 flex items-center gap-1.5"
        >
          <Briefcase className="w-3.5 h-3.5" /> Find More Jobs
        </button>
      </div>

      {applications.length === 0 ? (
        <div className="p-12 text-center bg-[var(--surface)] border border-[var(--line)] rounded-2xl">
          <CheckCircle2 className="w-12 h-12 text-[var(--muted)] mx-auto mb-3 opacity-40" />
          <h3 className="font-bold text-base text-[var(--ink)]">No active job applications yet</h3>
          <p className="text-xs text-[var(--muted)] mt-1">Use 1-Click Easy Apply on the Jobs Portal to see your live pipeline here.</p>
          <button
            onClick={() => setActiveScreen('jobs')}
            className="mt-4 px-4 py-2 rounded-xl text-xs font-bold bg-[var(--brand)] text-white hover:opacity-90"
          >
            Explore Available Openings
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Kanban / Multi-Stage Columns (12 cols) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {stages.slice(0, 4).map(stg => {
                const count = applications.filter(a => a.stage === stg.id).length;
                return (
                  <div key={stg.id} className="p-3 bg-[var(--surface)] border border-[var(--line)] rounded-xl">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--ink)]">{stg.label}</span>
                      <span className="w-5 h-5 rounded-full bg-[var(--soft)] text-[var(--brand)] text-[10px] font-bold flex items-center justify-center">
                        {count}
                      </span>
                    </div>
                    <p className="text-[10px] text-[var(--muted)] mt-1">{stg.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Applications List */}
            <div className="space-y-3">
              {applications.map(app => {
                const isSelected = selectedApp?.id === app.id;
                return (
                  <div
                    key={app.id}
                    onClick={() => setSelectedApp(app)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer bg-[var(--surface)] ${
                      isSelected
                        ? 'border-[var(--brand)] ring-2 ring-[var(--brand)]/20 shadow-md'
                        : 'border-[var(--line)] hover:border-[var(--brand)]/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <img src={app.companyLogo} alt={app.company} className="w-10 h-10 rounded-xl object-cover shrink-0 ring-1 ring-[var(--line)]" />
                        <div>
                          <h3 className="font-bold text-sm text-[var(--ink)]">{app.jobTitle}</h3>
                          <p className="text-xs text-[var(--muted)]">{app.company} · Applied on {app.appliedDate}</p>
                        </div>
                      </div>

                      {/* Stage Pill */}
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                          app.stage === 'offer'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : app.stage === 'interview'
                            ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                            : app.stage === 'screening'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                        }`}
                      >
                        {app.stage}
                      </span>
                    </div>

                    {/* Interview Notice if Scheduled */}
                    {app.interviewDate && (
                      <div className="mt-3 p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 text-purple-900 dark:text-purple-200">
                          <Calendar className="w-4 h-4 text-purple-600" />
                          <span className="font-semibold">Interview: {app.interviewDate}</span>
                        </div>
                        {app.interviewMeetLink && (
                          <a
                            href={app.interviewMeetLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={e => e.stopPropagation()}
                            className="text-xs font-bold text-purple-700 dark:text-purple-300 hover:underline flex items-center gap-1"
                          >
                            <Video className="w-3.5 h-3.5" /> Join Room
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Application Detail & Timeline Drawer (4 cols) */}
          {selectedApp && (
            <aside className="lg:col-span-4 bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-5 shadow-xs space-y-4">
              <div className="pb-3 border-b border-[var(--line)]">
                <h3 className="font-bold text-sm text-[var(--ink)]">{selectedApp.jobTitle}</h3>
                <p className="text-xs text-[var(--muted)]">{selectedApp.company}</p>
                <div className="mt-2 text-xs font-semibold text-[var(--brand)]">
                  ATS Screening Match: {selectedApp.screeningScore}%
                </div>
              </div>

              {/* Stage Progression Selector */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[var(--ink)]">Simulate Stage Movement (Recruiter/ATS):</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['applied', 'screening', 'interview', 'offer'] as ApplicationStage[]).map(stg => (
                    <button
                      key={stg}
                      onClick={() => updateApplicationStage(selectedApp.id, stg)}
                      className={`py-1.5 px-2 rounded-lg text-xs font-semibold capitalize border transition-all ${
                        selectedApp.stage === stg
                          ? 'bg-[var(--brand)] text-white border-[var(--brand)]'
                          : 'bg-[var(--bg)] border-[var(--line)] text-[var(--ink)] hover:bg-[var(--soft)]'
                      }`}
                    >
                      {stg}
                    </button>
                  ))}
                </div>
              </div>

              {/* Offer Acceptance Box if Offer Stage */}
              {selectedApp.stage === 'offer' && (
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                    <FileCheck className="w-4 h-4 text-emerald-600" /> Formal Offer Issued
                  </div>
                  <p className="text-xs text-[var(--ink)]">
                    Terms: ₹42,00,000 CTC + Health & Assistive Allowance + Stock RSUs.
                  </p>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => {
                        updateApplicationStage(selectedApp.id, 'hired');
                        showToast('🎉 Congratulations! Offer Accepted.');
                      }}
                      className="flex-1 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700"
                    >
                      Accept Offer
                    </button>
                    <button
                      onClick={() => {
                        updateApplicationStage(selectedApp.id, 'rejected');
                        showToast('Offer declined.');
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--bg)] text-[var(--ink)] border border-[var(--line)]"
                    >
                      Decline
                    </button>
                  </div>
                </div>
              )}

              {/* Application Timeline Events */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-3">Audit Timeline</h4>
                <div className="space-y-3 relative before:absolute before:inset-0 before:left-2 before:w-0.5 before:bg-[var(--line)]">
                  {selectedApp.timeline.map((item, idx) => (
                    <div key={idx} className="relative pl-6 text-xs space-y-0.5">
                      <div className="absolute left-1 top-1 w-2.5 h-2.5 rounded-full bg-[var(--brand)] ring-2 ring-[var(--surface)]" />
                      <div className="font-bold text-[var(--ink)] capitalize">{item.stage}</div>
                      <div className="text-[10px] text-[var(--muted)]">{item.date}</div>
                      <div className="text-[11px] text-[var(--muted)]">{item.note}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Submitted Resume Info */}
              <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--line)] text-xs">
                <span className="font-bold text-[var(--ink)]">Attached Document:</span>
                <p className="text-[var(--muted)] mt-0.5">{selectedApp.resumeName}</p>
              </div>
            </aside>
          )}

        </div>
      )}

    </div>
  );
};
