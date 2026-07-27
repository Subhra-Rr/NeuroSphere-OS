import React, { useState } from 'react';
import {
  FolderTree,
  Star,
  GitFork,
  Eye,
  Plus,
  Search,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Code2,
  Tag,
  Share2,
  TrendingUp,
} from 'lucide-react';
import { UserSession } from '../../types';

interface ProjectMarketplaceViewProps {
  userSession: UserSession;
}

interface ProjectItem {
  id: string;
  title: string;
  author: string;
  authorRole: string;
  category: string;
  description: string;
  stars: number;
  forks: number;
  views: number;
  rating: number; // 0 - 5
  tags: string[];
  techStack: string[];
  updatedAt: string;
  forkedFrom?: string;
  reviewsCount: number;
}

const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Distributed LSM-Tree Storage Engine in Rust',
    author: 'Subhradeet Sabat',
    authorRole: 'Student',
    category: 'Database Internals',
    description: 'High-performance key-value store featuring WAL logging, SSTable compactions, and Bloom filters.',
    stars: 128,
    forks: 34,
    views: 1420,
    rating: 4.9,
    tags: ['Rust', 'LSM-Tree', 'Database', 'Distributed'],
    techStack: ['Rust', 'Tokio', 'RocksDB-Spec'],
    updatedAt: '2 days ago',
    reviewsCount: 18,
  },
  {
    id: 'proj-2',
    title: 'NeuroFlow: AI Whiteboard to React Code Generator',
    author: 'S. D. Sabat',
    authorRole: 'Student',
    category: 'AI & Developer Tools',
    description: 'Interactive canvas where sketches and architecture nodes convert into executable React components and Express APIs.',
    stars: 94,
    forks: 21,
    views: 980,
    rating: 4.8,
    tags: ['React', 'TypeScript', 'Gemini API', 'Canvas'],
    techStack: ['React', 'Tailwind', 'Gemini 2.5'],
    updatedAt: 'Yesterday',
    reviewsCount: 12,
  },
  {
    id: 'proj-3',
    title: 'Raft Consensus Protocol Visualizer & Testbed',
    author: 'Prof. Sarah Vance',
    authorRole: 'Faculty',
    category: 'Distributed Systems',
    description: 'Interactive leader election and log replication simulator for teaching network partition edge cases.',
    stars: 210,
    forks: 62,
    views: 2890,
    rating: 5.0,
    tags: ['Distributed Systems', 'Raft', 'Visualizer', 'Go'],
    techStack: ['Go', 'WebSockets', 'D3.js'],
    updatedAt: '3 days ago',
    reviewsCount: 32,
  },
  {
    id: 'proj-4',
    title: 'Cyberpunk Ebbinghaus Flashcard SRS Engine',
    author: 'Elena Rostova',
    authorRole: 'Faculty',
    category: 'Educational Tech',
    description: 'SuperMemo-2 spaced repetition algorithm integrated with binaural audio soundscapes.',
    stars: 76,
    forks: 15,
    views: 640,
    rating: 4.7,
    tags: ['SRS', 'Memory', 'TypeScript', 'Web Audio'],
    techStack: ['TypeScript', 'React', 'Tone.js'],
    updatedAt: '5 days ago',
    reviewsCount: 8,
  },
];

export const ProjectMarketplaceView: React.FC<ProjectMarketplaceViewProps> = ({ userSession }) => {
  const [projects, setProjects] = useState<ProjectItem[]>(INITIAL_PROJECTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);

  // New Project Form
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('AI & Developer Tools');
  const [newDescription, setNewDescription] = useState('');
  const [newTechStack, setNewTechStack] = useState('');

  const categories = ['All', 'Database Internals', 'AI & Developer Tools', 'Distributed Systems', 'Educational Tech'];

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleForkProject = (proj: ProjectItem) => {
    const forkedItem: ProjectItem = {
      ...proj,
      id: `fork-${Date.now()}`,
      title: `${proj.title} (Forked by ${userSession.name || 'You'})`,
      author: userSession.name || 'You',
      authorRole: userSession.role,
      forks: 0,
      stars: 1,
      views: 12,
      forkedFrom: proj.title,
      updatedAt: 'Just now',
    };
    setProjects([forkedItem, ...projects]);
    alert(`Successfully forked "${proj.title}" into your NeuroSphere workspace!`);
  };

  const handleStarProject = (id: string) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, stars: p.stars + 1 } : p))
    );
  };

  const handlePublishProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDescription) return;

    const published: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: newTitle.trim(),
      author: userSession.name || 'Anonymous Student',
      authorRole: userSession.role,
      category: newCategory,
      description: newDescription.trim(),
      stars: 1,
      forks: 0,
      views: 1,
      rating: 5.0,
      tags: newTechStack.split(',').map((s) => s.trim()).filter(Boolean),
      techStack: newTechStack.split(',').map((s) => s.trim()).filter(Boolean),
      updatedAt: 'Just now',
      reviewsCount: 1,
    };

    setProjects([published, ...projects]);
    setIsPublishModalOpen(false);
    setNewTitle('');
    setNewDescription('');
    setNewTechStack('');
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-cyan-950/60 via-purple-950/40 to-slate-900 border border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-2">
            <FolderTree className="w-3.5 h-3.5" />
            <span>NEUROSPHERE CAMPUS PROJECT MARKETPLACE</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-100 font-sans">
            Student & Faculty Open Source Marketplace
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Publish your architecture blueprints, fork student open-source repositories, review peer code, and build collaborative research projects inside NeuroSphere.
          </p>
        </div>

        <button
          onClick={() => setIsPublishModalOpen(true)}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold text-xs transition-all shadow-lg flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Publish New Project</span>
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
            placeholder="Search projects, stack, tags..."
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

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredProjects.map((proj) => (
          <div
            key={proj.id}
            className="p-5 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 transition-all space-y-4 shadow-lg group flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 font-semibold uppercase">
                    {proj.category}
                  </span>
                  {proj.forkedFrom && (
                    <span className="ml-2 text-[10px] font-mono text-cyan-400">
                      (Forked from {proj.forkedFrom})
                    </span>
                  )}
                  <h3 className="text-base font-bold text-slate-100 group-hover:text-cyan-300 transition-colors mt-1">
                    {proj.title}
                  </h3>
                </div>
                <div className="flex items-center gap-1 bg-amber-500/10 border border-amber-500/30 px-2 py-1 rounded-lg text-amber-300 font-mono text-xs font-bold">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>{proj.rating.toFixed(1)}</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                {proj.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {proj.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-slate-300"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            {/* Author & Actions Bar */}
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3 text-xs font-mono">
              <div className="flex items-center gap-2 text-slate-400">
                <span className="font-semibold text-slate-200">{proj.author}</span>
                <span className="text-[10px] text-cyan-400">[{proj.authorRole}]</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleStarProject(proj.id)}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 text-slate-300 hover:text-amber-300 transition-all flex items-center gap-1 cursor-pointer"
                  title="Star this project"
                >
                  <Star className="w-3.5 h-3.5 text-amber-400" />
                  <span>{proj.stars}</span>
                </button>

                <button
                  onClick={() => handleForkProject(proj)}
                  className="px-3 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                  title="Fork Project"
                >
                  <GitFork className="w-3.5 h-3.5" />
                  <span>Fork ({proj.forks})</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for Publishing */}
      {isPublishModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-100 font-mono tracking-wider flex items-center gap-2">
              <FolderTree className="w-5 h-5 text-cyan-400" /> Publish Open Source Project
            </h3>

            <form onSubmit={handlePublishProject} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Project Title:</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Real-Time Memory Allocator"
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500 font-sans"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Category:</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500 font-sans cursor-pointer"
                >
                  {categories.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Description:</label>
                <textarea
                  required
                  rows={3}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Explain architecture, features, and research novelty..."
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500 font-sans"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Tech Stack & Tags (comma separated):</label>
                <input
                  type="text"
                  value={newTechStack}
                  onChange={(e) => setNewTechStack(e.target.value)}
                  placeholder="React, Rust, PyTorch, Docker..."
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsPublishModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-slate-950 font-bold cursor-pointer"
                >
                  Publish to Marketplace
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
