import React, { useState } from 'react';
import { useCareer } from '../../context/CareerContext';
import { Course, CourseLesson, QuizQuestion } from '../../types/career';
import {
  GraduationCap,
  Play,
  BookOpen,
  Award,
  CheckCircle2,
  Clock,
  Star,
  Users,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Download,
  Share2,
  X,
  FileCheck,
  ExternalLink,
} from 'lucide-react';

export const LmsHubScreen: React.FC = () => {
  const {
    courses,
    enrollInCourse,
    completeLesson,
    submitCourseQuiz,
    selectedCourseId,
    setSelectedCourseId,
    profile,
    showToast,
  } = useCareer();

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeLesson, setActiveLesson] = useState<CourseLesson | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false);

  const categories = [
    'All',
    'Skill India Digital',
    'YouTube Courses',
    'Indian Sign Language',
    'Accessibility & Design',
    'Software Engineering',
  ];

  const filteredCourses = activeCategory === 'All'
    ? courses
    : courses.filter(c => c.category === activeCategory || c.sourcePlatform === activeCategory);

  const selectedCourse = courses.find(c => c.id === selectedCourseId) || null;

  const extractYouTubeId = (urlOrId?: string, fallback = '20SHvU2PKsM'): string => {
    if (!urlOrId) return fallback;
    if (/^[a-zA-Z0-9_-]{11}$/.test(urlOrId)) return urlOrId;
    const match = urlOrId.match(/(?:embed\/|v=|youtu\.be\/|\/v\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : fallback;
  };

  const handleSelectCourse = (course: Course) => {
    setSelectedCourseId(course.id);
    const firstLesson = course.modules[0]?.lessons[0] || null;
    setActiveLesson(firstLesson);
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  const handleStartLesson = (lesson: CourseLesson) => {
    setActiveLesson(lesson);
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  const handleQuizOptionSelect = (questionId: string, optionIndex: number) => {
    if (quizSubmitted) return;
    setQuizAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleEvaluateQuiz = (questions: QuizQuestion[]) => {
    let correctCount = 0;
    questions.forEach(q => {
      if (quizAnswers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });

    const scorePercent = Math.round((correctCount / questions.length) * 100);
    setQuizSubmitted(true);
    if (selectedCourse) {
      submitCourseQuiz(selectedCourse.id, scorePercent);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Banner */}
      <section className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 rounded-3xl p-6 sm:p-8 text-white shadow-lg space-y-3 relative overflow-hidden">
        <div className="max-w-3xl space-y-2 relative z-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Skill India Digital Hub & YouTube Courses for Divyangjan
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/80 text-white">
              RPwD Section 19 Upskilling Quota
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Certified Skills Hub for Persons with Disabilities
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
            Direct integration with Skill India Digital Hub (SIDH, NSDC & Sector Skill Council for PwD) and curated YouTube Accessible Masterclasses with verified captions, audio descriptions, and Indian Sign Language (ISL). Completed modules issue verifiable certifications syncing directly with your NavPankh profile.
          </p>
        </div>
      </section>

      {/* Category Filter Chips */}
      <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-[var(--line)]">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeCategory === cat
                ? 'bg-[var(--brand)] text-white shadow-xs'
                : 'bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] hover:bg-[var(--soft)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Courses Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map(course => (
          <div
            key={course.id}
            onClick={() => handleSelectCourse(course)}
            className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl overflow-hidden shadow-xs hover:border-[var(--brand)]/50 transition-all cursor-pointer flex flex-col group"
          >
            {/* Thumbnail */}
            <div className="h-44 w-full overflow-hidden relative bg-black">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold bg-black/75 backdrop-blur-md text-white flex items-center gap-1">
                {course.sourcePlatform === 'Skill India Digital' ? (
                  <span className="text-emerald-400 font-extrabold">🏛️ SIDH</span>
                ) : (
                  <span className="text-red-400 font-extrabold">▶️ YouTube</span>
                )}
                <span>· {course.level}</span>
              </span>
              {course.isGovtCertified && (
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md text-[10px] font-bold bg-emerald-600 text-white flex items-center gap-1 shadow-xs">
                  <CheckCircle2 className="w-3 h-3" /> Govt Certified
                </span>
              )}
            </div>

            {/* Course Body */}
            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between text-[11px] text-[var(--muted)] mb-1">
                  <span className="truncate max-w-[200px]">{course.organization}</span>
                  <span className="flex items-center gap-1 text-amber-500 font-bold">
                    <Star className="w-3 h-3 fill-amber-500" /> {course.rating}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-[var(--ink)] group-hover:text-[var(--brand)] line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-xs text-[var(--muted)] line-clamp-2 mt-1">
                  {course.shortDescription}
                </p>
              </div>

              {/* Progress Bar if Enrolled */}
              {course.isEnrolled && (
                <div className="space-y-1 pt-2">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--ink)]">
                    <span>Course Progress</span>
                    <span>{course.progressPercent}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[var(--bg)] overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all"
                      style={{ width: `${course.progressPercent}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-[var(--line)] text-xs font-semibold">
                <span className="text-[var(--muted)] flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {course.durationHours} hrs
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectCourse(course);
                    }}
                    className="px-2.5 py-1 rounded-lg text-xs font-bold bg-red-600 hover:bg-red-700 text-white flex items-center gap-1 shadow-xs"
                  >
                    <Play className="w-3 h-3 fill-white" /> Watch
                  </button>
                  <span className="text-[var(--brand)] flex items-center gap-0.5">
                    Syllabus <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Course Detail & Interactive Player Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 overflow-y-auto">
          <div className="w-full max-w-4xl bg-[var(--surface)] border border-[var(--line)] rounded-3xl shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95">
            
            {/* Modal Header */}
            <div className="p-5 sm:p-6 bg-[var(--bg)] border-b border-[var(--line)] flex items-start justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[var(--soft)] text-[var(--brand)]">
                  {selectedCourse.category} · {selectedCourse.level}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-[var(--ink)] mt-1.5">{selectedCourse.title}</h2>
                <p className="text-xs text-[var(--muted)]">{selectedCourse.organization} · Instructor: {selectedCourse.instructorName}</p>
              </div>
              <button
                onClick={() => {
                  setSelectedCourseId(null);
                  setActiveLesson(null);
                }}
                className="p-1 rounded-full text-[var(--muted)] hover:bg-[var(--surface)]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Content Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
              
              {/* If Active Lesson selected: Render Interactive Player */}
              {(() => {
                const effectiveLesson = activeLesson || selectedCourse.modules[0]?.lessons[0] || null;
                if (!effectiveLesson) return null;

                const ytId = extractYouTubeId(effectiveLesson.videoUrl || selectedCourse.youtubeVideoId);

                return (
                  <div className="space-y-5 bg-[var(--bg)] p-5 rounded-2xl border border-[var(--line)]">
                    <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-[var(--brand)]">Current Lesson</span>
                        <h3 className="text-base font-bold text-[var(--ink)]">{effectiveLesson.title}</h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={`https://www.youtube.com/watch?v=${ytId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs"
                        >
                          <Play className="w-3 h-3 fill-white" />
                          <span>YouTube HD</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    {/* Video Player or Reading Material */}
                    {effectiveLesson.type === 'video' && (
                      <div className="space-y-3">
                        <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black flex items-center justify-center relative shadow-inner border border-[var(--line)]">
                          <iframe
                            src={`https://www.youtube-nocookie.com/embed/${ytId}?rel=0&modestbranding=1&enablejsapi=1`}
                            title={effectiveLesson.title}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                          />
                        </div>

                        {/* Official Source Badges & External Link Actions */}
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-xs">
                          <div className="flex items-center gap-2">
                            {selectedCourse.sourcePlatform === 'Skill India Digital' ? (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 font-bold text-[11px] border border-emerald-500/30">
                                🏛️ Skill India Digital Hub (SIDH) Certified
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-50 text-red-800 dark:bg-red-950/40 dark:text-red-300 font-bold text-[11px] border border-red-500/30">
                                ▶️ YouTube Accessible Course (Captions + Sign Language)
                              </span>
                            )}
                            <span className="text-[var(--muted)]">•</span>
                            <span className="text-[var(--muted)] font-medium">100% Free & WCAG 2.2 Compliant</span>
                          </div>

                          <div className="flex items-center gap-2">
                            {selectedCourse.externalPortalUrl && (
                              <a
                                href={selectedCourse.externalPortalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[var(--brand)] font-semibold hover:underline"
                              >
                                <span>Open on Skill India Portal</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                            <a
                              href={`https://www.youtube.com/watch?v=${ytId}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs"
                            >
                              <Play className="w-3 h-3 fill-white" />
                              <span>Watch on YouTube</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="text-xs sm:text-sm text-[var(--ink)] leading-relaxed bg-[var(--surface)] p-4 rounded-xl border border-[var(--line)]">
                      <p className="font-semibold text-xs text-[var(--muted)] uppercase tracking-wider mb-1">Lesson Brief</p>
                      <p>{effectiveLesson.summary}</p>
                    </div>

                    {/* Interactive Quiz Engine */}
                    {effectiveLesson.quiz && (
                    <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--line)] space-y-4">
                      <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-amber-500" />
                        <h4 className="font-bold text-sm text-[var(--ink)]">Module Knowledge Check Quiz</h4>
                      </div>

                      {effectiveLesson.quiz.map((q, idx) => (
                        <div key={q.id} className="space-y-2 pt-2 border-t border-[var(--line)]">
                          <p className="text-xs font-bold text-[var(--ink)]">
                            {idx + 1}. {q.question}
                          </p>
                          <div className="space-y-1.5">
                            {q.options.map((opt, optIdx) => {
                              const isSelected = quizAnswers[q.id] === optIdx;
                              const isCorrect = q.correctIndex === optIdx;
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  onClick={() => handleQuizOptionSelect(q.id, optIdx)}
                                  className={`w-full text-left p-2.5 rounded-lg text-xs font-medium border transition-all ${
                                    isSelected
                                      ? 'border-[var(--brand)] bg-[var(--soft)] text-[var(--brand)]'
                                      : 'border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]'
                                  } ${quizSubmitted && isCorrect ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 font-bold' : ''}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>

                          {quizSubmitted && (
                            <div className="p-2 rounded-lg bg-[var(--soft)] text-[11px] text-[var(--brand)] font-medium">
                              💡 Explanation: {q.explanation}
                            </div>
                          )}
                        </div>
                      ))}

                      {!quizSubmitted ? (
                        <button
                          type="button"
                          onClick={() => handleEvaluateQuiz(effectiveLesson.quiz || [])}
                          className="w-full py-2.5 rounded-xl text-xs font-bold bg-[var(--brand)] text-white hover:opacity-90 shadow-sm"
                        >
                          Submit Quiz & Check Answers
                        </button>
                      ) : (
                        <div className="p-3 rounded-xl bg-[var(--okbg)] text-[var(--ok)] text-xs font-bold text-center">
                          ✓ Quiz Evaluated! Completed lessons recorded in your profile.
                        </div>
                      )}
                    </div>
                  )}

                  {/* Mark as completed button */}
                  <div className="flex items-center justify-end gap-2 pt-3 border-t border-[var(--line)]">
                    <button
                      type="button"
                      onClick={() => completeLesson(selectedCourse.id, effectiveLesson.id)}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Mark Lesson as Completed
                    </button>
                  </div>
                </div>
              );
            })()}

              {/* Syllabus Breakdown & Course Modules */}
              <div className="space-y-6 pt-2 border-t border-[var(--line)]">
                {/* Overview Card */}
                <div className="p-4 rounded-2xl bg-[var(--bg)] border border-[var(--line)] space-y-2">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-[var(--muted)]">Description & Outcomes</h3>
                  <p className="text-xs sm:text-sm text-[var(--ink)] leading-relaxed">{selectedCourse.fullDescription}</p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {selectedCourse.skillsGained.map(sk => (
                      <span key={sk} className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--soft)] text-[var(--brand)]">
                        +{sk}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Syllabus Modules */}
                <div className="space-y-3">
                  <h3 className="font-bold text-sm text-[var(--ink)]">Curriculum Syllabus & Lessons</h3>
                  {selectedCourse.modules.map(mod => (
                    <div key={mod.id} className="border border-[var(--line)] rounded-xl overflow-hidden">
                      <div className="p-3 bg-[var(--bg)] font-bold text-xs text-[var(--ink)] border-b border-[var(--line)]">
                        {mod.title}
                      </div>
                      <div className="p-2 space-y-1">
                        {mod.lessons.map(lesson => {
                          const isCompleted = selectedCourse.completedLessonIds?.includes(lesson.id);
                          const isCurrent = (activeLesson ? activeLesson.id : selectedCourse.modules[0]?.lessons[0]?.id) === lesson.id;
                          return (
                            <button
                              key={lesson.id}
                              onClick={() => handleStartLesson(lesson)}
                              className={`w-full text-left p-2.5 rounded-lg flex items-center justify-between text-xs group transition-colors ${
                                isCurrent
                                  ? 'bg-[var(--soft)] text-[var(--brand)] font-bold border border-[var(--brand)]/30'
                                  : 'text-[var(--ink)] hover:bg-[var(--soft)]'
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                {lesson.type === 'video' ? (
                                  <Play className={`w-4 h-4 ${isCurrent ? 'text-red-600 fill-red-600' : 'text-[var(--brand)]'}`} />
                                ) : lesson.type === 'quiz' ? (
                                  <Award className="w-4 h-4 text-amber-500" />
                                ) : (
                                  <BookOpen className="w-4 h-4 text-purple-500" />
                                )}
                                <span className="group-hover:text-[var(--brand)]">{lesson.title}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] text-[var(--muted)]">{lesson.durationMinutes}m</span>
                                {isCompleted && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                  {/* Certificate Link if Earned */}
                  {selectedCourse.certificateHash && (
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-blue-500/10 border border-emerald-500/30 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Award className="w-8 h-8 text-emerald-600" />
                        <div>
                          <h4 className="font-bold text-xs sm:text-sm text-[var(--ink)]">Verified Certificate of Completion</h4>
                          <p className="text-[10px] text-[var(--muted)]">Issued by {selectedCourse.organization} · Hash: {selectedCourse.certificateHash}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setIsCertificateModalOpen(true)}
                        className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700"
                      >
                        View Certificate
                      </button>
                    </div>
                  )}
                </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-5 bg-[var(--bg)] border-t border-[var(--line)] flex items-center justify-between">
              <span className="text-xs text-[var(--muted)]">
                {selectedCourse.enrolledCount} learners enrolled
              </span>

              {!selectedCourse.isEnrolled ? (
                <button
                  onClick={() => enrollInCourse(selectedCourse.id)}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[var(--brand)] text-white hover:opacity-90 shadow-md shadow-[var(--brand)]/20"
                >
                  Enroll Now (Free with NavPankh Pro)
                </button>
              ) : (
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Active Enrollment
                </span>
              )}
            </div>

          </div>
        </div>
      )}

      {/* Verifiable Certificate Modal */}
      {isCertificateModalOpen && selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="w-full max-w-2xl bg-[var(--surface)] border-4 border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 text-center animate-in zoom-in-95">
            <div className="flex justify-end">
              <button onClick={() => setIsCertificateModalOpen(false)} className="text-[var(--muted)] hover:text-[var(--ink)]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <div className="w-16 h-16 rounded-full bg-amber-500/10 text-amber-600 mx-auto flex items-center justify-center">
                <Award className="w-9 h-9" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600">Official Certificate of Achievement</span>
              <h2 className="text-2xl font-extrabold text-[var(--ink)]">{selectedCourse.organization}</h2>
            </div>

            <div className="py-2 border-y border-[var(--line)] space-y-1">
              <p className="text-xs text-[var(--muted)]">This certifies that</p>
              <h3 className="text-xl font-bold text-[var(--brand)]">{profile.name}</h3>
              <p className="text-xs text-[var(--muted)]">has successfully completed the comprehensive masterclass</p>
              <h4 className="text-base font-bold text-[var(--ink)]">{selectedCourse.title}</h4>
            </div>

            <div className="text-[11px] text-[var(--muted)] space-y-1">
              <p>Cryptographic SHA-256 Verification Hash:</p>
              <code className="px-2 py-0.5 rounded bg-[var(--bg)] font-mono text-[10px] text-[var(--ink)]">
                {selectedCourse.certificateHash}
              </code>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  window.print();
                  showToast('Printing / exporting PDF certificate.');
                }}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[var(--brand)] text-white hover:opacity-90 flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Download / Print PDF
              </button>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(`https://navpankh.org/verify/${selectedCourse.certificateHash}`);
                  showToast('Public certificate verification link copied!');
                }}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-[var(--bg)] border border-[var(--line)] text-[var(--ink)] hover:bg-[var(--soft)] flex items-center gap-1.5"
              >
                <Share2 className="w-4 h-4" /> Copy Verification Link
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
