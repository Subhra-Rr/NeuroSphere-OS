import React, { useState } from 'react';
import {
  FolderTree,
  Sparkles,
  Code2,
  CheckCircle2,
  ShieldAlert,
  Terminal,
  Layers,
  Cpu,
  Zap,
  Play,
  Copy,
} from 'lucide-react';
import { ProjectArchitectureBlueprint } from '../../types';
import { safeFetchJson } from '../../utils/api';

export const ProjectBuilderView: React.FC = () => {
  const [projectPrompt, setProjectPrompt] = useState('Build an AI Autonomous Weather & Sensor Analytics Dashboard');
  const [isBuilding, setIsBuilding] = useState(false);
  const [blueprint, setBlueprint] = useState<ProjectArchitectureBlueprint>({
    projectTitle: 'AI Autonomous Weather & Sensor Analytics Dashboard',
    description: 'Real-time climate telemetry visualization engine powered by Gemini 3.6 Flash & WebSocket streaming.',
    architectureType: 'Full-Stack Vite + Express Microservices with Vector Search',
    folderTree: `├── src/
│   ├── components/
│   │   ├── TelemetryMap.tsx
│   │   ├── WeatherAnalyticsChart.tsx
│   │   └── AIPredictiveAlerts.tsx
│   ├── hooks/
│   │   └── useSensorStream.ts
│   └── types/
│       └── weather.ts
├── server/
│   ├── routes/
│   │   ├── telemetry.ts
│   │   └── gemini-ai.ts
│   └── server.ts
├── .env.example
└── package.json`,
    roadmap: [
      {
        stepNumber: 1,
        phaseName: 'Telemetry Data Pipeline & Schema',
        deliverables: ['Design WebSocket protocol for sensor payloads', 'Set up Express API routes'],
        recommendedTechStack: ['Express', 'TypeScript', 'Vite'],
        estimatedDays: 2,
      },
      {
        stepNumber: 2,
        phaseName: 'Recharts & Interactive Map Visualizer',
        deliverables: ['Build real-time temperature/pressure charts', 'Integrate Leaflet/Google Maps'],
        recommendedTechStack: ['Recharts', 'Tailwind CSS', 'Lucide React'],
        estimatedDays: 3,
      },
      {
        stepNumber: 3,
        phaseName: 'Gemini Anomaly Detection Engine',
        deliverables: ['Prompt engineering for extreme weather alerts', 'Streaming insight generation'],
        recommendedTechStack: ['@google/genai', 'Gemini 3.6 Flash'],
        estimatedDays: 2,
      },
      {
        stepNumber: 4,
        phaseName: 'Containerized Production Deployment',
        deliverables: ['Docker build configuration', 'Health check monitoring'],
        recommendedTechStack: ['Docker', 'Cloud Run'],
        estimatedDays: 1,
      },
    ],
    securityConsiderations: [
      'Server-side API proxy routing prevents API key leakage to browser client',
      'Rate-limiting middleware (max 60 req/min per IP) on all telemetry endpoints',
    ],
  });

  const handleGenerateBlueprint = async () => {
    if (!projectPrompt.trim()) return;
    setIsBuilding(true);

    try {
      const data = await safeFetchJson('/api/ai/project-builder/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: projectPrompt }),
      });

      if (data?.success && data?.data) {
        setBlueprint(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsBuilding(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-1">
            <FolderTree className="w-4 h-4" />
            <span>Autonomous AI Project Architect & Architecture Engine</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100">
            AI Project Builder & Code Mentor
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Describe any engineering project concept to auto-generate production folder trees, tech stacks, and step-by-step milestones.
          </p>
        </div>

        {/* Input prompt */}
        <div className="flex items-center gap-2 p-2 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs">
          <Code2 className="w-4 h-4 text-purple-400 ml-2" />
          <input
            type="text"
            value={projectPrompt}
            onChange={(e) => setProjectPrompt(e.target.value)}
            placeholder="e.g. Build an AI Weather Dashboard or High-Frequency Trading Engine..."
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none"
          />
          <button
            onClick={handleGenerateBlueprint}
            disabled={isBuilding}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold shadow-lg transition-all cursor-pointer disabled:opacity-50 shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
            {isBuilding ? 'Synthesizing Architecture...' : 'Generate Roadmap'}
          </button>
        </div>
      </div>

      {/* Blueprint Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-mono text-xs">
        {/* Left: Folder Structure & Security */}
        <div className="space-y-4">
          {/* Folder Tree */}
          <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-3">
            <div className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
              <FolderTree className="w-4 h-4" />
              <span>PROJECT DIRECTORY TREE</span>
            </div>
            <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-xs leading-relaxed overflow-x-auto">
              {blueprint.folderTree}
            </pre>
          </div>

          {/* Security & System Considerations */}
          <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-3">
            <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4" />
              <span>SECURITY & ARCHITECTURE INVARIANTS</span>
            </div>
            <ul className="space-y-2">
              {blueprint.securityConsiderations.map((sec, i) => (
                <li key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{sec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right 2 cols: Step-by-Step Roadmap Milestones */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 font-bold uppercase">
                  {blueprint.architectureType}
                </span>
                <h3 className="text-base font-bold font-sans text-slate-100 mt-1">
                  {blueprint.projectTitle}
                </h3>
              </div>
              <div className="text-cyan-400 text-xs font-bold">
                Total Est: {blueprint.roadmap.reduce((acc, r) => acc + r.estimatedDays, 0)} Days
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed font-sans">
              {blueprint.description}
            </p>

            {/* Milestones list */}
            <div className="space-y-3">
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Development Milestones & Deliverables
              </div>

              {blueprint.roadmap.map((phase) => (
                <div key={phase.stepNumber} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-300 font-bold font-sans text-sm">
                      Phase {phase.stepNumber}: {phase.phaseName}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-purple-300 text-[10px] font-bold">
                      {phase.estimatedDays} Days
                    </span>
                  </div>

                  <div className="text-slate-400 text-xs font-sans">
                    <strong>Deliverables:</strong>
                    <ul className="list-disc list-inside mt-1 space-y-0.5 text-slate-300">
                      {phase.deliverables.map((d, idx) => (
                        <li key={idx}>{d}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-1.5 pt-1">
                    <span className="text-slate-500 text-[10px]">Recommended Stack:</span>
                    {phase.recommendedTechStack.map((tech, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 text-[10px] font-bold border border-cyan-500/20">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
