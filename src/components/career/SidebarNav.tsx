import React from 'react';
import { useCareer, ActiveScreen } from '../../context/CareerContext';
import {
  Home,
  Briefcase,
  CheckSquare,
  GraduationCap,
  Users,
  MessageSquare,
  Sparkles,
  User,
  Building2,
  BookOpenCheck,
  FileText,
} from 'lucide-react';

interface SidebarNavProps {
  onOpenAiAssistant: () => void;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({ onOpenAiAssistant }) => {
  const { activeScreen, setActiveScreen, currentUser, applications, threads } = useCareer();

  const totalUnreadMessages = threads.reduce((sum, t) => sum + t.unreadCount, 0);
  const activeApplicationsCount = applications.filter(a => a.stage !== 'hired' && a.stage !== 'rejected').length;

  const navItems = [
    { id: 'feed', label: 'Feed', icon: Home, badge: null },
    { id: 'jobs', label: 'Jobs', icon: Briefcase, badge: 'Hot' },
    { id: 'tracker', label: 'Tracker', icon: CheckSquare, badge: activeApplicationsCount > 0 ? activeApplicationsCount : null },
    { id: 'learn', label: 'Learn', icon: GraduationCap, badge: null },
    { id: 'network', label: 'Network', icon: Users, badge: null },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: totalUnreadMessages > 0 ? totalUnreadMessages : null },
    { id: 'profile', label: 'Profile', icon: User, badge: null },
    { id: 'resume-builder', label: 'Resume', icon: FileText, badge: null },
  ];

  return (
    <>
      {/* Desktop Left Sidebar (Sticky) */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-[var(--surface)] border-r border-[var(--line)] min-h-[calc(100vh-4rem)] p-4 space-y-6">
        
        {/* Core Navigation Items */}
        <div className="space-y-1">
          <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
            Main Navigation
          </p>
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveScreen(item.id as ActiveScreen)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-[var(--brand)] text-white shadow-sm shadow-[var(--brand)]/20'
                    : 'text-[var(--ink)] hover:bg-[var(--soft)]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[var(--brand)]'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== null && (
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : typeof item.badge === 'string'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200'
                        : 'bg-[var(--brand)] text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* AI Quick Tools */}
        <div className="space-y-1 pt-4 border-t border-[var(--line)]">
          <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
            Intelligent Tools
          </p>
          <button
            onClick={onOpenAiAssistant}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-purple-500/10 via-indigo-500/10 to-blue-500/10 border border-purple-500/20 text-purple-700 dark:text-purple-300 hover:border-purple-500/40 transition-all text-left"
          >
            <div className="flex items-center gap-3">
              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span>AI Career Assistant</span>
            </div>
            <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-purple-600 text-white">Live</span>
          </button>
        </div>

        {/* Recruiter & Instructor Specialized Portals */}
        <div className="space-y-1 pt-4 border-t border-[var(--line)]">
          <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
            Role Portals (RBAC)
          </p>
          
          <button
            onClick={() => setActiveScreen('recruiter')}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeScreen === 'recruiter'
                ? 'bg-[var(--brand)] text-white'
                : 'text-[var(--ink)] hover:bg-[var(--soft)]'
            }`}
          >
            <div className="flex items-center gap-3">
              <Building2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Employer ATS</span>
            </div>
            {currentUser.role === 'recruiter' && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Active</span>
            )}
          </button>

          <button
            onClick={() => setActiveScreen('instructor')}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeScreen === 'instructor'
                ? 'bg-[var(--brand)] text-white'
                : 'text-[var(--ink)] hover:bg-[var(--soft)]'
            }`}
          >
            <div className="flex items-center gap-3">
              <BookOpenCheck className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>Instructor Studio</span>
            </div>
            {currentUser.role === 'instructor' && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Active</span>
            )}
          </button>
        </div>

        {/* User Mini Card in Sidebar */}
        <div className="mt-auto p-3 bg-[var(--bg)] border border-[var(--line)] rounded-xl flex items-center gap-2.5">
          <img src={currentUser.avatar} alt={currentUser.name} className="w-9 h-9 rounded-full object-cover shrink-0 ring-1 ring-[var(--line)]" />
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-[var(--ink)] truncate">{currentUser.name}</p>
            <p className="text-[10px] text-[var(--muted)] capitalize">{currentUser.role} Account</p>
          </div>
        </div>
      </aside>

      {/* Mobile Floating Bottom Navigation Bar (Glass pill with 12px margin) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-3 left-3 right-3 z-50 bg-[var(--surface)]/90 backdrop-blur-xl border border-[var(--line)] shadow-xl rounded-2xl px-2 py-1.5 flex items-center justify-around"
      >
        {[
          { id: 'feed', label: 'Feed', icon: Home },
          { id: 'jobs', label: 'Jobs', icon: Briefcase },
          { id: 'learn', label: 'Learn', icon: GraduationCap },
          { id: 'messages', label: 'Chat', icon: MessageSquare, badge: totalUnreadMessages > 0 ? totalUnreadMessages : null },
          { id: 'profile', label: 'Profile', icon: User },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeScreen === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveScreen(tab.id as ActiveScreen)}
              className={`relative flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
                isActive ? 'text-[var(--brand)] font-bold' : 'text-[var(--muted)]'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">{tab.label}</span>
              {tab.badge && (
                <span className="absolute top-0 right-2 w-3.5 h-3.5 rounded-full bg-red-600 text-white text-[8px] font-bold flex items-center justify-center">
                  {tab.badge}
                </span>
              )}
              {isActive && <span className="w-1 h-1 rounded-full bg-[var(--brand)] mt-0.5" />}
            </button>
          );
        })}
      </nav>
    </>
  );
};
