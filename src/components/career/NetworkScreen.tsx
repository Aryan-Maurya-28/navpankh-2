import React, { useState } from 'react';
import { useCareer } from '../../context/CareerContext';
import {
  Users,
  UserPlus,
  Check,
  X,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  Search,
} from 'lucide-react';

export const NetworkScreen: React.FC = () => {
  const { connections, connectUser, setActiveScreen, setActiveMessageThreadId, showToast } = useCareer();
  const [filterQuery, setFilterQuery] = useState('');

  const pendingReceived = connections.filter(c => c.status === 'pending_received');
  const connectedUsers = connections.filter(c => c.status === 'connected');
  const discoverUsers = connections.filter(c => c.status === 'not_connected' || c.status === 'pending_sent');

  const filteredDiscover = discoverUsers.filter(u =>
    u.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
    u.company.toLowerCase().includes(filterQuery.toLowerCase()) ||
    u.headline.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[var(--line)]">
        <div>
          <h1 className="text-xl font-bold text-[var(--ink)]">Professional Network & Mentorship</h1>
          <p className="text-xs text-[var(--muted)]">Connect with peers, inclusive hiring managers, and accessibility leaders across India.</p>
        </div>
        <div className="text-xs font-semibold text-[var(--brand)]">
          {connectedUsers.length} Active Connections
        </div>
      </div>

      {/* Pending Connection Requests if any */}
      {pendingReceived.length > 0 && (
        <section className="bg-[var(--surface)] border border-amber-500/30 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <UserPlus className="w-4 h-4 text-amber-600" />
            <h2 className="font-bold text-xs uppercase tracking-wider text-[var(--ink)]">
              Pending Invitations ({pendingReceived.length})
            </h2>
          </div>

          <div className="space-y-3">
            {pendingReceived.map(req => (
              <div key={req.id} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[var(--bg)]">
                <div className="flex items-center gap-3">
                  <img src={req.avatar} alt={req.name} className="w-10 h-10 rounded-full object-cover ring-1 ring-[var(--line)]" />
                  <div>
                    <h4 className="font-bold text-xs text-[var(--ink)]">{req.name}</h4>
                    <p className="text-[11px] text-[var(--muted)] line-clamp-1">{req.headline}</p>
                    <span className="text-[10px] text-[var(--brand)]">{req.mutualConnections} mutual connections</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      connectUser(req.id);
                      showToast(`Connected with ${req.name}!`);
                    }}
                    className="px-3 py-1.5 rounded-full text-xs font-bold bg-[var(--brand)] text-white hover:opacity-90 flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" /> Accept
                  </button>
                  <button
                    onClick={() => showToast('Invitation ignored.')}
                    className="p-1.5 rounded-full text-[var(--muted)] hover:bg-[var(--surface)]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Search Filter for People */}
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)]" />
        <input
          type="text"
          value={filterQuery}
          onChange={e => setFilterQuery(e.target.value)}
          placeholder="Search professionals by name, company, or domain..."
          className="w-full pl-10 pr-4 py-2 text-xs bg-[var(--surface)] border border-[var(--line)] rounded-xl text-[var(--ink)] focus:outline-hidden focus:border-[var(--brand)]"
        />
      </div>

      {/* Suggested Connections Grid */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[var(--brand)]" />
          <h2 className="font-bold text-xs uppercase tracking-wider text-[var(--muted)]">
            Recommended Industry Peers & Mentors
          </h2>
        </div>

        {filteredDiscover.length === 0 ? (
          <div className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-6 text-center text-xs text-[var(--muted)]">
            No pending network suggestions. Check back as new inclusive recruiters and certified mentors register on NavPankh.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {filteredDiscover.map(person => (
            <div
              key={person.id}
              className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-4 shadow-xs flex flex-col justify-between space-y-3"
            >
              <div className="flex items-start gap-3">
                <img src={person.avatar} alt={person.name} className="w-12 h-12 rounded-full object-cover shrink-0 ring-2 ring-[var(--brand)]/20" />
                <div className="overflow-hidden">
                  <h3 className="font-bold text-xs text-[var(--ink)] truncate">{person.name}</h3>
                  <p className="text-[11px] text-[var(--muted)] line-clamp-2 mt-0.5">{person.headline}</p>
                  <p className="text-[10px] text-[var(--brand)] font-semibold mt-1">{person.company}</p>
                </div>
              </div>

              {person.isMentor && (
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-700 dark:text-purple-300 text-[10px] font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
                  Mentor in {person.mentorDomain || 'Inclusive Tech'}
                </div>
              )}

              <div className="flex items-center gap-2 pt-2 border-t border-[var(--line)]">
                {person.status === 'pending_sent' ? (
                  <span className="w-full py-1.5 rounded-xl text-xs font-semibold bg-[var(--bg)] text-[var(--muted)] text-center">
                    Invitation Sent
                  </span>
                ) : (
                  <button
                    onClick={() => connectUser(person.id)}
                    className="w-full py-1.5 rounded-xl text-xs font-bold bg-[var(--soft)] text-[var(--brand)] hover:bg-[var(--brand)] hover:text-white transition-all flex items-center justify-center gap-1.5"
                  >
                    <UserPlus className="w-3.5 h-3.5" /> Connect
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        )}
      </section>

      {/* Active Connections Directory */}
      <section className="space-y-3 pt-4 border-t border-[var(--line)]">
        <h2 className="font-bold text-xs uppercase tracking-wider text-[var(--muted)]">
          Your Network ({connectedUsers.length})
        </h2>

        {connectedUsers.length === 0 ? (
          <div className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-6 text-center text-xs text-[var(--muted)]">
            No active 1-on-1 connections yet. Connect with members and inclusive mentors to build your affirmative network.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {connectedUsers.map(conn => (
              <div key={conn.id} className="p-4 bg-[var(--surface)] border border-[var(--line)] rounded-2xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img src={conn.avatar} alt={conn.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-xs text-[var(--ink)]">{conn.name}</h4>
                    <p className="text-[10px] text-[var(--muted)] line-clamp-1">{conn.headline}</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setActiveMessageThreadId('th-1');
                    setActiveScreen('messages');
                  }}
                  className="p-2 rounded-xl text-[var(--brand)] hover:bg-[var(--soft)] transition-colors"
                  title="Message"
                >
                  <MessageSquare className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
};
