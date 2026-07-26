import React, { useState } from 'react';
import {
  Users,
  Building2,
  Send,
  Plus,
  CheckCircle2,
  Clock,
  Calendar,
  Sparkles,
  MapPin,
  Flame,
  Kanban,
} from 'lucide-react';
import { TeamKanbanTask, CampusEvent } from '../../types';

interface TeamCampusViewProps {
  userName?: string;
}

export const TeamCampusView: React.FC<TeamCampusViewProps> = ({ userName = 'You' }) => {
  const [activeTab, setActiveTab] = useState<'team' | 'campus'>('team');
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: 'm-1', sender: userName || 'Leader', role: 'Leader', text: 'Hey team, let’s finish the Raft Log Replication unit tests before tomorrow’s lab deadline.', time: '10:14 AM' },
    { id: 'm-2', sender: 'Maya Lin', role: 'Peer', text: 'Submitted PR #14 covering partition split vote test cases!', time: '10:20 AM' },
  ]);

  const [kanbanTasks, setKanbanTasks] = useState<TeamKanbanTask[]>([
    { id: 'k-1', title: 'Implement Raft Leader Election Heartbeats', assignee: userName.split(' ')[0], status: 'In Progress', priority: 'High' },
    { id: 'k-2', title: 'Design SkipList Memtable in C++', assignee: 'Maya', status: 'Peer Review', priority: 'High' },
    { id: 'k-3', title: 'Write Vector Search RAG Documentation', assignee: 'Jordan', status: 'Done', priority: 'Medium' },
    { id: 'k-4', title: 'Configure JWT RBAC Authentication Middlware', assignee: userName.split(' ')[0], status: 'Done', priority: 'High' },
  ]);

  const [events] = useState<CampusEvent[]>([
    { id: 'e-1', title: 'Annual NeuroSphere AI Hackathon 2026', category: 'Hackathon', date: 'Next Saturday', location: 'Lab 402 / Innovation Hub', organizer: 'CS Department', attendingCount: 184 },
    { id: 'e-2', title: 'Distributed Systems Guest Talk by Google DeepMind', category: 'Guest Lecture', date: 'Thursday at 4 PM', location: 'Auditorium B', organizer: 'ACM Student Chapter', attendingCount: 320 },
    { id: 'e-3', title: 'Quantum Computing & KV Cache Workshop', category: 'Lab Workshop', date: 'Friday at 2 PM', location: 'Quantum Lab 101', organizer: 'Dr. Sarah Vance', attendingCount: 65 },
  ]);

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;
    setMessages((prev) => [
      ...prev,
      { id: `m-${Date.now()}`, sender: `${userName} (You)`, role: 'Student', text: chatMessage, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
    ]);
    setChatMessage('');
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-1">
            <Users className="w-4 h-4" />
            <span>Team Collaboration & Campus Intelligence Matrix</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100 font-sans">
            Group Study, Shared Kanban & University Intelligence
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Collaborate in real-time with team study groups and stay updated on university hackathons and lab events.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center p-1 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs">
          <button
            onClick={() => setActiveTab('team')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'team' ? 'bg-slate-800 text-cyan-300 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Team Collaboration
          </button>
          <button
            onClick={() => setActiveTab('campus')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'campus' ? 'bg-purple-600 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Campus Intelligence
          </button>
        </div>
      </div>

      {activeTab === 'team' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-mono text-xs">
          {/* Kanban Board */}
          <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-4">
            <div className="text-xs font-bold text-cyan-400 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Kanban className="w-4 h-4" />
                TEAM KANBAN BOARD
              </span>
              <span className="text-slate-500">{kanbanTasks.length} Active Tasks</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {(['In Progress', 'Peer Review', 'Done'] as const).map((statusGroup) => (
                <div key={statusGroup} className="space-y-2">
                  <div className="p-2 rounded-lg bg-slate-950 text-slate-400 font-bold text-[10px] text-center uppercase border border-slate-800">
                    {statusGroup}
                  </div>

                  <div className="space-y-2">
                    {kanbanTasks
                      .filter((t) => t.status === statusGroup)
                      .map((task) => (
                        <div key={task.id} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                          <div className="text-slate-200 font-bold font-sans text-xs">{task.title}</div>
                          <div className="flex items-center justify-between text-[10px] text-slate-500">
                            <span>Assignee: {task.assignee}</span>
                            <span className="text-amber-400 font-bold">[{task.priority}]</span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Group Chat */}
          <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="text-xs font-bold text-slate-300 uppercase">Team Study Group Chat</div>
              <div className="max-h-64 overflow-y-auto space-y-2.5 pr-1">
                {messages.map((m) => (
                  <div key={m.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 space-y-0.5">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-cyan-400 font-bold">{m.sender} ({m.role})</span>
                      <span className="text-slate-500">{m.time}</span>
                    </div>
                    <p className="text-slate-200 text-xs font-sans mt-1">{m.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="text"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type group message..."
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs focus:outline-none"
              />
              <button
                onClick={handleSendMessage}
                className="p-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'campus' && (
        <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-4 font-mono text-xs">
          <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Campus Announcements, Events & Lab Workshops
          </div>

          <div className="space-y-3">
            {events.map((event) => (
              <div key={event.id} className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-purple-500/10 text-purple-300 font-bold border border-purple-500/20 text-[10px]">
                      {event.category}
                    </span>
                    <span className="text-slate-400 text-[10px]">&bull; {event.date}</span>
                  </div>
                  <h3 className="text-base font-bold font-sans text-slate-100 mt-1">{event.title}</h3>
                  <div className="text-slate-400 text-xs flex items-center gap-2 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{event.location} (Organizer: {event.organizer})</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-center shrink-0">
                  <div className="text-[10px] text-slate-500">ATTENDING</div>
                  <div className="text-sm font-bold text-emerald-400 mt-0.5">{event.attendingCount} Students</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
