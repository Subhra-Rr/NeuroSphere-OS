import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Brain,
  Zap,
  Clock,
  Sparkles,
  Flame,
  Award,
  CheckCircle,
  Activity,
  Sliders,
  Radio,
} from 'lucide-react';
import { FocusSessionLog } from '../../types';

interface FocusEngineViewProps {
  onSessionComplete?: (durationMinutes: number) => void;
}

export const FocusEngineView: React.FC<FocusEngineViewProps> = ({ onSessionComplete }) => {
  // Timer State
  const [timerMinutes, setTimerMinutes] = useState(25);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<'Pomodoro 25m' | 'Deep Focus 50m' | 'Power Sprint 15m'>('Pomodoro 25m');

  // Audio & Binaural State
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [binauralFreq, setBinauralFreq] = useState<number>(14); // 14Hz Alpha
  const [volume, setVolume] = useState<number>(0.3);
  const [soundscape, setSoundscape] = useState<string>('Alpha Waves (14 Hz)');

  // Analytics Logs State
  const [sessions, setSessions] = useState<FocusSessionLog[]>([
    {
      id: 'sess-1',
      timestamp: 'Today, 09:30 AM',
      durationMinutes: 50,
      focusType: 'Deep Focus 50m',
      soundscapeUsed: 'Gamma Peak (40 Hz)',
      binauralFreqHz: 40,
      fatigueDelta: -12,
      productivityScore: 94,
    },
    {
      id: 'sess-2',
      timestamp: 'Yesterday, 04:15 PM',
      durationMinutes: 25,
      focusType: 'Pomodoro 25m',
      soundscapeUsed: 'Alpha Study (14 Hz)',
      binauralFreqHz: 14,
      fatigueDelta: -8,
      productivityScore: 88,
    },
  ]);

  // Audio Web Audio Ref
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscLeftRef = useRef<OscillatorNode | null>(null);
  const oscRightRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  // Timer Effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      stopAudio();
      handleLogSession();
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  // Handle Mode Change
  const handleSetMode = (newMode: 'Pomodoro 25m' | 'Deep Focus 50m' | 'Power Sprint 15m') => {
    setMode(newMode);
    setIsRunning(false);
    stopAudio();
    const mins = newMode === 'Pomodoro 25m' ? 25 : newMode === 'Deep Focus 50m' ? 50 : 15;
    setTimerMinutes(mins);
    setTimeLeft(mins * 60);
  };

  const toggleTimer = () => {
    if (!isRunning) {
      setIsRunning(true);
      startAudio();
    } else {
      setIsRunning(false);
      stopAudio();
    }
  };

  const resetTimer = () => {
    setIsRunning(false);
    stopAudio();
    setTimeLeft(timerMinutes * 60);
  };

  // Web Audio Binaural Synth Logic
  const startAudio = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        audioCtxRef.current = new AudioContextClass();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Base Frequency (200 Hz carrier)
      const baseFreq = 200;
      const leftFreq = baseFreq;
      const rightFreq = baseFreq + binauralFreq;

      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(volume * 0.15, ctx.currentTime);
      gainRef.current = gainNode;

      const merger = ctx.createChannelMerger(2);

      const oscL = ctx.createOscillator();
      oscL.type = 'sine';
      oscL.frequency.setValueAtTime(leftFreq, ctx.currentTime);

      const oscR = ctx.createOscillator();
      oscR.type = 'sine';
      oscR.frequency.setValueAtTime(rightFreq, ctx.currentTime);

      oscL.connect(merger, 0, 0); // left channel
      oscR.connect(merger, 0, 1); // right channel

      merger.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscL.start();
      oscR.start();

      oscLeftRef.current = oscL;
      oscRightRef.current = oscR;
      setIsAudioPlaying(true);
    } catch (e) {
      console.warn('AudioContext initialized or blocked by user gesture:', e);
    }
  };

  const stopAudio = () => {
    if (oscLeftRef.current) {
      try {
        oscLeftRef.current.stop();
        oscLeftRef.current.disconnect();
      } catch {}
      oscLeftRef.current = null;
    }
    if (oscRightRef.current) {
      try {
        oscRightRef.current.stop();
        oscRightRef.current.disconnect();
      } catch {}
      oscRightRef.current = null;
    }
    setIsAudioPlaying(false);
  };

  const handleLogSession = () => {
    const newLog: FocusSessionLog = {
      id: `sess-${Date.now()}`,
      timestamp: 'Just now',
      durationMinutes: timerMinutes,
      focusType: mode,
      soundscapeUsed: soundscape,
      binauralFreqHz: binauralFreq,
      fatigueDelta: -10,
      productivityScore: 92 + Math.floor(Math.random() * 8),
    };
    setSessions((prev) => [newLog, ...prev]);
    if (onSessionComplete) onSessionComplete(timerMinutes);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progressPercentage = ((timerMinutes * 60 - timeLeft) / (timerMinutes * 60)) * 100;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 z-10 relative">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-semibold">
                NEURO-FREQUENCY IMMERSION
              </span>
              <span className="text-xs font-mono text-slate-400">• Binaural Focus Engine</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-100 mt-1">Deep Focus & Binaural Synth</h1>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl">
              Optimize cognitive focus and study retention using real Web Audio binaural frequency synthesis (Alpha, Beta, Gamma) coupled with an interactive Pomodoro timer.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-950/80 p-3 rounded-xl border border-slate-800 font-mono text-xs">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-400 animate-bounce" />
              <div>
                <span className="text-slate-400 block text-[10px]">FOCUS STREAK</span>
                <strong className="text-slate-100 font-bold text-sm">6 DAYS ACTIVE</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Focus Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Timer Canvas */}
        <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
          {/* Mode Tabs */}
          <div className="flex items-center gap-2 mb-8 bg-slate-950 p-1 rounded-xl border border-slate-800 font-mono text-xs">
            {(['Pomodoro 25m', 'Deep Focus 50m', 'Power Sprint 15m'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => handleSetMode(m)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  mode === m
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          {/* Radial Timer Ring */}
          <div className="relative w-64 h-64 flex items-center justify-center my-4">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="128"
                cy="128"
                r="110"
                className="text-slate-800"
                strokeWidth="12"
                stroke="currentColor"
                fill="transparent"
              />
              <circle
                cx="128"
                cy="128"
                r="110"
                className="text-cyan-400 transition-all duration-1000 ease-linear"
                strokeWidth="12"
                strokeDasharray={2 * Math.PI * 110}
                strokeDashoffset={2 * Math.PI * 110 * (1 - progressPercentage / 100)}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-extrabold font-mono tracking-tight text-slate-100">
                {formatTime(timeLeft)}
              </span>
              <span className="text-xs font-mono text-cyan-400 mt-2 flex items-center gap-1">
                <Radio className={`w-3.5 h-3.5 ${isRunning ? 'animate-pulse text-emerald-400' : 'text-slate-500'}`} />
                {isRunning ? 'NEURO SESSION IN PROGRESS' : 'READY TO START'}
              </span>
            </div>
          </div>

          {/* Action Controls */}
          <div className="flex items-center gap-4 mt-6">
            <button
              type="button"
              onClick={toggleTimer}
              className={`px-8 py-3 rounded-xl font-bold font-mono text-sm flex items-center gap-2 shadow-lg transition-all ${
                isRunning
                  ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
                  : 'bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 shadow-cyan-500/25'
              }`}
            >
              {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-slate-950" />}
              <span>{isRunning ? 'PAUSE SESSION' : 'START IMMERSION'}</span>
            </button>

            <button
              type="button"
              onClick={resetTimer}
              className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors"
              title="Reset Timer"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Binaural Frequency Controls & History */}
        <div className="space-y-6">
          {/* Binaural Synth Controls */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-cyan-400" />
                <h2 className="font-bold text-slate-200 text-sm">BINAURAL SYNTH</h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (isAudioPlaying) stopAudio();
                  else startAudio();
                }}
                className={`p-2 rounded-lg font-mono text-xs flex items-center gap-1.5 transition-colors ${
                  isAudioPlaying
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {isAudioPlaying ? <Volume2 className="w-4 h-4 text-emerald-400 animate-pulse" /> : <VolumeX className="w-4 h-4" />}
                <span>{isAudioPlaying ? 'AUDIO ON' : 'AUDIO OFF'}</span>
              </button>
            </div>

            {/* Frequency Selectors */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-slate-400 block">Target Brainwave State</label>
              <div className="space-y-2">
                {[
                  { name: 'Alpha Waves (10 Hz)', freq: 10, desc: 'Study memory, deep learning, reduced stress' },
                  { name: 'Beta Focus (20 Hz)', freq: 20, desc: 'High attention, code debugging, math logic' },
                  { name: 'Gamma Peak (40 Hz)', freq: 40, desc: 'Peak cognitive processing & spatial recall' },
                ].map((b) => (
                  <button
                    key={b.freq}
                    type="button"
                    onClick={() => {
                      setBinauralFreq(b.freq);
                      setSoundscape(b.name);
                      if (isAudioPlaying) {
                        stopAudio();
                        setTimeout(startAudio, 100);
                      }
                    }}
                    className={`w-full text-left p-3 rounded-xl border font-mono text-xs transition-all ${
                      binauralFreq === b.freq
                        ? 'bg-cyan-500/10 border-cyan-400 text-cyan-300 font-bold'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{b.name}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">{b.freq} Hz</span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1 font-sans">{b.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Volume Slider */}
            <div>
              <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
                <span>Volume Output</span>
                <span>{Math.round(volume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setVolume(val);
                  if (gainRef.current && audioCtxRef.current) {
                    gainRef.current.gain.setValueAtTime(val * 0.15, audioCtxRef.current.currentTime);
                  }
                }}
                className="w-full accent-cyan-400 bg-slate-950 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Session Logs */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Clock className="w-4 h-4 text-purple-400" />
              <h2 className="font-bold text-slate-200 text-sm">RECENT FOCUS LOGS</h2>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto">
              {sessions.map((sess) => (
                <div key={sess.id} className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl flex items-center justify-between text-xs font-mono">
                  <div>
                    <strong className="text-slate-200 block">{sess.focusType}</strong>
                    <span className="text-[10px] text-slate-400">{sess.soundscapeUsed}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-emerald-400 font-bold block">+{sess.productivityScore} XP</span>
                    <span className="text-[10px] text-slate-500">{sess.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
