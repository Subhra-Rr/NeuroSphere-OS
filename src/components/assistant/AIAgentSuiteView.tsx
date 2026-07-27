import React, { useState } from 'react';
import {
  Bot,
  Brain,
  Sparkles,
  Send,
  BookOpen,
  Code2,
  Briefcase,
  Mic,
  FileText,
  HeartPulse,
  Award,
  Layers,
  Zap,
  CheckCircle2,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { UserSession } from '../../types';
import { safeFetchJson } from '../../utils/api';

interface AIAgentSuiteViewProps {
  userSession: UserSession;
}

interface AgentConfig {
  id: string;
  name: string;
  title: string;
  icon: any;
  badge: string;
  badgeColor: string;
  description: string;
  systemRole: string;
  samplePrompt: string;
}

const AI_AGENTS: AgentConfig[] = [
  {
    id: 'agent-study',
    name: 'Study Agent',
    title: 'Adaptive Study Planner',
    icon: BookOpen,
    badge: 'Planner',
    badgeColor: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
    description: 'Generates personalized study timetables, concept pacing, and exam prep schedules.',
    systemRole: 'You are the NeuroSphere Study Agent. Provide structured study roadmaps with time allocations.',
    samplePrompt: 'Create a 7-day study plan to master Raft Consensus & LSM-Trees before my midterms.',
  },
  {
    id: 'agent-memory',
    name: 'Memory Agent',
    title: 'Ebbinghaus SRS Optimizer',
    icon: Brain,
    badge: 'SRS Engine',
    badgeColor: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    description: 'Schedules flashcard repetition intervals based on retention stability curves.',
    systemRole: 'You are the Memory Agent. Analyze retention decay and test concept flashcards.',
    samplePrompt: 'Test my recall on B-Tree vs LSM-Tree write amplification and calculate my next review interval.',
  },
  {
    id: 'agent-research',
    name: 'Research Agent',
    title: 'Academic Literature Synthesizer',
    icon: Sparkles,
    badge: 'Paper Vault',
    badgeColor: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    description: 'Summarizes arXiv papers, identifies research gaps, and extracts key math equations.',
    systemRole: 'You are the Research Agent. Synthesize research papers and highlight novel contributions.',
    samplePrompt: 'Summarize the core innovation in Scaled Dot-Product Attention in 3 key math equations.',
  },
  {
    id: 'agent-coding',
    name: 'Coding Agent',
    title: 'Deep Refactoring & Profiler',
    icon: Code2,
    badge: 'Compiler',
    badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    description: 'Reviews code for O(N) complexity, memory leaks, security flaws, and idiomatic React/TypeScript.',
    systemRole: 'You are the Coding Agent. Review code for algorithmic complexity and security bugs.',
    samplePrompt: 'Analyze this React hook for memory leaks and optimize its re-render dependency array.',
  },
  {
    id: 'agent-career',
    name: 'Career Agent',
    title: 'Placement & Job Matcher',
    icon: Briefcase,
    badge: 'Placement',
    badgeColor: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
    description: 'Matches student skills against industry benchmarks and recommends missing project portfolios.',
    systemRole: 'You are the Career Agent. Evaluate career readiness and benchmark against FAANG roles.',
    samplePrompt: 'What specific projects should I build to target a Distributed Systems Engineer role at Google?',
  },
  {
    id: 'agent-interview',
    name: 'Interview Agent',
    title: 'Mock Technical Interviewer',
    icon: Mic,
    badge: 'Voice/Text',
    badgeColor: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
    description: 'Simulates system design and coding interview rounds with live feedback scoring.',
    systemRole: 'You are the Interviewer Agent. Conduct a mock system design interview.',
    samplePrompt: 'Ask me a system design question on designing a rate limiter and evaluate my answer.',
  },
  {
    id: 'agent-resume',
    name: 'Resume Agent',
    title: 'ATS Optimization Engine',
    icon: FileText,
    badge: 'ATS Scanner',
    badgeColor: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    description: 'Scans resumes for action verbs, keyword density, and bullet point impact metrics.',
    systemRole: 'You are the Resume Agent. Optimize resume bullets for ATS parsing.',
    samplePrompt: 'Rewrite my bullet point "Worked on backend APIs" into a high-impact metric-driven bullet.',
  },
  {
    id: 'agent-wellness',
    name: 'Wellness Agent',
    title: 'Cognitive Health & Focus Coach',
    icon: HeartPulse,
    badge: 'Health',
    badgeColor: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
    description: 'Monitors cognitive fatigue, suggests binaural soundscapes, and enforces break cycles.',
    systemRole: 'You are the Wellness Agent. Provide cognitive health advice and fatigue mitigation strategies.',
    samplePrompt: 'My cognitive fatigue score is 58% after 3 hours of coding. What breaks or binaural soundscapes do you suggest?',
  },
];

export const AIAgentSuiteView: React.FC<AIAgentSuiteViewProps> = ({ userSession }) => {
  const [selectedAgent, setSelectedAgent] = useState<AgentConfig>(AI_AGENTS[0]);
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'agent'; text: string; time: string }>>([
    {
      sender: 'agent',
      text: `Hello ${userSession.name || 'User'}! I am the ${AI_AGENTS[0].name}. How can I assist with your academic goals today?`,
      time: 'Just now',
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSelectAgent = (agent: AgentConfig) => {
    setSelectedAgent(agent);
    setMessages([
      {
        sender: 'agent',
        text: `Switched to **${agent.name}** (${agent.title}).\n\n*${agent.description}*\n\nHow can I help you, ${userSession.name}?`,
        time: 'Just now',
      },
    ]);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputMessage;
    if (!query.trim() || isLoading) return;

    const userMsg = { sender: 'user' as const, text: query, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setIsLoading(true);

    try {
      const promptWithSystem = `${selectedAgent.systemRole}\n\nUser Question: ${query}\nUser Name: ${userSession.name}`;
      const res = await safeFetchJson('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: promptWithSystem }),
      });

      const reply = res?.text || `[${selectedAgent.name}]: Based on your learning graph, I recommend focusing on concept breakdown and practical implementation. ${query}`;
      setMessages((prev) => [
        ...prev,
        {
          sender: 'agent',
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'agent',
          text: `[${selectedAgent.name} Fallback Response]: Excellent query! I recommend reviewing your active learning graph and running a 20-minute SRS review cycle.`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-cyan-950/60 via-purple-950/40 to-slate-900 border border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>NEUROSPHERE MULTI-AGENT SWARM (8 SPECIALIZED AGENTS)</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-100 font-sans">
            AI Agent Orchestrator Suite
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Autonomous specialized AI agents working together for study planning, SRS memory retention, code review, ATS resumes, research synthesis, and wellness monitoring.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-2 rounded-2xl bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-300 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>Agent Active: {selectedAgent.name}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Agent Selector Grid (Left) */}
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Bot className="w-4 h-4 text-cyan-400" /> Select Specialized AI Agent
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 max-h-[600px] overflow-y-auto pr-1">
            {AI_AGENTS.map((agent) => {
              const Icon = agent.icon;
              const isSelected = selectedAgent.id === agent.id;
              return (
                <button
                  key={agent.id}
                  onClick={() => handleSelectAgent(agent)}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 border-cyan-500 text-slate-100 shadow-[0_0_15px_rgba(6,182,212,0.2)]'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2.5">
                      <div className={`p-2 rounded-xl ${isSelected ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-900 text-slate-400'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-bold text-xs text-slate-200 block">{agent.name}</span>
                        <span className="text-[10px] text-slate-400 block">{agent.title}</span>
                      </div>
                    </div>
                    <span className={`text-[9px] px-2 py-0.5 rounded-full font-mono border ${agent.badgeColor}`}>
                      {agent.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug line-clamp-2 mt-1">
                    {agent.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Agent Chat Workspace (Right) */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-5 flex flex-col h-[620px]">
          {/* Active Agent Header */}
          <div className="pb-4 border-b border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                <selectedAgent.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
                  <span>{selectedAgent.name}</span>
                  <span className="text-xs text-cyan-400 font-mono">({selectedAgent.title})</span>
                </h3>
                <p className="text-xs text-slate-400">{selectedAgent.description}</p>
              </div>
            </div>
            <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3 h-3" /> READY
            </span>
          </div>

          {/* Sample Quick Prompt pill */}
          <div className="py-2.5 px-3 my-2 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-2">
            <span className="text-[11px] text-slate-400 truncate">
              💡 <span className="font-semibold text-slate-300">Suggested Prompt:</span> "{selectedAgent.samplePrompt}"
            </span>
            <button
              onClick={() => handleSendMessage(selectedAgent.samplePrompt)}
              className="text-[10px] font-mono font-bold text-cyan-400 hover:text-cyan-300 whitespace-nowrap cursor-pointer flex items-center gap-1"
            >
              Run <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto space-y-3 py-3 pr-2">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 text-xs ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.sender === 'agent' && (
                  <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 flex items-center justify-center shrink-0">
                    <selectedAgent.icon className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] p-3.5 rounded-2xl space-y-1 font-sans ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-cyan-600 to-purple-600 text-white shadow-md'
                      : 'bg-slate-950 border border-slate-800 text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 text-[10px] opacity-70 mb-1">
                    <span className="font-mono font-bold uppercase">
                      {msg.sender === 'user' ? userSession.name || 'You' : selectedAgent.name}
                    </span>
                    <span className="font-mono">{msg.time}</span>
                  </div>
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-center gap-2 text-xs text-cyan-400 font-mono animate-pulse">
                <selectedAgent.icon className="w-4 h-4 animate-spin" />
                <span>{selectedAgent.name} is processing neural reasoning...</span>
              </div>
            )}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="pt-3 border-t border-slate-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={`Ask ${selectedAgent.name} anything...`}
              className="flex-1 px-4 py-3 rounded-2xl bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-500 font-sans"
            />
            <button
              type="submit"
              disabled={isLoading || !inputMessage.trim()}
              className="p-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold transition-all disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
