import React, { useState } from 'react';
import {
  Briefcase,
  Award,
  Zap,
  Target,
  CheckCircle2,
  TrendingUp,
  Sparkles,
  Flame,
  ShieldAlert,
  ChevronRight,
  Star,
} from 'lucide-react';
import { PlacementStage, SkillRadarMetric, AchievementBadge, GamificationState } from '../../types';

export const PlacementRadarView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'placement' | 'skills' | 'gamification'>('placement');

  const [stages, setStages] = useState<PlacementStage[]>([
    {
      id: 'p-1',
      companyName: 'Google AI / DeepMind',
      role: 'Associate AI Systems Engineer',
      stage: 'System Design',
      date: 'Scheduled for Friday',
      atsMatchScore: 94,
      notes: 'Focus on distributed KV storage & streaming inference backplane.',
    },
    {
      id: 'p-2',
      companyName: 'Anthropic',
      role: 'Infrastructure & Performance Engineer',
      stage: 'Technical Round',
      date: 'Completed Yesterday',
      atsMatchScore: 91,
      notes: 'Cleared multi-thread concurrency & memory allocation coding round.',
    },
    {
      id: 'p-3',
      companyName: 'Stripe',
      role: 'Full Stack Infrastructure Engineer',
      stage: 'Offer Extended',
      date: 'Received 2 Days Ago',
      atsMatchScore: 89,
      notes: 'Offer package extended ($185k base + equity). Reviewing details.',
    },
    {
      id: 'p-4',
      companyName: 'OpenAI',
      role: 'Research Software Engineer',
      stage: 'Online Assessment',
      date: 'In Progress',
      atsMatchScore: 96,
      notes: 'Completing 120m algorithmic & matrix optimization challenge.',
    },
  ]);

  const [skills, setSkills] = useState<SkillRadarMetric[]>([
    { subject: 'Distributed Systems & Consensus', currentProficiency: 92, targetIndustryBenchmark: 85 },
    { subject: 'System Design & Scalability', currentProficiency: 88, targetIndustryBenchmark: 80 },
    { subject: 'TypeScript / React / Node.js', currentProficiency: 95, targetIndustryBenchmark: 90 },
    { subject: 'Gemini AI API & LLM Architectures', currentProficiency: 90, targetIndustryBenchmark: 75 },
    { subject: 'Algorithms & Data Structures', currentProficiency: 86, targetIndustryBenchmark: 88 },
    { subject: 'Database Kernels & LSM-Trees', currentProficiency: 82, targetIndustryBenchmark: 75 },
    { subject: 'Memory Profiling & C++ Optimization', currentProficiency: 74, targetIndustryBenchmark: 80 },
    { subject: 'Security, JWT & Rate Limiting', currentProficiency: 89, targetIndustryBenchmark: 82 },
  ]);

  const [gamification, setGamification] = useState<GamificationState>({
    xpPoints: 3450,
    level: 7,
    levelTitle: 'Senior AI Systems Architect',
    currentStreak: 14,
    badges: [
      {
        id: 'b-1',
        title: 'Master of Consensus',
        description: 'Successfully resolved 10 distributed raft partition questions.',
        category: 'Mastery',
        iconName: 'Shield',
        unlocked: true,
        unlockedAt: '3 Days Ago',
        xpReward: 500,
      },
      {
        id: 'b-2',
        title: 'Ebbinghaus Veteran',
        description: 'Maintained a 14-day consecutive spaced repetition review streak.',
        category: 'Consistency',
        iconName: 'Flame',
        unlocked: true,
        unlockedAt: 'Yesterday',
        xpReward: 350,
      },
      {
        id: 'b-3',
        title: 'System Design Prodigy',
        description: 'Achieved 90%+ score in Staff Interview Coach evaluation.',
        category: 'System Architect',
        iconName: 'Award',
        unlocked: true,
        unlockedAt: '1 Week Ago',
        xpReward: 750,
      },
      {
        id: 'b-4',
        title: 'Code Refactoring Ninja',
        description: 'Analyzed & refactored 25 code snippets with O(1) space optimizations.',
        category: 'Code Ninja',
        iconName: 'Zap',
        unlocked: false,
        xpReward: 600,
      },
    ],
  });

  return (
    <div className="space-y-6 font-sans">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-1">
            <Briefcase className="w-4 h-4" />
            <span>Placement Pipeline & Skill Radar Matrix</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100 font-sans">
            Career Pipeline, Competency Radar & Gamification
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Track interview pipeline stages, compare technical benchmarks, and earn XP badges.
          </p>
        </div>

        {/* Gamification Level Badge */}
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-amber-500/20 to-purple-500/20 border border-amber-500/30 text-amber-400 font-bold">
            LVL {gamification.level}
          </div>
          <div>
            <div className="text-slate-200 font-bold font-sans text-xs">{gamification.levelTitle}</div>
            <div className="text-cyan-400 font-bold text-[11px]">{gamification.xpPoints} XP &bull; {gamification.currentStreak}d Streak</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center p-1 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs w-fit">
        <button
          onClick={() => setActiveTab('placement')}
          className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
            activeTab === 'placement' ? 'bg-slate-800 text-cyan-300 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Placement Pipeline ({stages.length})
        </button>
        <button
          onClick={() => setActiveTab('skills')}
          className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
            activeTab === 'skills' ? 'bg-slate-800 text-cyan-300 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Skill Radar (8 Competencies)
        </button>
        <button
          onClick={() => setActiveTab('gamification')}
          className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
            activeTab === 'gamification' ? 'bg-amber-500/20 border border-amber-500/30 text-amber-300 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Gamification & Achievements
        </button>
      </div>

      {/* Placement Tab */}
      {activeTab === 'placement' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Active Corporate Recruitment Pipeline
          </div>

          <div className="space-y-3">
            {stages.map((stage) => (
              <div
                key={stage.id}
                className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 font-bold border border-cyan-500/20 text-[10px]">
                      {stage.stage}
                    </span>
                    <span className="text-slate-500 text-[10px]">&bull; {stage.date}</span>
                  </div>
                  <h3 className="text-base font-bold font-sans text-slate-100 mt-1">
                    {stage.companyName} &ndash; <span className="text-cyan-400">{stage.role}</span>
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{stage.notes}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center">
                    <div className="text-[10px] text-slate-500">ATS MATCH SCORE</div>
                    <div className="text-sm font-bold text-emerald-400">{stage.atsMatchScore}%</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills Radar Tab */}
      {activeTab === 'skills' && (
        <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-4 font-mono text-xs">
          <div className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
            <span>Core Competency Proficiency vs Industry Benchmarks</span>
            <span className="text-cyan-400">8 Technical Domains</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skills.map((skill, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-200 font-sans text-sm">{skill.subject}</span>
                  <span className="text-cyan-400 font-bold">{skill.currentProficiency}%</span>
                </div>

                {/* Progress Bar */}
                <div className="h-2 rounded-full bg-slate-900 overflow-hidden relative">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all duration-500"
                    style={{ width: `${skill.currentProficiency}%` }}
                  />
                  {/* Industry Target Marker */}
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-amber-400 z-10"
                    style={{ left: `${skill.targetIndustryBenchmark}%` }}
                    title={`Industry Target: ${skill.targetIndustryBenchmark}%`}
                  />
                </div>

                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>Current: {skill.currentProficiency}%</span>
                  <span className="text-amber-400">Target Benchmark: {skill.targetIndustryBenchmark}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Gamification Tab */}
      {activeTab === 'gamification' && (
        <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-6 font-mono text-xs">
          {/* Level Progress */}
          <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-300 text-sm font-sans flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                Level {gamification.level} &ndash; {gamification.levelTitle}
              </span>
              <span className="text-amber-400 font-bold">{gamification.xpPoints} / 5000 XP to Level 8</span>
            </div>
            <div className="h-3 rounded-full bg-slate-900 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 rounded-full transition-all duration-500"
                style={{ width: `${(gamification.xpPoints / 5000) * 100}%` }}
              />
            </div>
          </div>

          {/* Badges Grid */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Unlocked & Upcoming Achievement Badges
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {gamification.badges.map((badge) => (
                <div
                  key={badge.id}
                  className={`p-4 rounded-xl border transition-all flex items-start gap-3 ${
                    badge.unlocked
                      ? 'bg-slate-950 border-amber-500/30 text-slate-200'
                      : 'bg-slate-950/40 border-slate-800 text-slate-600'
                  }`}
                >
                  <div
                    className={`p-3 rounded-xl shrink-0 ${
                      badge.unlocked
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                        : 'bg-slate-900 text-slate-700'
                    }`}
                  >
                    <Award className="w-5 h-5" />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm font-sans">{badge.title}</span>
                      {badge.unlocked && (
                        <span className="text-[10px] text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-500/10">
                          Unlocked
                        </span>
                      )}
                    </div>
                    <p className="text-slate-400 text-xs leading-relaxed">{badge.description}</p>
                    <div className="text-amber-400 font-bold text-[10px]">+ {badge.xpReward} XP</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
