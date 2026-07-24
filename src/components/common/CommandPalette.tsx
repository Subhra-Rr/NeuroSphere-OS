import React, { useState, useEffect } from 'react';
import { Search, X, Command, ArrowRight, Brain, Network, Activity, Briefcase, FileText, Terminal, Sparkles } from 'lucide-react';
import { NAV_TABS } from './Navigation';
import { BLUEPRINT_DOCUMENTS } from '../../docs/blueprintFiles';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTab: (tabId: string) => void;
  onOpenBlueprint: (docId: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectTab,
  onOpenBlueprint,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open triggered from parent or direct handler
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredTabs = NAV_TABS.filter((t) =>
    t.label.toLowerCase().includes(query.toLowerCase())
  );

  const filteredBlueprints = BLUEPRINT_DOCUMENTS.filter(
    (b) =>
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.filename.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 5);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-start justify-center pt-20 px-4">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden text-slate-200">
        {/* Search Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 gap-3 bg-slate-950/50">
          <Search className="w-5 h-5 text-cyan-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, module name, or search blueprint specs..."
            className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none font-mono"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-4 font-mono text-xs">
          {/* Quick Navigation Section */}
          <div>
            <div className="px-2 py-1 text-[10px] uppercase tracking-wider text-slate-500 font-bold">
              Operating System Navigation
            </div>
            <div className="mt-1 space-y-1">
              {filteredTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onSelectTab(tab.id);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-slate-800/80 text-left transition-all text-slate-300 hover:text-cyan-300 group cursor-pointer border border-transparent hover:border-cyan-500/30"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-cyan-400" />
                      <span>{tab.label}</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-cyan-400 transition-opacity" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Blueprint Specs Section */}
          <div>
            <div className="px-2 py-1 text-[10px] uppercase tracking-wider text-slate-500 font-bold flex items-center justify-between">
              <span>Blueprint Documents (20 Specification Specs)</span>
              <span className="text-purple-400">docs/</span>
            </div>
            <div className="mt-1 space-y-1">
              {filteredBlueprints.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => {
                    onOpenBlueprint(doc.id);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-slate-800/80 text-left transition-all text-slate-300 hover:text-purple-300 group cursor-pointer border border-transparent hover:border-purple-500/30"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-4 h-4 text-purple-400" />
                    <div>
                      <div className="text-slate-200 group-hover:text-purple-300 font-medium">{doc.title}</div>
                      <div className="text-[10px] text-slate-500">{doc.filename} &bull; {doc.category}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-purple-400 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 bg-slate-950 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-between font-mono">
          <div className="flex items-center gap-2">
            <Command className="w-3 h-3 text-cyan-400" />
            <span>NeuroSphere OS Quick Command & Specification Index</span>
          </div>
          <span>Press ESC to exit</span>
        </div>
      </div>
    </div>
  );
};
