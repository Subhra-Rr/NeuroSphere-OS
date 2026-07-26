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
} from 'lucide-react';
import { DigitalTwinState } from '../../types';
import { safeFetchJson } from '../../utils/api';

interface DigitalTwinViewProps {
  twinState: DigitalTwinState;
  onUpdateTwinState: (newState: DigitalTwinState) => void;
  onNavigateToTab: (tabId: string) => void;
}

export const DigitalTwinView: React.FC<DigitalTwinViewProps> = ({
  twinState,
  onUpdateTwinState,
  onNavigateToTab,
}) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [studyHours, setStudyHours] = useState(2.5);
  const [analysisNote, setAnalysisNote] = useState<string | null>(null);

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
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-purple-950/40 border border-slate-800 p-6 md:p-8">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Brain className="w-64 h-64 text-cyan-400" />
        </div>

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Autonomous Digital Twin Model Activated</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
                {twinState.studentName}&apos;s Cognitive Twin
              </h2>
              <p className="text-sm text-slate-400 font-mono mt-1">
                Level: <span className="text-slate-200">{twinState.academicLevel}</span> &bull; Major:{' '}
                <span className="text-cyan-400 font-semibold">{twinState.major}</span>
              </p>
            </div>

            {/* Live Recommendation Badge */}
            <div className="flex items-center gap-3 bg-slate-950/80 backdrop-blur-md p-3.5 rounded-xl border border-slate-800 max-w-md">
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

          {analysisNote && (
            <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono text-cyan-300 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                {analysisNote}
              </span>
              <button onClick={() => setAnalysisNote(null)} className="text-cyan-400 hover:underline">
                Dismiss
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Core Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Cognitive Fatigue */}
        <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Cognitive Fatigue</span>
            <Zap className={`w-4 h-4 ${twinState.cognitiveFatigue > 60 ? 'text-amber-400' : 'text-cyan-400'}`} />
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-100 font-mono">
              {twinState.cognitiveFatigue}%
            </span>
            <span className={`text-xs font-mono font-medium ${twinState.cognitiveFatigue > 60 ? 'text-amber-400' : 'text-emerald-400'}`}>
              {twinState.cognitiveFatigue > 60 ? 'REST ADVISED' : 'OPTIMAL'}
            </span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 mt-3 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                twinState.cognitiveFatigue > 60 ? 'bg-amber-500' : 'bg-gradient-to-r from-cyan-500 to-purple-500'
              }`}
              style={{ width: `${twinState.cognitiveFatigue}%` }}
            />
          </div>
        </div>

        {/* Metric 2: Learning Velocity */}
        <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Learning Velocity</span>
            <TrendingUp className="w-4 h-4 text-purple-400" />
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-100 font-mono">
              {twinState.learningVelocity}
            </span>
            <span className="text-xs text-purple-400 font-mono">nodes / week</span>
          </div>
          <div className="text-[11px] text-slate-400 font-mono mt-3 flex items-center justify-between">
            <span>Peak Potential</span>
            <span className="text-purple-300 font-bold">+18% vs avg</span>
          </div>
        </div>

        {/* Metric 3: Retention Index */}
        <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Retention Index</span>
            <Activity className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-100 font-mono">
              {twinState.retentionIndex}%
            </span>
            <span className="text-xs text-emerald-400 font-mono">Ebbinghaus</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 mt-3 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${twinState.retentionIndex}%` }}
            />
          </div>
        </div>

        {/* Metric 4: Knowledge Depth */}
        <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Knowledge Depth</span>
            <Award className="w-4 h-4 text-amber-400" />
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-100 font-mono">
              {twinState.knowledgeDepthScore}
            </span>
            <span className="text-xs text-amber-400 font-mono">/ 1000 pts</span>
          </div>
          <div className="text-[11px] text-slate-400 font-mono mt-3 flex items-center justify-between">
            <span>Overall Mastery</span>
            <span className="text-slate-200 font-bold">{twinState.overallMastery}%</span>
          </div>
        </div>
      </div>

      {/* Two-Column Deep Twin Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Mastery Radar & Weak vs Strong Concepts */}
        <div className="lg:col-span-2 space-y-6">
          {/* Readiness Indicators */}
          <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 space-y-5">
            <h3 className="text-sm font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              Skill Readiness & Competency Breakdown
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-300">Technical Interview Readiness</span>
                  <span className="text-cyan-400 font-bold">{twinState.interviewReadiness}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                    style={{ width: `${twinState.interviewReadiness}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-400">
                  Ready for Staff-level System Design & Algorithmic questions.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-300">Coding & Refactoring Proficiency</span>
                  <span className="text-purple-400 font-bold">{twinState.codingProficiency}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                    style={{ width: `${twinState.codingProficiency}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-400">
                  High proficiency in modern TypeScript, async design, and concurrency.
                </p>
              </div>
            </div>

            {/* Concept Distribution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {/* Weak Concepts */}
              <div className="p-4 rounded-xl bg-slate-950/60 border border-amber-500/20 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Vulnerable Concepts (Priority Focus)</span>
                </div>
                <div className="space-y-1.5">
                  {twinState.weakConcepts.map((concept, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs font-mono text-amber-300"
                    >
                      <span>{concept}</span>
                      <button
                        onClick={() => onNavigateToTab('graph')}
                        className="text-[10px] text-amber-400 hover:underline cursor-pointer"
                      >
                        Explore Graph
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strong Concepts */}
              <div className="p-4 rounded-xl bg-slate-950/60 border border-emerald-500/20 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Mastered Concepts (High Retention)</span>
                </div>
                <div className="space-y-1.5">
                  {twinState.strongConcepts.map((concept, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-300"
                    >
                      <span>{concept}</span>
                      <span className="text-[10px] text-emerald-400 font-bold">&gt;90%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Session Logger & Recalibration Controller */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 space-y-5">
            <h3 className="text-sm font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              Session AI Recalibrator
            </h3>

            <p className="text-xs text-slate-400 font-mono leading-relaxed">
              Log current study session parameters to dispatch Gemini AI for a fresh digital twin state estimation.
            </p>

            <div className="space-y-4 font-mono text-xs">
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Recent Study Session Duration:</span>
                  <span className="text-cyan-400 font-bold">{studyHours} hrs</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={studyHours}
                  onChange={(e) => setStudyHours(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={handleRunAiAnalysis}
                  disabled={isAnalyzing}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold text-xs shadow-lg transition-all cursor-pointer disabled:opacity-50"
                >
                  <Play className="w-3.5 h-3.5 fill-slate-950" />
                  {isAnalyzing ? 'Analyzing Session via Gemini...' : 'Recalculate Twin via Gemini'}
                </button>

                <button
                  onClick={handleResetFatigue}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-xs transition-all cursor-pointer border border-slate-700"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
                  Rest & Reset Fatigue
                </button>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-500 space-y-1">
              <div>Last Synced: <span className="text-slate-300">{twinState.lastActive}</span></div>
              <div>Model: <span className="text-cyan-400">Gemini 3.6 Flash</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
