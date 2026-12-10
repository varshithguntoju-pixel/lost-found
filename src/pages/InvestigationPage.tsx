import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Compass,
  Sparkles,
  Eye,
  GitMerge,
  Lock,
  ShieldCheck,
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  ArrowRight,
  RefreshCw,
  Tag,
  SlidersHorizontal
} from 'lucide-react';
import { Investigation, CandidateMatch } from '../types';
import { api } from '../lib/api';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { AgentExecutionPanel } from '../components/agents/AgentExecutionPanel';
import { formatDate } from '../lib/utils';

export const InvestigationPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [investigation, setInvestigation] = useState<Investigation | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isOrchestrating, setIsOrchestrating] = useState(false);

  const fetchInvestigation = async () => {
    setIsLoading(true);
    try {
      const data = await api.getInvestigationById(id || 'inv-89241');
      setInvestigation(data);
    } catch (err) {
      console.error('Failed to fetch investigation:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInvestigation();
  }, [id]);

  const handleReRunPipeline = async () => {
    setIsOrchestrating(true);
    try {
      await fetchInvestigation();
    } finally {
      setIsOrchestrating(false);
    }
  };

  if (isLoading || !investigation) {
    return (
      <div className="py-20 text-center space-y-4">
        <div className="w-10 h-10 border-4 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-slate-400 text-sm">Loading multi-agent investigation telemetry...</p>
      </div>
    );
  }

  const lost = investigation.lostReport;
  const topCandidate: CandidateMatch | undefined = investigation.candidates[0];
  const score = topCandidate?.scoreBreakdown;

  return (
    <div className="space-y-8 pb-20">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Investigation #{investigation.id}
            </h1>
            <Badge variant="cyan" size="md">
              {investigation.status.replace(/_/g, ' ')}
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Analyzing report correlation between Lost Report #{lost.id} and Candidate Found Items.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link to={`/verification?investigationId=${investigation.id}`}>
            <Button
              variant="cyan"
              size="md"
              leftIcon={<Lock className="w-4 h-4" />}
              rightIcon={<ArrowRight className="w-4 h-4" />}
              className="font-semibold shadow-glow-cyan"
            >
              Proceed to Ownership Verification (Agent 3)
            </Button>
          </Link>
        </div>
      </div>

      {/* 4-AGENT EXECUTION PANEL (MANDATORY SECTION 7) */}
      <AgentExecutionPanel
        investigation={investigation}
        onRunOrchestration={handleReRunPipeline}
        isRunning={isOrchestrating}
      />

      {/* ITEM COMPARISON GRID: LOST vs FOUND */}
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
          <GitMerge className="w-5 h-5 text-cyan-400" />
          <span>Side-by-Side Item Telemetry</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Lost Item Card */}
          <Card className="bg-[#131824] border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-mono font-bold text-violet-400 uppercase tracking-wider">
                Lost Report Telemetry
              </span>
              <Badge variant="violet" size="sm">{lost.category}</Badge>
            </div>

            <div className="flex gap-4">
              <img
                src={lost.imageUrl}
                alt={lost.title}
                className="w-28 h-28 rounded-xl object-cover border border-slate-800 shrink-0"
              />
              <div className="space-y-1.5 min-w-0">
                <h3 className="text-base font-bold text-white">{lost.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{lost.description}</p>
                <div className="text-[11px] text-slate-400 space-y-0.5 pt-1">
                  <div>Brand: <strong className="text-slate-200">{lost.brand || 'Unspecified'}</strong></div>
                  <div>Primary Color: <strong className="text-slate-200">{lost.primaryColor}</strong></div>
                  <div>Location Lost: <strong className="text-slate-200">{lost.locationLost}</strong></div>
                </div>
              </div>
            </div>

            {/* Extracted Visual Features by Agent 1 */}
            {lost.visualAttributes && (
              <div className="p-3 rounded-xl bg-violet-950/20 border border-violet-500/20 space-y-2 text-xs">
                <div className="flex items-center justify-between font-mono text-[11px] text-violet-300">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    Agent 1 Extracted Visual Features:
                  </span>
                  <span>Confidence: {(lost.visualAttributes.confidenceScore * 100).toFixed(0)}%</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {lost.visualAttributes.distinctiveFeatures.map((feat, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-violet-500/10 text-violet-300 border border-violet-500/20 text-[10px] font-mono">
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </Card>

          {/* Top Candidate Found Item Card */}
          {topCandidate ? (
            <Card className="bg-[#131824] border-slate-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
                  Top Candidate Found Report (#1 Match)
                </span>
                <Badge variant="cyan" size="sm">
                  {topCandidate.foundReport.category}
                </Badge>
              </div>

              <div className="flex gap-4">
                <img
                  src={topCandidate.foundReport.imageUrl}
                  alt={topCandidate.foundReport.title}
                  className="w-28 h-28 rounded-xl object-cover border border-slate-800 shrink-0"
                />
                <div className="space-y-1.5 min-w-0">
                  <h3 className="text-base font-bold text-white">{topCandidate.foundReport.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{topCandidate.foundReport.description}</p>
                  <div className="text-[11px] text-slate-400 space-y-0.5 pt-1">
                    <div>Brand: <strong className="text-slate-200">{topCandidate.foundReport.brand || 'Unspecified'}</strong></div>
                    <div>Primary Color: <strong className="text-slate-200">{topCandidate.foundReport.primaryColor}</strong></div>
                    <div>Location Found: <strong className="text-slate-200">{topCandidate.foundReport.locationFound}</strong></div>
                  </div>
                </div>
              </div>

              {/* Holding Desk */}
              <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-cyan-200 flex items-center justify-between">
                <span>Holding Desk:</span>
                <strong className="font-mono text-white">{topCandidate.foundReport.holdingLocation}</strong>
              </div>
            </Card>
          ) : (
            <Card className="bg-[#131824] border-slate-800 flex items-center justify-center p-8 text-slate-400 text-sm">
              No candidate found items matched.
            </Card>
          )}

        </div>
      </div>

      {/* DETAILED 100-POINT HEURISTIC SCORE BREAKDOWN (SECTION 6 AGENT 2) */}
      {score && (
        <Card glow="cyan" className="bg-[#121722] border-cyan-500/30 space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="cyan" size="md">Agent 2 Heuristic Scoring</Badge>
                <h3 className="text-xl font-extrabold text-white">Spatial-Temporal Match Breakdown</h3>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Deterministic 100-point algorithm evaluating category, color, brand, features, campus location & timestamp.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-xs text-slate-400 block uppercase font-mono">Total Score</span>
                <span className="text-3xl font-black text-cyan-400 font-mono">{score.totalScore}/100</span>
              </div>
            </div>
          </div>

          {/* Explanation Box */}
          <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/20 text-xs text-slate-200 leading-relaxed font-mono">
            <strong className="text-cyan-300 block mb-1 uppercase tracking-wider">Agent Ranking Explanation:</strong>
            {score.explanation}
          </div>

          {/* 5 Scoring Component Bars */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">

            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Category</span>
                <span className="font-mono text-cyan-400 font-bold">{score.categoryScore}/25</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${(score.categoryScore / 25) * 100}%` }} />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Color & Brand</span>
                <span className="font-mono text-cyan-400 font-bold">{score.colorBrandScore}/25</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${(score.colorBrandScore / 25) * 100}%` }} />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Visual Features</span>
                <span className="font-mono text-cyan-400 font-bold">{score.featuresScore}/25</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${(score.featuresScore / 25) * 100}%` }} />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Campus Location</span>
                <span className="font-mono text-cyan-400 font-bold">{score.locationScore}/15</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${(score.locationScore / 15) * 100}%` }} />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Timestamp</span>
                <span className="font-mono text-cyan-400 font-bold">{score.timeScore}/10</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${(score.timeScore / 10) * 100}%` }} />
              </div>
            </div>

          </div>

          {/* Factors Lists: Matching vs Conflicting vs Missing */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">

            {/* Matching Factors */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 space-y-2">
              <h4 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 uppercase font-mono">
                <CheckCircle2 className="w-4 h-4" />
                <span>Matching Factors ({score.matchingFactors.length})</span>
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {score.matchingFactors.map((f, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Conflicting Factors */}
            <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-2">
              <h4 className="text-xs font-bold text-rose-400 flex items-center gap-1.5 uppercase font-mono">
                <AlertTriangle className="w-4 h-4" />
                <span>Conflicting Factors ({score.conflictingFactors.length})</span>
              </h4>
              {score.conflictingFactors.length > 0 ? (
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {score.conflictingFactors.map((f, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-rose-400 font-bold">•</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-500 italic">No conflicting factors detected.</p>
              )}
            </div>

            {/* Missing Factors */}
            <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/20 space-y-2">
              <h4 className="text-xs font-bold text-amber-400 flex items-center gap-1.5 uppercase font-mono">
                <HelpCircle className="w-4 h-4" />
                <span>Unverified / Missing ({score.missingFactors.length})</span>
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {score.missingFactors.map((f, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </Card>
      )}

      {/* Action Footer */}
      <div className="flex justify-end gap-4">
        <Link to={`/verification?investigationId=${investigation.id}`}>
          <Button
            variant="cyan"
            size="lg"
            leftIcon={<Lock className="w-5 h-5 text-white" />}
            rightIcon={<ArrowRight className="w-5 h-5" />}
            className="px-8 font-bold shadow-glow-cyan"
          >
            Start Private Ownership Verification
          </Button>
        </Link>
      </div>

    </div>
  );
};
