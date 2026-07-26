import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Key,
  Lock,
  UserCheck,
  X,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Eye,
  FileCode,
} from 'lucide-react';
import { UserRole, UserSession, SecurityAuditLog } from '../../types';
import { safeFetchJson } from '../../utils/api';

interface SecurityAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSession: UserSession;
  onUpdateSession: (newSession: UserSession) => void;
}

export const SecurityAuthModal: React.FC<SecurityAuthModalProps> = ({
  isOpen,
  onClose,
  currentSession,
  onUpdateSession,
}) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(currentSession.role);
  const [nameInput, setNameInput] = useState(currentSession.name);
  const [emailInput, setEmailInput] = useState(currentSession.email);
  const [auditLogs, setAuditLogs] = useState<SecurityAuditLog[]>([]);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setNameInput(currentSession.name);
      setEmailInput(currentSession.email);
      setSelectedRole(currentSession.role);
      fetchAuditLogs();
    }
  }, [isOpen, currentSession]);

  const fetchAuditLogs = async () => {
    try {
      const data = await safeFetchJson('/api/security/audit');
      if (data?.success && data?.auditLogs) {
        setAuditLogs(data.auditLogs);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRoleChange = async () => {
    setIsLoggingIn(true);
    try {
      const updatedUser: UserSession = {
        ...currentSession,
        name: nameInput.trim() || currentSession.name,
        email: emailInput.trim() || currentSession.email,
        role: selectedRole,
      };

      localStorage.setItem('neurosphere_session', JSON.stringify(updatedUser));
      onUpdateSession(updatedUser);
      await fetchAuditLogs();
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoggingIn(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-2xl p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6 font-sans text-xs">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold font-sans text-slate-100">
                Security, Auth & Role-Based Access Control (RBAC)
              </h3>
              <p className="text-slate-400 font-mono text-[11px] mt-0.5">
                NeuroSphere OS Identity Verification & JWT Token Manager
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-slate-100 transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Current Auth Credentials & Role Switcher */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 font-mono">
          <div className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
            <span>Role Switcher (RBAC Permission Levels)</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Active Auth Token
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(['Student', 'TeachingAssistant', 'Professor', 'AIAgent'] as UserRole[]).map((r) => (
              <button
                key={r}
                onClick={() => setSelectedRole(r)}
                className={`p-3 rounded-xl border text-center font-bold transition-all cursor-pointer ${
                  selectedRole === r
                    ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 shadow-lg'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <div className="space-y-3 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-slate-400 font-mono block mb-1">User Full Name:</label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Full Name..."
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 font-sans font-semibold focus:outline-none focus:border-cyan-500/50"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-400 font-mono block mb-1">User Email ID:</label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="User Email ID..."
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 font-mono focus:outline-none focus:border-cyan-500/50"
                />
              </div>
            </div>

            <button
              onClick={handleRoleChange}
              disabled={isLoggingIn}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold transition-all cursor-pointer disabled:opacity-50"
            >
              {isLoggingIn ? 'Authenticating...' : 'Sign JWT & Apply Profile / Role'}
            </button>
          </div>
        </div>

        {/* Security Audit Logs */}
        <div className="space-y-3 font-mono">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>Security Audit Trail & CSRF Event Logs</span>
            <span className="text-slate-500 text-[10px]">{auditLogs.length} Events Logged</span>
          </div>

          <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between text-[11px]"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">[{log.status}]</span>
                    <span className="text-slate-200 font-bold">{log.action}</span>
                    <span className="text-slate-500">&bull; {log.user}</span>
                  </div>
                  <div className="text-slate-400 text-[10px]">{log.details}</div>
                </div>
                <span className="text-slate-500 text-[10px] shrink-0">{log.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
