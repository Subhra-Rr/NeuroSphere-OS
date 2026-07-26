import React, { useState } from 'react';
import {
  GitBranch,
  Folder,
  Star,
  GitPullRequest,
  CheckCircle2,
  Sparkles,
  Download,
  Share2,
  BarChart3,
  Flame,
  Award,
} from 'lucide-react';
import { GitHubRepository, GeneratedPortfolio } from '../../types';

interface OpenSourcePortfolioViewProps {
  studentName?: string;
}

export const OpenSourcePortfolioView: React.FC<OpenSourcePortfolioViewProps> = ({
  studentName = 'Alex Rivera',
}) => {
  const [activeTab, setActiveTab] = useState<'tracker' | 'portfolio' | 'analytics'>('tracker');

  const [repos] = useState<GitHubRepository[]>([
    {
      id: 'repo-1',
      name: 'neurosphere-os',
      description: 'Autonomous AI Academic Intelligence System & Digital Twin Engine',
      starsCount: 124,
      forksCount: 38,
      pullRequestsOpen: 3,
      openIssues: 2,
      primaryLanguage: 'TypeScript',
      lastCommitHash: '7f9a20d',
      lastCommitMessage: 'feat: add Ebbinghaus Spaced Repetition SRS scheduler & JWT auth',
    },
    {
      id: 'repo-2',
      name: 'raft-consensus-go',
      description: 'Production-grade Raft Leader Election & Log Replication Kernel in Go',
      starsCount: 89,
      forksCount: 14,
      pullRequestsOpen: 1,
      openIssues: 0,
      primaryLanguage: 'Go',
      lastCommitHash: '3c8e11a',
      lastCommitMessage: 'fix: split vote resolution via randomized heartbeat timers',
    },
  ]);

  const portfolio: GeneratedPortfolio = {
    title: `${studentName} - AI & Distributed Systems Architect`,
    studentName: studentName,
    headline: 'Senior CS Undergraduate & Open Source Contributor',
    summary: 'Specializing in distributed consensus algorithms, Gemini AI LLM integrations, and reactive full-stack web architectures.',
    featuredProjects: [
      'NeuroSphere OS: Autonomous AI Digital Learning Twin',
      'Raft Consensus Kernel in Go',
      'LSM-Tree Storage Engine with SkipList Memtable',
    ],
    skillTags: ['TypeScript', 'Go', 'Gemini 3.6 Flash', 'React', 'Docker', 'Distributed Systems'],
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-1">
            <GitBranch className="w-4 h-4" />
            <span>Open Source Tracker, Portfolio & Analytics Hub</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100 font-sans">
            GitHub Open Source, One-Click Portfolio & Analytics
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Monitor open-source PR contributions, auto-generate portfolio resumes, and review weekly study metrics.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center p-1 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs">
          <button
            onClick={() => setActiveTab('tracker')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'tracker' ? 'bg-slate-800 text-cyan-300 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            GitHub Tracker
          </button>
          <button
            onClick={() => setActiveTab('portfolio')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'portfolio' ? 'bg-purple-600 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Portfolio Generator
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'analytics' ? 'bg-slate-800 text-cyan-300 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Learning Analytics
          </button>
        </div>
      </div>

      {activeTab === 'tracker' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Connected GitHub Open Source Repositories
          </div>

          <div className="space-y-3">
            {repos.map((repo) => (
              <div
                key={repo.id}
                className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 font-bold border border-cyan-500/20 text-[10px]">
                      {repo.primaryLanguage}
                    </span>
                    <span className="text-base font-bold font-sans text-slate-100">
                      {repo.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-slate-400 text-xs">
                    <span className="flex items-center gap-1 text-amber-400 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      {repo.starsCount}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitPullRequest className="w-3.5 h-3.5 text-purple-400" />
                      {repo.pullRequestsOpen} PRs
                    </span>
                  </div>
                </div>

                <p className="text-slate-300 text-xs font-sans leading-relaxed">{repo.description}</p>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                  <span>Latest Commit: [{repo.lastCommitHash}] {repo.lastCommitMessage}</span>
                  <span className="text-emerald-400 font-bold">Synced</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'portfolio' && (
        <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 font-bold uppercase">
                ONE-CLICK PORTFOLIO PREVIEW
              </span>
              <h3 className="text-lg font-bold font-sans text-slate-100 mt-1">
                {portfolio.title}
              </h3>
            </div>

            <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs shadow-lg cursor-pointer">
              <Download className="w-3.5 h-3.5" />
              Export Portfolio PDF
            </button>
          </div>

          <p className="text-slate-300 text-xs font-sans leading-relaxed">
            {portfolio.summary}
          </p>

          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-400 uppercase">Featured Showcased Projects:</div>
            <ul className="space-y-1 text-slate-200">
              {portfolio.featuredProjects.map((p, idx) => (
                <li key={idx} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">&bull; {p}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-4 font-mono text-xs">
          <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Weekly Learning Productivity & Revision Trends
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center">
              <div className="text-[10px] text-slate-500">STUDY HOURS</div>
              <div className="text-lg font-bold text-cyan-400 mt-1">28.5 hrs</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center">
              <div className="text-[10px] text-slate-500">CODING COMMITS</div>
              <div className="text-lg font-bold text-purple-400 mt-1">42 commits</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center">
              <div className="text-[10px] text-slate-500">REVISION STREAK</div>
              <div className="text-lg font-bold text-amber-400 mt-1">14 days</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center">
              <div className="text-[10px] text-slate-500">ASSIGNMENTS COMPLETED</div>
              <div className="text-lg font-bold text-emerald-400 mt-1">100%</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
