import React, { useState } from 'react';
import { useCareer } from '../../context/CareerContext';
import { JobListing, WorkplaceType, ExperienceLevel } from '../../types/career';
import {
  Search,
  MapPin,
  Briefcase,
  DollarSign,
  Bookmark,
  CheckCircle2,
  Sparkles,
  SlidersHorizontal,
  ExternalLink,
  Shield,
  Layers,
  ChevronRight,
  X,
  FileText,
  RefreshCw,
} from 'lucide-react';

export const JobsPortalScreen: React.FC = () => {
  const {
    jobs,
    isLoadingJobs,
    refreshLiveJobs,
    savedJobIds,
    toggleSaveJob,
    applyToJob,
    applications,
    profile,
    setActiveScreen,
    showToast,
  } = useCareer();

  // Filters State
  const [keyword, setKeyword] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [workplaceFilter, setWorkplaceFilter] = useState<string>('all');
  const [experienceFilter, setExperienceFilter] = useState<string>('all');
  const [minSalaryFilter, setMinSalaryFilter] = useState<number>(0);
  const [onlyEasyApply, setOnlyEasyApply] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'saved'>('all');

  // Selected Job for Detail View
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);

  // Filter Logic
  const filteredJobs = jobs.filter(job => {
    if (activeTab === 'saved' && !savedJobIds.includes(job.id)) return false;

    if (keyword.trim()) {
      const q = keyword.toLowerCase();
      const matchesTitle = job.title.toLowerCase().includes(q);
      const matchesCompany = job.company.toLowerCase().includes(q);
      const matchesSkill = job.requiredSkills.some(s => s.toLowerCase().includes(q));
      if (!matchesTitle && !matchesCompany && !matchesSkill) return false;
    }

    if (locationQuery.trim()) {
      if (!job.location.toLowerCase().includes(locationQuery.toLowerCase())) return false;
    }

    if (workplaceFilter !== 'all' && job.workplaceType !== workplaceFilter) return false;
    if (experienceFilter !== 'all' && job.experienceLevel !== experienceFilter) return false;
    if (minSalaryFilter > 0 && job.salaryMax < minSalaryFilter) return false;
    if (onlyEasyApply && !job.isEasyApply) return false;

    return true;
  });

  // Active selected job for split view (defaults to first match)
  const activeSelectedJob = selectedJob || filteredJobs[0] || null;

  // Easy Apply Modal
  const [applyingJob, setApplyingJob] = useState<JobListing | null>(null);
  const [coverNote, setCoverNote] = useState('');
  const [selectedResume, setSelectedResume] = useState<string>(
    profile.vaultDocuments[0]?.name || 'Standard_Resume.pdf'
  );

  const handleOpenEasyApply = (job: JobListing) => {
    setApplyingJob(job);
    setCoverNote(`Excited to apply for ${job.title} at ${job.company}. My profile aligns with ${job.requiredSkills.slice(0, 3).join(', ')}.`);
  };

  const handleConfirmApply = () => {
    if (!applyingJob) return;
    applyToJob(applyingJob.id, coverNote);
    setApplyingJob(null);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Hero Search Box (Indeed Style) */}
      <section className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-4 sm:p-6 shadow-xs space-y-4">
        {/* PwD Exclusivity & Live API Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 p-3 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-500/20 text-xs">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded font-bold text-[10px] bg-[var(--brand)] text-white">
              EXCLUSIVE FOR PWD
            </span>
            <span className="font-semibold text-[var(--ink)]">
              Affirmative Jobs under RPwD Act 2016 (4% Quota & Reasonable Accommodation)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
              <span>Live APIs Connected ({jobs.length} Active Positions)</span>
            </span>
            <button
              type="button"
              onClick={() => {
                refreshLiveJobs();
                showToast('Syncing latest live jobs from Remotive & Arbeitnow streams...');
              }}
              disabled={isLoadingJobs}
              className="px-2.5 py-1 rounded-lg text-xs font-bold bg-[var(--surface)] hover:bg-[var(--soft)] border border-[var(--line)] text-[var(--ink)] flex items-center gap-1.5 transition-all shadow-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoadingJobs ? 'animate-spin text-[var(--brand)]' : ''}`} />
              <span>{isLoadingJobs ? 'Syncing...' : 'Sync Live Jobs'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pb-2 border-b border-[var(--line)]">
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-[var(--ink)]">Search Affirmative Inclusive Jobs</h1>
            <p className="text-xs text-[var(--muted)]">Every listing is synced live from Remotive & Arbeitnow feeds with accessibility accommodations and RPwD compliance.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeTab === 'all'
                  ? 'bg-[var(--brand)] text-white shadow-xs'
                  : 'bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--soft)]'
              }`}
            >
              All Jobs ({jobs.length})
            </button>
            <button
              onClick={() => setActiveTab('saved')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeTab === 'saved'
                  ? 'bg-[var(--brand)] text-white shadow-xs'
                  : 'bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--soft)]'
              }`}
            >
              Saved ({savedJobIds.length})
            </button>
            <button
              onClick={() => setActiveScreen('tracker')}
              className="px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors flex items-center gap-1 shadow-xs"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Track ({applications.length})</span>
            </button>
          </div>
        </div>

        {/* Input Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-6 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)] pointer-events-none" />
            <input
              type="text"
              value={keyword}
              onChange={e => setKeyword(e.target.value)}
              placeholder="Job title, keywords, or required skill (e.g. React, Accessibility)"
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-[var(--bg)] border border-[var(--line)] rounded-xl focus:outline-hidden focus:border-[var(--brand)] text-[var(--ink)]"
            />
          </div>

          <div className="sm:col-span-4 relative">
            <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)] pointer-events-none" />
            <input
              type="text"
              value={locationQuery}
              onChange={e => setLocationQuery(e.target.value)}
              placeholder="City, state, or 'Remote'"
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-[var(--bg)] border border-[var(--line)] rounded-xl focus:outline-hidden focus:border-[var(--brand)] text-[var(--ink)]"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('jobs-listing-container');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full h-full py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[var(--brand)] text-white hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Search className="w-4 h-4" /> Find Jobs
            </button>
          </div>
        </div>

        {/* Multi-Criteria Filters Strip */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--line)] text-xs">
          <div className="flex items-center gap-1 text-[var(--muted)] font-semibold mr-1">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Filters:
          </div>

          {/* Workplace Type */}
          <select
            value={workplaceFilter}
            onChange={e => setWorkplaceFilter(e.target.value)}
            className="px-2.5 py-1.5 bg-[var(--bg)] border border-[var(--line)] rounded-lg text-xs text-[var(--ink)] focus:outline-hidden"
          >
            <option value="all">Workplace: All</option>
            <option value="remote">100% Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="on_site">On-Site</option>
          </select>

          {/* Experience Level */}
          <select
            value={experienceFilter}
            onChange={e => setExperienceFilter(e.target.value)}
            className="px-2.5 py-1.5 bg-[var(--bg)] border border-[var(--line)] rounded-lg text-xs text-[var(--ink)] focus:outline-hidden"
          >
            <option value="all">Experience: All Levels</option>
            <option value="entry">Entry Level</option>
            <option value="mid">Mid Level</option>
            <option value="senior">Senior Level</option>
            <option value="lead">Lead / Architect</option>
          </select>

          {/* Salary Min Filter */}
          <select
            value={minSalaryFilter}
            onChange={e => setMinSalaryFilter(Number(e.target.value))}
            className="px-2.5 py-1.5 bg-[var(--bg)] border border-[var(--line)] rounded-lg text-xs text-[var(--ink)] focus:outline-hidden"
          >
            <option value={0}>Min Salary: Any</option>
            <option value={400000}>₹4 Lakh+ / yr</option>
            <option value={700000}>₹7 Lakh+ / yr</option>
            <option value={1000000}>₹10 Lakh+ / yr</option>
            <option value={1500000}>₹15 Lakh+ / yr</option>
            <option value={2500000}>₹25 Lakh+ / yr</option>
          </select>

          {/* Easy Apply Toggle */}
          <button
            onClick={() => setOnlyEasyApply(prev => !prev)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              onlyEasyApply
                ? 'bg-purple-600 text-white border-purple-600'
                : 'bg-[var(--bg)] border-[var(--line)] text-[var(--ink)] hover:border-[var(--brand)]'
            }`}
          >
            ⚡ 1-Click Easy Apply
          </button>

          {(keyword || locationQuery || workplaceFilter !== 'all' || experienceFilter !== 'all' || minSalaryFilter > 0 || onlyEasyApply) && (
            <button
              onClick={() => {
                setKeyword('');
                setLocationQuery('');
                setWorkplaceFilter('all');
                setExperienceFilter('all');
                setMinSalaryFilter(0);
                setOnlyEasyApply(false);
              }}
              className="text-[11px] font-semibold text-red-600 hover:underline ml-auto"
            >
              Reset Filters
            </button>
          )}
        </div>
      </section>

      {/* Main Jobs Listing & Detail Split */}
      <div id="jobs-listing-container" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Jobs List (6 cols on desktop if split view active) */}
        <div className={`space-y-4 ${activeSelectedJob ? 'lg:col-span-6' : 'lg:col-span-12'}`}>
          <div className="flex items-center justify-between text-xs text-[var(--muted)]">
            <span>Showing <strong className="text-[var(--ink)]">{filteredJobs.length}</strong> matching positions</span>
            <span>Sorted by: Relevance & Smart Match</span>
          </div>

          {filteredJobs.length === 0 && (
            <div className="p-12 text-center bg-[var(--surface)] border border-[var(--line)] rounded-2xl">
              <Briefcase className="w-10 h-10 text-[var(--muted)] mx-auto mb-2 opacity-50" />
              <h3 className="font-bold text-sm text-[var(--ink)]">No jobs matched your filter criteria</h3>
              <p className="text-xs text-[var(--muted)] mt-1">Try expanding your salary range or switching to Remote.</p>
            </div>
          )}

          {filteredJobs.map(job => {
            const isSaved = savedJobIds.includes(job.id);
            const isSelected = (selectedJob ? selectedJob.id : activeSelectedJob?.id) === job.id;
            const hasApplied = applications.some(a => a.jobId === job.id);

            return (
              <div
                key={job.id}
                onClick={() => setSelectedJob(job)}
                className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer bg-[var(--surface)] ${
                  isSelected
                    ? 'border-[var(--brand)] ring-2 ring-[var(--brand)]/20 shadow-md'
                    : 'border-[var(--line)] hover:border-[var(--brand)]/50 hover:shadow-xs'
                }`}
              >
                {/* Header Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <img
                      src={job.companyLogo}
                      alt={job.company}
                      className="w-11 h-11 rounded-xl object-cover shrink-0 ring-1 ring-[var(--line)]"
                    />
                    <div>
                      <h3 className="font-bold text-sm sm:text-base text-[var(--ink)] group-hover:text-[var(--brand)]">
                        {job.title}
                      </h3>
                      <p className="text-xs font-medium text-[var(--muted)]">{job.company}</p>
                      <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-[var(--muted)]">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[var(--brand)]" /> {job.location}
                        </span>
                        <span>•</span>
                        <span className="capitalize font-medium text-[var(--ink)]">{job.workplaceType}</span>
                        <span>•</span>
                        <span className="capitalize">{job.experienceLevel}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 mt-1.5 text-[11px]">
                        <span className="px-2 py-0.5 rounded-md font-bold text-[10px] bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-500/20 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          {job.sourceLabel || 'Live Verified Stream'}
                        </span>
                        {job.officialUrl && (
                          <a
                            href={job.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={e => e.stopPropagation()}
                            className="text-[var(--brand)] hover:underline inline-flex items-center gap-0.5 text-[10px] font-semibold"
                          >
                            <span>Live Post</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bookmark Button */}
                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      toggleSaveJob(job.id);
                    }}
                    className={`p-2 rounded-full hover:bg-[var(--soft)] transition-colors ${
                      isSaved ? 'text-[var(--gold)] fill-[var(--gold)]' : 'text-[var(--muted)]'
                    }`}
                    title={isSaved ? 'Remove from saved' : 'Save job'}
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500 text-amber-500' : ''}`} />
                  </button>
                </div>

                {/* Compensation & Match Score */}
                <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-3 border-t border-[var(--line)]">
                  <div className="text-xs font-bold text-[var(--ok)]">
                    ₹{(job.salaryMin / 100000).toFixed(1)}L - ₹{(job.salaryMax / 100000).toFixed(1)}L / year
                  </div>

                  {job.matchScore && (
                    <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/20">
                      <Sparkles className="w-3 h-3 text-purple-600" />
                      {job.matchScore}% Skill Match
                    </div>
                  )}
                </div>

                {/* Required Skills Badges */}
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {job.requiredSkills.map(skill => (
                    <span
                      key={skill}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[var(--soft)] text-[var(--brand)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Footer Controls */}
                <div className="flex items-center justify-between mt-3 pt-2 text-[11px] text-[var(--muted)]">
                  <span>Posted {job.postedAt} · {job.applicantCount} applicants</span>

                  {hasApplied ? (
                    <span className="font-bold text-[var(--ok)] flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Applied
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={e => {
                        e.stopPropagation();
                        handleOpenEasyApply(job);
                      }}
                      className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--brand)] text-white hover:opacity-90 flex items-center gap-1"
                    >
                      ⚡ Easy Apply
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Job Detail Panel (6 cols on desktop) */}
        {activeSelectedJob && (
          <aside className="lg:col-span-6 sticky top-20 bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-5 sm:p-6 shadow-sm max-h-[calc(100vh-6rem)] overflow-y-auto space-y-5">
            <div className="flex items-start justify-between pb-4 border-b border-[var(--line)]">
              <div>
                <h2 className="text-lg font-bold text-[var(--ink)]">{activeSelectedJob.title}</h2>
                <p className="text-xs font-semibold text-[var(--brand)] mt-0.5">{activeSelectedJob.company} · {activeSelectedJob.location}</p>
                <p className="text-xs font-bold text-[var(--ok)] mt-1">
                  ₹{(activeSelectedJob.salaryMin / 100000).toFixed(1)}L - ₹{(activeSelectedJob.salaryMax / 100000).toFixed(1)}L / year
                </p>
              </div>
              {selectedJob && (
                <button
                  onClick={() => setSelectedJob(null)}
                  className="p-1 rounded-full text-[var(--muted)] hover:bg-[var(--bg)]"
                  title="Close expanded view"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* CTA Bar in Detail */}
            <div className="flex items-center gap-3">
              {applications.some(a => a.jobId === activeSelectedJob.id) ? (
                <button
                  disabled
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-[var(--okbg)] text-[var(--ok)] flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" /> Application Submitted
                </button>
              ) : (
                <button
                  onClick={() => handleOpenEasyApply(activeSelectedJob)}
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-[var(--brand)] text-white hover:opacity-90 shadow-md shadow-[var(--brand)]/20 flex items-center justify-center gap-1.5"
                >
                  ⚡ 1-Click Easy Apply
                </button>
              )}

              {activeSelectedJob.officialUrl && (
                <a
                  href={activeSelectedJob.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--soft)] text-[var(--ink)] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                >
                  <span>View Official Post</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[var(--brand)]" />
                </a>
              )}

              <button
                onClick={() => toggleSaveJob(activeSelectedJob.id)}
                className="p-2.5 rounded-xl border border-[var(--line)] hover:bg-[var(--soft)] text-[var(--ink)]"
                title="Save Job"
              >
                <Bookmark className={`w-4 h-4 ${savedJobIds.includes(activeSelectedJob.id) ? 'fill-amber-500 text-amber-500' : ''}`} />
              </button>
            </div>

            {/* Accessibility Accommodations Highlight */}
            <div className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                <Shield className="w-4 h-4" /> Inclusive Workplace & Assistive Accommodations
              </div>
              <ul className="text-xs text-[var(--ink)] space-y-1 list-disc list-inside">
                {activeSelectedJob.accessibilityFeatures.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>

            {/* Full Job Description */}
            <div className="space-y-4 text-xs sm:text-sm text-[var(--ink)] leading-relaxed">
              <div>
                <h3 className="font-bold text-xs uppercase tracking-wider text-[var(--muted)] mb-1">About the Role</h3>
                <p>{activeSelectedJob.description}</p>
              </div>

              <div>
                <h3 className="font-bold text-xs uppercase tracking-wider text-[var(--muted)] mb-1">Key Responsibilities</h3>
                <ul className="space-y-1 list-disc list-inside text-xs">
                  {activeSelectedJob.responsibilities.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-xs uppercase tracking-wider text-[var(--muted)] mb-1">Qualifications & Requirements</h3>
                <ul className="space-y-1 list-disc list-inside text-xs">
                  {activeSelectedJob.qualifications.map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-xs uppercase tracking-wider text-[var(--muted)] mb-1">Perks & Benefits</h3>
                <ul className="space-y-1 list-disc list-inside text-xs">
                  {activeSelectedJob.benefits.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        )}

      </div>

      {/* 1-Click Easy Apply Modal (Glass Dialog with Plain Dark Backdrop) */}
      {applyingJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="w-full max-w-lg bg-[var(--surface)] border border-[var(--line)] rounded-2xl shadow-2xl p-5 sm:p-6 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-start justify-between pb-3 border-b border-[var(--line)]">
              <div>
                <h3 className="font-bold text-base text-[var(--ink)]">1-Click Easy Apply</h3>
                <p className="text-xs text-[var(--muted)]">{applyingJob.title} · {applyingJob.company}</p>
              </div>
              <button
                onClick={() => setApplyingJob(null)}
                className="p-1 rounded-full text-[var(--muted)] hover:bg-[var(--bg)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Pre-filled Details */}
            <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--line)] text-xs space-y-1">
              <div className="flex items-center justify-between font-semibold text-[var(--ink)]">
                <span>Candidate: {profile.name || 'Candidate (UDID Applicant)'}</span>
                <span className="text-[var(--ok)]">Affirmative Quota Eligible ✓</span>
              </div>
              <p className="text-[var(--muted)]">{profile.headline || 'Inclusive Employment Candidate'}</p>
              <p className="text-[var(--muted)]">{profile.location || 'India'}</p>
            </div>

            {/* Resume Selection from Document Vault */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[var(--ink)]">Select Resume from Document Vault:</label>
              <select
                value={selectedResume}
                onChange={e => setSelectedResume(e.target.value)}
                className="w-full text-xs bg-[var(--bg)] border border-[var(--line)] rounded-xl p-2.5 text-[var(--ink)] focus:outline-hidden"
              >
                {profile.vaultDocuments.length > 0 ? (
                  profile.vaultDocuments.map(doc => (
                    <option key={doc.id} value={doc.name}>
                      {doc.name} (Uploaded {doc.uploadedAt})
                    </option>
                  ))
                ) : (
                  <option value="NavPankh_Auto_Generated_Profile.pdf">
                    NavPankh_Auto_Generated_Profile.pdf (Direct Profile Export)
                  </option>
                )}
              </select>
            </div>

            {/* Cover Note with AI Auto-Drafter */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[var(--ink)]">Cover Note / Candidate Statement:</label>
                <button
                  type="button"
                  onClick={async () => {
                    showToast('Drafting tailored affirmative cover note with AI...');
                    try {
                      const res = await fetch('/api/ai/draft-application', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          opportunityTitle: applyingJob.title,
                          organization: applyingJob.company,
                          category: 'job',
                          candidateName: profile.name || 'Candidate',
                          candidateBio: profile.bio || profile.headline,
                          candidateEducation: profile.education[0]?.degree || 'Graduate',
                        }),
                      });
                      if (res.ok) {
                        const data = await res.json();
                        if (data.coverLetter) {
                          setCoverNote(data.coverLetter);
                          showToast('✨ Tailored cover note drafted with AI!');
                        }
                      }
                    } catch {
                      showToast('Generated statement of purpose.');
                    }
                  }}
                  className="text-[11px] font-bold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Draft with AI</span>
                </button>
              </div>
              <textarea
                value={coverNote}
                onChange={e => setCoverNote(e.target.value)}
                rows={4}
                className="w-full text-xs bg-[var(--bg)] border border-[var(--line)] rounded-xl p-2.5 text-[var(--ink)] focus:outline-hidden focus:border-[var(--brand)] resize-none"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-3 border-t border-[var(--line)]">
              <button
                onClick={() => setApplyingJob(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--bg)] border border-[var(--line)] text-[var(--ink)] hover:bg-[var(--soft)]"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmApply}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-[var(--brand)] text-white hover:opacity-90 shadow-md shadow-[var(--brand)]/20"
              >
                Submit Application
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
