import { useState } from 'react';
import { useApp } from '../../context/AppContext';

export function AskQuestionModal() {
  const { isAskModalOpen, setAskModalOpen, addCommunityPost } = useApp();

  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState('Accessible Workplaces');
  const [details, setDetails] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);

  if (!isAskModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !details.trim()) return;

    addCommunityPost({
      title: title.trim(),
      topic,
      details: details.trim(),
      isAnonymous,
    });

    setTitle('');
    setDetails('');
    setAskModalOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ask-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in"
    >
      <div className="relative w-full max-w-md bg-[#ffffff] rounded-2xl shadow-2xl border border-[#d9e4ed] p-5 flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-[#d9e4ed]">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#a0f3d4] text-[#002117] flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">forum</span>
            </span>
            <h2 id="ask-modal-title" className="text-base font-bold text-[#131d23]">
              Ask the Community
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={() => setAskModalOpen(false)}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#6f7a74] hover:bg-[#eaf5ff]"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-[#131d23]" htmlFor="post-topic">
              Topic Circle
            </label>
            <select
              id="post-topic"
              value={topic}
              onChange={e => setTopic(e.target.value)}
              className="w-full h-11 px-3 bg-[#f5faff] rounded-lg text-xs font-medium text-[#131d23] border border-[#bec9c3]/50 focus:outline-none focus:ring-2 focus:ring-[#005440]"
            >
              <option value="Accessible Workplaces">Accessible Workplaces</option>
              <option value="Assistive Tech & NVDA">Assistive Tech & NVDA</option>
              <option value="Govt Grants & UDID">Govt Grants & UDID</option>
              <option value="Legal Rights & RPwD">Legal Rights & RPwD</option>
              <option value="Exam Accommodations">Exam Accommodations</option>
              <option value="Job Experience / Sharing">Job Experience / Sharing</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-[#131d23]" htmlFor="post-title">
              Question Title
            </label>
            <input
              id="post-title"
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Accessible campus shuttles in Mumbai BKC?"
              className="w-full h-11 px-3 bg-[#f5faff] rounded-lg text-xs font-medium text-[#131d23] border border-[#bec9c3]/50 focus:outline-none focus:ring-2 focus:ring-[#005440]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-[#131d23]" htmlFor="post-details">
              Details & Context
            </label>
            <textarea
              id="post-details"
              rows={3}
              value={details}
              onChange={e => setDetails(e.target.value)}
              placeholder="Describe your situation so peers can share verified experiences..."
              className="w-full p-3 bg-[#f5faff] rounded-lg text-xs font-medium text-[#131d23] border border-[#bec9c3]/50 focus:outline-none focus:ring-2 focus:ring-[#005440]"
            ></textarea>
          </div>

          {/* Anonymous toggle */}
          <label className="flex items-center gap-2 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={isAnonymous}
              onChange={e => setIsAnonymous(e.target.checked)}
              className="w-4 h-4 rounded text-[#005440] focus:ring-[#005440]"
            />
            <span className="text-xs text-[#3f4944]">Post as Anonymous Peer (Hides profile name)</span>
          </label>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#d9e4ed]">
            <button
              type="button"
              onClick={() => setAskModalOpen(false)}
              className="px-4 py-2 rounded-lg text-xs font-bold text-[#44617c] hover:bg-[#eaf5ff]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim() || !details.trim()}
              className="px-5 py-2.5 rounded-lg bg-[#005440] text-white text-xs font-bold shadow-sm hover:bg-[#0f6e56] disabled:opacity-50"
            >
              Post to Circle
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
