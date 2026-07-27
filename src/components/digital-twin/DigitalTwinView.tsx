import React, { useState } from 'react';
import {
  Brain,
  Zap,
  Activity,
  Award,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Play,
  RotateCcw,
  Target,
  ShieldCheck,
  Calendar,
  Layers,
  HelpCircle,
  Dna,
  Bot,
  ArrowRight,
  Flame,
  Code2,
} from 'lucide-react';
import { DigitalTwinState } from '../../types';
import { safeFetchJson } from '../../utils/api';

interface DigitalTwinViewProps {
  twinState: DigitalTwinState;
  onUpdateTwinState: (newState: DigitalTwinState) => void;
  onNavigateToTab: (tabId: string) => void;
}

interface TimelineEvent {
  month: string;
  milestone: string;
  category: string;
  details: string;
  icon: any;
}

const TIMELINE_JOURNEY: TimelineEvent[] = [
  { month: 'January', milestone: 'Started React & TypeScript Architecture', category: 'Frontend', details: 'Mastered virtual DOM diffing, custom hooks, and state management.', icon: Code2 },
  { month: 'February', milestone: 'Completed 40% Core CS Curriculum', category: 'Academic', details: 'Passed Data Structures, Heap Invariants, and Graph Traversals with Distinction.', icon: Award },
  { month: 'March', milestone: 'Built Full-Stack Open Source Portfolio', category: 'Projects', details: 'Published LSM-Tree database engine & React visualizers to GitHub.', icon: Layers },
  { month: 'April', milestone: 'Learned Node.js, Express & gRPC', category: 'Backend', details: 'Architected async microservices with JWT security and rate limiting.', icon: Zap },
  { month: 'May', milestone: 'Started AI Systems & Transformer Models', category: 'AI', details: 'Studied Scaled Dot-Product Attention & PyTorch neural layers.', icon: Brain },
  { month: 'June', milestone: 'Won National AI Hackathon First Place', category: 'Achievement', details: 'Built autonomous AI OS agent for academic research synthesis.', icon: Flame },
  { month: 'July', milestone: 'Landed High-Impact Systems Internship', category: 'Career', details: 'Deploying distributed containerized systems and Gemini 2.5 agents.', icon: Target },
];

const DECISION_ENGINE_RECOMMENDATIONS = [
  {
    topic: 'Learn Docker & Containerization Next',
    reason: 'Kubernetes & cloud deployments require containerization. Your backend project currently lacks Dockerfiles, and recruiters look for Docker experience.',
    impactScore: 'High (+18% Placement Readiness)',
  },
  {
    topic: 'Revise LSM-Tree SSables Compaction',
    reason: 'You haven’t reviewed database compactions in 12 days. Ebbinghaus SRS calculates a 38% decay risk without review today.',
    impactScore: 'Critical (+25% Retention Stability)',
  },
  {
    topic: 'Practice 2 Graph Dynamic Programming Questions',
    reason: 'Your code analysis metrics show DP transitions are a weak concept. Practicing 2 problems will unlock Senior Architect rank.',
    impactScore: 'Medium (+12% Coding Mastery)',
  },
];

const LEARNING_GENOME = [
  { trait: 'Problem Solving', score: 92, color: 'from-cyan-500 to-blue-500' },
  { trait: 'Communication', score: 81, color: 'from-purple-500 to-indigo-500' },
  { trait: 'Leadership & Teamwork', score: 70, color: 'from-emerald-500 to-teal-500' },
  { trait: 'Consistency & Streak', score: 94, color: 'from-amber-500 to-orange-500' },
  { trait: 'Creativity & System Design', score: 88, color: 'from-rose-500 to-pink-500' },
];

const MENTOR_PERSONALITIES = [
  { name: 'Senior Systems Engineer', title: 'Focus on performance, memory profile & edge cases.', quote: 'Show me the code complexity before discussing theory!' },
  { name: 'Academic Professor', title: 'Focus on mathematical proofs & foundational invariants.', quote: 'Let’s analyze the formal proof of Raft safety invariants.' },
  { name: 'FAANG Interviewer', title: 'Focus on trade-offs, scalability & time complexity.', quote: 'How does your design scale when traffic surges 100x?' },
  { name: 'Research Guide', title: 'Focus on literature comparison & novel contributions.', quote: 'What is the exact research gap this paper solves?' },
];

export const DigitalTwinView: React.FC<DigitalTwinViewProps> = ({
  twinState,
  onUpdateTwinState,
  onNavigateToTab,
}) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [studyHours, setStudyHours] = useState(2.5);
  const [analysisNote, setAnalysisNote] = useState<string | null>(null);

  // Active Tab inside Twin View
  const [activeTwinSubTab, setActiveTwinSubTab] = useState<'metrics' | 'timeline' | 'decision' | 'genome' | 'mentors'>('metrics');
  const [timelineIndex, setTimelineIndex] = useState<number>(TIMELINE_JOURNEY.length - 1);
  const [selectedMentor, setSelectedMentor] = useState(MENTOR_PERSONALITIES[0]);

  const handleRunAiAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisNote(null);

    try {
      const data = await safeFetchJson('/api/ai/digital-twin/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: twinState.studentName,
          currentFatigue: twinState.cognitiveFatigue,
          studyHours,
          recentMistakes: twinState.weakConcepts,
          goal: 'Distributed AI Systems Engineer',
        }),
      });

      if (data?.success && data?.data) {
        onUpdateTwinState({
          ...twinState,
          cognitiveFatigue: data.data.cognitiveFatigue ?? twinState.cognitiveFatigue,
          learningVelocity: data.data.learningVelocity ?? twinState.learningVelocity,
          retentionIndex: data.data.retentionIndex ?? twinState.retentionIndex,
          knowledgeDepthScore: data.data.knowledgeDepthScore ?? twinState.knowledgeDepthScore,
          overallMastery: data.data.overallMastery ?? twinState.overallMastery,
          interviewReadiness: data.data.interviewReadiness ?? twinState.interviewReadiness,
          codingProficiency: data.data.codingProficiency ?? twinState.codingProficiency,
          weakConcepts: data.data.weakConcepts || twinState.weakConcepts,
          strongConcepts: data.data.strongConcepts || twinState.strongConcepts,
          recommendedFocus: data.data.recommendedFocus || twinState.recommendedFocus,
          lastActive: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        });
        setAnalysisNote('Gemini AI updated Cognitive Learning Twin with live session metrics!');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleResetFatigue = () => {
    onUpdateTwinState({
      ...twinState,
      cognitiveFatigue: 12,
      lastActive: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    setAnalysisNote('Cognitive fatigue recalibrated! Brain focus restored to peak 98% state.');
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-purple-950/40 border border-slate-800 p-6 md:p-8 shadow-xl">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Brain className="w-64 h-64 text-cyan-400" />
        </div>

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono mb-2">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Autonomous Digital Twin Model Activated</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
                {twinState.studentName}&apos;s Cognitive Twin
              </h2>
              <p className="text-xs text-slate-400 font-mono mt-1">
                Level: <span className="text-slate-200 font-semibold">{twinState.academicLevel}</span> &bull; Major:{' '}
                <span className="text-cyan-400 font-semibold">{twinState.major}</span>
              </p>
            </div>

            {/* Live Recommendation Badge */}
            <div className="flex items-center gap-3 bg-slate-950/80 backdrop-blur-md p-3.5 rounded-2xl border border-slate-800 max-w-md shadow-inner">
              <Target className="w-8 h-8 text-purple-400 shrink-0" />
              <div>
                <div className="text-xs text-purple-300 font-mono font-semibold uppercase tracking-wider">
                  AI Focus Directive
                </div>
                <div className="text-xs text-slate-300 font-medium line-clamp-2 mt-0.5">
                  {twinState.recommendedFocus}
                </div>
              </div>
            </div>
          </div>

          {/* Sub-Navigation Tabs inside Digital Twin */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/80">
            {[
              { id: 'metrics', label: '1. Cognitive Metrics', icon: Activity },
              { id: 'timeline', label: '2. Timeline Replay', icon: Calendar },
              { id: 'decision', label: '3. Decision Engine', icon: HelpCircle },
              { id: 'genome', label: '4. Learning Genome', icon: Dna },
              { id: 'mentors', label: '5. AI Mentors', icon: Bot },
            ].map((st) => {
              const Icon = st.icon;
              const isActive = activeTwinSubTab === st.id;
              return (
                <button
                  key={st.id}
                  onClick={() => setActiveTwinSubTab(st.id as any)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-md'
                      : 'bg-slate-950/60 text-slate-400 border border-slate-800 hover:text-slate-200'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400 animate-pulse' : 'text-slate-500'}`} />
                  <span>{st.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 1. Cognitive Metrics View */}
      {activeTwinSubTab === 'metrics' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Key Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>Cognitive Fatigue</span>
                <Activity className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl font-extrabold text-slate-100 font-mono">
                {twinState.cognitiveFatigue}%
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500 transition-all duration-500"
                  style={{ width: `${twinState.cognitiveFatigue}%` }}
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>Retention Index</span>
                <Brain className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-2xl font-extrabold text-cyan-400 font-mono">
                {twinState.retentionIndex}%
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-cyan-500 transition-all duration-500"
                  style={{ width: `${twinState.retentionIndex}%` }}
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>Knowledge Depth</span>
                <Award className="w-4 h-4 text-purple-400" />
              </div>
              <div className="text-2xl font-extrabold text-purple-300 font-mono">
                {twinState.knowledgeDepthScore} / 1000
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-purple-500 transition-all duration-500"
                  style={{ width: `${(twinState.knowledgeDepthScore / 1000) * 100}%` }}
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>Placement Readiness</span>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-extrabold text-emerald-400 font-mono">
                {twinState.interviewReadiness}%
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-500"
                  style={{ width: `${twinState.interviewReadiness}%` }}
                />
              </div>
            </div>
          </div>

          {/* Interactive AI Simulation Panel */}
          <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <Zap className="w-4 h-4" /> Live Cognitive Recalibration & Study Hours Simulation
            </h3>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex-1 w-full space-y-1">
                <label className="text-xs text-slate-300 font-medium">
                  Log Study Hours for Today ({studyHours} hours):
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={studyHours}
                  onChange={(e) => setStudyHours(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  onClick={handleRunAiAnalysis}
                  disabled={isAnalyzing}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold text-xs transition-all shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isAnalyzing ? 'Analyzing...' : 'Simulate Gemini Twin Update'}</span>
                </button>

                <button
                  onClick={handleResetFatigue}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Reset Fatigue</span>
                </button>
              </div>
            </div>

            {analysisNote && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{analysisNote}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. Timeline Replay View */}
      {activeTwinSubTab === 'timeline' && (
        <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-100 font-mono tracking-wider flex items-center gap-2">
                <Calendar className="w-4 h-4 text-cyan-400" /> Interactive Learning Journey Timeline Replay
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Drag or click through months to replay your complete learning milestones and project evolution.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/30">
              Scrubbing: {TIMELINE_JOURNEY[timelineIndex].month}
            </span>
          </div>

          {/* Timeline Scrubber Controls */}
          <div className="space-y-2">
            <input
              type="range"
              min={0}
              max={TIMELINE_JOURNEY.length - 1}
              value={timelineIndex}
              onChange={(e) => setTimelineIndex(parseInt(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              {TIMELINE_JOURNEY.map((t, idx) => (
                <span
                  key={t.month}
                  onClick={() => setTimelineIndex(idx)}
                  className={`cursor-pointer transition-colors ${idx === timelineIndex ? 'text-cyan-400 font-bold underline' : 'hover:text-slate-200'}`}
                >
                  {t.month}
                </span>
              ))}
            </div>
          </div>

          {/* Active Milestone Card */}
          {(() => {
            const active = TIMELINE_JOURNEY[timelineIndex];
            const Icon = active.icon;
            return (
              <div className="p-6 rounded-2xl bg-slate-950 border border-cyan-500/40 space-y-3 shadow-lg animate-fadeIn">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 font-semibold">
                        {active.category}
                      </span>
                      <h4 className="text-lg font-bold text-slate-100 mt-1">{active.milestone}</h4>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-slate-400 font-semibold">{active.month} Milestone</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">{active.details}</p>
              </div>
            );
          })()}
        </div>
      )}

      {/* 3. Decision Engine ("Explain WHY") View */}
      {activeTwinSubTab === 'decision' && (
        <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-5 animate-fadeIn">
          <div>
            <h3 className="text-sm font-bold text-slate-100 font-mono tracking-wider flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-purple-400" /> AI Decision Engine ("Explain WHY")
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              NeuroSphere transparently explains the functional rationale behind every study & skill recommendation.
            </p>
          </div>

          <div className="space-y-3">
            {DECISION_ENGINE_RECOMMENDATIONS.map((rec, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-cyan-300 flex items-center gap-2">
                    <Target className="w-4 h-4 text-purple-400" /> {rec.topic}
                  </span>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold">
                    {rec.impactScore}
                  </span>
                </div>
                <div className="text-xs text-slate-300 font-sans leading-relaxed pl-6 border-l-2 border-purple-500/50 my-1">
                  <span className="font-semibold text-purple-300">Why this recommendation: </span>
                  {rec.reason}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Learning Genome View */}
      {activeTwinSubTab === 'genome' && (
        <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-5 animate-fadeIn">
          <div>
            <h3 className="text-sm font-bold text-slate-100 font-mono tracking-wider flex items-center gap-2">
              <Dna className="w-4 h-4 text-emerald-400" /> Student Learning Genome (DNA Matrix)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Comprehensive holistic DNA index mapping technical mastery, soft skills, leadership, and consistency.
            </p>
          </div>

          <div className="space-y-4">
            {LEARNING_GENOME.map((gene) => (
              <div key={gene.trait} className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono text-slate-300 font-semibold">
                  <span>{gene.trait}</span>
                  <span className="text-emerald-400 font-bold">{gene.score}%</span>
                </div>
                <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${gene.color} transition-all duration-700`}
                    style={{ width: `${gene.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. AI Mentors View */}
      {activeTwinSubTab === 'mentors' && (
        <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-5 animate-fadeIn">
          <div>
            <h3 className="text-sm font-bold text-slate-100 font-mono tracking-wider flex items-center gap-2">
              <Bot className="w-4 h-4 text-cyan-400" /> AI Mentor Personalities
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Switch between specialized mentor personalities to tailor your feedback tone and technical guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {MENTOR_PERSONALITIES.map((mentor) => {
              const isSelected = selectedMentor.name === mentor.name;
              return (
                <div
                  key={mentor.name}
                  onClick={() => setSelectedMentor(mentor)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? 'bg-cyan-500/15 border-cyan-400 text-slate-100 shadow-[0_0_15px_rgba(6,182,212,0.2)]'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-200">{mentor.name}</span>
                    {isSelected && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold">
                        ACTIVE MENTOR
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400">{mentor.title}</p>
                  <p className="text-[11px] italic text-cyan-300 font-mono bg-slate-900/60 p-2 rounded-xl border border-slate-800">
                    "{mentor.quote}"
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
