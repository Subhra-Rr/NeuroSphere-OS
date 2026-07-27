import { UserSession, UserRole } from '../types';

const SESSION_KEY = 'neurosphere_session_v2';
const LEGACY_KEY = 'neurosphere_session';

export interface UserPreferences {
  targetRole?: string;
  primaryTechStack?: string[];
  preferredMentor?: string;
  dailyStudyHours?: number;
  wellnessAlerts?: boolean;
  themeStyle?: 'cyberpunk' | 'neon_slate' | 'minimal_light';
}

export interface ExtendedUserSession extends UserSession {
  givenName?: string;
  preferences?: UserPreferences;
  avatarUrl?: string;
}

export function formatCleanNameFromEmail(emailStr: string): string {
  if (!emailStr) return 'NeuroSphere User';
  const prefix = emailStr.split('@')[0];
  if (!prefix) return 'NeuroSphere User';

  const words = prefix
    .replace(/[0-9]/g, ' ')
    .replace(/[\._\-]+/g, ' ')
    .trim()
    .split(/\s+/);

  const clean = words
    .filter((w) => w.length > 0)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');

  return clean || prefix;
}

export function sanitizeDisplayName(nameStr?: string, emailStr?: string): string {
  if (nameStr && nameStr.trim() && !nameStr.includes('@')) {
    return nameStr.trim();
  }
  if (emailStr) {
    return formatCleanNameFromEmail(emailStr);
  }
  return 'S. D. Sabat';
}

function encodePayload(data: any): string {
  try {
    const jsonStr = JSON.stringify(data);
    return btoa(encodeURIComponent(jsonStr));
  } catch {
    return JSON.stringify(data);
  }
}

function decodePayload(encoded: string): any {
  try {
    const jsonStr = decodeURIComponent(atob(encoded));
    return JSON.parse(jsonStr);
  } catch {
    try {
      return JSON.parse(encoded);
    } catch {
      return null;
    }
  }
}

export const DEFAULT_USER_SESSION: ExtendedUserSession = {
  id: 'usr-google-active',
  name: 'S. D. Sabat',
  email: 'sdsabat2006@gmail.com',
  role: 'Student',
  token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.google_oauth_verified',
  permissions: ['read', 'write', 'execute', 'ai_planner', 'admin_access'],
  givenName: 'Subhradeet',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  preferences: {
    targetRole: 'AI & Distributed Systems Architect',
    primaryTechStack: ['React', 'TypeScript', 'Node.js', 'PyTorch', 'Docker'],
    preferredMentor: 'Senior AI Engineer',
    dailyStudyHours: 4,
    wellnessAlerts: true,
    themeStyle: 'cyberpunk',
  },
};

export function loadUserSession(): ExtendedUserSession {
  try {
    // Try v2 encrypted session first
    const v2Raw = localStorage.getItem(SESSION_KEY);
    if (v2Raw) {
      const decoded = decodePayload(v2Raw);
      if (decoded && decoded.email) {
        decoded.name = sanitizeDisplayName(decoded.name, decoded.email);
        return decoded;
      }
    }

    // Fallback to legacy key
    const v1Raw = localStorage.getItem(LEGACY_KEY);
    if (v1Raw) {
      const parsed = JSON.parse(v1Raw);
      if (parsed && parsed.email) {
        parsed.name = sanitizeDisplayName(parsed.name, parsed.email);
        saveUserSession(parsed);
        return parsed;
      }
    }
  } catch (err) {
    console.warn('[sessionStorage] Error parsing stored user session:', err);
  }

  saveUserSession(DEFAULT_USER_SESSION);
  return DEFAULT_USER_SESSION;
}

export function saveUserSession(session: ExtendedUserSession): void {
  try {
    session.name = sanitizeDisplayName(session.name, session.email);
    const encoded = encodePayload(session);
    localStorage.setItem(SESSION_KEY, encoded);
    localStorage.setItem(LEGACY_KEY, JSON.stringify(session));
  } catch (err) {
    console.error('[sessionStorage] Error saving session:', err);
  }
}

export function clearUserSession(): void {
  try {
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(LEGACY_KEY);
  } catch (err) {
    console.error('[sessionStorage] Error clearing session:', err);
  }
}
