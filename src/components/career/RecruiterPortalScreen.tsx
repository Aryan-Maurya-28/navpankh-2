import React, { useState } from 'react';
import { useCareer } from '../../context/CareerContext';
import { JobListing, ApplicationStage } from '../../types/career';
import {
  Building2,
  Plus,
  Users,
  Calendar,
  CheckCircle2,
  Clock,
  Video,
  Mail,
  ChevronRight,
  X,
  Briefcase,
  Sliders,
} from 'lucide-react';

export const RecruiterPortalScreen: React.FC = () => {
  const {
    jobs,
    applications,
    postNewJob,
    updateApplicationStage,
    setActiveScreen,
    setActiveMessageThreadId,
    showToast,
  } = useCareer();

  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCompany, setNewCompany] = useState('TechCorp Inclusive Solutions');
  const [newLocation, setNewLocation] = useState('Bengaluru (Hybrid)');
  const [newSalaryMax, setNewSalaryMax] = useState(3600000);
  const [newDesc, setNewDesc] = useState('');

  // Interview Schedule Modal
  const [schedulingAppId, setSchedulingAppId] = useState<string | null>(null);
  const [interviewDate, setInterviewDate] = useState('2026-11-26T15:00');
  const [meetLink, setMeetLink] = useState('https://meet.google.com/np-inclusive-hire-402');

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    postNewJob({
      title: newTitle,
      company: newCompany,
      location: newLocation,
      salaryMax: Number(newSalaryMax),
      description: newDesc || 'Inclusive engineering position with ergonomic accommodations.',
    });
    setNewTitle('');
    setNewDesc('');
    setIsPostModalOpen(false);
  };

  const handleScheduleConfirm = () => {
    if (!schedulingAppId) return;
    updateApplicationStage(schedulingAppId, 'interview');
    showToast(`Interview scheduled for ${interviewDate}. Calendar invite dispatched.`);
    setSchedulingAppId(null);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[var(--line)]">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-emerald-600" />
            <h1 className="text-xl font-bold text-[var(--ink)]">Employer Portal & ATS Dashboard</h1>
          </div>
          <p className="text-xs text-[var(--muted)]">Manage active requisitions, evaluate candidate ATS pipelines, and schedule inclusive interviews.</p>
        </div>
        <button
          onClick={() => setIsPostModalOpen(true)}
          className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 flex items-center gap-1.5 shadow-sm"
        >
          <Plus className="w-4 h-4" /> Post New Job Requisition
        </button>
      </div>

      {/* Analytics Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-[var(--surface)] border border-[var(--line)] rounded-2xl">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">Active Requisitions</span>
          <p className="text-2xl font-black text-[var(--ink)] mt-1">{jobs.length}</p>
          <span className="text-[10px] text-emerald-600 font-semibold">100% WCAG certified</span>
        </div>
        <div className="p-4 bg-[var(--surface)] border border-[var(--line)] rounded-2xl">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">Total Applicants</span>
          <p className="text-2xl font-black text-[var(--brand)] mt-1">{applications.length + 42}</p>
          <span className="text-[10px] text-[var(--muted)]">Across all live job boards</span>
        </div>
        <div className="p-4 bg-[var(--surface)] border border-[var(--line)] rounded-2xl">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">Interviews Scheduled</span>
          <p className="text-2xl font-black text-purple-600 mt-1">
            {applications.filter(a => a.stage === 'interview').length + 8}
          </p>
          <span className="text-[10px] text-purple-600 font-semibold">Synced with Google / Teams</span>
        </div>
        <div className="p-4 bg-[var(--surface)] border border-[var(--line)] rounded-2xl">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">Offers Accepted</span>
          <p className="text-2xl font-black text-emerald-600 mt-1">4</p>
          <span className="text-[10px] text-emerald-600 font-semibold">Avg Time to Hire: 14 days</span>
        </div>
      </div>

      {/* Candidate Pipeline Review Kanban / Table */}
      <section className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
          <h2 className="font-bold text-sm text-[var(--ink)]">Candidate Pipeline & Review (ATS)</h2>
          <span className="text-xs text-[var(--muted)]">{applications.length} Active Candidates</span>
        </div>

        <div className="space-y-3">
          {applications.map(app => (
            <div key={app.id} className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--line)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[var(--brand)]/10 text-[var(--brand)] flex items-center justify-center font-bold text-xs shrink-0">
                  {app.candidateName.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-xs sm:text-sm text-[var(--ink)]">{app.candidateName}</h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-700 dark:text-purple-300">
                      Match: {app.screeningScore}%
                    </span>
                  </div>
                  <p className="text-xs text-[var(--muted)]">Applied for: <strong className="text-[var(--ink)]">{app.jobTitle}</strong> ({app.company})</p>
                  <p className="text-[11px] text-[var(--muted)] mt-0.5 font-mono">Resume: {app.resumeName}</p>
                </div>
              </div>

              {/* Actions Strip */}
              <div className="flex flex-wrap items-center gap-2 self-stretch sm:self-auto">
                <select
                  value={app.stage}
                  onChange={e => updateApplicationStage(app.id, e.target.value as ApplicationStage)}
                  className="px-2.5 py-1.5 bg-[var(--surface)] border border-[var(--line)] rounded-lg text-xs font-semibold text-[var(--ink)]"
                >
                  <option value="applied">Stage: Applied</option>
                  <option value="screening">Stage: Screening</option>
                  <option value="interview">Stage: Interview</option>
                  <option value="offer">Stage: Offer</option>
                  <option value="hired">Stage: Hired</option>
                </select>

                <button
                  onClick={() => setSchedulingAppId(app.id)}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-purple-600 text-white hover:bg-purple-700 flex items-center gap-1"
                >
                  <Calendar className="w-3.5 h-3.5" /> Schedule
                </button>

                <button
                  onClick={() => {
                    setActiveMessageThreadId('th-1');
                    setActiveScreen('messages');
                  }}
                  className="p-2 rounded-lg bg-[var(--surface)] border border-[var(--line)] text-[var(--brand)] hover:bg-[var(--soft)]"
                  title="Direct Message Candidate"
                >
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Post Job Modal */}
      {isPostModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <form onSubmit={handlePostSubmit} className="w-full max-w-lg bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-6 space-y-4 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-[var(--line)]">
              <h3 className="font-bold text-base text-[var(--ink)]">Post New Job Requisition</h3>
              <button type="button" onClick={() => setIsPostModalOpen(false)} className="text-[var(--muted)]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-[var(--ink)]">Job Title *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder="e.g. Lead Accessibility Engineer"
                  className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                />
              </div>

              <div>
                <label className="font-semibold text-[var(--ink)]">Company Name</label>
                <input
                  type="text"
                  value={newCompany}
                  onChange={e => setNewCompany(e.target.value)}
                  className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-[var(--ink)]">Location & Model</label>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={e => setNewLocation(e.target.value)}
                    className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                  />
                </div>
                <div>
                  <label className="font-semibold text-[var(--ink)]">Max Salary (INR / Year)</label>
                  <input
                    type="number"
                    value={newSalaryMax}
                    onChange={e => setNewSalaryMax(Number(e.target.value))}
                    className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-[var(--ink)]">Role Description & Accommodations</label>
                <textarea
                  value={newDesc}
                  onChange={e => setNewDesc(e.target.value)}
                  rows={3}
                  placeholder="Mention assistive technology support, screen reader readiness..."
                  className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)] resize-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--line)]">
              <button
                type="button"
                onClick={() => setIsPostModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--bg)] border border-[var(--line)] text-[var(--ink)]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700"
              >
                Publish Job
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Schedule Interview Modal */}
      {schedulingAppId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="w-full max-w-md bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-6 space-y-4 shadow-2xl animate-in zoom-in-95">
            <h3 className="font-bold text-base text-[var(--ink)]">Schedule Candidate Interview</h3>
            
            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-[var(--ink)]">Date & Time</label>
                <input
                  type="datetime-local"
                  value={interviewDate}
                  onChange={e => setInterviewDate(e.target.value)}
                  className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                />
              </div>

              <div>
                <label className="font-semibold text-[var(--ink)]">Virtual Meeting Link (Teams / Meet / Zoom)</label>
                <input
                  type="url"
                  value={meetLink}
                  onChange={e => setMeetLink(e.target.value)}
                  className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--line)]">
              <button
                type="button"
                onClick={() => setSchedulingAppId(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--bg)] border border-[var(--line)] text-[var(--ink)]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleScheduleConfirm}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-purple-600 text-white hover:bg-purple-700"
              >
                Confirm & Sync Calendar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
