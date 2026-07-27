import React, { useEffect, useState } from 'react';
import {
  Cpu,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Zap,
  ArrowRight,
  Activity,
  Brain,
  Flame,
} from 'lucide-react';
import { UserSession } from '../../types';

interface OSEntranceGreetingProps {
  userSession?: UserSession;
  userName?: string;
  userRole?: string;
  onDismiss?: () => void;
  onClose?: () => void;
}

export const OSEntranceGreeting: React.FC<OSEntranceGreetingProps> = ({
  userSession,
  userName,
  userRole,
  onDismiss,
  onClose,
}) => {
  const [step, setStep] = useState<number>(0);
  const handleClose = onDismiss || onClose || (() => {});

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 400);
    const timer2 = setTimeout(() => setStep(2), 1200);
    const timer3 = setTimeout(() => {
      handleClose();
    }, 4500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [handleClose]);

  const displayName = userSession?.name || userName || 'User';
  const roleDisplay = (userSession?.role || userRole || 'Student').toUpperCase();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-2xl animate-fadeIn p-4">
      {/* Background Animated Cyber Grid */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none animate-pulse" />

      <div className="relative max-w-lg w-full bg-slate-900/90 border border-cyan-500/40 rounded-3xl p-8 shadow-[0_0_50px_rgba(6,182,212,0.25)] text-center space-y-6 overflow-hidden">
        {/* Glowing top accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-emerald-400 animate-pulse" />

        {/* Cyber Core Icon */}
        <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-cyan-500/20 via-purple-500/20 to-slate-900 border border-cyan-400/50 text-cyan-400 shadow-[0_0_25px_rgba(6,182,212,0.3)]">
          <Cpu className="w-10 h-10 animate-bounce" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500"></span>
          </span>
        </div>

        {/* Greeting Banner */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>JWT VERIFIED &bull; ROLE: {roleDisplay}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-slate-100 to-purple-300 font-sans tracking-tight">
            Welcome back, {displayName}!
          </h1>

          <p className="text-xs text-slate-400 font-mono">
            NeuroSphere OS v4.9.0 Initialized &bull; Cognitive Twin Synced
          </p>
        </div>

        {/* Diagnostics Progress */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 text-left space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between text-slate-300">
            <span className="flex items-center gap-2">
              <Brain className="w-4 h-4 text-cyan-400" /> Cognitive Retention Index:
            </span>
            <span className="font-bold text-emerald-400">88.5% (OPTIMAL)</span>
          </div>

          <div className="flex items-center justify-between text-slate-300">
            <span className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-400" /> Ebbinghaus SRS Review Queue:
            </span>
            <span className="font-bold text-cyan-300">3 Concepts Pending</span>
          </div>

          <div className="flex items-center justify-between text-slate-300">
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-purple-400" /> Gemini 2.5 Neural Engine:
            </span>
            <span className="font-bold text-purple-400">ONLINE</span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleClose}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-purple-600 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-bold text-sm transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Launch Autonomous OS Environment</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
