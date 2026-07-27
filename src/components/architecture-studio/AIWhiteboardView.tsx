import React, { useState } from 'react';
import {
  Cpu,
  Layers,
  Sparkles,
  Code2,
  Database,
  Server,
  Plus,
  Play,
  CheckCircle2,
  Copy,
  ArrowRight,
  Maximize2,
  Workflow,
  PenTool,
} from 'lucide-react';
import { UserSession } from '../../types';
import { safeFetchJson } from '../../utils/api';

interface AIWhiteboardViewProps {
  userSession: UserSession;
}

interface CanvasNode {
  id: string;
  label: string;
  type: 'Frontend' | 'Backend' | 'Database' | 'AI Engine' | 'Cache';
  x: number;
  y: number;
}

export const AIWhiteboardView: React.FC<AIWhiteboardViewProps> = ({ userSession }) => {
  const [nodes, setNodes] = useState<CanvasNode[]>([
    { id: 'n1', label: 'React Client UI', type: 'Frontend', x: 50, y: 100 },
    { id: 'n2', label: 'Express API Server', type: 'Backend', x: 280, y: 100 },
    { id: 'n3', label: 'Gemini 2.5 Agent', type: 'AI Engine', x: 520, y: 50 },
    { id: 'n4', label: 'PostgreSQL DB', type: 'Database', x: 520, y: 160 },
  ]);

  const [selectedNode, setSelectedNode] = useState<CanvasNode | null>(null);
  const [generatedCode, setGeneratedCode] = useState<string>(
    `// AI Whiteboard Generated Express API & React Component
import express from 'express';
const app = express();

app.post('/api/ai/synthesize', async (req, res) => {
  const { prompt } = req.body;
  // Gemini 2.5 Inference Pipeline
  res.json({ success: true, user: '${userSession.name || 'User'}', status: 'OPERATIONAL' });
});`
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [newNodeName, setNewNodeName] = useState('');
  const [newNodeType, setNewNodeType] = useState<CanvasNode['type']>('Backend');

  // AI Flow Builder Drag-and-Drop steps
  const [flowSteps, setFlowSteps] = useState([
    { id: 's1', title: '1. Learn Raft Consensus', type: 'Learn', duration: '2 hrs', done: true },
    { id: 's2', title: '2. Practice Code Visualizer', type: 'Practice', duration: '1.5 hrs', done: true },
    { id: 's3', title: '3. Take Ebbinghaus Quiz', type: 'Quiz', duration: '20 mins', done: false },
    { id: 's4', title: '4. Build Distributed LSM Project', type: 'Project', duration: '4 hrs', done: false },
  ]);

  const handleAddNode = () => {
    if (!newNodeName.trim()) return;
    const newNode: CanvasNode = {
      id: `node-${Date.now()}`,
      label: newNodeName.trim(),
      type: newNodeType,
      x: 100 + Math.random() * 300,
      y: 80 + Math.random() * 120,
    };
    setNodes([...nodes, newNode]);
    setNewNodeName('');
  };

  const handleGenerateCode = async () => {
    setIsGenerating(true);
    try {
      const prompt = `Generate production TypeScript Express server routes and React code for this system architecture: ${nodes
        .map((n) => `${n.label} (${n.type})`)
        .join(', ')}`;
      const res = await safeFetchJson('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });

      if (res?.text) {
        setGeneratedCode(res.text);
      }
    } catch {
      // keep fallback
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-cyan-950/60 via-purple-950/40 to-slate-900 border border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-2">
            <Workflow className="w-3.5 h-3.5" />
            <span>AI WHITEBOARD & LEARNING FLOW BUILDER</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-100 font-sans">
            System Sketch & Visual Flow Studio
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Draw system architectures, connect backend services, and automatically synthesize production React components, database schemas, and AI learning flows.
          </p>
        </div>

        <button
          onClick={handleGenerateCode}
          disabled={isGenerating}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 via-purple-600 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-bold text-xs transition-all shadow-lg flex items-center gap-2 cursor-pointer shrink-0 disabled:opacity-50"
        >
          <Sparkles className="w-4 h-4" />
          <span>{isGenerating ? 'Synthesizing...' : 'Synthesize Code & Schema'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Canvas Workspace (Left) */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <PenTool className="w-4 h-4" /> System Architecture Canvas
            </h2>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={newNodeName}
                onChange={(e) => setNewNodeName(e.target.value)}
                placeholder="Component name..."
                className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-cyan-500"
              />
              <select
                value={newNodeType}
                onChange={(e) => setNewNodeType(e.target.value as any)}
                className="px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs font-mono cursor-pointer"
              >
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Database">Database</option>
                <option value="AI Engine">AI Engine</option>
                <option value="Cache">Cache</option>
              </select>
              <button
                onClick={handleAddNode}
                className="px-3 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40 hover:bg-cyan-500/30 cursor-pointer text-xs flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Node
              </button>
            </div>
          </div>

          {/* Canvas Box */}
          <div className="relative w-full h-[320px] bg-slate-950 rounded-2xl border border-slate-800/80 overflow-hidden bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] p-4">
            {/* Render Nodes */}
            <div className="relative w-full h-full">
              {nodes.map((n) => {
                const isSelected = selectedNode?.id === n.id;
                return (
                  <div
                    key={n.id}
                    onClick={() => setSelectedNode(n)}
                    style={{ left: `${n.x}px`, top: `${n.y}px` }}
                    className={`absolute p-3 rounded-2xl border cursor-pointer transition-all shadow-md flex items-center gap-2.5 ${
                      isSelected
                        ? 'bg-cyan-500/20 border-cyan-400 ring-2 ring-cyan-500/30 text-cyan-200'
                        : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <div
                      className={`p-2 rounded-xl text-xs ${
                        n.type === 'Frontend'
                          ? 'bg-cyan-500/20 text-cyan-400'
                          : n.type === 'Backend'
                          ? 'bg-purple-500/20 text-purple-400'
                          : n.type === 'Database'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-amber-500/20 text-amber-400'
                      }`}
                    >
                      {n.type === 'Database' ? (
                        <Database className="w-4 h-4" />
                      ) : n.type === 'Backend' ? (
                        <Server className="w-4 h-4" />
                      ) : (
                        <Cpu className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <span className="font-bold text-xs block">{n.label}</span>
                      <span className="text-[9px] font-mono opacity-70 uppercase block">{n.type}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI Flow Builder Drag-and-Drop Workflow */}
          <div className="pt-2 border-t border-slate-800 space-y-2">
            <h3 className="text-xs font-mono font-bold text-purple-400 uppercase tracking-widest flex items-center gap-2">
              <Workflow className="w-4 h-4" /> Interactive AI Learning Flow Sequence
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {flowSteps.map((s, idx) => (
                <div
                  key={s.id}
                  onClick={() => {
                    const updated = [...flowSteps];
                    updated[idx].done = !updated[idx].done;
                    setFlowSteps(updated);
                  }}
                  className={`p-3 rounded-xl border flex items-center justify-between gap-2 transition-all cursor-pointer ${
                    s.done
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : 'bg-slate-950 border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className={`w-4 h-4 ${s.done ? 'text-emerald-400' : 'text-slate-600'}`} />
                    <span className="font-semibold text-xs">{s.title}</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                    {s.duration}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Synthesized Output & Specs (Right) */}
        <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-3xl p-5 flex flex-col h-[560px]">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2">
              <Code2 className="w-4 h-4" /> Synthesized Code & Spec
            </h3>
            <button
              onClick={() => navigator.clipboard.writeText(generatedCode)}
              className="p-1.5 text-slate-400 hover:text-cyan-300 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer text-xs flex items-center gap-1 font-mono"
            >
              <Copy className="w-3.5 h-3.5" /> Copy
            </button>
          </div>

          <div className="flex-1 my-3 bg-slate-950 rounded-2xl border border-slate-800 p-4 font-mono text-[11px] text-cyan-300 overflow-y-auto leading-relaxed">
            <pre className="whitespace-pre-wrap">{generatedCode}</pre>
          </div>

          <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-200 flex items-center gap-2 font-mono">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>Connected with Gemini 2.5 &bull; Real-time AST code synthesis ready</span>
          </div>
        </div>
      </div>
    </div>
  );
};
