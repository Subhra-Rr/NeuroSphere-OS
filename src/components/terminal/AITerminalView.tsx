import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Send, Sparkles, Trash2, Shield, Cpu } from 'lucide-react';
import { TerminalLog } from '../../types';
import { safeFetchJson } from '../../utils/api';

interface AITerminalViewProps {
  onNavigateToTab: (tabId: string) => void;
}

export const AITerminalView: React.FC<AITerminalViewProps> = ({ onNavigateToTab }) => {
  const [inputCommand, setInputCommand] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const [logs, setLogs] = useState<TerminalLog[]>([
    {
      id: 'log-0',
      timestamp: new Date().toLocaleTimeString(),
      command: 'system init',
      output: `[NEUROSPHERE OS KERNEL v4.2.0] Autonomous Academic Subsystems Loaded.
All 20 Blueprint Specification Specs Registered.
Type 'help' to inspect command reference or type any natural query.`,
      type: 'system',
    },
  ]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleExecuteCommand = async (cmdToRun?: string) => {
    const cmd = cmdToRun || inputCommand;
    if (!cmd.trim()) return;

    const userLog: TerminalLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      command: cmd,
      output: 'Executing...',
      type: 'ai',
    };

    setLogs((prev) => [...prev, userLog]);
    if (!cmdToRun) setInputCommand('');
    setIsExecuting(true);

    try {
      const data = await safeFetchJson('/api/ai/terminal/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command: cmd }),
      });

      const outputText = data?.output || 'Command executed successfully.';

      setLogs((prev) =>
        prev.map((l) => (l.id === userLog.id ? { ...l, output: outputText } : l))
      );
    } catch (err: any) {
      setLogs((prev) =>
        prev.map((l) =>
          l.id === userLog.id
            ? { ...l, output: `Error: ${err?.message || 'Execution error'}`, type: 'error' }
            : l
        )
      );
    } finally {
      setIsExecuting(false);
    }
  };

  const handleClearTerminal = () => {
    setLogs([
      {
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        command: 'clear',
        output: '[NEUROSPHERE OS] Terminal buffer cleared.',
        type: 'system',
      },
    ]);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-1">
            <Terminal className="w-4 h-4" />
            <span>NeuroSphere OS Cyber Terminal & Kernel Command Line</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100 font-sans">
            ns-sh Shell Interface
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Direct CLI control over digital twin metrics, knowledge graphs, and Gemini AI kernel operations.
          </p>
        </div>

        <button
          onClick={handleClearTerminal}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5 text-slate-400" />
          <span>Clear Buffer</span>
        </button>
      </div>

      {/* Quick Action Chips */}
      <div className="flex flex-wrap gap-2 text-xs font-mono">
        <button
          onClick={() => handleExecuteCommand('twin status')}
          className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/30 cursor-pointer"
        >
          &gt; twin status
        </button>
        <button
          onClick={() => handleExecuteCommand('graph status')}
          className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/30 cursor-pointer"
        >
          &gt; graph status
        </button>
        <button
          onClick={() => handleExecuteCommand('help')}
          className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/30 cursor-pointer"
        >
          &gt; help
        </button>
        <button
          onClick={() => handleExecuteCommand('system health')}
          className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/30 cursor-pointer"
        >
          &gt; system health
        </button>
      </div>

      {/* Terminal Output Window */}
      <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 shadow-[0_0_30px_rgba(0,0,0,0.8)] font-mono text-xs space-y-4 min-h-96">
        {logs.map((log) => (
          <div key={log.id} className="space-y-1">
            <div className="flex items-center gap-2 text-slate-500 text-[10px]">
              <span>[{log.timestamp}]</span>
              <span className="text-cyan-400">student@neurosphere-os:~$</span>
              <span className="text-slate-100 font-bold">{log.command}</span>
            </div>
            <pre className={`p-3 rounded-xl bg-slate-900/80 border text-xs whitespace-pre-wrap leading-relaxed ${
              log.type === 'error'
                ? 'border-rose-500/30 text-rose-300'
                : log.type === 'system'
                ? 'border-purple-500/30 text-purple-300'
                : 'border-slate-800 text-cyan-300'
            }`}>
              {log.output}
            </pre>
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleExecuteCommand();
        }}
        className="flex items-center gap-2 p-2 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl"
      >
        <span className="px-3 text-cyan-400 font-mono text-xs font-bold">$</span>
        <input
          type="text"
          value={inputCommand}
          onChange={(e) => setInputCommand(e.target.value)}
          placeholder="Type terminal command or prompt..."
          className="w-full bg-transparent text-xs font-mono text-slate-100 placeholder-slate-600 focus:outline-none"
        />
        <button
          type="submit"
          disabled={isExecuting || !inputCommand.trim()}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold text-xs shadow-lg transition-all cursor-pointer font-mono disabled:opacity-50"
        >
          <Send className="w-3.5 h-3.5 fill-slate-950" />
          <span>Execute</span>
        </button>
      </form>
    </div>
  );
};
