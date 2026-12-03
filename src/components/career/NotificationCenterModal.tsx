import React, { useState } from 'react';
import { useCareer } from '../../context/CareerContext';
import {
  Bell,
  Briefcase,
  GraduationCap,
  Users,
  CheckCircle2,
  X,
  ExternalLink,
} from 'lucide-react';

interface NotificationCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationCenterModal: React.FC<NotificationCenterModalProps> = ({ isOpen, onClose }) => {
  const {
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    setActiveScreen,
  } = useCareer();

  const [activeCategory, setActiveCategory] = useState<'all' | 'jobs' | 'courses' | 'network'>('all');

  if (!isOpen) return null;

  const filteredNotifs = activeCategory === 'all'
    ? notifications
    : notifications.filter(n => n.category === activeCategory);

  const handleNotifClick = (id: string, category: string) => {
    markNotificationAsRead(id);
    if (category === 'jobs') setActiveScreen('tracker');
    else if (category === 'courses') setActiveScreen('learn');
    else if (category === 'network') setActiveScreen('network');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 overflow-y-auto">
      <div className="w-full max-w-lg bg-[var(--surface)] border border-[var(--line)] rounded-3xl shadow-2xl p-6 space-y-4 animate-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[var(--brand)]" />
            <h3 className="font-bold text-base text-[var(--ink)]">Notification Center</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={markAllNotificationsAsRead}
              className="text-xs font-semibold text-[var(--brand)] hover:underline"
            >
              Mark all read
            </button>
            <button onClick={onClose} className="p-1 rounded-full text-[var(--muted)] hover:bg-[var(--bg)]">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filter categories */}
        <div className="flex items-center gap-2 text-xs">
          {[
            { id: 'all', label: 'All' },
            { id: 'jobs', label: 'Jobs & Interviews' },
            { id: 'courses', label: 'Masterclasses' },
            { id: 'network', label: 'Network' },
          ].map(c => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id as any)}
              className={`px-3 py-1 rounded-full font-semibold transition-all ${
                activeCategory === c.id
                  ? 'bg-[var(--brand)] text-white'
                  : 'bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Notifications list */}
        <div className="space-y-2 max-h-96 overflow-y-auto divide-y divide-[var(--line)]">
          {filteredNotifs.length === 0 && (
            <div className="p-8 text-center text-xs text-[var(--muted)]">
              No new alerts in this category.
            </div>
          )}

          {filteredNotifs.map(n => (
            <div
              key={n.id}
              onClick={() => handleNotifClick(n.id, n.category)}
              className={`pt-2.5 pb-2 px-2 rounded-xl flex items-start gap-3 cursor-pointer hover:bg-[var(--soft)] transition-colors ${
                !n.isRead ? 'bg-[var(--soft)]/50' : ''
              }`}
            >
              <div className="p-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] shrink-0 text-[var(--brand)] mt-0.5">
                {n.category === 'jobs' && <Briefcase className="w-4 h-4 text-emerald-600" />}
                {n.category === 'courses' && <GraduationCap className="w-4 h-4 text-amber-500" />}
                {n.category === 'network' && <Users className="w-4 h-4 text-purple-600" />}
                {n.category === 'system' && <Bell className="w-4 h-4 text-blue-600" />}
              </div>

              <div className="flex-1 text-xs">
                <div className="flex items-center justify-between">
                  <h4 className={`font-bold ${!n.isRead ? 'text-[var(--ink)]' : 'text-[var(--muted)]'}`}>
                    {n.title}
                  </h4>
                  <span className="text-[10px] text-[var(--muted)]">{n.timeAgo}</span>
                </div>
                <p className="text-[11px] text-[var(--muted)] mt-0.5">{n.description}</p>
              </div>

              {!n.isRead && (
                <span className="w-2 h-2 rounded-full bg-[var(--brand)] shrink-0 mt-2" />
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
