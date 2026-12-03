import React, { useState } from 'react';
import { useCareer } from '../../context/CareerContext';
import {
  Send,
  Paperclip,
  Smile,
  Check,
  CheckCheck,
  Circle,
  FileText,
  User,
  Search,
} from 'lucide-react';

export const DirectMessagesScreen: React.FC = () => {
  const {
    threads,
    activeMessageThreadId,
    setActiveMessageThreadId,
    sendMessage,
    currentUser,
    profile,
    showToast,
  } = useCareer();

  const [inputText, setInputText] = useState('');
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const activeThread = threads.find(t => t.id === activeMessageThreadId) || threads[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() && !selectedFile) return;
    if (activeThread) {
      sendMessage(activeThread.id, inputText, selectedFile || undefined);
    }
    setInputText('');
    setSelectedFile(null);
  };

  const handleSimulateAttach = () => {
    const docName = profile.vaultDocuments[0]?.name || 'Portfolio_Document.pdf';
    setSelectedFile(docName);
    showToast(`Attached: ${docName}`);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 h-[calc(100vh-6rem)] flex flex-col">
      <div className="flex-1 bg-[var(--surface)] border border-[var(--line)] rounded-3xl shadow-xs overflow-hidden grid grid-cols-1 md:grid-cols-12">
        
        {/* Left: Threads Roster (4 cols on desktop) */}
        <aside className="md:col-span-4 border-r border-[var(--line)] flex flex-col bg-[var(--bg)]/50">
          <div className="p-4 border-b border-[var(--line)]">
            <h2 className="font-bold text-sm text-[var(--ink)]">Messages & Direct Chats</h2>
            <p className="text-[11px] text-[var(--muted)]">Recruiter inquiries, mentors & peers</p>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[var(--line)]">
            {threads.length === 0 ? (
              <div className="p-8 text-center text-xs text-[var(--muted)]">
                No message threads yet. When inclusive recruiters contact you or you message peers, your direct chats will appear here.
              </div>
            ) : (
              threads.map(thread => {
                const isActive = thread.id === activeThread?.id;
                return (
                  <button
                    key={thread.id}
                    onClick={() => setActiveMessageThreadId(thread.id)}
                    className={`w-full text-left p-3.5 flex items-start gap-3 transition-colors ${
                      isActive ? 'bg-[var(--soft)]' : 'hover:bg-[var(--surface)]'
                    }`}
                  >
                    <div className="relative shrink-0">
                      <img src={thread.participantAvatar} alt={thread.participantName} className="w-10 h-10 rounded-full object-cover" />
                      {thread.online && (
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white" />
                      )}
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-[var(--ink)] truncate">{thread.participantName}</h4>
                        <span className="text-[10px] text-[var(--muted)]">{thread.lastMessageTime}</span>
                      </div>
                      <p className="text-[11px] text-[var(--muted)] line-clamp-1 mt-0.5">{thread.lastMessage}</p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Right: Active Chat Area (8 cols on desktop) */}
        {activeThread ? (
          <main className="md:col-span-8 flex flex-col h-full bg-[var(--surface)]">
            {/* Header */}
            <div className="p-4 border-b border-[var(--line)] flex items-center justify-between bg-[var(--surface)]">
              <div className="flex items-center gap-3">
                <img src={activeThread.participantAvatar} alt={activeThread.participantName} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-[var(--ink)]">{activeThread.participantName}</h3>
                  <p className="text-[11px] text-[var(--muted)]">{activeThread.participantTitle}</p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                End-to-End Encrypted
              </span>
            </div>

            {/* Messages Scroll View */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {activeThread.messages.map(msg => {
                const isMe = msg.senderId === currentUser.id;
                return (
                  <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[80%] rounded-2xl p-3 sm:p-3.5 space-y-1 text-xs leading-relaxed shadow-xs ${
                        isMe
                          ? 'bg-[var(--brand)] text-white rounded-br-xs'
                          : 'bg-[var(--bg)] text-[var(--ink)] border border-[var(--line)] rounded-bl-xs'
                      }`}
                    >
                      <p>{msg.text}</p>
                      
                      {msg.attachmentName && (
                        <div className={`p-2 rounded-xl flex items-center gap-2 text-xs font-semibold ${
                          isMe ? 'bg-white/20 text-white' : 'bg-[var(--surface)] text-[var(--brand)] border border-[var(--line)]'
                        }`}>
                          <FileText className="w-4 h-4 shrink-0" />
                          <span className="truncate">{msg.attachmentName}</span>
                        </div>
                      )}

                      <div className={`text-[10px] text-right ${isMe ? 'text-blue-100' : 'text-[var(--muted)]'}`}>
                        {msg.timestamp}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Input Composer */}
            <form onSubmit={handleSend} className="p-3 sm:p-4 border-t border-[var(--line)] bg-[var(--surface)] space-y-2">
              {selectedFile && (
                <div className="flex items-center justify-between p-2 rounded-xl bg-[var(--soft)] text-xs font-semibold text-[var(--brand)]">
                  <span className="flex items-center gap-1.5">
                    <Paperclip className="w-3.5 h-3.5" /> {selectedFile}
                  </span>
                  <button type="button" onClick={() => setSelectedFile(null)} className="text-red-600 hover:underline">
                    Remove
                  </button>
                </div>
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSimulateAttach}
                  className="p-2 rounded-full text-[var(--muted)] hover:bg-[var(--bg)] transition-colors"
                  title="Attach Document / Portfolio Sample"
                >
                  <Paperclip className="w-5 h-5" />
                </button>

                <input
                  type="text"
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  placeholder={`Write a message to ${activeThread.participantName}...`}
                  className="flex-1 text-xs sm:text-sm bg-[var(--bg)] border border-[var(--line)] rounded-full px-4 py-2 text-[var(--ink)] focus:outline-hidden focus:border-[var(--brand)]"
                />

                <button
                  type="submit"
                  disabled={!inputText.trim() && !selectedFile}
                  className="p-2.5 rounded-full bg-[var(--brand)] text-white hover:opacity-90 disabled:opacity-40 transition-opacity"
                  title="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </main>
        ) : (
          <div className="md:col-span-8 flex items-center justify-center p-12 text-center text-xs text-[var(--muted)]">
            Select a conversation on the left to start messaging.
          </div>
        )}

      </div>
    </div>
  );
};
