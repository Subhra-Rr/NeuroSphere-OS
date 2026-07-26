import React, { useState } from 'react';
import {
  FileText,
  Search,
  Sparkles,
  BookOpen,
  CheckCircle2,
  Clock,
  Send,
  Download,
  Plus,
  Layers,
  Database,
} from 'lucide-react';
import { StudentNote, StudentAssignment, RagSearchResult } from '../../types';
import { safeFetchJson } from '../../utils/api';

export const WorkspaceNotesView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'notes' | 'assignments' | 'rag'>('notes');
  const [ragQuery, setRagQuery] = useState('Raft consensus algorithm leader election');
  const [isRagSearching, setIsRagSearching] = useState(false);

  const [notes, setNotes] = useState<StudentNote[]>([
    {
      id: 'n-1',
      title: 'Distributed Consensus & Raft Invariants',
      courseCode: 'CS-401',
      content: `### Raft Consensus State Transitions
1. **Follower**: Responds to RPCs from candidates and leaders.
2. **Candidate**: Initiates leader election if heartbeat times out.
3. **Leader**: Handles client requests, log replication, and heartbeat emission.

*Key Invariant*: Term numbers guarantee single leader per epoch and safety across network partitions.`,
      tags: ['Distributed Systems', 'Consensus', 'Raft'],
      lastUpdated: 'Today at 10:42 AM',
      aiSummarizedKeyPoints: [
        'Leader election uses randomized heartbeat timers to prevent split votes.',
        'Log entries are committed only when replicated on a majority quorum.',
      ],
    },
    {
      id: 'n-2',
      title: 'LSM-Tree Storage Engine Compactions',
      courseCode: 'CS-380',
      content: `### Write-Ahead Logging & Memtable Flushing
LSM-trees defer random disk I/O by appending all mutations sequentially to disk WAL and in-memory SkipList Memtable.

When Memtable reaches size threshold (e.g. 64MB), it freezes into immutable Memtable and flushes to Level 0 SSTable.`,
      tags: ['Database', 'LSM-Tree', 'SSTable'],
      lastUpdated: 'Yesterday',
      aiSummarizedKeyPoints: [
        'Levelled compaction reduces write amplification compared to size-tiered compaction.',
        'Bloom filters optimize point lookup queries by avoiding unnecessary SSTable disk reads.',
      ],
    },
  ]);

  const [assignments, setAssignments] = useState<StudentAssignment[]>([
    {
      id: 'a-101',
      title: 'Lab 03: Implement Raft Leader Election & Heartbeats in Go/TS',
      courseCode: 'CS-401',
      dueDate: 'In 3 Days',
      status: 'In Review',
      grade: 'Pending',
      aiPreGradeEstimate: 'A (96/100)',
      feedbackSnippet: 'All unit test cases pass including RPC network drops and split vote recovery.',
    },
    {
      id: 'a-102',
      title: 'Problem Set 04: Transformer Self-Attention Matrix Derivation',
      courseCode: 'CS-420',
      dueDate: 'Next Week',
      status: 'Pending',
      grade: 'N/A',
      aiPreGradeEstimate: 'A- (91/100)',
      feedbackSnippet: 'Verify multi-head projection dimensions before submitting.',
    },
  ]);

  const [ragResults, setRagResults] = useState<RagSearchResult[]>([
    {
      documentTitle: '02_knowledge_graph_engine_spec.md',
      filename: '02_knowledge_graph_engine_spec.md',
      snippet: 'The Knowledge Graph Engine represents academic concepts as directed acyclic graphs (DAGs) with explicit prerequisite edges and vector embedding similarity metrics.',
      cosineSimilarityScore: 0.94,
      category: 'Blueprint Spec',
    },
    {
      documentTitle: 'Distributed Consensus & Raft Invariants Note',
      filename: 'n-1.md',
      snippet: 'Raft consensus state transitions: Leader handles client requests, log replication, and heartbeat emission with majority quorum commits.',
      cosineSimilarityScore: 0.89,
      category: 'Student Lecture Note',
    },
    {
      documentTitle: '01_digital_twin_engine_spec.md',
      filename: '01_digital_twin_engine_spec.md',
      snippet: 'Digital Learning Twin models student memory decay using Ebbinghaus exponential retention equations and cognitive load estimators.',
      cosineSimilarityScore: 0.81,
      category: 'Blueprint Spec',
    },
  ]);

  const [selectedNote, setSelectedNote] = useState<StudentNote>(notes[0]);

  const handleRunRagSearch = async () => {
    if (!ragQuery.trim()) return;
    setIsRagSearching(true);

    try {
      const data = await safeFetchJson('/api/ai/rag/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: ragQuery }),
      });

      if (data?.success && data?.data?.results) {
        setRagResults(data.data.results);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsRagSearching(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-1">
            <BookOpen className="w-4 h-4" />
            <span>Academic Research Workspace & Assignments Hub</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100 font-sans">
            Lecture Notes, Deliverables & Semantic RAG Engine
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Organize coursework, preview assignment AI pre-grades, and run semantic vector search.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center p-1 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs">
          <button
            onClick={() => setActiveTab('notes')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'notes' ? 'bg-slate-800 text-cyan-300 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Lecture Notes ({notes.length})
          </button>
          <button
            onClick={() => setActiveTab('assignments')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'assignments' ? 'bg-slate-800 text-cyan-300 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Assignments ({assignments.length})
          </button>
          <button
            onClick={() => setActiveTab('rag')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'rag' ? 'bg-purple-600 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Semantic RAG Search
          </button>
        </div>
      </div>

      {/* View Content */}
      {activeTab === 'notes' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Notes Sidebar */}
          <div className="space-y-3">
            <div className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider">
              Enrolled Course Notes
            </div>
            <div className="space-y-2">
              {notes.map((note) => (
                <button
                  key={note.id}
                  onClick={() => setSelectedNote(note)}
                  className={`w-full p-4 rounded-xl text-left border font-mono transition-all cursor-pointer ${
                    selectedNote.id === note.id
                      ? 'bg-slate-800/90 border-cyan-500/40 text-cyan-300 shadow-md'
                      : 'bg-slate-900/40 border-slate-800/80 text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-bold">
                      {note.courseCode}
                    </span>
                    <span className="text-slate-500">{note.lastUpdated}</span>
                  </div>
                  <div className="text-sm font-bold font-sans text-slate-100 mt-2 line-clamp-1">
                    {note.title}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Notes Reader / Editor */}
          <div className="lg:col-span-2 space-y-4">
            <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 font-bold uppercase">
                    {selectedNote.courseCode}
                  </span>
                  <h3 className="text-lg font-bold font-sans text-slate-100 mt-1">
                    {selectedNote.title}
                  </h3>
                </div>
                <div className="text-slate-500 text-[10px]">{selectedNote.lastUpdated}</div>
              </div>

              {/* AI Key Points Summary */}
              {selectedNote.aiSummarizedKeyPoints && (
                <div className="p-4 rounded-xl bg-slate-950 border border-purple-500/20 space-y-2">
                  <div className="text-[10px] font-bold text-purple-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    <span>GEMINI AI SUMMARIZED KEY INVARIANTS:</span>
                  </div>
                  <ul className="space-y-1 text-slate-300 text-xs">
                    {selectedNote.aiSummarizedKeyPoints.map((pt, i) => (
                      <li key={i}>&bull; {pt}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Note Content */}
              <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 leading-relaxed font-mono whitespace-pre-wrap">
                {selectedNote.content}
              </pre>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'assignments' && (
        <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-4">
          <h3 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
            Academic Course Deliverables & AI Pre-Grades
          </h3>

          <div className="space-y-3 font-mono text-xs">
            {assignments.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-xl bg-slate-950 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-bold border border-cyan-500/20 text-[10px]">
                      {item.courseCode} &bull; Due: {item.dueDate}
                    </span>
                    <span className="text-slate-400 text-[10px]">Status: {item.status}</span>
                  </div>
                  <h4 className="text-base font-bold font-sans text-slate-100 mt-1">
                    {item.title}
                  </h4>
                  <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                    AI Pre-Feedback: &quot;{item.feedbackSnippet}&quot;
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-center shrink-0">
                  <div className="text-[10px] text-slate-500">PRE-GRADE ESTIMATE</div>
                  <div className="text-lg font-bold text-emerald-400 mt-0.5">{item.aiPreGradeEstimate}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'rag' && (
        <div className="space-y-4 font-mono text-xs">
          {/* RAG Search Bar */}
          <div className="flex items-center gap-2 p-2 rounded-2xl bg-slate-900 border border-slate-800 backdrop-blur-xl">
            <Search className="w-4 h-4 text-purple-400 ml-2" />
            <input
              type="text"
              value={ragQuery}
              onChange={(e) => setRagQuery(e.target.value)}
              placeholder="Query semantic vector embeddings across all notes, lectures & blueprint docs..."
              className="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none"
            />
            <button
              onClick={handleRunRagSearch}
              disabled={isRagSearching}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-slate-950 font-bold text-xs shadow-lg transition-all cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
              {isRagSearching ? 'Searching Embeddings...' : 'Vector Search'}
            </button>
          </div>

          {/* RAG Results */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Semantic Vector Similarity Search Results ({ragResults.length})
            </div>

            {ragResults.map((result, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-2 hover:border-purple-500/40 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 font-bold border border-purple-500/20 text-[10px]">
                      {result.category} &bull; {result.filename}
                    </span>
                    <span className="text-slate-100 font-bold font-sans text-sm">
                      {result.documentTitle}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20 text-[10px]">
                    Cosine Similarity: {(result.cosineSimilarityScore * 100).toFixed(1)}%
                  </span>
                </div>

                <p className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 leading-relaxed">
                  &quot;{result.snippet}&quot;
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
