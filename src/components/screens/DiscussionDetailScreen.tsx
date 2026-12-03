import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { HeaderNav } from '../HeaderNav';
import { BottomNav } from '../BottomNav';

export function DiscussionDetailScreen() {
  const {
    communityPosts,
    selectedPostId,
    savedPostIds,
    toggleSavePost,
    toggleHelpfulPost,
    toggleHelpfulReply,
    addReplyToPost,
    navigateTo,
  } = useApp();

  const [replyText, setReplyText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const post =
    communityPosts.find(p => p.id === selectedPostId) ||
    communityPosts[0];

  const isSaved = savedPostIds.includes(post.id) || post.isSaved;

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    setIsSubmitting(true);
    addReplyToPost(post.id, replyText.trim());
    setReplyText('');
    setTimeout(() => setIsSubmitting(false), 200);
  };

  return (
    <div className="flex flex-col relative w-full bg-[#f5faff] min-h-screen">
      <HeaderNav
        title="Discussion Details"
        showBack={true}
        onBack={() => navigateTo('community')}
      />

      <main className="flex flex-col relative w-full px-4 pt-32 pb-36 max-w-lg mx-auto">
        <div className="flex flex-col w-full gap-4">
          {/* Main Post Card */}
          <article className="p-4 bg-[#ffffff] rounded-xl shadow-sm border border-[#d9e4ed]/60 flex flex-col gap-3">
            {/* Header / Author */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src={post.authorAvatar}
                  alt={post.authorName}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-[#005440]/30"
                />
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold text-[#131d23]">{post.authorName}</span>
                    <span className="text-[10px] font-bold text-[#005440] bg-[#a0f3d4] px-2 py-0.5 rounded-full">
                      {post.authorCategory}
                    </span>
                  </div>
                  <span className="text-xs text-[#3f4944]">
                    {post.authorRole} • {post.timeAgo}
                  </span>
                </div>
              </div>

              <button
                type="button"
                aria-label={isSaved ? `Remove bookmark for ${post.title}` : `Bookmark ${post.title}`}
                aria-pressed={isSaved}
                onClick={() => toggleSavePost(post.id)}
                className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-[#005440] ${
                  isSaved ? 'text-[#005440]' : 'text-[#44617c] hover:bg-[#eaf5ff]'
                }`}
              >
                <span
                  className="material-symbols-outlined text-[24px]"
                  aria-hidden="true"
                  style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}
                >
                  {isSaved ? 'bookmark' : 'bookmark_border'}
                </span>
              </button>
            </div>

            {/* Post Title & Full Body */}
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold text-[#44617c] uppercase tracking-wide">
                {post.topicTag}
              </span>
              <h1 className="text-base font-bold text-[#131d23] leading-snug">
                {post.title}
              </h1>
              <p className="text-xs text-[#3f4944] leading-relaxed whitespace-pre-line mt-1">
                {post.fullBody || post.snippet}
              </p>
            </div>

            {/* Attached Media Preview */}
            {post.previewCard && (
              <div className="p-3 rounded-lg bg-[#eaf5ff] border border-[#bec9c3]/30 flex items-center gap-2.5 text-xs">
                <span className="material-symbols-outlined text-[#005440] text-[22px]" aria-hidden="true">
                  {post.previewCard.icon}
                </span>
                <div className="flex flex-col">
                  <span className="font-bold text-[#131d23]">{post.previewCard.title}</span>
                  <span className="text-[11px] text-[#3f4944]">{post.previewCard.subtitle}</span>
                </div>
              </div>
            )}

            {/* Interactions Bar */}
            <div className="flex items-center justify-between pt-2 border-t border-[#d9e4ed]/40 text-xs text-[#44617c]">
              <button
                type="button"
                aria-label={`${post.helpfulCount} helpful votes. ${post.isHelpfulByMe ? 'Remove helpful vote' : 'Mark discussion helpful'}`}
                aria-pressed={post.isHelpfulByMe}
                onClick={() => toggleHelpfulPost(post.id)}
                className={`min-h-[44px] px-2 flex items-center gap-1.5 transition-colors focus:outline-none focus:ring-1 focus:ring-[#005440] ${
                  post.isHelpfulByMe ? 'text-[#005440] font-bold' : 'hover:text-[#005440]'
                }`}
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                  style={{ fontVariationSettings: post.isHelpfulByMe ? "'FILL' 1" : "'FILL' 0" }}
                >
                  thumb_up
                </span>
                <span>{post.helpfulCount} Helpful</span>
              </button>

              <div className="flex items-center gap-1 font-semibold">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">chat</span>
                <span>{post.repliesCount} Responses</span>
              </div>
            </div>
          </article>

          {/* Verified Community Replies Section */}
          <section aria-labelledby="verified-responses-title" className="flex flex-col gap-3">
            <div className="flex items-center justify-between px-1">
              <h2 id="verified-responses-title" className="text-sm font-bold text-[#131d23]">
                Verified Peer Responses ({post.replies.length})
              </h2>
              <span className="text-[11px] text-[#005440] font-semibold flex items-center gap-0.5">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">verified</span>
                <span>Peer Audited</span>
              </span>
            </div>

            {/* Replies List */}
            <ul role="list" aria-label="Verified peer responses" className="flex flex-col gap-3 list-none p-0 m-0">
              {post.replies.map(reply => (
                <li
                  key={reply.id}
                  role="listitem"
                  className="p-3.5 bg-[#ffffff] rounded-xl shadow-sm border border-[#d9e4ed]/60 flex flex-col gap-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src={reply.authorAvatar}
                        alt=""
                        aria-hidden="true"
                        className="w-9 h-9 rounded-full object-cover ring-1 ring-[#005440]/30"
                      />
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-[#131d23]">{reply.authorName}</span>
                          {reply.authorBadge && (
                            <span className="text-[10px] font-semibold bg-[#eaf5ff] text-[#005440] px-1.5 py-0.5 rounded">
                              {reply.authorBadge}
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-[#3f4944]">
                          {reply.authorRole} • {reply.timeAgo}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      aria-label={`${reply.helpfulCount} helpful votes for reply by ${reply.authorName}. ${reply.isHelpfulByMe ? 'Remove helpful vote' : 'Mark helpful'}`}
                      aria-pressed={reply.isHelpfulByMe}
                      onClick={() => toggleHelpfulReply(post.id, reply.id)}
                      className={`min-h-[44px] px-2 flex items-center gap-1 text-xs transition-colors focus:outline-none focus:ring-1 focus:ring-[#005440] ${
                        reply.isHelpfulByMe ? 'text-[#005440] font-bold' : 'text-[#6f7a74] hover:text-[#005440]'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[16px]"
                        aria-hidden="true"
                        style={{ fontVariationSettings: reply.isHelpfulByMe ? "'FILL' 1" : "'FILL' 0" }}
                      >
                        thumb_up
                      </span>
                      <span>{reply.helpfulCount}</span>
                    </button>
                  </div>

                  <p className="text-xs text-[#131d23] leading-relaxed whitespace-pre-line">
                    {reply.content}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      {/* Sticky Bottom Reply Bar */}
      <footer role="region" aria-label="Reply to discussion" className="fixed bottom-0 w-full z-40 pb-safe bg-[#f5faff]/95 backdrop-blur-xl border-t border-[#d9e4ed]/60 shadow-lg">
        <form
          onSubmit={handleSendReply}
          className="flex items-center gap-2 px-4 py-2.5 max-w-lg mx-auto"
        >
          <div className="relative flex-1 flex items-center bg-[#ffffff] rounded-full border border-[#bec9c3]/50 focus-within:ring-2 focus-within:ring-[#005440]">
            <input
              type="text"
              id="reply-input-field"
              aria-label="Write your response or advice"
              value={replyText}
              onChange={e => setReplyText(e.target.value)}
              placeholder="Share your experience or advice..."
              className="w-full bg-transparent pl-4 pr-10 py-2.5 text-xs text-[#131d23] focus:outline-none"
            />
            <button
              type="button"
              aria-label="Insert sample voice transcription"
              onClick={() => setReplyText('Our Bangalore campus has automated ramp doors at Tower 2.')}
              className="absolute right-2 text-[#005440] hover:bg-[#eaf5ff] p-1 rounded-full focus:outline-none focus:ring-1 focus:ring-[#005440]"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">mic</span>
            </button>
          </div>

          <button
            type="submit"
            aria-label="Post response to discussion"
            disabled={!replyText.trim() || isSubmitting}
            className="h-10 px-4 rounded-full bg-[#005440] text-white text-xs font-bold flex items-center justify-center gap-1 shadow-sm hover:bg-[#0f6e56] disabled:opacity-50 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-[#005440]"
          >
            <span>Reply</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">send</span>
          </button>
        </form>
      </footer>

      <BottomNav />
    </div>
  );
}
