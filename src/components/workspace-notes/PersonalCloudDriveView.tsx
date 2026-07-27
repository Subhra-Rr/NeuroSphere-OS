import React, { useState } from 'react';
import {
  FileText,
  Video,
  Award,
  Search,
  Upload,
  Tag,
  Folder,
  Download,
  Trash2,
  Sparkles,
  Plus,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';
import { UserSession } from '../../types';

interface PersonalCloudDriveViewProps {
  userSession: UserSession;
}

interface CloudFile {
  id: string;
  name: string;
  category: 'PDFs' | 'Notes' | 'Videos' | 'Projects' | 'Certificates';
  sizeMb: number;
  tags: string[];
  uploadedAt: string;
  summary: string;
}

const INITIAL_FILES: CloudFile[] = [
  {
    id: 'f1',
    name: 'Raft_Consensus_Invariants_Paper.pdf',
    category: 'PDFs',
    sizeMb: 2.4,
    tags: ['Distributed Systems', 'Raft', 'Paper'],
    uploadedAt: 'Jul 24, 2026',
    summary: 'Comprehensive formal proof of safety invariants and leader election terms in Raft protocol.',
  },
  {
    id: 'f2',
    name: 'DBMS_LSM_Tree_Compaction_Notes.md',
    category: 'Notes',
    sizeMb: 0.8,
    tags: ['LSM-Tree', 'Database', 'Revision'],
    uploadedAt: 'Jul 22, 2026',
    summary: 'Detailed summary of Leveled vs Tiered compaction algorithms in RocksDB.',
  },
  {
    id: 'f3',
    name: 'Distributed_Systems_Lecture_12.mp4',
    category: 'Videos',
    sizeMb: 145.0,
    tags: ['Lecture', 'Video', 'Consensus'],
    uploadedAt: 'Jul 18, 2026',
    summary: 'Recording covering vector clocks and Lamport timestamps in distributed message passing.',
  },
  {
    id: 'f4',
    name: 'Google_Cloud_AI_Architect_Certificate.pdf',
    category: 'Certificates',
    sizeMb: 1.2,
    tags: ['Certificate', 'GCP', 'AI'],
    uploadedAt: 'Jul 10, 2026',
    summary: 'Official Google Cloud Professional Machine Learning & AI Architect Certification.',
  },
];

export const PersonalCloudDriveView: React.FC<PersonalCloudDriveViewProps> = ({ userSession }) => {
  const [files, setFiles] = useState<CloudFile[]>(INITIAL_FILES);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  // New File Form
  const [fileName, setFileName] = useState('');
  const [fileCategory, setFileCategory] = useState<CloudFile['category']>('Notes');
  const [fileTags, setFileTags] = useState('');
  const [fileSummary, setFileSummary] = useState('');

  const categories = ['All', 'PDFs', 'Notes', 'Videos', 'Projects', 'Certificates'];

  const filteredFiles = files.filter((f) => {
    const matchesSearch =
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCat = selectedCategory === 'All' || f.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleUploadFile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileName.trim()) return;

    const newFile: CloudFile = {
      id: `file-${Date.now()}`,
      name: fileName.trim(),
      category: fileCategory,
      sizeMb: parseFloat((0.5 + Math.random() * 5).toFixed(1)),
      tags: fileTags.split(',').map((s) => s.trim()).filter(Boolean),
      uploadedAt: 'Just now',
      summary: fileSummary.trim() || 'Uploaded document stored in NeuroSphere Semantic Cloud Vault.',
    };

    setFiles([newFile, ...files]);
    setIsUploadOpen(false);
    setFileName('');
    setFileTags('');
    setFileSummary('');
  };

  const handleDeleteFile = (id: string) => {
    setFiles(files.filter((f) => f.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-cyan-950/60 via-purple-950/40 to-slate-900 border border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-2">
            <Folder className="w-3.5 h-3.5" />
            <span>NEUROSPHERE PERSONAL CLOUD VAULT & SEMANTIC SEARCH</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-100 font-sans">
            Personal Academic Cloud Drive
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Store PDFs, lecture videos, markdown notes, code projects, and certificates with automatic semantic indexing and vector search.
          </p>
        </div>

        <button
          onClick={() => setIsUploadOpen(true)}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold text-xs transition-all shadow-lg flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Upload className="w-4 h-4" />
          <span>Upload Academic Asset</span>
        </button>
      </div>

      {/* Filter Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Semantic RAG search across files & notes..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-cyan-500 font-sans"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto w-full sm:w-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* File Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredFiles.map((file) => (
          <div
            key={file.id}
            className="p-5 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 transition-all space-y-3 shadow-md group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`p-3 rounded-2xl ${
                    file.category === 'PDFs'
                      ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                      : file.category === 'Notes'
                      ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                      : file.category === 'Videos'
                      ? 'bg-purple-500/10 text-purple-400 border border-purple-500/30'
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                  }`}
                >
                  {file.category === 'PDFs' ? (
                    <FileText className="w-5 h-5" />
                  ) : file.category === 'Videos' ? (
                    <Video className="w-5 h-5" />
                  ) : file.category === 'Certificates' ? (
                    <Award className="w-5 h-5" />
                  ) : (
                    <BookOpen className="w-5 h-5" />
                  )}
                </div>

                <div>
                  <h3 className="font-bold text-xs text-slate-100 group-hover:text-cyan-300 transition-colors">
                    {file.name}
                  </h3>
                  <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono mt-0.5">
                    <span>{file.category}</span>
                    <span>&bull;</span>
                    <span>{file.sizeMb} MB</span>
                    <span>&bull;</span>
                    <span>{file.uploadedAt}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleDeleteFile(file.id)}
                className="p-1.5 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                title="Delete file"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-sans bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
              {file.summary}
            </p>

            {/* Tags Bar */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex flex-wrap gap-1">
                {file.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[9px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-300"
                  >
                    #{t}
                  </span>
                ))}
              </div>

              <button
                onClick={() => alert(`Downloading "${file.name}" from Cloud Vault...`)}
                className="px-2.5 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer shrink-0"
              >
                <Download className="w-3 h-3" /> Download
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal */}
      {isUploadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-100 font-mono tracking-wider flex items-center gap-2">
              <Upload className="w-5 h-5 text-cyan-400" /> Upload Asset to Personal Cloud Vault
            </h3>

            <form onSubmit={handleUploadFile} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">File Name:</label>
                <input
                  type="text"
                  required
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  placeholder="e.g. Distributed_Systems_Ch3.pdf"
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Asset Category:</label>
                <select
                  value={fileCategory}
                  onChange={(e) => setFileCategory(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500 font-sans cursor-pointer"
                >
                  <option value="PDFs">PDF Document</option>
                  <option value="Notes">Markdown Note</option>
                  <option value="Videos">Lecture Video</option>
                  <option value="Projects">Project Archive</option>
                  <option value="Certificates">Official Certificate</option>
                </select>
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Semantic Tags (comma separated):</label>
                <input
                  type="text"
                  value={fileTags}
                  onChange={(e) => setFileTags(e.target.value)}
                  placeholder="Raft, Consensus, Distributed Systems..."
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Summary / AI Notes:</label>
                <textarea
                  rows={2}
                  value={fileSummary}
                  onChange={(e) => setFileSummary(e.target.value)}
                  placeholder="Brief summary for vector index..."
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500 font-sans"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsUploadOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-slate-950 font-bold cursor-pointer"
                >
                  Upload & Index
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
