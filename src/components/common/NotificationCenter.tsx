import React, { useState } from 'react';
import {
  Bell,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Info,
  Trash2,
  CheckCheck,
  Plus,
  X,
  Filter,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Calendar,
  Layers,
  BookOpen,
} from 'lucide-react';
import { AppNotification } from '../../types';

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: AppNotification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onDeleteNotification: (id: string) => void;
  onAddNotification: (notif: Omit<AppNotification, 'id' | 'timestamp' | 'isRead'>) => void;
  onNavigateToTab?: (tabId: string) => void;
}

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'Distributed Raft Consensus Lab Due in 4 Hours',
    message: 'Submit your formal Raft safety invariant proofs and Go/Node code before 11:59 PM to avoid grade penalty.',
    category: 'Deadline',
    priority: 'Critical',
    timestamp: '20 mins ago',
    isRead: false,
    actionTabId: 'project',
    actionLabel: 'Open Project Builder',
  },
  {
    id: 'notif-2',
    title: 'Ebbinghaus SRS Decay Alert: LSM-Tree Compactions',
    message: 'You have not reviewed RocksDB Leveled Compaction algorithms in 12 days. Retention decay calculated at 38%.',
    category: 'Revision',
    priority: 'High',
    timestamp: '1 hour ago',
    isRead: false,
    actionTabId: 'memory',
    actionLabel: 'Review Flashcards',
  },
  {
    id: 'notif-3',
    title: 'Gemini 2.5 Agent Pipeline v4.9.0 Updated',
    message: 'Real-time vector AST code synthesis engine is operational across Whiteboard & Assistant Swarms.',
    category: 'System',
    priority: 'Normal',
    timestamp: '3 hours ago',
    isRead: false,
    actionTabId: 'whiteboard',
    actionLabel: 'Open Whiteboard',
  },
  {
    id: 'notif-4',
    title: 'National AI Hackathon Team Invitation',
    message: 'S. D. Sabat and 2 campus researchers invited you to join "Autonomous Agent Swarm" project.',
    category: 'Campus',
    priority: 'High',
    timestamp: '5 hours ago',
    isRead: true,
    actionTabId: 'campus',
    actionLabel: 'View Campus Team',
  },
  {
    id: 'notif-5',
    title: 'Placement Readiness Milestone: 88% Score',
    message: 'Your Data Structures and Systems Architecture test scores unlocked Senior Systems Architect rank.',
    category: 'Achievement',
    priority: 'Info',
    timestamp: '1 day ago',
    isRead: true,
    actionTabId: 'twin',
    actionLabel: 'View Digital Twin',
  },
  {
    id: 'notif-6',
    title: 'CS504 Final Project Specs & Rubric Released',
    message: 'Review 22 blueprint specifications for distributed consensus systems in Blueprint Specs vault.',
    category: 'Deadline',
    priority: 'High',
    timestamp: '2 days ago',
    isRead: true,
    actionTabId: 'blueprint',
    actionLabel: 'View Blueprints',
  },
];

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onDeleteNotification,
  onAddNotification,
  onNavigateToTab,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showOnlyUnread, setShowOnlyUnread] = useState(false);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  // New Reminder Form State
  const [newTitle, setNewTitle] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [newCategory, setNewCategory] = useState<AppNotification['category']>('Deadline');
  const [newPriority, setNewPriority] = useState<AppNotification['priority']>('High');

  if (!isOpen) return null;

  const categories = ['All', 'Deadline', 'Revision', 'System', 'Campus', 'Achievement'];

  const filtered = notifications.filter((n) => {
    const matchesCategory = selectedCategory === 'All' || n.category === selectedCategory;
    const matchesUnread = !showOnlyUnread || !n.isRead;
    return matchesCategory && matchesUnread;
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    onAddNotification({
      title: newTitle.trim(),
      message: newMessage.trim() || 'Custom academic reminder created in NeuroSphere Central Hub.',
      category: newCategory,
      priority: newPriority,
    });

    setNewTitle('');
    setNewMessage('');
    setIsCreatingNew(false);
  };

  const getPriorityStyle = (priority: AppNotification['priority']) => {
    switch (priority) {
      case 'Critical':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40 ring-1 ring-rose-500/30';
      case 'High':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Normal':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
      default:
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
    }
  };

  const getCategoryIcon = (category: AppNotification['category']) => {
    switch (category) {
      case 'Deadline':
        return <Clock className="w-4 h-4 text-rose-400" />;
      case 'Revision':
        return <BookOpen className="w-4 h-4 text-amber-400" />;
      case 'System':
        return <Sparkles className="w-4 h-4 text-cyan-400" />;
      case 'Campus':
        return <Layers className="w-4 h-4 text-purple-400" />;
      default:
        return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end p-2 sm:p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] mt-12 sm:mt-14">
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-slate-950 via-slate-900 to-purple-950/40 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative p-2.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Bell className="w-5 h-5 animate-bounce" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full bg-rose-500 text-slate-950 font-mono text-[10px] font-extrabold shadow-md">
                  {unreadCount}
                </span>
              )}
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-100 font-mono tracking-wider flex items-center gap-2">
                Central Notification Hub
              </h2>
              <p className="text-[11px] text-slate-400 font-sans">
                {unreadCount > 0
                  ? `You have ${unreadCount} unread academic alerts & deadlines.`
                  : 'All notifications up to date.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsCreatingNew(!isCreatingNew)}
              className="p-2 text-cyan-300 hover:bg-cyan-500/20 rounded-xl border border-cyan-500/30 text-xs font-mono flex items-center gap-1 transition-all cursor-pointer"
              title="Add Custom Reminder"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-xl transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Custom Reminder Form Drawer */}
        {isCreatingNew && (
          <form
            onSubmit={handleCreateSubmit}
            className="p-4 bg-slate-950 border-b border-slate-800 space-y-3 animate-fadeIn text-xs"
          >
            <div className="flex items-center justify-between text-cyan-400 font-mono font-bold">
              <span>Create Custom Alert / Deadline</span>
              <button
                type="button"
                onClick={() => setIsCreatingNew(false)}
                className="text-slate-500 hover:text-slate-300"
              >
                Cancel
              </button>
            </div>

            <div>
              <label className="text-slate-300 block mb-1 font-semibold">Alert Title:</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. CS504 Midterm Exam & Code Submission"
                className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>

            <div>
              <label className="text-slate-300 block mb-1 font-semibold">Message / Details:</label>
              <textarea
                rows={2}
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Details, submission link, or study target..."
                className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500 font-sans"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-slate-300 block mb-1 font-semibold">Category:</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="w-full p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 font-mono cursor-pointer"
                >
                  <option value="Deadline">Deadline</option>
                  <option value="Revision">Revision</option>
                  <option value="System">System</option>
                  <option value="Campus">Campus</option>
                  <option value="Achievement">Achievement</option>
                </select>
              </div>

              <div>
                <label className="text-slate-300 block mb-1 font-semibold">Priority:</label>
                <select
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value as any)}
                  className="w-full p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 font-mono cursor-pointer"
                >
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Normal">Normal</option>
                  <option value="Info">Info</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-slate-950 font-bold hover:from-cyan-400 hover:to-purple-500 transition-all cursor-pointer"
            >
              Post Alert to Central Hub
            </button>
          </form>
        )}

        {/* Filter Controls & Bulk Action */}
        <div className="p-3 bg-slate-950/80 border-b border-slate-800 space-y-2">
          <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1">
            <div className="flex gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-xl text-[10px] font-mono transition-all cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                      : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800/60">
            <label className="flex items-center gap-2 text-slate-400 font-mono cursor-pointer text-[11px]">
              <input
                type="checkbox"
                checked={showOnlyUnread}
                onChange={(e) => setShowOnlyUnread(e.target.checked)}
                className="accent-cyan-500 rounded cursor-pointer"
              />
              <span>Unread Only</span>
            </label>

            <button
              onClick={onMarkAllAsRead}
              className="text-[11px] font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
            >
              <CheckCheck className="w-3.5 h-3.5" /> Mark All Read
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filtered.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-slate-600 mx-auto" />
              <p className="text-xs text-slate-400 font-mono">No notifications found matching filter.</p>
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className={`p-4 rounded-2xl border transition-all space-y-2.5 relative group ${
                  item.isRead
                    ? 'bg-slate-950/60 border-slate-800/80 text-slate-400'
                    : 'bg-slate-900 border-slate-700/80 text-slate-100 shadow-md ring-1 ring-cyan-500/10'
                }`}
              >
                {/* Header line */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {getCategoryIcon(item.category)}
                    <span
                      className={`text-[9px] font-mono px-2 py-0.5 rounded-full uppercase font-extrabold border ${getPriorityStyle(
                        item.priority
                      )}`}
                    >
                      {item.priority}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">{item.timestamp}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    {!item.isRead && (
                      <button
                        onClick={() => onMarkAsRead(item.id)}
                        className="p-1 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 rounded transition-all cursor-pointer"
                        title="Mark as Read"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      onClick={() => onDeleteNotification(item.id)}
                      className="p-1 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded transition-all cursor-pointer"
                      title="Delete notification"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h4 className={`text-xs font-bold leading-snug ${item.isRead ? 'text-slate-300' : 'text-slate-100'}`}>
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans mt-1">{item.message}</p>
                </div>

                {/* Action CTA Button */}
                {item.actionTabId && onNavigateToTab && (
                  <div className="pt-1">
                    <button
                      onClick={() => {
                        onMarkAsRead(item.id);
                        onNavigateToTab(item.actionTabId!);
                        onClose();
                      }}
                      className="px-3 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{item.actionLabel || 'Navigate to Module'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
