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
  FolderTree,
  BookMarked,
  GitBranch,
  Users,
  ShieldCheck,
  Cpu,
  Flame,
  Bot,
  ShoppingBag,
  Workflow,
  Cloud,
} from 'lucide-react';

export interface NavTab {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  category: 'core' | 'ai' | 'docs' | 'admin';
}

export const NAV_TABS: NavTab[] = [
  { id: 'twin', label: '1. Digital Twin', icon: Brain, badge: 'LIVE', category: 'core' },
  { id: 'agents', label: '2. AI Agent Swarm', icon: Bot, badge: '8 AGENTS', category: 'ai' },
  { id: 'marketplace', label: '3. Project Marketplace', icon: ShoppingBag, badge: 'CAMPUS', category: 'ai' },
  { id: 'whiteboard', label: '4. AI Whiteboard & Flow', icon: Workflow, badge: 'CANVAS', category: 'ai' },
  { id: 'cloud_drive', label: '5. Personal Cloud Drive', icon: Cloud, badge: 'VAULT', category: 'core' },
  { id: 'graph', label: '6. Knowledge Graph', icon: Network, category: 'core' },
  { id: 'memory', label: '7. Memory Engine', icon: Activity, badge: 'SRS', category: 'core' },
  { id: 'planner', label: '8. Study Planner', icon: Calendar, badge: 'AUTO', category: 'core' },
  { id: 'focus', label: '9. Focus & Binaural Synth', icon: Flame, badge: 'SOUND', category: 'core' },
  { id: 'architecture', label: '10. System Architect', icon: Cpu, category: 'ai' },
  { id: 'project', label: '11. AI Project Builder', icon: FolderTree, category: 'ai' },
  { id: 'code', label: '12. Code Mentor', icon: Code2, category: 'ai' },
  { id: 'interview', label: '13. Interview Coach', icon: Mic, badge: 'AI', category: 'ai' },
  { id: 'career', label: '14. Resume & Career', icon: Briefcase, category: 'ai' },
  { id: 'placement', label: '15. Placement & Radar', icon: Target, category: 'ai' },
  { id: 'research', label: '16. Research Lab', icon: BookMarked, category: 'ai' },
  { id: 'portfolio', label: '17. GitHub Portfolio', icon: GitBranch, category: 'ai' },
  { id: 'campus', label: '18. Team & Campus', icon: Users, category: 'core' },
  { id: 'workspace', label: '19. Notes & RAG', icon: BookOpen, category: 'ai' },
  { id: 'semester', label: '20. Semester Predictor', icon: GraduationCap, category: 'core' },
  { id: 'terminal', label: '21. AI Terminal', icon: Terminal, category: 'docs' },
  { id: 'blueprint', label: '22. Blueprint Specs', icon: FileText, category: 'docs' },
  { id: 'admin', label: '23. Admin Portal', icon: ShieldCheck, badge: 'RBAC', category: 'admin' },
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
