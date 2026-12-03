import React, { useState } from 'react';
import { useCareer } from '../../context/CareerContext';
import { Course } from '../../types/career';
import {
  BookOpenCheck,
  Plus,
  Users,
  Star,
  CheckCircle2,
  TrendingUp,
  MessageSquare,
  Award,
  Video,
  X,
} from 'lucide-react';

export const InstructorStudioScreen: React.FC = () => {
  const { courses, createNewCourse, currentUser, showToast } = useCareer();

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [courseTitle, setCourseTitle] = useState('');
  const [courseCategory, setCourseCategory] = useState<Course['category']>('Software Engineering');
  const [courseLevel, setCourseLevel] = useState<Course['level']>('Intermediate');
  const [courseHours, setCourseHours] = useState(12);
  const [courseShortDesc, setCourseShortDesc] = useState('');

  const [qaReplies, setQaReplies] = useState<Record<string, string>>({});

  const studentQuestions = [
    {
      id: 'q-1',
      studentName: 'Rahul Verma',
      courseTitle: 'Advanced Web Accessibility (WCAG 2.2 AAA)',
      question: 'In Module 2, should we use aria-live="polite" or "assertive" for field-level error messages in a form?',
      timeAgo: '4 hours ago',
      answered: false,
    },
    {
      id: 'q-2',
      studentName: 'Kavita Sundaram',
      courseTitle: 'Cloud DevOps on Kubernetes',
      question: 'How do we configure zero-downtime rolling updates with Helm chart values?',
      timeAgo: '1 day ago',
      answered: true,
      answer: 'Use maxSurge: 25% and maxUnavailable: 0 in your deployment spec.',
    },
  ];

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseTitle) return;
    createNewCourse({
      title: courseTitle,
      category: courseCategory,
      level: courseLevel,
      durationHours: Number(courseHours),
      shortDescription: courseShortDesc || 'Practical curriculum designed for real-world engineering.',
      skillsGained: ['React', 'Accessible UI', 'WAI-ARIA'],
      modules: [
        {
          id: `mod-${Date.now()}`,
          title: 'Module 1: Core Fundamentals & Setup',
          lessons: [
            {
              id: `les-${Date.now()}`,
              title: '1.1 System Architecture Overview',
              durationMinutes: 20,
              type: 'video',
              summary: 'Getting started with architecture and principles.',
            },
          ],
        },
      ],
    });
    setCourseTitle('');
    setCourseShortDesc('');
    setIsCreateModalOpen(false);
  };

  const handleAnswerQuestion = (qId: string) => {
    const text = qaReplies[qId];
    if (!text?.trim()) return;
    showToast('Instructor answer published to student discussion forum!');
    setQaReplies(prev => ({ ...prev, [qId]: '' }));
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[var(--line)]">
        <div>
          <div className="flex items-center gap-2">
            <BookOpenCheck className="w-5 h-5 text-amber-600" />
            <h1 className="text-xl font-bold text-[var(--ink)]">Instructor Studio & Course Analytics</h1>
          </div>
          <p className="text-xs text-[var(--muted)]">Design masterclasses, upload video lessons, answer student inquiries, and monitor completion metrics.</p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-600 text-white hover:bg-amber-700 flex items-center gap-1.5 shadow-sm"
        >
          <Plus className="w-4 h-4" /> Create New Course
        </button>
      </div>

      {/* Analytics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-[var(--surface)] border border-[var(--line)] rounded-2xl">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">Active Courses</span>
          <p className="text-2xl font-black text-[var(--ink)] mt-1">{courses.length}</p>
          <span className="text-[10px] text-amber-600 font-semibold">100% Published</span>
        </div>
        <div className="p-4 bg-[var(--surface)] border border-[var(--line)] rounded-2xl">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">Total Students</span>
          <p className="text-2xl font-black text-[var(--brand)] mt-1">28,700</p>
          <span className="text-[10px] text-[var(--ok)] font-semibold">+14% this month</span>
        </div>
        <div className="p-4 bg-[var(--surface)] border border-[var(--line)] rounded-2xl">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">Average Rating</span>
          <p className="text-2xl font-black text-amber-500 mt-1">4.92 ★</p>
          <span className="text-[10px] text-[var(--muted)]">Across 6,700 reviews</span>
        </div>
        <div className="p-4 bg-[var(--surface)] border border-[var(--line)] rounded-2xl">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">Certificates Issued</span>
          <p className="text-2xl font-black text-emerald-600 mt-1">11,400</p>
          <span className="text-[10px] text-emerald-600 font-semibold">Cryptographically verified</span>
        </div>
      </div>

      {/* Instructor Courses List */}
      <section className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-5 shadow-xs space-y-4">
        <h2 className="font-bold text-sm text-[var(--ink)]">Your Published Courses</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map(course => (
            <div key={course.id} className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--line)] space-y-2">
              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[var(--soft)] text-[var(--brand)]">
                {course.category}
              </span>
              <h3 className="font-bold text-xs sm:text-sm text-[var(--ink)] line-clamp-1">{course.title}</h3>
              <p className="text-[11px] text-[var(--muted)] line-clamp-2">{course.shortDescription}</p>
              <div className="flex items-center justify-between pt-2 border-t border-[var(--line)] text-xs text-[var(--muted)]">
                <span>{course.enrolledCount} enrolled</span>
                <span className="font-bold text-amber-500">★ {course.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Student Q&A Discussion Forum Manager */}
      <section className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-5 shadow-xs space-y-4">
        <h2 className="font-bold text-sm text-[var(--ink)]">Student Inquiries & Technical Q&A</h2>
        <div className="space-y-3">
          {studentQuestions.map(item => (
            <div key={item.id} className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--line)] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-[var(--ink)]">{item.studentName}</span>
                <span className="text-[10px] text-[var(--muted)]">{item.timeAgo}</span>
              </div>
              <p className="text-[11px] text-[var(--brand)] font-semibold">{item.courseTitle}</p>
              <p className="text-xs text-[var(--ink)] font-medium">"{item.question}"</p>

              {item.answered ? (
                <div className="p-2.5 rounded-lg bg-[var(--surface)] border border-[var(--line)] text-xs text-[var(--ok)]">
                  <strong>Your Response:</strong> {item.answer}
                </div>
              ) : (
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    value={qaReplies[item.id] || ''}
                    onChange={e => setQaReplies(prev => ({ ...prev, [item.id]: e.target.value }))}
                    placeholder="Type official instructor answer..."
                    className="flex-1 text-xs bg-[var(--surface)] border border-[var(--line)] rounded-xl px-3 py-1.5 text-[var(--ink)] focus:outline-hidden"
                  />
                  <button
                    onClick={() => handleAnswerQuestion(item.id)}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-600 text-white hover:bg-amber-700"
                  >
                    Reply
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Create Course Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <form onSubmit={handleCreateSubmit} className="w-full max-w-lg bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-6 space-y-4 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-[var(--line)]">
              <h3 className="font-bold text-base text-[var(--ink)]">Author New Masterclass</h3>
              <button type="button" onClick={() => setIsCreateModalOpen(false)} className="text-[var(--muted)]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-[var(--ink)]">Course Title *</label>
                <input
                  type="text"
                  required
                  value={courseTitle}
                  onChange={e => setCourseTitle(e.target.value)}
                  placeholder="e.g. Masterclass: WAI-ARIA 1.2 Design Systems"
                  className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-[var(--ink)]">Category</label>
                  <select
                    value={courseCategory}
                    onChange={e => setCourseCategory(e.target.value as any)}
                    className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                  >
                    <option value="Accessibility & Design">Accessibility & Design</option>
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="Data & AI">Data & AI</option>
                    <option value="Leadership">Leadership</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-[var(--ink)]">Duration (Hours)</label>
                  <input
                    type="number"
                    value={courseHours}
                    onChange={e => setCourseHours(Number(e.target.value))}
                    className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)]"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-[var(--ink)]">Summary Description</label>
                <textarea
                  value={courseShortDesc}
                  onChange={e => setCourseShortDesc(e.target.value)}
                  rows={3}
                  className="w-full p-2.5 mt-1 bg-[var(--bg)] border border-[var(--line)] rounded-xl text-[var(--ink)] resize-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--line)]">
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--bg)] border border-[var(--line)] text-[var(--ink)]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-bold bg-amber-600 text-white hover:bg-amber-700"
              >
                Publish to Catalog
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};
