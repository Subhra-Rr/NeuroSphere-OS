import React, { useState } from 'react';
import {
  Briefcase,
  Sparkles,
  Award,
  CheckCircle2,
  AlertTriangle,
  Target,
  FileText,
  Rocket,
  Copy,
  Check,
} from 'lucide-react';
import { ResumeAnalysisResult } from '../../types';
import { safeFetchJson } from '../../utils/api';

export const CareerResumeView: React.FC = () => {
  const [targetRole, setTargetRole] = useState('Senior AI Systems Architect');
  const [resumeText, setResumeText] = useState(
    `FULL STACK SOFTWARE ENGINEER
Experience with React 19, TypeScript, Node.js, Express microservices, REST APIs, and Tailwind CSS.
Built scalable web applications, integrated Gemini AI SDK, optimized state management, and deployed server containers.`
  );
  const [isScanning, setIsScanning] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const [analysis, setAnalysis] = useState<ResumeAnalysisResult>({
    overallAtsScore: 84,
    strengthPoints: [
      'Strong full-stack foundation using React 19, TypeScript, and Node.js microservices',
      'Demonstrated server-side Gemini AI integration with zero client API key exposure',
      'Clean modular architecture adhering to modern UI/UX design standards',
    ],
    criticalGaps: [
      `Missing explicit metrics for ${targetRole} vector database query throughput`,
      'Lacks quantified performance achievements (e.g., reduced p99 latency by 40%)',
      'No explicit mention of distributed tracing tools (e.g., OpenTelemetry / Jaeger)',
    ],
    formattingRating: 'A (Clean single-column layout, ATS parser compliant)',
    keywordMatchPercentage: 81,
    recommendedProjects: [
      'Engineered an Autonomous Multi-Agent RAG Pipeline with Vector Search & Gemini 3.6',
      'Built a High-Throughput Distributed Event Streamer with Consensus Protocol',
      'Deployed an Edge-Optimized Real-Time WebRTC Voice AI Audio Streamer',
    ],
    improvedSummary: `Results-driven ${targetRole} specializing in modern TypeScript microservices, high-concurrency Node.js server architectures, and server-side Google Gemini AI model integrations. Proven track record of architecting low-latency web applications with 99.99% uptime.`,
  });

  const handleScanResume = async () => {
    setIsScanning(true);
    try {
      const data = await safeFetchJson('/api/ai/career/analyze-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText,
          targetRole,
        }),
      });

      if (data?.success && data?.data) {
        setAnalysis(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsScanning(false);
    }
  };

  const handleCopySummary = () => {
    navigator.clipboard.writeText(analysis.improvedSummary);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-purple-400 font-mono text-xs mb-1">
            <Briefcase className="w-4 h-4" />
            <span>Career Intelligence & Resume ATS Optimization</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100 font-sans">
            ATS Scanner & Skill Gap Matrix
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Benchmark resume against target industry roles using Gemini AI parsing.
          </p>
        </div>

        {/* Target Position Picker */}
        <div className="w-full md:w-auto flex items-center gap-2">
          <Target className="w-4 h-4 text-purple-400 shrink-0" />
          <select
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 font-mono focus:outline-none focus:border-purple-500 cursor-pointer"
          >
            <option value="Senior AI Systems Architect">Senior AI Systems Architect</option>
            <option value="Staff Backend Engineer">Staff Backend Engineer</option>
            <option value="Full Stack Tech Lead">Full Stack Tech Lead</option>
            <option value="Quantum Computing Developer">Quantum Computing Developer</option>
            <option value="Distributed Infrastructure Specialist">Distributed Infrastructure Specialist</option>
          </select>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Resume Input */}
        <div className="space-y-4">
          <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-slate-300">
              <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                <FileText className="w-4 h-4" />
                RESUME TEXT SCANNER
              </span>
              <span className="text-slate-500">{resumeText.length} chars</span>
            </div>

            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              rows={10}
              placeholder="Paste your current resume text here..."
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder-slate-600 font-mono focus:outline-none focus:border-cyan-500 leading-relaxed"
            />

            <button
              onClick={handleScanResume}
              disabled={isScanning}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-slate-950 font-bold text-xs shadow-lg transition-all cursor-pointer font-mono disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
              {isScanning ? 'Parsing Resume via Gemini...' : 'Analyze ATS Score via Gemini'}
            </button>
          </div>
        </div>

        {/* Right 2 Columns: ATS Breakdown & Skill Gap Matrix */}
        <div className="lg:col-span-2 space-y-6">
          {/* Score Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 text-center">
              <div className="text-xs font-mono text-slate-400">OVERALL ATS SCORE</div>
              <div className="text-3xl font-extrabold text-purple-400 font-mono mt-1">
                {analysis.overallAtsScore}%
              </div>
              <div className="text-[10px] text-slate-500 font-mono mt-1">Target Role Alignment</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 text-center">
              <div className="text-xs font-mono text-slate-400">KEYWORD MATCH</div>
              <div className="text-3xl font-extrabold text-cyan-400 font-mono mt-1">
                {analysis.keywordMatchPercentage}%
              </div>
              <div className="text-[10px] text-slate-500 font-mono mt-1">Industry Term Density</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 text-center">
              <div className="text-xs font-mono text-slate-400">FORMAT RATING</div>
              <div className="text-sm font-bold text-emerald-400 font-mono mt-3">
                {analysis.formattingRating}
              </div>
              <div className="text-[10px] text-slate-500 font-mono mt-1">Parsing Compatibility</div>
            </div>
          </div>

          {/* Strengths & Critical Gaps */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Strengths */}
            <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-emerald-500/20 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Strength Points</span>
              </div>
              <ul className="space-y-2 text-xs font-mono text-slate-300">
                {analysis.strengthPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">&bull;</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Critical Gaps */}
            <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-amber-500/20 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold">
                <AlertTriangle className="w-4 h-4" />
                <span>Critical Missing Skill Gaps</span>
              </div>
              <ul className="space-y-2 text-xs font-mono text-slate-300">
                {analysis.criticalGaps.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">&bull;</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* AI Recommended Portfolio Projects */}
          <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-3">
            <h3 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Rocket className="w-4 h-4 text-cyan-400" />
              Recommended High-Impact Portfolio Projects
            </h3>
            <div className="space-y-2 font-mono text-xs">
              {analysis.recommendedProjects.map((proj, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 flex items-center gap-3"
                >
                  <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 text-[10px] font-bold">
                    PROJ 0{idx + 1}
                  </span>
                  <span>{proj}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Gemini Re-Written Professional Summary */}
          <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-purple-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-mono font-bold text-purple-300 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                Gemini AI Rewritten Summary
              </h3>
              <button
                onClick={handleCopySummary}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-mono cursor-pointer transition-colors"
              >
                {copiedSummary ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSummary ? 'Copied!' : 'Copy Summary'}</span>
              </button>
            </div>
            <p className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 leading-relaxed">
              {analysis.improvedSummary}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
