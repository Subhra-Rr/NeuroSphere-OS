import React from 'react';
import {
  Brain,
  Network,
  Activity,
  Briefcase,
  Mic,
  Code2,
  GraduationCap,
  FileText,
  Terminal,
  Calendar,
  BookOpen,
  Target,
} from 'lucide-react';

export interface NavTab {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  category: 'core' | 'ai' | 'docs';
}

export const NAV_TABS: NavTab[] = [
  { id: 'twin', label: 'Digital Twin', icon: Brain, badge: 'LIVE', category: 'core' },
  { id: 'planner', label: 'Study Planner', icon: Calendar, badge: 'NEW', category: 'core' },
  { id: 'graph', label: 'Knowledge Graph', icon: Network, category: 'core' },
  { id: 'memory', label: 'Memory Engine', icon: Activity, badge: 'SRS', category: 'core' },
  { id: 'workspace', label: 'Notes & RAG', icon: BookOpen, badge: 'RAG', category: 'ai' },
  { id: 'placement', label: 'Placement & Radar', icon: Target, badge: 'NEW', category: 'ai' },
  { id: 'career', label: 'Career & Resume', icon: Briefcase, category: 'ai' },
  { id: 'interview', label: 'AI Interview Coach', icon: Mic, badge: 'AI', category: 'ai' },
  { id: 'code', label: 'Code & Refactor', icon: Code2, category: 'ai' },
  { id: 'semester', label: 'Semester Predictor', icon: GraduationCap, category: 'core' },
  { id: 'blueprint', label: 'Blueprint Specs', icon: FileText, badge: '20 Docs', category: 'docs' },
  { id: 'terminal', label: 'AI Terminal', icon: Terminal, category: 'docs' },
];

interface NavigationProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md px-4 overflow-x-auto no-scrollbar">
      <div className="max-w-7xl mx-auto flex items-center gap-1 sm:gap-2 py-2">
        {NAV_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono font-medium transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_12px_rgba(6,182,212,0.2)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400 animate-pulse' : 'text-slate-500'}`} />
              <span>{tab.label}</span>
              {tab.badge && (
                <span
                  className={`text-[9px] px-1.5 py-0.2 rounded font-bold uppercase tracking-wider ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/30'
                      : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
