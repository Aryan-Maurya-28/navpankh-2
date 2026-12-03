import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { HeaderNav } from '../HeaderNav';
import { BottomNav } from '../BottomNav';

export function CommunityScreen() {
  const {
    communityPosts,
    savedPostIds,
    toggleSavePost,
    toggleHelpfulPost,
    addReplyToPost,
    setAskModalOpen,
    searchQuery,
    profile,
  } = useApp();

  const [activeTopic, setActiveTopic] = useState('All');
  const [sortBy, setSortBy] = useState<'latest' | 'helpful' | 'comments'>('latest');
  const [expandedReplyPostId, setExpandedReplyPostId] = useState<string | null>(null);
  const [replyInput, setReplyInput] = useState('');

  const topics = [
    'All',
    'Exam Scribes',
    'Assistive Tech',
    'Govt Grants & UDID',
    'Legal Rights & RPwD',
    'Workplace Accommodations'
  ];

  const filteredPosts = communityPosts.filter(post => {
    if (activeTopic !== 'All' && post.topicTag !== activeTopic) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        post.title.toLowerCase().includes(q) ||
        post.snippet.toLowerCase().includes(q) ||
        post.authorName.toLowerCase().includes(q) ||
        post.topicTag.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (sortBy === 'helpful') {
      return (b.helpfulCount || 0) - (a.helpfulCount || 0);
    }
    if (sortBy === 'comments') {
      return (b.replies?.length || b.repliesCount || 0) - (a.replies?.length || a.repliesCount || 0);
    }
    return 0; // default latest order
  });

  const handleSendReply = (postId: string) => {
    if (!replyInput.trim()) return;
    addReplyToPost(postId, replyInput.trim());
    setReplyInput('');
  };

  const handleShare = async (title: string) => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text: `NavPankh Community Post: ${title}`, url: window.location.href });
      } catch {}
    } else {
      try {
        await navigator.clipboard.writeText(`${title} - Shared from NavPankh Community`);
        alert('Discussion link copied!');
      } catch {}
    }
  };

  return (
    <div className="flex flex-col relative w-full bg-[#f3f2ef] dark:bg-[#1d2226] min-h-screen text-[#191919] dark:text-[#f3f2ef] transition-colors">
      <HeaderNav title="Community Network" />

      {/* 3-Column Responsive LinkedIn Layout */}
      <div className="w-full max-w-6xl mx-auto px-2.5 sm:px-4 pt-16 pb-24 flex justify-center gap-5">
        
        {/* Left Rail (Desktop Topics & Guidelines) */}
        <aside className="w-60 xl:w-64 shrink-0 hidden md:flex flex-col gap-3">
          
          {/* Topics List Card */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-3 shadow-xs flex flex-col gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#666666] dark:text-[#a0a0a0]">
              Discussion Channels
            </span>
            <div className="flex flex-col gap-1">
              {topics.map(topic => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setActiveTopic(topic)}
                  className={`w-full py-2 px-3 rounded-lg text-xs font-semibold text-left transition-colors flex items-center justify-between ${
                    activeTopic === topic
                      ? 'bg-[#0a66c2] text-white'
                      : 'hover:bg-[#edf3f8] dark:hover:bg-[#1d2226] text-[#191919] dark:text-[#cccccc]'
                  }`}
                >
                  <span>{topic}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Peer Moderation & Safety Card */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-3 shadow-xs text-xs space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#057642] block flex items-center gap-1">
              <span className="material-symbols-outlined text-[15px]">verified_user</span>
              Safe & Inclusive Space
            </span>
            <p className="text-[11px] text-[#666666] dark:text-[#a0a0a0] leading-relaxed">
              Posts and comments are moderated in accordance with the RPwD Act 2016 dignity principles.
            </p>
          </div>

        </aside>

        {/* Center Feed Column */}
        <main className="flex-1 max-w-xl xl:max-w-2xl flex flex-col gap-3">
          
          {/* 1. Start a Post Card (LinkedIn Style) */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-3.5 shadow-xs flex flex-col gap-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-[#0a66c2]/10 ring-1 ring-[#0a66c2] shrink-0">
                <img
                  src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(profile.name || 'Citizen')}`}
                  alt={profile.name || 'Citizen'}
                  className="w-full h-full object-cover"
                />
              </div>
              <button
                type="button"
                onClick={() => setAskModalOpen(true)}
                className="flex-1 text-left px-4 py-2.5 rounded-full bg-[#edf3f8] dark:bg-[#1d2226] text-[#666666] dark:text-[#a0a0a0] text-xs sm:text-sm font-medium hover:bg-[#e4ebf1] transition-colors border border-[#e0dfdc] dark:border-[#383b40]"
              >
                Ask the PwD community, request an exam scribe, or share guidance...
              </button>
            </div>

            <div className="flex items-center justify-between pt-1.5 border-t border-[#e0dfdc]/60 dark:border-[#383b40]/60">
              <span className="text-[11px] text-[#666666] dark:text-[#a0a0a0] font-medium flex items-center gap-1">
                <span className="material-symbols-outlined text-[15px] text-[#057642]">verified_user</span>
                Safe, respectful, and peer-moderated
              </span>
              <button
                type="button"
                onClick={() => setAskModalOpen(true)}
                className="px-3.5 py-1.5 rounded-lg bg-[#0a66c2] text-white text-xs font-bold hover:bg-[#004182] transition-colors"
              >
                New Post
              </button>
            </div>
          </div>

          {/* 2. Topic Filter Chips (Mobile View) */}
          <div className="md:hidden flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
            {topics.map(topic => (
              <button
                key={topic}
                type="button"
                onClick={() => setActiveTopic(topic)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition-colors ${
                  activeTopic === topic
                    ? 'bg-[#0a66c2] text-white shadow-xs'
                    : 'bg-white dark:bg-[#242526] text-[#666666] dark:text-[#a0a0a0] border border-[#e0dfdc] dark:border-[#383b40] hover:bg-[#edf3f8]'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>

        {/* 3. Community Feed Posts */}
        <div className="flex flex-col gap-3">
          {/* Sort & Count Header Bar */}
          <div className="flex items-center justify-between px-3 py-2 bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] shadow-xs text-xs">
            <span className="text-[#666666] dark:text-[#a0a0a0] font-medium">
              {activeTopic === 'All' ? 'All Channels' : `#${activeTopic}`} (<strong>{sortedPosts.length}</strong>)
            </span>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-[#666666] dark:text-[#a0a0a0]">sort</span>
              <label htmlFor="comm-sort" className="text-[11px] font-semibold text-[#666666] dark:text-[#a0a0a0]">Sort:</label>
              <select
                id="comm-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#edf3f8] dark:bg-[#1d2226] text-[#191919] dark:text-white font-semibold text-xs py-1 px-2 rounded-lg border border-[#e0dfdc] dark:border-[#383b40] focus:outline-none focus:ring-1 focus:ring-[#0a66c2] cursor-pointer"
              >
                <option value="latest">Latest</option>
                <option value="helpful">Most Helpful</option>
                <option value="comments">Most Comments</option>
              </select>
            </div>
          </div>

          {sortedPosts.length === 0 ? (
            <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-8 text-center flex flex-col items-center justify-center gap-3">
              <div className="w-14 h-14 rounded-full bg-[#edf3f8] dark:bg-[#1d2226] text-[#0a66c2] dark:text-[#70b5f9] flex items-center justify-center">
                <span className="material-symbols-outlined text-[30px]">forum</span>
              </div>
              <div className="max-w-md">
                <h3 className="text-sm sm:text-base font-bold text-[#191919] dark:text-white">
                  {activeTopic === 'All' ? 'No Community Discussions Yet' : `No posts in #${activeTopic} yet`}
                </h3>
                <p className="mt-1 text-xs text-[#666666] dark:text-[#a0a0a0] leading-relaxed">
                  Start the discussion! Request an exam scribe, clarify RPwD reservation entitlements, share assistive technology setups, or ask about government schemes.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAskModalOpen(true)}
                className="mt-1 px-4 py-2 rounded-full bg-[#0a66c2] text-white text-xs font-bold hover:bg-[#004182] transition-colors flex items-center gap-1.5 shadow-xs"
              >
                <span className="material-symbols-outlined text-[16px]">edit_square</span>
                <span>Start a Discussion</span>
              </button>
            </div>
          ) : (
            sortedPosts.map(post => {
            const isSaved = savedPostIds.includes(post.id);
            const isReplying = expandedReplyPostId === post.id;

            return (
              <article
                key={post.id}
                className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] shadow-xs hover:border-[#0a66c2]/40 transition-all overflow-hidden"
              >
                {/* Author Header */}
                <div className="p-3.5 pb-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-[#edf3f8] ring-1 ring-[#e0dfdc] shrink-0">
                        <img
                          src={post.authorAvatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(post.authorName)}`}
                          alt={post.authorName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs sm:text-sm font-bold text-[#191919] dark:text-white leading-tight">
                            {post.authorName}
                          </span>
                          <span className="material-symbols-outlined text-[14px] text-[#0a66c2]" style={{ fontVariationSettings: "'FILL' 1" }}>
                            verified
                          </span>
                        </div>
                        <span className="text-[11px] text-[#666666] dark:text-[#a0a0a0] leading-none mt-0.5">
                          {post.authorRole} • {post.timeAgo}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleSavePost(post.id)}
                      className="w-8 h-8 flex items-center justify-center rounded-full text-[#666666] dark:text-[#a0a0a0] hover:bg-[#edf3f8] dark:hover:bg-[#1d2226]"
                    >
                      <span
                        className={`material-symbols-outlined text-[19px] ${isSaved ? 'text-[#0a66c2]' : ''}`}
                        style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}
                      >
                        bookmark
                      </span>
                    </button>
                  </div>

                  {/* Topic Pill */}
                  <div className="mt-2">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-[#edf3f8] dark:bg-[#1d2226] text-[#0a66c2] dark:text-[#70b5f9]">
                      #{post.topicTag}
                    </span>
                  </div>

                  {/* Title & Body */}
                  <div className="mt-1.5">
                    <h2 className="text-sm font-bold text-[#191919] dark:text-white leading-snug">
                      {post.title}
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#4d4d4d] dark:text-[#cccccc] leading-relaxed">
                      {post.fullBody || post.snippet}
                    </p>
                  </div>
                </div>

                {/* Engagement Counts Strip */}
                <div className="px-3.5 py-1 text-[11px] text-[#666666] dark:text-[#a0a0a0] flex items-center justify-between border-t border-[#e0dfdc]/40 dark:border-[#383b40]/40">
                  <span className="flex items-center gap-1">
                    <span className="w-4 h-4 rounded-full bg-[#0a66c2] text-white flex items-center justify-center text-[10px]">👍</span>
                    <span>{post.helpfulCount} helpful</span>
                  </span>
                  <span>{post.replies?.length || post.repliesCount || 0} comments</span>
                </div>

                {/* LinkedIn Action Bar */}
                <div className="px-3.5 py-1.5 bg-[#fafaf9] dark:bg-[#1e2329] border-t border-[#e0dfdc] dark:border-[#383b40] flex items-center justify-around">
                  <button
                    type="button"
                    onClick={() => toggleHelpfulPost(post.id)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#666666] dark:text-[#a0a0a0] hover:text-[#0a66c2] px-3 py-1.5 rounded hover:bg-[#edf3f8] dark:hover:bg-[#283038] transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">thumb_up</span>
                    <span>Helpful</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setExpandedReplyPostId(isReplying ? null : post.id)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#666666] dark:text-[#a0a0a0] hover:text-[#0a66c2] px-3 py-1.5 rounded hover:bg-[#edf3f8] dark:hover:bg-[#283038] transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">comment</span>
                    <span>Comment</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleShare(post.title)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#666666] dark:text-[#a0a0a0] hover:text-[#0a66c2] px-3 py-1.5 rounded hover:bg-[#edf3f8] dark:hover:bg-[#283038] transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">share</span>
                    <span>Share</span>
                  </button>
                </div>

                {/* Comment Drawer / Reply Input */}
                {isReplying && (
                  <div className="p-3 bg-[#f8f9fa] dark:bg-[#1a1f24] border-t border-[#e0dfdc] dark:border-[#383b40] flex flex-col gap-2.5">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={replyInput}
                        onChange={e => setReplyInput(e.target.value)}
                        placeholder="Add a respectful comment or answer..."
                        className="flex-1 bg-white dark:bg-[#242526] text-xs px-3 py-2 rounded-full border border-[#e0dfdc] dark:border-[#383b40] focus:outline-none focus:ring-1 focus:ring-[#0a66c2]"
                      />
                      <button
                        type="button"
                        onClick={() => handleSendReply(post.id)}
                        disabled={!replyInput.trim()}
                        className="px-3.5 py-2 rounded-full bg-[#0a66c2] text-white text-xs font-bold hover:bg-[#004182] disabled:opacity-40"
                      >
                        Post
                      </button>
                    </div>

                    {/* Replies list */}
                    {(post.replies || []).map((rep, idx) => (
                      <div key={idx} className="flex items-start gap-2 pt-2 border-t border-[#e0dfdc]/50 dark:border-[#383b40]/50 text-xs">
                        <div className="w-7 h-7 rounded-full overflow-hidden bg-[#edf3f8] shrink-0">
                          <img src={rep.authorAvatar} alt={rep.authorName} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 bg-white dark:bg-[#242526] p-2 rounded-lg border border-[#e0dfdc] dark:border-[#383b40]">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-[#191919] dark:text-white">{rep.authorName}</span>
                            <span className="text-[10px] text-[#666666]">{rep.timeAgo}</span>
                          </div>
                          <p className="mt-1 text-[#333333] dark:text-[#cccccc]">{rep.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          }))}
        </div>

        </main>

        {/* Right Rail (Desktop Guidelines & Scribe Matching) */}
        <aside className="w-72 xl:w-80 shrink-0 hidden lg:flex flex-col gap-3">
          
          {/* Exam Scribe Guidelines Card */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-3.5 shadow-xs flex flex-col gap-2.5">
            <div className="flex items-center gap-2 pb-2 border-b border-[#e0dfdc] dark:border-[#383b40]">
              <span className="material-symbols-outlined text-[#0a66c2] text-[20px]">edit_note</span>
              <span className="text-xs font-bold text-[#191919] dark:text-white">Exam Scribe Rights</span>
            </div>
            <p className="text-xs text-[#4d4d4d] dark:text-[#cccccc] leading-relaxed">
              Under Ministry of Social Justice & Empowerment guidelines (August 2018), candidates with benchmark disabilities have the right to choose their own scribe or request one from the examination centre, with 20 minutes compensatory time per hour.
            </p>
            <div className="p-2 rounded-lg bg-[#edf3f8] dark:bg-[#1d2226] text-[11px] text-[#057642] font-semibold">
              ✓ UPSC, SSC, Banking, and State Public Service Commissions compliant.
            </div>
          </div>

          {/* Peer Community Principles */}
          <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#e0dfdc] dark:border-[#383b40] p-3.5 shadow-xs flex flex-col gap-2 text-xs">
            <span className="text-xs font-bold text-[#191919] dark:text-white">Community Principles</span>
            <ul className="list-disc pl-4 space-y-1 text-[11px] text-[#666666] dark:text-[#a0a0a0]">
              <li>Respect every disability experience.</li>
              <li>Share verified official notifications only.</li>
              <li>No commercial ads or medical claims.</li>
            </ul>
          </div>

        </aside>

      </div>

      <BottomNav />
    </div>
  );
}
