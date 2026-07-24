import React, { useState } from 'react';
import {
  FileText,
  Search,
  Download,
  BookOpen,
  Folder,
  Layers,
  CheckCircle2,
  ExternalLink,
  Clock,
} from 'lucide-react';
import { BLUEPRINT_DOCUMENTS } from '../../docs/blueprintFiles';
import { BlueprintDoc } from '../../types';

interface BlueprintExplorerViewProps {
  selectedDocId?: string;
}

export const BlueprintExplorerView: React.FC<BlueprintExplorerViewProps> = ({ selectedDocId }) => {
  const [activeDocId, setActiveDocId] = useState<string>(selectedDocId || '01');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedNote, setCopiedNote] = useState(false);

  const activeDoc: BlueprintDoc =
    BLUEPRINT_DOCUMENTS.find((d) => d.id === activeDocId) || BLUEPRINT_DOCUMENTS[0];

  const filteredDocs = BLUEPRINT_DOCUMENTS.filter(
    (d) =>
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDownloadDoc = () => {
    const element = document.createElement('a');
    const file = new Blob([activeDoc.content], { type: 'text/markdown' });
    element.href = URL.createObjectURL(file);
    element.download = activeDoc.filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleCopyDoc = () => {
    navigator.clipboard.writeText(activeDoc.content);
    setCopiedNote(true);
    setTimeout(() => setCopiedNote(false), 2000);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-purple-400 font-mono text-xs mb-1">
            <FileText className="w-4 h-4" />
            <span>NeuroSphere OS Architectural Specifications Library</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100 font-sans">
            The Blueprint Package (20 Comprehensive Specs)
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Complete software specifications, microservice design, SRS, and deployment guides.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyDoc}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-medium border border-slate-700 transition-colors cursor-pointer"
          >
            {copiedNote ? 'Copied!' : 'Copy Spec Markdown'}
          </button>
          <button
            onClick={handleDownloadDoc}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-slate-950 font-bold text-xs shadow-lg transition-all cursor-pointer font-mono"
          >
            <Download className="w-3.5 h-3.5" />
            Download .md
          </button>
        </div>
      </div>

      {/* Main 2-Column Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sidebar Index (1 col) */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 20 specification docs..."
              className="w-full bg-transparent text-slate-200 placeholder-slate-500 focus:outline-none"
            />
          </div>

          <div className="max-h-[600px] overflow-y-auto space-y-1.5 pr-1 no-scrollbar">
            {filteredDocs.map((doc) => {
              const isActive = doc.id === activeDocId;

              return (
                <button
                  key={doc.id}
                  onClick={() => setActiveDocId(doc.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl text-left font-mono transition-all cursor-pointer ${
                    isActive
                      ? 'bg-slate-800/90 text-cyan-300 border border-cyan-500/40 shadow-[0_0_12px_rgba(6,182,212,0.15)]'
                      : 'bg-slate-900/40 text-slate-400 hover:text-slate-200 hover:bg-slate-900/80 border border-transparent'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold font-sans text-slate-200 flex items-center gap-2">
                      <FileText className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                      <span className="line-clamp-1">{doc.title}</span>
                    </div>
                    <div className="text-[10px] text-slate-500 font-mono">
                      {doc.filename} &bull; {doc.readTimeMinutes} min read
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Markdown Reader (2 cols) */}
        <div className="lg:col-span-2">
          <div className="p-6 md:p-8 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20 font-bold uppercase tracking-wider">
                  {activeDoc.category}
                </span>
                <h3 className="text-xl font-bold text-slate-100 mt-2 font-sans">
                  {activeDoc.title}
                </h3>
              </div>
              <div className="text-xs font-mono text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{activeDoc.readTimeMinutes} min read</span>
              </div>
            </div>

            {/* Markdown Content Visualizer */}
            <pre className="p-6 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 overflow-x-auto whitespace-pre-wrap leading-relaxed font-mono">
              {activeDoc.content}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
