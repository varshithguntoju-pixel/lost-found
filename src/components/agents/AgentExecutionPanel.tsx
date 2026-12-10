import React from 'react';
import {
  Eye,
  GitMerge,
  Lock,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Cpu,
  Sparkles,
  Play,
  ShieldCheck,
  Check
} from 'lucide-react';
import { AgentExecutionState, Investigation } from '../../types';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';

interface AgentExecutionPanelProps {
  investigation: Investigation;
  onRunOrchestration?: () => void;
  isRunning?: boolean;
}

export const AgentExecutionPanel: React.FC<AgentExecutionPanelProps> = ({
  investigation,
  onRunOrchestration,
  isRunning = false
}) => {
  const agentConfigs = [
    {
      key: 'VISION_INTAKE',
      title: 'Agent 1: Vision Intake Agent',
      icon: Eye,
      color: 'violet',
      badgeBg: 'bg-violet-500/10 text-violet-300 border-violet-500/30',
      description: 'Powered by Gemini AI. Analyzes photos to extract categories, colors, brands, & distinctive features.'
    },
    {
      key: 'SPATIAL_TEMPORAL_MATCHING',
      title: 'Agent 2: Spatial-Temporal Matching Agent',
      icon: GitMerge,
      color: 'cyan',
      badgeBg: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
      description: 'Deterministic 100-pt scoring algorithm evaluating category, color, features, campus location & timestamp.'
    },
    {
      key: 'OWNERSHIP_VERIFICATION',
      title: 'Agent 3: Ownership Verification Agent',
      icon: Lock,
      color: 'amber',
      badgeBg: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
      description: 'Validates private claimant answers against encrypted owner records on backend without exposing secrets.'
    },
    {
      key: 'RECOVERY_COORDINATOR',
      title: 'Agent 4: Recovery Coordinator Agent',
      icon: ShieldCheck,
      color: 'emerald',
      badgeBg: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
      description: 'Manages strict state sequence (POTENTIAL_MATCH -> RECOVERED), staff review, & single-use pickup pass.'
    }
  ];

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case 'COMPLETED':
        return <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />;
      case 'RUNNING':
        return (
          <div className="w-5 h-5 shrink-0 flex items-center justify-center">
            <svg className="animate-spin h-4 w-4 text-cyan-400" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
        );
      case 'FAILED':
        return <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />;
      case 'SKIPPED':
        return <Clock className="w-5 h-5 text-slate-500 shrink-0" />;
      default:
        return <div className="w-4 h-4 rounded-full border-2 border-slate-600 shrink-0" />;
    }
  };

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'COMPLETED':
        return <Badge variant="success" size="sm">Completed</Badge>;
      case 'RUNNING':
        return <Badge variant="cyan" size="sm" className="animate-pulse">Active</Badge>;
      case 'FAILED':
        return <Badge variant="danger" size="sm">Failed</Badge>;
      case 'SKIPPED':
        return <Badge variant="neutral" size="sm">Skipped</Badge>;
      default:
        return <Badge variant="neutral" size="sm">Pending</Badge>;
    }
  };

  return (
    <Card className="border-slate-800 bg-[#121722] space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center">
            <Cpu className="w-5 h-5 text-violet-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-extrabold text-white">4-Agent Autonomous Orchestrator</h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-violet-500/20 text-violet-300 border border-violet-500/30 uppercase">
                ID: {investigation.id}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Central Orchestrator sequence handling vision intake, heuristic matching, private verification & recovery.
            </p>
          </div>
        </div>

        {onRunOrchestration && (
          <button
            onClick={onRunOrchestration}
            disabled={isRunning}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white shadow-lg shadow-violet-600/20 transition-all disabled:opacity-50"
          >
            {isRunning ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Orchestrating...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>Re-Run Agent Pipeline</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Demo Tag */}
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs">
        <Sparkles className="w-4 h-4 shrink-0 text-amber-400" />
        <span>
          <strong>Live Event Pipeline:</strong> Executing real agent modules. Events are sanitized on the backend.
        </span>
      </div>

      {/* 4 Agent Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {agentConfigs.map((agent) => {
          const state: AgentExecutionState = investigation.agentStates?.[agent.key] || {
            agentName: agent.key as any,
            displayName: agent.title,
            status: 'PENDING'
          };
          const Icon = agent.icon;

          return (
            <div
              key={agent.key}
              className={`p-4 rounded-xl border transition-all duration-300 ${
                state.status === 'RUNNING'
                  ? 'bg-violet-950/20 border-violet-500/50 shadow-glow-violet'
                  : state.status === 'COMPLETED'
                  ? 'bg-[#151B27] border-slate-700/60'
                  : 'bg-[#10141D] border-slate-800/60 opacity-80'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2.5">
                  <div className={`p-2 rounded-lg ${agent.badgeBg}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-100">{agent.title}</h4>
                    {state.durationMs !== undefined && (
                      <span className="text-[10px] font-mono text-slate-400">
                        Duration: {state.durationMs}ms
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  {getStatusBadge(state.status)}
                  {getStatusIcon(state.status)}
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed mb-3">
                {agent.description}
              </p>

              {/* Output Summary Box */}
              {state.outputSummary && (
                <div className="mt-2 p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 font-mono text-[11px] text-slate-300 leading-snug">
                  <span className="text-slate-500 font-bold block text-[9px] uppercase tracking-wider mb-1">
                    Output Summary:
                  </span>
                  {state.outputSummary}
                </div>
              )}

              {state.error && (
                <div className="mt-2 p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 font-mono text-[11px]">
                  Error: {state.error}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Central Sequence Flow Chart */}
      <div className="pt-2 border-t border-slate-800/60">
        <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3 font-semibold flex items-center justify-between">
          <span>Orchestration Execution Order</span>
          <span className="text-[10px] text-violet-400 font-normal lowercase">sequential execution • backend validated</span>
        </div>
        <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2 text-xs">

          <div className="flex items-center gap-2 shrink-0 bg-slate-800/40 px-3 py-1.5 rounded-lg border border-slate-700/50">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-ping"></span>
            <span className="font-mono text-slate-200">1. Vision Intake</span>
          </div>
          <span className="text-slate-600">→</span>

          <div className="flex items-center gap-2 shrink-0 bg-slate-800/40 px-3 py-1.5 rounded-lg border border-slate-700/50">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span className="font-mono text-slate-200">2. Spatial-Temporal</span>
          </div>
          <span className="text-slate-600">→</span>

          <div className="flex items-center gap-2 shrink-0 bg-slate-800/40 px-3 py-1.5 rounded-lg border border-slate-700/50">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            <span className="font-mono text-slate-200">3. Verification</span>
          </div>
          <span className="text-slate-600">→</span>

          <div className="flex items-center gap-2 shrink-0 bg-slate-800/40 px-3 py-1.5 rounded-lg border border-slate-700/50">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span className="font-mono text-slate-200">4. Recovery</span>
          </div>

        </div>
      </div>
    </Card>
  );
};
