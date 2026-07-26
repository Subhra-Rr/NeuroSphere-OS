import React, { useState } from 'react';
import {
  Cpu,
  Layers,
  Database,
  Server,
  Zap,
  Globe,
  Radio,
  Play,
  Sparkles,
  AlertTriangle,
  CheckCircle,
  Plus,
  Trash2,
  DollarSign,
  Activity,
  Maximize2,
  RefreshCw,
  Info,
} from 'lucide-react';
import {
  SystemComponentNode,
  SystemComponentEdge,
  SystemNodeType,
  SystemArchitectureAnalysis,
} from '../../types';
import { safeFetchJson } from '../../utils/api';

const DEFAULT_NODES: SystemComponentNode[] = [
  {
    id: 'node-fe',
    name: 'Vite / React SPA Client',
    type: 'frontend',
    x: 40,
    y: 120,
    status: 'optimal',
    latencyMs: 18,
    throughputRps: 5000,
    monthlyCostUsd: 25,
    specs: 'Cloud Run Container (1 vCPU, 2GB RAM)',
  },
  {
    id: 'node-lb',
    name: 'NGINX Ingress Gateway',
    type: 'gateway',
    x: 280,
    y: 120,
    status: 'optimal',
    latencyMs: 5,
    throughputRps: 15000,
    monthlyCostUsd: 40,
    specs: 'Reverse Proxy & TLS Termination',
  },
  {
    id: 'node-api',
    name: 'Express Node.js Server',
    type: 'backend',
    x: 520,
    y: 120,
    status: 'warning',
    latencyMs: 85,
    throughputRps: 2200,
    monthlyCostUsd: 120,
    specs: 'Cluster Mode (4 Workers, ESBuild Bundle)',
  },
  {
    id: 'node-redis',
    name: 'Redis L2 Memory Cache',
    type: 'cache',
    x: 520,
    y: 280,
    status: 'optimal',
    latencyMs: 2,
    throughputRps: 25000,
    monthlyCostUsd: 65,
    specs: 'In-Memory Sub-millisecond Store',
  },
  {
    id: 'node-db',
    name: 'Cloud SQL PostgreSQL',
    type: 'database',
    x: 760,
    y: 120,
    status: 'optimal',
    latencyMs: 14,
    throughputRps: 1800,
    monthlyCostUsd: 210,
    specs: 'db-custom-4-16384 (High Availability)',
  },
  {
    id: 'node-ai',
    name: 'Gemini 2.5 Inference Engine',
    type: 'ai',
    x: 760,
    y: 280,
    status: 'optimal',
    latencyMs: 320,
    throughputRps: 800,
    monthlyCostUsd: 150,
    specs: 'Server-side Token Streaming Proxy',
  },
];

const DEFAULT_EDGES: SystemComponentEdge[] = [
  { id: 'e1', sourceId: 'node-fe', targetId: 'node-lb', protocol: 'HTTPS', bandwidthMbps: 1000 },
  { id: 'e2', sourceId: 'node-lb', targetId: 'node-api', protocol: 'HTTPS', bandwidthMbps: 1000 },
  { id: 'e3', sourceId: 'node-api', targetId: 'node-redis', protocol: 'Redis', bandwidthMbps: 5000 },
  { id: 'e4', sourceId: 'node-api', targetId: 'node-db', protocol: 'SQL', bandwidthMbps: 2000 },
  { id: 'e5', sourceId: 'node-api', targetId: 'node-ai', protocol: 'HTTPS', bandwidthMbps: 1000 },
];

export const ArchitectureStudioView: React.FC = () => {
  const [nodes, setNodes] = useState<SystemComponentNode[]>(DEFAULT_NODES);
  const [edges, setEdges] = useState<SystemComponentEdge[]>(DEFAULT_EDGES);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('node-api');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const [analysis, setAnalysis] = useState<SystemArchitectureAnalysis>({
    overallHealthScore: 89,
    totalMonthlyCostUsd: 610,
    estimatedMaxRps: 1800,
    avgLatencyMs: 44,
    singlePointsOfFailure: ['Cloud SQL PostgreSQL Primary DB (Needs Read Replicas)'],
    bottlenecks: ['Express Node.js Server high CPU load on unindexed RAG queries'],
    aiRecommendations: [
      'Provision a PostgreSQL Read Replica to double database query throughput.',
      'Implement response caching at NGINX Gateway level for static assets.',
      'Enable connection pooling (PgBouncer) for Express server.',
    ],
  });

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  const getTypeIcon = (type: SystemNodeType) => {
    switch (type) {
      case 'frontend':
        return <Globe className="w-4 h-4 text-cyan-400" />;
      case 'gateway':
        return <Radio className="w-4 h-4 text-emerald-400" />;
      case 'backend':
        return <Server className="w-4 h-4 text-indigo-400" />;
      case 'database':
        return <Database className="w-4 h-4 text-purple-400" />;
      case 'cache':
        return <Zap className="w-4 h-4 text-amber-400" />;
      case 'ai':
        return <Cpu className="w-4 h-4 text-rose-400" />;
      case 'queue':
        return <Layers className="w-4 h-4 text-blue-400" />;
      default:
        return <Server className="w-4 h-4 text-slate-400" />;
    }
  };

  const getTypeBadgeBg = (type: SystemNodeType) => {
    switch (type) {
      case 'frontend':
        return 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400';
      case 'gateway':
        return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400';
      case 'backend':
        return 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400';
      case 'database':
        return 'bg-purple-500/10 border-purple-500/30 text-purple-400';
      case 'cache':
        return 'bg-amber-500/10 border-amber-500/30 text-amber-400';
      case 'ai':
        return 'bg-rose-500/10 border-rose-500/30 text-rose-400';
      default:
        return 'bg-slate-800 border-slate-700 text-slate-300';
    }
  };

  const handleRunAiAudit = async () => {
    setIsAnalyzing(true);
    try {
      const data = await safeFetchJson('/api/ai/architecture/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (data?.success && data?.data) {
        setAnalysis(data.data);
      } else {
        // Recalculate dynamically on client
        const totalCost = nodes.reduce((acc, n) => acc + n.monthlyCostUsd, 0);
        const avgLat = Math.round(nodes.reduce((acc, n) => acc + n.latencyMs, 0) / nodes.length);
        const minRps = Math.min(...nodes.map((n) => n.throughputRps));

        setAnalysis({
          overallHealthScore: Math.round(95 - nodes.filter((n) => n.status !== 'optimal').length * 8),
          totalMonthlyCostUsd: totalCost,
          estimatedMaxRps: minRps,
          avgLatencyMs: avgLat,
          singlePointsOfFailure: [
            `${nodes.find((n) => n.type === 'database')?.name || 'Database'} single instance`,
          ],
          bottlenecks: [`${nodes.find((n) => n.status === 'warning')?.name || 'Express API'} latency spike`],
          aiRecommendations: [
            'Deploy Redis cluster mode for zero downtime caching.',
            'Scale API worker replicas dynamically based on CPU thresholds.',
            'Enforce rate limiting on AI inference proxy routes.',
          ],
        });
      }
    } catch {
      // fallback
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAddNode = (type: SystemNodeType) => {
    const newNode: SystemComponentNode = {
      id: `node-${Date.now().toString().slice(-4)}`,
      name: `New ${type.toUpperCase()} Node`,
      type,
      x: 300 + Math.random() * 200,
      y: 150 + Math.random() * 100,
      status: 'optimal',
      latencyMs: 15,
      throughputRps: 3000,
      monthlyCostUsd: 50,
      specs: 'Dynamic Allocated Container',
    };
    setNodes((prev) => [...prev, newNode]);
    setSelectedNodeId(newNode.id);
  };

  const handleDeleteNode = (id: string) => {
    setNodes((prev) => prev.filter((n) => n.id !== id));
    setEdges((prev) => prev.filter((e) => e.sourceId !== id && e.targetId !== id));
    if (selectedNodeId === id) setSelectedNodeId(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 z-10 relative">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-semibold">
                NEURAL ARCHITECT STUDIO
              </span>
              <span className="text-xs font-mono text-slate-400">• Live Topology Sandbox</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-100 mt-1">AI System Architecture Builder</h1>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl">
              Design, model, and stress-test distributed system topologies. Analyze throughput, SPOFs, cost metrics, and receive instant AI structural recommendations.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleRunAiAudit}
              disabled={isAnalyzing}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/20 transition-all"
            >
              {isAnalyzing ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              <span>{isAnalyzing ? 'AUDITING ARCHITECTURE...' : 'RUN AI SYSTEM AUDIT'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Topology Canvas & Inspector Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visual Topology Canvas */}
        <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between min-h-[500px] relative overflow-hidden">
          {/* Canvas Toolbar */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4 font-mono text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              <span className="font-semibold text-slate-200">INTERACTIVE TOPOLOGY CANVAS</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-400">
                {nodes.length} Nodes • {edges.length} Connections
              </span>
            </div>

            {/* Quick Add Node Dropdown / Buttons */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => handleAddNode('frontend')}
                className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded text-[11px] flex items-center gap-1"
              >
                <Plus className="w-3 h-3" /> SPA
              </button>
              <button
                type="button"
                onClick={() => handleAddNode('backend')}
                className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-indigo-300 rounded text-[11px] flex items-center gap-1"
              >
                <Plus className="w-3 h-3" /> API
              </button>
              <button
                type="button"
                onClick={() => handleAddNode('cache')}
                className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded text-[11px] flex items-center gap-1"
              >
                <Plus className="w-3 h-3" /> Cache
              </button>
              <button
                type="button"
                onClick={() => handleAddNode('database')}
                className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-purple-300 rounded text-[11px] flex items-center gap-1"
              >
                <Plus className="w-3 h-3" /> DB
              </button>
            </div>
          </div>

          {/* Interactive Nodes Display Grid */}
          <div className="relative flex-1 bg-slate-950/80 rounded-xl border border-slate-800/80 p-6 min-h-[380px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 overflow-y-auto">
            {nodes.map((node) => {
              const isSelected = selectedNodeId === node.id;
              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer relative flex flex-col justify-between ${
                    isSelected
                      ? 'bg-slate-900 border-cyan-400 shadow-lg shadow-cyan-500/10'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono border flex items-center gap-1 ${getTypeBadgeBg(node.type)}`}>
                        {getTypeIcon(node.type)}
                        {node.type.toUpperCase()}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          node.status === 'optimal'
                            ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                            : node.status === 'warning'
                            ? 'bg-amber-400 shadow-[0_0_8px_#fbbf24]'
                            : 'bg-rose-400 shadow-[0_0_8px_#f43f5e]'
                        }`}
                      />
                    </div>

                    <h3 className="font-semibold text-slate-200 text-sm">{node.name}</h3>
                    <p className="text-[11px] text-slate-400 font-mono mt-1 line-clamp-1">{node.specs}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/80 grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-400">
                    <div>
                      <span className="text-slate-500 block">Latency</span>
                      <strong className="text-slate-200">{node.latencyMs} ms</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Cost/mo</span>
                      <strong className="text-emerald-400">${node.monthlyCostUsd}</strong>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Live System Metrics Bar */}
          <div className="mt-4 pt-4 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
            <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-400 block text-[11px]">System Health</span>
              <div className="flex items-center gap-1.5 mt-1">
                <Activity className="w-4 h-4 text-emerald-400" />
                <span className="text-lg font-bold text-slate-100">{analysis.overallHealthScore}/100</span>
              </div>
            </div>

            <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-400 block text-[11px]">Est. Monthly Cost</span>
              <div className="flex items-center gap-1.5 mt-1">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                <span className="text-lg font-bold text-emerald-400">${analysis.totalMonthlyCostUsd}</span>
              </div>
            </div>

            <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-400 block text-[11px]">Max Throughput</span>
              <div className="flex items-center gap-1.5 mt-1">
                <Zap className="w-4 h-4 text-amber-400" />
                <span className="text-lg font-bold text-slate-100">{analysis.estimatedMaxRps} RPS</span>
              </div>
            </div>

            <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-400 block text-[11px]">Avg Latency</span>
              <div className="flex items-center gap-1.5 mt-1">
                <Radio className="w-4 h-4 text-cyan-400" />
                <span className="text-lg font-bold text-cyan-300">{analysis.avgLatencyMs} ms</span>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Component Inspector & AI Audit Panel */}
        <div className="space-y-6">
          {/* Node Inspector */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-cyan-400" />
                <h2 className="font-bold text-slate-200 text-sm">COMPONENT INSPECTOR</h2>
              </div>
              {selectedNode && (
                <button
                  type="button"
                  onClick={() => handleDeleteNode(selectedNode.id)}
                  className="p-1.5 text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                  title="Remove Component"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            {selectedNode ? (
              <div className="space-y-4 text-xs font-mono">
                <div>
                  <label className="text-slate-400 block mb-1">Component Title</label>
                  <input
                    type="text"
                    value={selectedNode.name}
                    onChange={(e) => {
                      const val = e.target.value;
                      setNodes((prev) => prev.map((n) => (n.id === selectedNode.id ? { ...n, name: val } : n)));
                    }}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-400 block mb-1">Avg Latency (ms)</label>
                    <input
                      type="number"
                      value={selectedNode.latencyMs}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setNodes((prev) => prev.map((n) => (n.id === selectedNode.id ? { ...n, latencyMs: val } : n)));
                      }}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="text-slate-400 block mb-1">Monthly Cost ($)</label>
                    <input
                      type="number"
                      value={selectedNode.monthlyCostUsd}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setNodes((prev) => prev.map((n) => (n.id === selectedNode.id ? { ...n, monthlyCostUsd: val } : n)));
                      }}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Infrastructure Specs</label>
                  <input
                    type="text"
                    value={selectedNode.specs}
                    onChange={(e) => {
                      const val = e.target.value;
                      setNodes((prev) => prev.map((n) => (n.id === selectedNode.id ? { ...n, specs: val } : n)));
                    }}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500 font-mono py-6 text-center">
                Select a node on the canvas to inspect or adjust its operational metrics.
              </p>
            )}
          </div>

          {/* AI System Audit Results */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <h2 className="font-bold text-slate-200 text-sm">AI ARCHITECT RECOMMENDATIONS</h2>
            </div>

            {/* SPOFs & Bottlenecks */}
            <div className="space-y-2">
              <span className="text-[11px] font-mono text-rose-400 font-semibold flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> Single Points of Failure (SPOFs):
              </span>
              {analysis.singlePointsOfFailure.map((spof, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-mono">
                  {spof}
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-2">
              <span className="text-[11px] font-mono text-amber-400 font-semibold flex items-center gap-1">
                <Zap className="w-3.5 h-3.5" /> Key System Recommendations:
              </span>
              <ul className="space-y-2">
                {analysis.aiRecommendations.map((rec, idx) => (
                  <li key={idx} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
