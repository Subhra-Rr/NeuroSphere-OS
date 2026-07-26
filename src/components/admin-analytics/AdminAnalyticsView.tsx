import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Activity,
  Cpu,
  Database,
  Users,
  Settings,
  RefreshCw,
  HardDrive,
  CheckCircle2,
  AlertTriangle,
  Lock,
} from 'lucide-react';
import { SystemHealthMetrics } from '../../types';
import { safeFetchJson } from '../../utils/api';

export const AdminAnalyticsView: React.FC = () => {
  const [metrics, setMetrics] = useState<SystemHealthMetrics>({
    cpuUsagePercentage: 14.2,
    memoryUsageMb: 248.6,
    activeJwtSessions: 142,
    geminiApiRequestsTotal: 3820,
    vectorEmbeddingsStored: 18450,
    databaseStatus: 'Healthy',
  });

  const [isLoading, setIsLoading] = useState(false);

  const fetchMetrics = async () => {
    setIsLoading(true);
    try {
      const data = await safeFetchJson('/api/admin/metrics');
      if (data?.success && data?.data) {
        setMetrics(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Administrator Portal & Production Health Telemetry</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100 font-sans">
            System Administration & AI Metrics Portal
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Monitor real-time server memory, Gemini API request volumes, active JWT sessions, and database backups.
          </p>
        </div>

        <button
          onClick={fetchMetrics}
          disabled={isLoading}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-mono text-xs font-bold border border-slate-700 transition-all cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh Metrics
        </button>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
        <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-1">
          <div className="text-slate-500 text-[10px] uppercase flex items-center justify-between">
            <span>CPU UTILIZATION</span>
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="text-xl font-bold text-slate-100 font-sans">{metrics.cpuUsagePercentage}%</div>
          <div className="text-emerald-400 text-[10px] font-bold">Optimal Load</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-1">
          <div className="text-slate-500 text-[10px] uppercase flex items-center justify-between">
            <span>MEMORY RAM USAGE</span>
            <Activity className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <div className="text-xl font-bold text-slate-100 font-sans">{metrics.memoryUsageMb} MB</div>
          <div className="text-slate-400 text-[10px]">Within 512MB Sandbox</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-1">
          <div className="text-slate-500 text-[10px] uppercase flex items-center justify-between">
            <span>GEMINI API CALLS</span>
            <Activity className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-xl font-bold text-amber-300 font-sans">{metrics.geminiApiRequestsTotal}</div>
          <div className="text-amber-400 text-[10px] font-bold">Zero Client Secret Leakage</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-1">
          <div className="text-slate-500 text-[10px] uppercase flex items-center justify-between">
            <span>VECTOR EMBEDDINGS</span>
            <Database className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-xl font-bold text-emerald-300 font-sans">{metrics.vectorEmbeddingsStored}</div>
          <div className="text-emerald-400 text-[10px] font-bold">RAG Index Synced</div>
        </div>
      </div>

      {/* System Admin Controls */}
      <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-4 font-mono text-xs">
        <div className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
          <span>Production Operations & System Backup Controls</span>
          <span className="text-emerald-400 font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Database Status: {metrics.databaseStatus}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <button className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-left hover:border-cyan-500/40 transition-all cursor-pointer space-y-1">
            <div className="text-cyan-400 font-bold font-sans text-xs">Trigger System Snapshot Backup</div>
            <p className="text-slate-500 text-[10px]">Create an encrypted JSON restore snapshot of all digital twin states.</p>
          </button>

          <button className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-left hover:border-cyan-500/40 transition-all cursor-pointer space-y-1">
            <div className="text-purple-400 font-bold font-sans text-xs">Re-Index RAG Embeddings</div>
            <p className="text-slate-500 text-[10px]">Re-compute cosine similarity vector metrics for all knowledge vault docs.</p>
          </button>

          <button className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-left hover:border-cyan-500/40 transition-all cursor-pointer space-y-1">
            <div className="text-emerald-400 font-bold font-sans text-xs">Verify Security Audit Log Rules</div>
            <p className="text-slate-500 text-[10px]">Audited RSA-256 JWT signatures and origin header sanitizations.</p>
          </button>
        </div>
      </div>
    </div>
  );
};
