import React, { useState } from 'react';
import {
  Network,
  Sparkles,
  Plus,
  Search,
  BookOpen,
  Clock,
  Layers,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  HelpCircle,
  X,
  Compass,
} from 'lucide-react';
import { KnowledgeNode } from '../../types';
import { safeFetchJson } from '../../utils/api';

interface KnowledgeGraphViewProps {
  nodes: KnowledgeNode[];
  onAddNodes: (newNodes: KnowledgeNode[]) => void;
  onNavigateToTab: (tabId: string) => void;
}

export const KnowledgeGraphView: React.FC<KnowledgeGraphViewProps> = ({
  nodes,
  onAddNodes,
  onNavigateToTab,
}) => {
  const [searchTopic, setSearchTopic] = useState('');
  const [isExpanding, setIsExpanding] = useState(false);
  const [newSubjectInput, setNewSubjectInput] = useState('Distributed Consensus & Raft');
  const [selectedNode, setSelectedNode] = useState<KnowledgeNode | null>(null);

  const filteredNodes = nodes.filter(
    (node) =>
      node.title.toLowerCase().includes(searchTopic.toLowerCase()) ||
      node.category.toLowerCase().includes(searchTopic.toLowerCase()) ||
      node.summary.toLowerCase().includes(searchTopic.toLowerCase())
  );

  const handleExpandTopic = async (topicToExpand?: string) => {
    const topic = topicToExpand || newSubjectInput;
    if (!topic.trim()) return;

    setIsExpanding(true);
    try {
      const data = await safeFetchJson('/api/ai/knowledge-graph/expand', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          currentLevel: 'Intermediate',
        }),
      });

      if (data?.success && data?.data?.nodes) {
        onAddNodes(data.data.nodes);
        if (data.data.nodes.length > 0) {
          setSelectedNode(data.data.nodes[0]);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsExpanding(false);
    }
  };

  const getMasteryColor = (mastery: number) => {
    if (mastery >= 80) return 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300';
    if (mastery >= 50) return 'border-cyan-500/50 bg-cyan-500/10 text-cyan-300';
    return 'border-amber-500/50 bg-amber-500/10 text-amber-300';
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header Controls */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-1">
            <Network className="w-4 h-4" />
            <span>Interactive Knowledge & Skill Graph</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100 font-sans">
            Academic Concept Topology ({nodes.length} Active Nodes)
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Visualize prerequisites, decay timelines, and AI topic expansion.
          </p>
        </div>

        {/* AI Subject Expansion Controls */}
        <div className="w-full md:w-auto flex items-center gap-2">
          <div className="relative flex-1 md:w-64">
            <input
              type="text"
              value={newSubjectInput}
              onChange={(e) => setNewSubjectInput(e.target.value)}
              placeholder="e.g., Quantum Computing"
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>
          <button
            onClick={() => handleExpandTopic()}
            disabled={isExpanding}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold text-xs shadow-lg transition-all cursor-pointer whitespace-nowrap disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
            {isExpanding ? 'Generating Node Graph...' : 'Expand via Gemini'}
          </button>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchTopic}
          onChange={(e) => setSearchTopic(e.target.value)}
          placeholder="Search node titles, categories, or concept summaries..."
          className="w-full bg-transparent text-slate-200 placeholder-slate-500 focus:outline-none"
        />
        {searchTopic && (
          <button onClick={() => setSearchTopic('')} className="text-slate-500 hover:text-slate-300">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Knowledge Graph Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredNodes.map((node) => {
          const isSelected = selectedNode?.id === node.id;

          return (
            <div
              key={node.id}
              onClick={() => setSelectedNode(node)}
              className={`p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border transition-all cursor-pointer hover:scale-[1.01] ${
                isSelected
                  ? 'border-cyan-400 bg-slate-800/80 shadow-[0_0_20px_rgba(6,182,212,0.15)]'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-cyan-400 border border-slate-800 uppercase tracking-wider">
                  {node.category}
                </span>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded border font-bold ${getMasteryColor(
                    node.masteryLevel
                  )}`}
                >
                  Mastery: {node.masteryLevel}%
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-100 mt-3 font-sans line-clamp-1">
                {node.title}
              </h3>

              <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                {node.summary}
              </p>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-purple-400" />
                  <span>{node.estimatedHours} hrs</span>
                </div>

                <div className="flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{node.complexity}</span>
                </div>

                <div className="text-amber-400 font-medium">
                  {node.retentionDaysLeft}d retention
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Node Deep-Dive Modal */}
      {selectedNode && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] p-6 space-y-5 text-slate-200">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 uppercase tracking-wider">
                  {selectedNode.category} &bull; {selectedNode.complexity}
                </span>
                <h3 className="text-xl font-bold text-slate-100 mt-2 font-sans">
                  {selectedNode.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedNode(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed font-mono">
              {selectedNode.summary}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-slate-500 text-[10px]">CURRENT MASTERY</div>
                <div className="text-lg font-bold text-cyan-400 mt-0.5">{selectedNode.masteryLevel}%</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-slate-500 text-[10px]">ESTIMATED STUDY TIME</div>
                <div className="text-lg font-bold text-purple-400 mt-0.5">{selectedNode.estimatedHours} Hours</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 col-span-2 sm:col-span-1">
                <div className="text-slate-500 text-[10px]">EBBINGHAUS DECAY</div>
                <div className="text-lg font-bold text-amber-400 mt-0.5">{selectedNode.retentionDaysLeft} Days Remaining</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
              <button
                onClick={() => {
                  setSelectedNode(null);
                  onNavigateToTab('memory');
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold text-xs shadow-lg transition-all cursor-pointer font-mono"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Practice Flashcards in Memory Engine
              </button>

              <button
                onClick={() => setSelectedNode(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono font-medium"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
