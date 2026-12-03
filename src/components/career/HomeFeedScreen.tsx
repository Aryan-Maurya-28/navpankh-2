import React, { useState } from 'react';
import { useCareer } from '../../context/CareerContext';
import {
  Heart,
  MessageCircle,
  Share2,
  Send,
  Sparkles,
  Award,
  Briefcase,
  TrendingUp,
  ShieldCheck,
  GraduationCap,
  Image,
  Tag,
  CheckCircle2,
} from 'lucide-react';

export const HomeFeedScreen: React.FC = () => {
  const {
    currentUser,
    posts,
    createPost,
    toggleLikePost,
    addCommentToPost,
    courses,
    setSelectedCourseId,
    setActiveScreen,
    showToast,
  } = useCareer();

  const [postText, setPostText] = useState('');
  const [selectedMilestone, setSelectedMilestone] = useState<string>('');
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState('');

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postText.trim()) return;
    createPost(postText.trim(), selectedMilestone || undefined);
    setPostText('');
    setSelectedMilestone('');
  };

  const handleCommentSubmit = (postId: string) => {
    if (!commentInput.trim()) return;
    addCommentToPost(postId, commentInput.trim());
    setCommentInput('');
  };

  const handleShare = async (title: string, author: string) => {
    if (navigator.share) {
      try {
        await navigator.share({ title: `NavPankh Post by ${author}`, text: title, url: window.location.href });
      } catch {}
    } else {
      navigator.clipboard.writeText(`${title} - Shared from NavPankh Pro`);
      showToast('Post link copied to clipboard!');
    }
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 sm:p-6">
      
      {/* Center Feed Column (8 cols on desktop) */}
      <main className="lg:col-span-8 space-y-5">
        
        {/* Post Composer (LinkedIn Style) */}
        <section aria-label="Create Post" className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-4 sm:p-5 shadow-xs">
          <div className="flex items-start gap-3">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-10 h-10 rounded-full object-cover shrink-0 ring-2 ring-[var(--brand)]/30"
            />
            <div className="flex-1">
              <textarea
                value={postText}
                onChange={e => setPostText(e.target.value)}
                placeholder="Share a career milestone, accessibility achievement, or job update..."
                rows={3}
                className="w-full text-xs sm:text-sm bg-[var(--bg)] border border-[var(--line)] rounded-xl p-3 focus:outline-hidden focus:border-[var(--brand)] text-[var(--ink)] resize-none"
              />

              {/* Milestone Selector Tags */}
              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                <span className="text-[11px] font-semibold text-[var(--muted)] flex items-center gap-1">
                  <Tag className="w-3 h-3" /> Tag Milestone:
                </span>
                {[
                  'Earned Certification 🎓',
                  'Started New Role 🚀',
                  'Published Article ✍️',
                  'Hiring Team Members 💼',
                ].map(tag => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSelectedMilestone(prev => (prev === tag ? '' : tag))}
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full transition-all ${
                      selectedMilestone === tag
                        ? 'bg-[var(--brand)] text-white'
                        : 'bg-[var(--soft)] text-[var(--brand)] hover:bg-[var(--brand)]/15'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {/* Action Toolbar */}
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--line)]">
                <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
                  <span className="flex items-center gap-1 text-[var(--brand)] font-medium">
                    <Sparkles className="w-3.5 h-3.5" /> Markdown & Emojis supported
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handlePostSubmit}
                  disabled={!postText.trim()}
                  className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[var(--brand)] text-white disabled:opacity-40 hover:opacity-90 transition-opacity flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> Post Update
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Feed Posts Stream */}
        <section aria-label="Professional Community Feed" className="space-y-4">
          {posts.length === 0 ? (
            <div className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-8 text-center space-y-2">
              <Sparkles className="w-8 h-8 text-purple-600 mx-auto opacity-70" />
              <h3 className="font-bold text-sm text-[var(--ink)]">No community discussions posted yet</h3>
              <p className="text-xs text-[var(--muted)] max-w-md mx-auto">
                Be the first to share a verified achievement, ask an affirmative action question, or post a career milestone above.
              </p>
            </div>
          ) : (
            posts.map(post => (
            <article
              key={post.id}
              className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-4 sm:p-5 shadow-xs transition-colors"
            >
              {/* Post Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={post.authorAvatar}
                    alt={post.authorName}
                    className="w-10 h-10 rounded-full object-cover ring-1 ring-[var(--line)]"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-xs sm:text-sm text-[var(--ink)]">{post.authorName}</h3>
                      <span className="text-[10px] uppercase font-bold px-1.5 py-0.2 rounded bg-[var(--soft)] text-[var(--brand)]">
                        {post.authorRole}
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--muted)] line-clamp-1">{post.authorHeadline}</p>
                    <span className="text-[10px] text-[var(--muted)]">{post.timestamp}</span>
                  </div>
                </div>

                {post.milestone && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                    <Award className="w-3 h-3 text-amber-600" />
                    {post.milestone.badgeLabel}
                  </span>
                )}
              </div>

              {/* Post Content */}
              <div className="text-xs sm:text-sm text-[var(--ink)] leading-relaxed whitespace-pre-line mb-3">
                {post.content}
              </div>

              {/* Embedded Media if present */}
              {post.mediaUrl && (
                <div className="rounded-xl overflow-hidden border border-[var(--line)] mb-3 max-h-80">
                  <img src={post.mediaUrl} alt="Post Attachment" className="w-full h-full object-cover" />
                </div>
              )}

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {post.tags.map(t => (
                    <span key={t} className="text-[10px] font-semibold text-[var(--brand)] hover:underline cursor-pointer">
                      #{t}
                    </span>
                  ))}
                </div>
              )}

              {/* Social Metrics & Actions */}
              <div className="flex items-center justify-between py-2 border-t border-[var(--line)] text-xs text-[var(--muted)]">
                <span className="flex items-center gap-1">
                  <Heart className={`w-3.5 h-3.5 ${post.likedByMe ? 'text-red-500 fill-red-500' : ''}`} />
                  {post.likesCount} {post.likesCount === 1 ? 'reaction' : 'reactions'}
                </span>
                <span>{post.comments.length} comments · {post.sharesCount} shares</span>
              </div>

              <div className="flex items-center justify-around pt-2 border-t border-[var(--line)] text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => toggleLikePost(post.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-[var(--soft)] transition-colors ${
                    post.likedByMe ? 'text-red-600 font-bold' : 'text-[var(--ink)]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${post.likedByMe ? 'fill-red-600 text-red-600' : ''}`} />
                  <span>{post.likedByMe ? 'Liked' : 'Like'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveCommentPostId(prev => (prev === post.id ? null : post.id))}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[var(--ink)] hover:bg-[var(--soft)] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Comment</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleShare(post.content.slice(0, 80), post.authorName)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[var(--ink)] hover:bg-[var(--soft)] transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>

              {/* Expandable Comments Section */}
              {activeCommentPostId === post.id && (
                <div className="mt-3 pt-3 border-t border-[var(--line)] space-y-2.5">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={commentInput}
                      onChange={e => setCommentInput(e.target.value)}
                      placeholder="Add an inclusive comment..."
                      className="flex-1 text-xs bg-[var(--bg)] border border-[var(--line)] rounded-full px-3 py-1.5 text-[var(--ink)] focus:outline-hidden focus:border-[var(--brand)]"
                    />
                    <button
                      type="button"
                      onClick={() => handleCommentSubmit(post.id)}
                      className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[var(--brand)] text-white hover:opacity-90"
                    >
                      Reply
                    </button>
                  </div>

                  {post.comments.map(c => (
                    <div key={c.id} className="p-2.5 rounded-xl bg-[var(--bg)] flex items-start gap-2.5">
                      <img src={c.authorAvatar} alt={c.authorName} className="w-7 h-7 rounded-full object-cover shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold text-[var(--ink)]">{c.authorName}</h4>
                          <span className="text-[10px] text-[var(--muted)]">{c.timestamp}</span>
                        </div>
                        <p className="text-[10px] text-[var(--muted)]">{c.authorTitle}</p>
                        <p className="text-xs text-[var(--ink)] mt-1">{c.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </article>
          )))}
        </section>
      </main>

      {/* Right Column: Trending News & Verified Rights (4 cols on desktop) */}
      <aside className="hidden lg:block lg:col-span-4 space-y-5">
        
        {/* Recommended Upskilling Courses */}
        <section aria-label="Recommended Upskilling" className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-4 shadow-xs">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--line)] mb-3">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-amber-500" />
              <h3 className="font-bold text-xs uppercase tracking-wider text-[var(--ink)]">Trending Masterclasses</h3>
            </div>
            <button
              onClick={() => setActiveScreen('learn')}
              className="text-xs font-semibold text-[var(--brand)] hover:underline"
            >
              See All
            </button>
          </div>

          <div className="space-y-3">
            {courses.slice(0, 2).map(c => (
              <div
                key={c.id}
                onClick={() => {
                  setSelectedCourseId(c.id);
                  setActiveScreen('learn');
                }}
                className="p-2.5 rounded-xl border border-[var(--line)] hover:bg-[var(--soft)] transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between text-[10px] font-bold text-[var(--brand)] mb-1">
                  <span>{c.category}</span>
                  <span className="text-amber-500">★ {c.rating}</span>
                </div>
                <h4 className="text-xs font-bold text-[var(--ink)] group-hover:text-[var(--brand)] line-clamp-2">
                  {c.title}
                </h4>
                <p className="text-[10px] text-[var(--muted)] mt-1">{c.organization} · {c.durationHours} hrs</p>
              </div>
            ))}
          </div>
        </section>

        {/* Rights of Persons with Disabilities (RPwD) Act 2016 Card */}
        <section aria-label="Legal Rights" className="bg-gradient-to-br from-[var(--soft)] to-[var(--surface)] border border-[var(--brand)]/30 rounded-2xl p-4 shadow-xs">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-4 h-4 text-[var(--brand)]" />
            <h3 className="font-bold text-xs uppercase tracking-wider text-[var(--brand)]">Your Legal Rights (RPwD Act)</h3>
          </div>
          <div className="space-y-2 text-xs text-[var(--ink)]">
            <div className="p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--line)]">
              <div className="font-bold text-[var(--brand)] text-[11px]">Section 34 Quota Guarantee</div>
              <p className="text-[11px] text-[var(--muted)] mt-0.5">
                Mandatory 4% reservation for benchmark disabilities in all Central & State government vacancies.
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--line)]">
              <div className="font-bold text-[var(--brand)] text-[11px]">Section 20 Non-Discrimination</div>
              <p className="text-[11px] text-[var(--muted)] mt-0.5">
                Guarantees reasonable accommodation, barrier-free access, and promotion parity in every workplace.
              </p>
            </div>
          </div>
        </section>

        {/* National Helpline Link */}
        <div className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-4 text-center">
          <p className="text-xs text-[var(--muted)]">Need legal assistance or UDID grievance support?</p>
          <a
            href="tel:14456"
            className="mt-2 inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-xl text-xs font-bold bg-[var(--brand)] text-white hover:opacity-90 transition-opacity"
          >
            Call National Grievance Helpline: 14456
          </a>
        </div>

      </aside>

    </div>
  );
};
