import React, { useState } from 'react';
import {
  Sparkles,
  MessageSquare,
  Bot,
  X,
  Send,
  BellRing,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

interface PersonalAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  userName?: string;
}

export const PersonalAssistantDrawer: React.FC<PersonalAssistantDrawerProps> = ({
  isOpen,
  onClose,
  userName = 'User',
}) => {
  const [messages, setMessages] = useState(() => [
    {
      id: 'a-1',
      sender: 'NeuroSphere AI Companion',
      text: `Hello ${userName}! I noticed you haven’t revised DBMS LSM-Tree compaction in 12 days. Would you like me to schedule a 20-minute Spaced Repetition SRS session?`,
      type: 'ai',
      time: 'Just now',
    },
    {
      id: 'a-2',
      sender: 'NeuroSphere AI Companion',
      text: 'Great milestone this week: You solved 8 technical DSA Graph & Dynamic Programming problems!',
      type: 'ai',
      time: '1 hour ago',
    },
  ]);

  const [input, setInput] = useState('');

  if (!isOpen) return null;

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        id: `u-${Date.now()}`,
        sender: 'You',
        text: input,
        type: 'user',
        time: 'Just now',
      },
      {
        id: `a-${Date.now() + 1}`,
        sender: 'NeuroSphere AI Companion',
        text: `Got it! I have updated your Digital Twin memory context for "${input}". Your weekly study load and Ebbinghaus schedule are automatically synchronized.`,
        type: 'ai',
        time: 'Just now',
      },
    ]);

    setInput('');
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 w-full max-w-sm rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden font-sans text-xs animate-in slide-in-from-bottom duration-200">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-slate-950 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-slate-100 font-sans text-xs">
              Personal AI Companion
            </h4>
            <p className="text-[10px] text-purple-300 font-mono">
              Persistent Context & Goal Memory
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-100 transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages */}
      <div className="p-4 max-h-80 overflow-y-auto space-y-3 font-mono text-[11px] bg-slate-900/90">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`p-3 rounded-xl border ${
              m.type === 'ai'
                ? 'bg-slate-950 border-purple-500/20 text-slate-200'
                : 'bg-cyan-500/20 border-cyan-500/40 text-cyan-200 ml-4'
            }`}
          >
            <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
              <span className="font-bold text-cyan-400">{m.sender}</span>
              <span>{m.time}</span>
            </div>
            <p className="font-sans leading-relaxed text-slate-200 text-xs">{m.text}</p>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask AI Companion..."
          className="w-full p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-xs font-mono focus:outline-none"
        />
        <button
          onClick={handleSend}
          className="p-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-slate-950 font-bold cursor-pointer shrink-0"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
