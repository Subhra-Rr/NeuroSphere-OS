import React, { useState, useEffect } from 'react';
import {
  X,
  User,
  Sparkles,
  Camera,
  Shield,
  Target,
  Clock,
  HeartPulse,
  Save,
  CheckCircle2,
  Sliders,
  Code2,
  Bot,
  GraduationCap,
  Briefcase,
  Award,
  BookOpen,
  Upload,
  FolderPlus,
  Image as ImageIcon,
} from 'lucide-react';
import { UserSession, UserRole, UserPreferences } from '../../types';
import { saveUserSession, sanitizeDisplayName } from '../../utils/sessionStorage';

interface ProfileSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userSession: UserSession;
  onUpdateSession: (updatedSession: UserSession) => void;
}

const PRESET_AVATARS = [
  { id: 'av1', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', label: 'Cyber Tech' },
  { id: 'av2', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', label: 'Architect' },
  { id: 'av3', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', label: 'Researcher' },
  { id: 'av4', url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80', label: 'Lead Dev' },
  { id: 'av5', url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80', label: 'Quantum AI' },
];

const ROLES_LIST: { role: UserRole; label: string; desc: string; icon: any }[] = [
  { role: 'Student', label: 'Student', desc: 'Focus on courses, skill mastery & SRS memory', icon: GraduationCap },
  { role: 'Faculty', label: 'Faculty / Professor', desc: 'Manage curriculum, assignments & analytics', icon: BookOpen },
  { role: 'Mentor', label: 'Industry Mentor', desc: 'Guide students, conduct code & project reviews', icon: Award },
  { role: 'Recruiter', label: 'Recruiter', desc: 'Evaluate placement readiness, ATS & coding radar', icon: Briefcase },
  { role: 'Administrator', label: 'Administrator', desc: 'System metrics, RBAC security & audit logs', icon: Shield },
  { role: 'Alumni', label: 'Alumni Network', desc: 'Share research, job referrals & campus projects', icon: User },
];

const MENTOR_PERSONALITIES = [
  'Senior AI Architect (Technical & Deep)',
  'Professor & Academic Specialist',
  'FAANG Tech Interviewer (Rigorous)',
  'Startup Founder (Fast-paced & Pragmatic)',
  'Cybersecurity Expert (Security First)',
  'Socratic Research Guide (Inquisitive)',
];

export const ProfileSettingsModal: React.FC<ProfileSettingsModalProps> = ({
  isOpen,
  onClose,
  userSession,
  onUpdateSession,
}) => {
  const [displayName, setDisplayName] = useState(userSession.name || '');
  const [email, setEmail] = useState(userSession.email || '');
  const [avatarUrl, setAvatarUrl] = useState(
    userSession.avatarUrl || PRESET_AVATARS[0].url
  );
  const [role, setRole] = useState<UserRole>(userSession.role || 'Student');

  // Custom Preferences
  const [targetRole, setTargetRole] = useState(
    userSession.preferences?.targetRole || 'AI & Distributed Systems Architect'
  );
  const [techStackInput, setTechStackInput] = useState(
    (userSession.preferences?.primaryTechStack || ['React', 'TypeScript', 'Node.js', 'PyTorch']).join(', ')
  );
  const [preferredMentor, setPreferredMentor] = useState(
    userSession.preferences?.preferredMentor || MENTOR_PERSONALITIES[0]
  );
  const [dailyHours, setDailyHours] = useState<number>(
    userSession.preferences?.dailyStudyHours || 4
  );
  const [wellnessAlerts, setWellnessAlerts] = useState<boolean>(
    userSession.preferences?.wellnessAlerts ?? true
  );

  const [isSaved, setIsSaved] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleSystemFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (PNG, JPG, WEBP, GIF, SVG)');
      return;
    }

    if (file.size > 12 * 1024 * 1024) {
      setUploadError('Selected image exceeds 12MB limit.');
      return;
    }

    setUploadError(null);
    const reader = new FileReader();
    reader.onload = (evt) => {
      const dataUrl = evt.target?.result as string;
      if (dataUrl) {
        setAvatarUrl(dataUrl);
        setUploadedFileName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (isOpen) {
      setDisplayName(userSession.name || '');
      setEmail(userSession.email || '');
      setAvatarUrl(userSession.avatarUrl || PRESET_AVATARS[0].url);
      setRole(userSession.role || 'Student');
      setTargetRole(userSession.preferences?.targetRole || 'AI & Distributed Systems Architect');
      setTechStackInput(
        (userSession.preferences?.primaryTechStack || ['React', 'TypeScript', 'Node.js', 'PyTorch']).join(', ')
      );
      setPreferredMentor(userSession.preferences?.preferredMentor || MENTOR_PERSONALITIES[0]);
      setDailyHours(userSession.preferences?.dailyStudyHours || 4);
      setWellnessAlerts(userSession.preferences?.wellnessAlerts ?? true);
      setIsSaved(false);
    }
  }, [isOpen, userSession]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeDisplayName(displayName, email);

    const updatedPreferences: UserPreferences = {
      targetRole: targetRole.trim(),
      primaryTechStack: techStackInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      preferredMentor,
      dailyStudyHours: Number(dailyHours),
      wellnessAlerts,
      themeStyle: 'cyberpunk',
    };

    const updatedSession: UserSession = {
      ...userSession,
      name: cleanName,
      email: email.trim(),
      role,
      avatarUrl,
      givenName: cleanName.split(' ')[0] || cleanName,
      preferences: updatedPreferences,
    };

    saveUserSession(updatedSession);
    onUpdateSession(updatedSession);
    setIsSaved(true);

    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100 font-mono tracking-wider">
                PROFILE & LEARNING PREFERENCES
              </h2>
              <p className="text-xs text-slate-400">
                Customize display name, role permissions, and AI mentor settings
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {/* Section 1: Avatar & Basic Info */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <User className="w-4 h-4" /> 1. Identity & Avatar
            </h3>

            <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <label
                htmlFor="modal-avatar-file-input"
                className="relative group cursor-pointer shrink-0"
                title="Click to choose avatar image from your system"
              >
                <img
                  src={avatarUrl}
                  alt={displayName}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-cyan-500/50 shadow-md transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-950/75 rounded-2xl flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity p-1 text-center">
                  <Camera className="w-5 h-5 text-cyan-400 mb-0.5" />
                  <span className="text-[8px] font-mono font-bold text-cyan-300">Choose File</span>
                </div>
              </label>

              <input
                type="file"
                id="modal-avatar-file-input"
                accept="image/*"
                onChange={handleSystemFileUpload}
                className="hidden"
              />

              <div className="flex-1 w-full space-y-2.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <label className="text-[11px] font-semibold text-slate-300">
                    Select Avatar:
                  </label>
                  <label
                    htmlFor="modal-avatar-file-input"
                    className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 hover:from-cyan-500/30 hover:to-purple-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
                  >
                    <Upload className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Choose Avatar From System</span>
                  </label>
                </div>

                {uploadedFileName && (
                  <div className="text-[10px] font-mono text-emerald-400 flex items-center gap-1.5 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/30">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">Loaded system image: <strong>{uploadedFileName}</strong></span>
                  </div>
                )}

                {uploadError && (
                  <div className="text-[10px] font-mono text-rose-400 bg-rose-500/10 px-2.5 py-1 rounded-lg border border-rose-500/30">
                    {uploadError}
                  </div>
                )}

                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 font-mono">Or select preset avatar:</span>
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {PRESET_AVATARS.map((av) => (
                      <button
                        key={av.id}
                        type="button"
                        onClick={() => {
                          setAvatarUrl(av.url);
                          setUploadedFileName(null);
                        }}
                        className={`relative p-0.5 rounded-lg border transition-all cursor-pointer ${
                          avatarUrl === av.url ? 'border-cyan-400 scale-105 ring-2 ring-cyan-500/30' : 'border-slate-800 opacity-60 hover:opacity-100'
                        }`}
                        title={av.label}
                      >
                        <img src={av.url} alt={av.label} className="w-8 h-8 rounded-md object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                <input
                  type="text"
                  value={avatarUrl}
                  onChange={(e) => {
                    setAvatarUrl(e.target.value);
                    setUploadedFileName(null);
                  }}
                  placeholder="Or paste image URL (https://...)"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs font-mono focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                  Display Name (Shown across OS):
                </label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="e.g. Subhradeet Sabat"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 font-semibold focus:outline-none focus:border-cyan-500 text-xs"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                  Account Email ID:
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 font-mono focus:outline-none focus:border-cyan-500 text-xs"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Platform Role Selection */}
          <div className="space-y-3 pt-2 border-t border-slate-800">
            <h3 className="text-xs font-mono font-bold text-purple-400 uppercase tracking-widest flex items-center gap-2">
              <Shield className="w-4 h-4" /> 2. System Role & Access Permissions
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {ROLES_LIST.map((r) => {
                const Icon = r.icon;
                const isSelected = role === r.role;
                return (
                  <button
                    key={r.role}
                    type="button"
                    onClick={() => setRole(r.role)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-purple-500/15 border-purple-500 text-purple-200 shadow-[0_0_12px_rgba(168,85,247,0.2)]'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-purple-400' : 'text-slate-500'}`} />
                      <span className="font-bold text-xs">{r.label}</span>
                    </div>
                    <p className="text-[10px] text-slate-400 leading-tight">{r.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: Learning & AI Preferences */}
          <div className="space-y-4 pt-2 border-t border-slate-800">
            <h3 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2">
              <Target className="w-4 h-4" /> 3. Learning Goals & AI Persona
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-semibold text-slate-300 block mb-1 flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-emerald-400" /> Target Career Role:
                </label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g. AI & Distributed Systems Architect"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-emerald-500 text-xs"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-300 block mb-1 flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-cyan-400" /> Primary Tech Stack (comma separated):
                </label>
                <input
                  type="text"
                  value={techStackInput}
                  onChange={(e) => setTechStackInput(e.target.value)}
                  placeholder="React, TypeScript, PyTorch, Docker..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 font-mono focus:outline-none focus:border-emerald-500 text-xs"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-300 block mb-1 flex items-center gap-1.5">
                  <Bot className="w-3.5 h-3.5 text-purple-400" /> Preferred AI Mentor Personality:
                </label>
                <select
                  value={preferredMentor}
                  onChange={(e) => setPreferredMentor(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-emerald-500 text-xs font-sans cursor-pointer"
                >
                  {MENTOR_PERSONALITIES.map((mp) => (
                    <option key={mp} value={mp}>
                      {mp}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-300 block mb-1 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" /> Daily Focus Target (Hours):
                </label>
                <input
                  type="number"
                  min={1}
                  max={16}
                  value={dailyHours}
                  onChange={(e) => setDailyHours(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-emerald-500 text-xs font-mono"
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <div className="flex items-center gap-2.5">
                <HeartPulse className="w-4 h-4 text-rose-400" />
                <div>
                  <span className="font-semibold text-slate-200 block">Cognitive Wellness & Burnout Alerts</span>
                  <span className="text-[10px] text-slate-400 block">
                    Receive proactive breaks when study fatigue crosses 60%
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={wellnessAlerts}
                onChange={(e) => setWellnessAlerts(e.target.checked)}
                className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
              />
            </div>
          </div>

          {/* Footer Save Button */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold cursor-pointer transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-purple-600 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-bold transition-all shadow-lg flex items-center gap-2 cursor-pointer"
            >
              {isSaved ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-slate-950 animate-bounce" />
                  <span>Saved & Applied!</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Preferences & Update OS</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
