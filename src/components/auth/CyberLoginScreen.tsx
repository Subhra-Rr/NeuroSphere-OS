import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Cpu,
  Lock,
  User,
  Zap,
  Fingerprint,
  Sparkles,
  Terminal,
  Activity,
  CheckCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Radio,
  Globe,
  KeyRound,
  Upload,
  Camera,
  CheckCircle2,
} from 'lucide-react';
import { UserRole, UserSession } from '../../types';
import { saveUserSession, sanitizeDisplayName, formatCleanNameFromEmail } from '../../utils/sessionStorage';

interface CyberLoginScreenProps {
  onLoginSuccess: (session: UserSession) => void;
}

const DEMO_PRESETS: {
  role: UserRole;
  name: string;
  email: string;
  badge: string;
  avatarBg: string;
  permissions: string[];
  description: string;
}[] = [
  {
    role: 'Student',
    name: 'S. D. Sabat',
    email: 'sdsabat2006@gmail.com',
    badge: 'Senior Candidate - CS & AI',
    avatarBg: 'bg-indigo-600',
    permissions: ['read', 'write', 'execute', 'ai_planner'],
    description: 'Full access to Digital Twin, Knowledge Graph, SRS, & Project Builder.',
  },
  {
    role: 'Faculty',
    name: 'Prof. Sarah Vance',
    email: 'sarah.vance@neurosphere.edu',
    badge: 'Faculty Chair - CS & Neural AI',
    avatarBg: 'bg-purple-600',
    permissions: ['read', 'write', 'admin', 'research_vault'],
    description: 'Curriculum oversight, paper vault, research management & grade predictor.',
  },
  {
    role: 'Mentor',
    name: 'David K. Chen',
    email: 'david.chen@techmentor.io',
    badge: 'Principal Systems Architect',
    avatarBg: 'bg-emerald-600',
    permissions: ['read', 'write', 'review', 'student_analytics'],
    description: 'Conduct code reviews, mock interviews, and career roadmap guidance.',
  },
  {
    role: 'Recruiter',
    name: 'Samantha Wright',
    email: 'samantha.w@globaltalent.com',
    badge: 'Lead Tech Recruiter',
    avatarBg: 'bg-amber-600',
    permissions: ['read', 'placement_radar', 'ats_scanner'],
    description: 'Evaluate ATS resume matches, placement radar metrics & coding rank.',
  },
  {
    role: 'Administrator',
    name: 'System Admin',
    email: 'admin@neurosphere.edu',
    badge: 'SecOps & System Root',
    avatarBg: 'bg-rose-600',
    permissions: ['read', 'write', 'execute', 'admin_access', 'audit_logs'],
    description: 'System diagnostics, RBAC security policy, JWT signing & audit logs.',
  },
  {
    role: 'Alumni',
    name: 'Marcus Brody',
    email: 'marcus.brody@alumni.org',
    badge: 'Alumni Network & Investor',
    avatarBg: 'bg-cyan-600',
    permissions: ['read', 'campus_network', 'project_marketplace'],
    description: 'Campus project sponsorship, alumni referrals, and research grants.',
  },
];

export const CyberLoginScreen: React.FC<CyberLoginScreenProps> = ({ onLoginSuccess }) => {
  const [bootStep, setBootStep] = useState<number>(0);
  const [isBooting, setIsBooting] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'presets' | 'credentials' | 'biometric'>('presets');
  
  // Credentials state
  const [email, setEmail] = useState('alex.rivera@neurosphere.edu');
  const [password, setPassword] = useState('••••••••••••');
  const [selectedRole, setSelectedRole] = useState<UserRole>('Student');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Biometric scanner state
  const [isScanningBiometric, setIsScanningBiometric] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  // Google OAuth Popup Modal state
  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);
  const [googleCustomEmail, setGoogleCustomEmail] = useState('');
  const [googleCustomName, setGoogleCustomName] = useState('');
  const [googleCustomAvatarUrl, setGoogleCustomAvatarUrl] = useState<string | null>(null);
  const [googleAvatarFileName, setGoogleAvatarFileName] = useState<string | null>(null);
  const [isVerifyingGoogleToken, setIsVerifyingGoogleToken] = useState(false);

  const handleGoogleAvatarFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file (PNG, JPG, WEBP, GIF, SVG)');
      return;
    }

    const reader = new FileReader();
    reader.onload = (evt) => {
      const dataUrl = evt.target?.result as string;
      if (dataUrl) {
        setGoogleCustomAvatarUrl(dataUrl);
        setGoogleAvatarFileName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const formatCleanNameFromEmail = (emailStr: string): string => {
    if (!emailStr) return '';
    const prefix = emailStr.split('@')[0];
    if (!prefix) return '';

    const words = prefix
      .replace(/[0-9]/g, '')
      .replace(/[\._\-]+/g, ' ')
      .trim()
      .split(/\s+/);

    const clean = words
      .filter((w) => w.length > 0)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(' ');

    return clean || prefix;
  };

  const handleGoogleEmailChange = (val: string) => {
    setGoogleCustomEmail(val);
    // Auto-suggest name if name input is empty or matches previous auto-suggestion
    const derived = formatCleanNameFromEmail(val);
    if (!googleCustomName || googleCustomName === formatCleanNameFromEmail(googleCustomEmail)) {
      setGoogleCustomName(derived);
    }
  };

  const handleGoogleSignInClick = () => {
    setIsGoogleModalOpen(true);
  };

  const handleConfirmGoogleUser = (googleName: string, googleEmail: string, avatarUrlOverride?: string) => {
    setIsVerifyingGoogleToken(true);
    setIsAuthenticating(true);

    const finalAvatar = avatarUrlOverride || googleCustomAvatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80';

    setTimeout(() => {
      const cleanName = sanitizeDisplayName(googleName, googleEmail);
      const session: UserSession = {
        id: `usr-google-${Math.floor(1000 + Math.random() * 9000)}`,
        name: cleanName,
        email: googleEmail,
        role: 'Student',
        avatarUrl: finalAvatar,
        givenName: cleanName.split(' ')[0] || cleanName,
        token: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.google_oauth_verified`,
        permissions: ['read', 'write', 'execute', 'ai_planner', 'research_vault'],
      };

      saveUserSession(session);
      setIsVerifyingGoogleToken(false);
      setIsGoogleModalOpen(false);
      onLoginSuccess(session);
    }, 900);
  };

  // Boot sequence messages
  const bootLogs = [
    'INITIALIZING NEUROSPHERE KERNEL v4.9.2...',
    'ALLOCATING QUANTUM-SAFE MEMORY VAULT...',
    'CONNECTING GEMINI 2.5 NEURAL INFERENCE ENGINE...',
    'VERIFYING CRYPTOGRAPHIC JWT ATTESTATION...',
    'SYSTEM READY. AWAITING USER BIOMETRICS OR PASSKEY...',
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (bootStep < bootLogs.length - 1) {
      timer = setTimeout(() => {
        setBootStep((prev) => prev + 1);
      }, 350);
    } else {
      setTimeout(() => setIsBooting(false), 200);
    }
    return () => clearTimeout(timer);
  }, [bootStep]);

  const handlePresetSelect = (preset: typeof DEMO_PRESETS[0]) => {
    setIsAuthenticating(true);
    setAuthError(null);

    setTimeout(() => {
      const cleanName = sanitizeDisplayName(preset.name, preset.email);
      const session: UserSession = {
        id: `usr-${Math.floor(100 + Math.random() * 900)}`,
        name: cleanName,
        email: preset.email,
        role: preset.role,
        givenName: cleanName.split(' ')[0] || cleanName,
        token: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${preset.role.toLowerCase()}_active`,
        permissions: preset.permissions,
      };

      saveUserSession(session);
      onLoginSuccess(session);
    }, 600);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setAuthError('Please provide valid academic credentials.');
      return;
    }

    setIsAuthenticating(true);
    setAuthError(null);

    setTimeout(() => {
      const cleanName = sanitizeDisplayName('', email);
      const session: UserSession = {
        id: `usr-credential-${Math.floor(1000 + Math.random() * 9000)}`,
        name: cleanName,
        email: email,
        role: selectedRole,
        givenName: cleanName.split(' ')[0] || cleanName,
        token: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.user_verified`,
        permissions: ['read', 'write', 'execute', 'ai_planner'],
      };

      saveUserSession(session);
      onLoginSuccess(session);
    }, 600);
  };

  const triggerBiometricScan = () => {
    setIsScanningBiometric(true);
    setScanProgress(0);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            handlePresetSelect(DEMO_PRESETS[0]);
          }, 300);
          return 100;
        }
        return prev + 12;
      });
    }, 80);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-cyan-500 selection:text-slate-950 font-sans relative overflow-hidden">
      {/* Background Animated Cyber Ambient Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,_rgba(14,165,233,0.15),_transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* Top OS Branding Bar */}
      <header className="px-6 py-4 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 p-[1px] shadow-lg shadow-cyan-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-cyan-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 text-lg">
                NEUROSPHERE OS
              </span>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-cyan-950/80 text-cyan-400 border border-cyan-800/60 font-semibold">
                v4.9 Enterprise
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono">Autonomous Academic & Research Operating System</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-6 font-mono text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Radio className="w-3.5 h-3.5 text-emerald-400 animate-ping" />
            <span>NODE ID: <strong className="text-slate-200">US-EAST-AI-09</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>ENCRYPTION: <strong className="text-slate-200">AES-256-GCM</strong></span>
          </div>
        </div>
      </header>

      {/* Main Authentication Container */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 z-10">
        <div className="w-full max-w-xl bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl shadow-cyan-950/40 p-6 sm:p-8 relative overflow-hidden">
          {/* Top Decorative Cyber Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500" />

          {/* Boot Terminal Screen if booting */}
          {isBooting ? (
            <div className="space-y-4 py-8">
              <div className="flex items-center gap-3 text-cyan-400 font-mono text-sm font-semibold">
                <Terminal className="w-5 h-5 animate-spin" />
                <span>SYSTEM BOOT INITIALIZATION...</span>
              </div>
              <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-2 text-slate-300">
                {bootLogs.slice(0, bootStep + 1).map((log, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-cyan-500">&gt;</span>
                    <span className={idx === bootStep ? 'text-cyan-300 font-bold' : 'text-slate-400'}>{log}</span>
                    {idx === bootStep && <span className="inline-block w-2 h-4 bg-cyan-400 animate-pulse ml-1" />}
                  </div>
                ))}
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-indigo-500 h-full transition-all duration-300"
                  style={{ width: `${((bootStep + 1) / bootLogs.length) * 100}%` }}
                />
              </div>
            </div>
          ) : (
            <div>
              {/* Header Title */}
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 mb-3 shadow-inner">
                  <Lock className="w-7 h-7" />
                </div>
                <h1 className="text-2xl font-bold text-slate-100 tracking-tight">System Security Gate</h1>
                <p className="text-xs text-slate-400 mt-1 font-mono">Authenticate with your Google Account to unseal OS workspace</p>
              </div>

              {/* PRIMARY: Featured Google Sign-In Button */}
              <div className="mb-6 space-y-3">
                <button
                  type="button"
                  disabled={isAuthenticating}
                  onClick={handleGoogleSignInClick}
                  className="w-full py-3.5 px-4 bg-white hover:bg-slate-100 text-slate-900 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-3 relative overflow-hidden group cursor-pointer border border-slate-200"
                >
                  {/* Google SVG Logo */}
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span className="text-sm tracking-wide">
                    {isAuthenticating ? 'Connecting to Google OAuth...' : 'Sign in with Google'}
                  </span>
                </button>

                <div className="relative flex items-center justify-center my-4">
                  <div className="border-t border-slate-800 w-full" />
                  <span className="bg-slate-900 px-3 text-[11px] font-mono text-slate-500 uppercase tracking-wider shrink-0">
                    Or select persona / passkey
                  </span>
                  <div className="border-t border-slate-800 w-full" />
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex border-b border-slate-800 mb-6 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setActiveTab('presets')}
                  className={`flex-1 py-2.5 text-center font-medium transition-colors border-b-2 ${
                    activeTab === 'presets'
                      ? 'border-cyan-400 text-cyan-400 bg-cyan-500/5'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 inline mr-1.5" />
                  Quick Personas
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('credentials')}
                  className={`flex-1 py-2.5 text-center font-medium transition-colors border-b-2 ${
                    activeTab === 'credentials'
                      ? 'border-cyan-400 text-cyan-400 bg-cyan-500/5'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <KeyRound className="w-3.5 h-3.5 inline mr-1.5" />
                  Passkey / Login
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('biometric')}
                  className={`flex-1 py-2.5 text-center font-medium transition-colors border-b-2 ${
                    activeTab === 'biometric'
                      ? 'border-cyan-400 text-cyan-400 bg-cyan-500/5'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Fingerprint className="w-3.5 h-3.5 inline mr-1.5" />
                  Biometric Scan
                </button>
              </div>

              {/* TAB 1: PRESET DEMO PERSONAS */}
              {activeTab === 'presets' && (
                <div className="space-y-3">
                  <p className="text-xs text-slate-400 font-mono mb-2">1-Click Instant Login Profiles:</p>
                  {DEMO_PRESETS.map((preset) => (
                    <button
                      key={preset.email}
                      type="button"
                      disabled={isAuthenticating}
                      onClick={() => handlePresetSelect(preset)}
                      className="w-full text-left p-4 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-cyan-500/60 hover:bg-slate-800/50 transition-all group relative overflow-hidden flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg ${preset.avatarBg} text-white flex items-center justify-center font-bold text-sm shadow-md`}>
                          {preset.name.charAt(0)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-slate-100 text-sm group-hover:text-cyan-300 transition-colors">
                              {preset.name}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                              {preset.role}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 font-mono mt-0.5">{preset.badge}</p>
                          <p className="text-[11px] text-slate-500 line-clamp-1 mt-1">{preset.description}</p>
                        </div>
                      </div>

                      <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 group-hover:border-cyan-400/80 group-hover:bg-cyan-500 text-slate-400 group-hover:text-slate-950 flex items-center justify-center transition-all ml-2 shrink-0">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* TAB 2: MANUAL CREDENTIALS */}
              {activeTab === 'credentials' && (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">Role Permission Level</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['Student', 'TeachingAssistant', 'Professor'] as UserRole[]).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setSelectedRole(r)}
                          className={`py-2 px-2 text-xs font-mono rounded-lg border text-center transition-all ${
                            selectedRole === r
                              ? 'bg-cyan-500/10 border-cyan-400 text-cyan-300 font-bold'
                              : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">Academic Email Address</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="user@neurosphere.edu"
                        className="w-full bg-slate-950/80 border border-slate-800 rounded-xl py-2.5 pl-9 pr-4 text-sm text-slate-100 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">Security Passkey / Password</label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter passcode"
                        className="w-full bg-slate-950/80 border border-slate-800 rounded-xl py-2.5 pl-9 pr-10 text-sm text-slate-100 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 text-slate-500 hover:text-slate-300"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="rounded bg-slate-950 border-slate-800 text-cyan-500 focus:ring-0"
                      />
                      <span>Persist JWT Session</span>
                    </label>
                    <span className="text-cyan-400 hover:underline cursor-pointer">Forgot PIN?</span>
                  </div>

                  {authError && (
                    <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono rounded-lg">
                      {authError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isAuthenticating}
                    className="w-full py-3 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold rounded-xl shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 transition-all"
                  >
                    {isAuthenticating ? (
                      <>
                        <Zap className="w-4 h-4 animate-spin text-slate-950" />
                        <span>VERIFYING JWT & SEEDING SESSION...</span>
                      </>
                    ) : (
                      <>
                        <span>INITIALIZE OS SESSION</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* TAB 3: BIOMETRIC SIMULATOR */}
              {activeTab === 'biometric' && (
                <div className="text-center py-6 space-y-6">
                  <p className="text-xs text-slate-400 font-mono">Touch or scan below to authenticate via Quantum Biometrics</p>

                  <div className="relative inline-block">
                    <button
                      type="button"
                      disabled={isScanningBiometric || isAuthenticating}
                      onClick={triggerBiometricScan}
                      className={`w-28 h-28 rounded-full border-2 flex items-center justify-center transition-all ${
                        isScanningBiometric
                          ? 'border-cyan-400 bg-cyan-500/20 shadow-lg shadow-cyan-500/50 scale-105'
                          : 'border-slate-700 bg-slate-950 hover:border-cyan-400/80 hover:bg-slate-900'
                      }`}
                    >
                      <Fingerprint className={`w-14 h-14 ${isScanningBiometric ? 'text-cyan-300 animate-pulse' : 'text-slate-400'}`} />
                    </button>

                    {/* Scanning Laser Beam */}
                    {isScanningBiometric && (
                      <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
                        <div
                          className="w-full h-1 bg-cyan-400 shadow-[0_0_12px_#38bdf8] transition-all"
                          style={{ marginTop: `${scanProgress}%` }}
                        />
                      </div>
                    )}
                  </div>

                  <div>
                    {isScanningBiometric ? (
                      <div className="space-y-2">
                        <p className="text-xs font-mono text-cyan-300 animate-pulse">
                          SCANNING FACIAL & RETINAL GEOMETRY... {scanProgress}%
                        </p>
                        <div className="w-48 mx-auto bg-slate-800 h-1 rounded-full overflow-hidden">
                          <div className="bg-cyan-400 h-full transition-all" style={{ width: `${scanProgress}%` }} />
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={triggerBiometricScan}
                        className="text-xs font-mono text-cyan-400 hover:underline"
                      >
                        [ Click Sensor to Scan Touch ID ]
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Footer System Status */}
      <footer className="px-6 py-3 border-t border-slate-800/80 bg-slate-900/60 backdrop-blur-md text-xs font-mono text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2 z-10">
        <div>
          <span>© 2026 NeuroSphere Academic OS Engine • Zero-Trust Protected</span>
        </div>
        <div className="flex items-center gap-4 text-slate-400">
          <span className="flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            Core API: Healthy
          </span>
          <span className="flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-cyan-400" />
            Gemini 2.5: Connected
          </span>
        </div>
      </footer>

      {/* GOOGLE OAUTH OFFICIAL ACCOUNT SELECTOR MODAL */}
      {isGoogleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200 p-6 relative overflow-hidden font-sans">
            {/* Top Google Header */}
            <div className="text-center pb-4 border-b border-slate-100">
              <div className="inline-flex items-center justify-center mb-2">
                <svg className="w-8 h-8" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">Sign in with Google</h2>
              <p className="text-xs text-slate-500 mt-0.5">to continue to <strong className="text-slate-800">NeuroSphere OS</strong></p>
            </div>

            {/* Google Accounts List & Avatar Picker */}
            <div className="py-4 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider px-1">Choose an account</p>
                <label
                  htmlFor="google-modal-avatar-file"
                  className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-[11px] font-medium transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Upload className="w-3.5 h-3.5 text-blue-600" />
                  <span>Choose Avatar from System</span>
                </label>
                <input
                  type="file"
                  id="google-modal-avatar-file"
                  accept="image/*"
                  onChange={handleGoogleAvatarFileUpload}
                  className="hidden"
                />
              </div>

              {googleCustomAvatarUrl && (
                <div className="p-2.5 rounded-xl bg-blue-50/80 border border-blue-200 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={googleCustomAvatarUrl}
                      alt="System Avatar Preview"
                      className="w-9 h-9 rounded-full object-cover border-2 border-blue-500 shadow-sm"
                    />
                    <div>
                      <p className="text-xs font-semibold text-slate-900 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Custom System Avatar Loaded
                      </p>
                      <p className="text-[10px] text-slate-500 truncate max-w-[200px]">
                        {googleAvatarFileName || 'System image ready for session'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setGoogleCustomAvatarUrl(null);
                      setGoogleAvatarFileName(null);
                    }}
                    className="text-[10px] text-rose-600 hover:underline font-medium"
                  >
                    Reset
                  </button>
                </div>
              )}

              {/* Active Google Account Option */}
              <button
                type="button"
                disabled={isVerifyingGoogleToken}
                onClick={() => handleConfirmGoogleUser('S. D. Sabat', 'sdsabat2006@gmail.com')}
                className="w-full text-left p-3.5 rounded-xl hover:bg-slate-50 border border-slate-200/80 hover:border-blue-500/50 transition-all flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  {googleCustomAvatarUrl ? (
                    <img
                      src={googleCustomAvatarUrl}
                      alt="S. D. Sabat"
                      className="w-10 h-10 rounded-full object-cover shadow-sm ring-2 ring-blue-500"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-sm ring-2 ring-blue-100">
                      S
                    </div>
                  )}
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-slate-900 text-sm group-hover:text-blue-600 transition-colors">
                        S. D. Sabat
                      </span>
                      <span className="px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 text-[10px] font-medium border border-emerald-200">
                        Active Google Account
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">sdsabat2006@gmail.com</p>
                  </div>
                </div>
                <div className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>

              {/* Custom Google Account Option Form */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs text-slate-700 font-semibold block">Or sign in with another Google account:</label>
                  <span className="text-[10px] text-slate-400">Specify Display Name & Email</span>
                </div>

                <div className="space-y-2">
                  <div>
                    <label className="text-[11px] font-medium text-slate-500 block mb-1">Full Name / Display Name:</label>
                    <input
                      type="text"
                      value={googleCustomName}
                      onChange={(e) => setGoogleCustomName(e.target.value)}
                      placeholder="e.g. Subhradeet Sabat"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-medium text-slate-500 block mb-1">Google Email ID:</label>
                    <input
                      type="email"
                      value={googleCustomEmail}
                      onChange={(e) => handleGoogleEmailChange(e.target.value)}
                      placeholder="your.email@gmail.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white font-mono"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!googleCustomEmail || isVerifyingGoogleToken}
                  onClick={() => {
                    const finalName =
                      googleCustomName.trim() ||
                      formatCleanNameFromEmail(googleCustomEmail) ||
                      'Google User';
                    handleConfirmGoogleUser(finalName, googleCustomEmail.trim());
                  }}
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Sign In as {googleCustomName.trim() || 'Google User'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Verifying Spinner or Cancel Footer */}
            {isVerifyingGoogleToken ? (
              <div className="py-3 px-4 bg-blue-50 rounded-xl border border-blue-200 text-blue-800 text-xs font-mono flex items-center justify-center gap-2">
                <Zap className="w-4 h-4 animate-spin text-blue-600" />
                <span>EXCHANGING OAUTH 2.0 TOKENS & VERIFYING ID...</span>
              </div>
            ) : (
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>To continue, Google will share your profile with NeuroSphere OS.</span>
                <button
                  type="button"
                  onClick={() => setIsGoogleModalOpen(false)}
                  className="text-slate-600 hover:text-slate-900 font-medium hover:underline"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
