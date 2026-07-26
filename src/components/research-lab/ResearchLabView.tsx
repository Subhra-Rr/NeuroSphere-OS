import React, { useState } from 'react';
import {
  BookOpen,
  Search,
  Sparkles,
  FileText,
  Bookmark,
  Database,
  Tag,
  Share2,
  Filter,
  CheckCircle2,
} from 'lucide-react';
import { ResearchPaper } from '../../types';

export const ResearchLabView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'lab' | 'vault'>('lab');
  const [searchQuery, setSearchQuery] = useState('Consensus algorithms and memory retention');
  const [isSummarizing, setIsSummarizing] = useState(false);

  const [papers, setPapers] = useState<ResearchPaper[]>([
    {
      id: 'paper-101',
      title: 'In Search of an Understandable Consensus Algorithm (Raft)',
      authors: ['Diego Ongaro', 'John Ousterhout'],
      venue: 'USENIX Annual Technical Conference',
      year: 2014,
      abstractSnippet: 'Raft is a consensus algorithm for managing a replicated log. It produces a result equivalent to Multi-Paxos in performance and safety, but its structure is decomposed into leader election, log replication, and safety.',
      tags: ['Distributed Systems', 'Consensus', 'Raft', 'Fault Tolerance'],
      keyContributions: [
        'Decomposed consensus into subproblems: Leader Election, Log Replication, Safety.',
        'Randomized timers resolve split votes during leader election efficiently.',
      ],
      researchGapsIdentified: [
        'High network latency under geographical multi-region cluster WAN setups.',
      ],
    },
    {
      id: 'paper-102',
      title: 'Attention Is All You Need',
      authors: ['Ashish Vaswani et al.'],
      venue: 'NeurIPS',
      year: 2017,
      abstractSnippet: 'The dominant sequence transduction models are based on complex recurrent or convolutional neural networks. We propose the Transformer, a model architecture based entirely on attention mechanisms.',
      tags: ['Deep Learning', 'Transformers', 'Attention', 'LLMs'],
      keyContributions: [
        'Eliminated recurrent state transitions allowing massive parallel GPU training.',
        'Scaled self-attention layers to achieve SOTA translation accuracy.',
      ],
      researchGapsIdentified: [
        'Quadratic computational complexity O(N^2) with respect to context window length N.',
      ],
    },
  ]);

  const [vaultItems] = useState([
    { id: 'v-1', type: 'PDF Paper', title: '01_digital_twin_engine_spec.pdf', size: '2.4 MB', tag: 'Blueprint' },
    { id: 'v-2', type: 'Code Vault', title: 'raft_leader_election_impl.go', size: '142 KB', tag: 'Implementation' },
    { id: 'v-3', type: 'Lecture Video', title: 'MIT 6.824 Distributed Systems Lecture 03.mp4', size: '480 MB', tag: 'Lecture' },
    { id: 'v-4', type: 'SRS Deck', title: 'Ebbinghaus Memory Flashcards.apkg', size: '1.2 MB', tag: 'Revision' },
  ]);

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-1">
            <BookOpen className="w-4 h-4" />
            <span>AI Research Lab & Knowledge Vault Repository</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100 font-sans">
            Academic Research Assistant & Vault
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Summarize academic literature, spot research gaps, and manage course assets in one centralized vault.
          </p>
        </div>

        {/* Sub-tab switcher */}
        <div className="flex items-center p-1 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs">
          <button
            onClick={() => setActiveSubTab('lab')}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeSubTab === 'lab' ? 'bg-slate-800 text-cyan-300 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Research Lab
          </button>
          <button
            onClick={() => setActiveSubTab('vault')}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeSubTab === 'vault' ? 'bg-purple-600 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Knowledge Vault
          </button>
        </div>
      </div>

      {activeSubTab === 'lab' && (
        <div className="space-y-4 font-mono text-xs">
          {/* Search bar */}
          <div className="flex items-center gap-2 p-2 rounded-2xl bg-slate-900 border border-slate-800 backdrop-blur-xl">
            <Search className="w-4 h-4 text-purple-400 ml-2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search or summarize arXiv papers, topics & literature..."
              className="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none"
            />
            <button
              onClick={() => setIsSummarizing(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-slate-950 font-bold text-xs shadow-lg transition-all cursor-pointer shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
              Summarize Paper
            </button>
          </div>

          {/* Papers list */}
          <div className="space-y-4">
            {papers.map((paper) => (
              <div
                key={paper.id}
                className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-4 font-mono"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="text-base font-bold font-sans text-slate-100">
                      {paper.title}
                    </h3>
                    <p className="text-slate-400 text-xs mt-0.5">
                      {paper.authors.join(', ')} &bull; <span className="text-cyan-400">{paper.venue} ({paper.year})</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {paper.tags.map((t, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 font-bold border border-purple-500/20 text-[10px]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-slate-300 text-xs font-sans leading-relaxed">
                  <strong>Abstract:</strong> {paper.abstractSnippet}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                    <div className="text-[10px] font-bold text-emerald-400">KEY CONTRIBUTIONS:</div>
                    <ul className="space-y-1 text-slate-300 text-xs">
                      {paper.keyContributions.map((c, idx) => (
                        <li key={idx}>&bull; {c}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                    <div className="text-[10px] font-bold text-amber-400">IDENTIFIED RESEARCH GAPS:</div>
                    <ul className="space-y-1 text-slate-300 text-xs">
                      {paper.researchGapsIdentified.map((g, idx) => (
                        <li key={idx}>&bull; {g}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSubTab === 'vault' && (
        <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-4 font-mono text-xs">
          <div className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
            <span>Knowledge Vault Asset Index</span>
            <span className="text-cyan-400">{vaultItems.length} Saved Files</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {vaultItems.map((item) => (
              <div key={item.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-bold text-[10px]">
                      {item.type}
                    </span>
                    <span className="text-slate-500 text-[10px]">{item.size}</span>
                  </div>
                  <div className="text-slate-100 font-bold font-sans text-sm">{item.title}</div>
                </div>

                <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-400 font-bold text-[10px]">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
