import React, { useState, useEffect } from 'react';
import { Cpu, Terminal, Sparkles, Activity, ShieldCheck, Zap, Search, LogOut, Lock, Bell } from 'lucide-react';
import { safeFetchJson } from '../../utils/api';

interface HeaderProps {
  onOpenCommandPalette: () => void;
  onOpenTerminal: () => void;
  onOpenSecurityModal: () => void;
  onOpenProfileModal?: () => void;
  onOpenNotifications?: () => void;
  unreadNotificationsCount?: number;
  onLogout?: () => void;
  userName?: string;
  userAvatarUrl?: string;
  activeRole?: string;
  activeModule: string;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenCommandPalette,
  onOpenTerminal,
  onOpenSecurityModal,
  onOpenProfileModal,
  onOpenNotifications,
  unreadNotificationsCount = 0,
  onLogout,
  userName = 'S. D. Sabat',
  userAvatarUrl,
  activeRole = 'Student',
  activeModule,
}) => {

  const [latency, setLatency] = useState<number>(18);
  const [memoryUsage, setMemoryUsage] = useState<number>(42);
  const [aiReady, setAiReady] = useState<boolean>(true);

  useEffect(() => {
    // Check real backend status
    safeFetchJson('/api/system/health').then((data) => {
      if (data?.memory?.heapUsedMB) {
        setMemoryUsage(data.memory.heapUsedMB);
      }
      if (typeof data?.aiEngineReady === 'boolean') {
        setAiReady(data.aiEngineReady);
      }
    });

    const interval = setInterval(() => {
      setLatency(15 + Math.floor(Math.random() * 8));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 py-3 text-slate-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand & Active Domain */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 via-purple-500/20 to-slate-900 border border-cyan-500/40 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            <Cpu className="w-5 h-5 animate-pulse" />
            <span className="absolute -bottom-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-wider text-slate-100 font-mono">
                NEUROSPHERE<span className="text-cyan-400">.OS</span>
              </h1>
              <span className="text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
                v4.9.0
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono hidden sm:block">
              Autonomous Academic OS &bull; <span className="text-purple-300 font-semibold">{activeModule}</span>
            </p>
          </div>
        </div>

        {/* System Diagnostics & Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Search / Command Palette Trigger */}
          <button
            onClick={onOpenCommandPalette}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-xs text-slate-300 border border-slate-800 transition-all cursor-pointer font-mono"
            title="Open Command Palette (Cmd+K)"
          >
            <Search className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden md:inline">Command Palette</span>
            <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-950 rounded text-slate-400 border border-slate-800">
              ⌘K
            </kbd>
          </button>

          {/* Live AI Status Pill */}
          <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-900/60 border border-slate-800 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-slate-400">Gemini 2.5:</span>
            <span className={aiReady ? 'text-emerald-400 font-semibold' : 'text-amber-400'}>
              {aiReady ? 'ACTIVE' : 'FALLBACK'}
            </span>
          </div>

          {/* Latency & Memory Pill */}
          <div className="hidden sm:flex items-center gap-3 px-2.5 py-1 rounded-lg bg-slate-900/60 border border-slate-800 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1">
              <Zap className="w-3 h-3 text-cyan-400" />
              {latency}ms
            </span>
            <span className="text-slate-700">|</span>
            <span className="flex items-center gap-1">
              <Activity className="w-3 h-3 text-purple-400" />
              {memoryUsage}MB
            </span>
          </div>

          {/* Notification Center Trigger */}
          {onOpenNotifications && (
            <button
              onClick={onOpenNotifications}
              className="relative p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-all cursor-pointer font-mono flex items-center justify-center"
              title="Central Notification Hub"
            >
              <Bell className="w-4 h-4 text-cyan-400" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-rose-500 text-slate-950 text-[9px] font-mono font-extrabold shadow-sm animate-pulse">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>
          )}

          {/* User Profile / Role Button */}

          <button
            onClick={onOpenProfileModal || onOpenSecurityModal}
            className="flex items-center gap-2 px-2 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-xs text-slate-200 border border-slate-800 font-mono transition-all cursor-pointer"
            title={`Logged in as ${userName} (${activeRole}) - Click to edit Profile Settings`}
          >
            {userAvatarUrl ? (
              <img
                src={userAvatarUrl}
                alt={userName}
                className="w-5 h-5 rounded-full object-cover border border-cyan-400/60 shrink-0"
              />
            ) : (
              <div className="w-5 h-5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 font-bold flex items-center justify-center text-[10px] shrink-0">
                {userName ? userName.charAt(0).toUpperCase() : 'U'}
              </div>
            )}
            <span className="font-semibold text-slate-200 hidden sm:inline max-w-[120px] truncate">{userName}</span>
            <span className="text-[10px] font-bold text-emerald-400">[{activeRole}]</span>
          </button>

          {/* Terminal Launcher */}
          <button
            onClick={onOpenTerminal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600/20 to-purple-600/20 hover:from-cyan-600/30 hover:to-purple-600/30 text-xs text-cyan-300 border border-cyan-500/30 font-mono font-medium transition-all cursor-pointer"
            title="Launch Cyber Terminal"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">ns-sh</span>
          </button>

          {/* Lock OS / Logout Button */}
          {onLogout && (
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-xs text-rose-300 border border-rose-500/30 font-mono transition-all cursor-pointer ml-1"
              title="Lock OS Gate & Switch Persona"
            >
              <Lock className="w-3.5 h-3.5 text-rose-400" />
              <span className="hidden md:inline">Lock OS</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

