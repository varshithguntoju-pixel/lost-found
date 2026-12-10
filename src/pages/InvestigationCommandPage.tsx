import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  GitMerge,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Copy,
  ArrowRight,
  Sparkles,
  SlidersHorizontal,
  Search
} from 'lucide-react';
import { Investigation } from '../types';
import { api } from '../lib/api';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { formatDate } from '../lib/utils';

export const InvestigationCommandPage: React.FC = () => {
  const [investigations, setInvestigations] = useState<Investigation[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  useEffect(() => {
    api.getInvestigations().then((data) => setInvestigations(data));
  }, []);

  const filteredInvs = filterStatus === 'ALL'
    ? investigations
    : investigations.filter(i => i.status === filterStatus);

  return (
    <div className="space-y-8 pb-16">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-400">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Investigation Command Centre</h1>
              <p className="text-xs text-slate-400">
                Active multi-agent pipeline cases, duplicate report alerts, and agent event execution traces.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link to="/investigations/inv-89241">
            <Button variant="cyan" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Inspect Hydro Flask Case
            </Button>
          </Link>
        </div>
      </div>

      {/* Duplicate Alert Card */}
      <Card glow="cyan" className="bg-gradient-to-r from-amber-950/30 via-[#151A24] to-cyan-950/20 border-amber-500/30 p-5">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-white">Duplicate Report Detection Alert</h3>
              <Badge variant="warning" size="sm">Auto-Detected</Badge>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Agent 2 detected 2 lost reports with matching title keywords ("AirPods Pro") and same location ("Student Union"). Reports flagged for staff consolidation review without automated deletion.
            </p>
          </div>
        </div>
      </Card>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#101521] p-4 rounded-xl border border-slate-800">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
          <SlidersHorizontal className="w-4 h-4 text-violet-400" />
          <span>Filter Cases by Pipeline Status:</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {['ALL', 'POTENTIAL_MATCH', 'AWAITING_VERIFICATION', 'AWAITING_STAFF_REVIEW', 'READY_FOR_PICKUP', 'RECOVERED'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                filterStatus === st
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {st.replace(/_/g, ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Investigation List Grid */}
      <div className="space-y-4">
        {filteredInvs.map((inv) => (
          <Card key={inv.id} hoverEffect className="bg-[#131824] border-slate-800 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30 text-xs font-mono font-bold">
                  ID: {inv.id}
                </span>
                <Badge variant="cyan" size="sm">
                  {inv.status.replace(/_/g, ' ')}
                </Badge>
              </div>

              <span className="text-xs font-mono text-slate-400">
                Created: {formatDate(inv.createdAt)}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div className="space-y-2">
                <span className="text-xs font-mono text-slate-400 uppercase">Lost Item Telemetry</span>
                <h3 className="text-base font-bold text-white">{inv.lostReport.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2">{inv.lostReport.description}</p>
                <div className="text-[11px] text-slate-400">
                  Location: <strong className="text-slate-200">{inv.lostReport.locationLost}</strong>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-slate-400 uppercase">Top Candidate Found Item</span>
                <h3 className="text-base font-bold text-white">
                  {inv.candidates[0]?.foundReport.title || 'Evaluating candidates...'}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Heuristic Score:</span>
                  <span className="text-sm font-black font-mono text-cyan-300">
                    {inv.candidates[0]?.scoreBreakdown.totalScore || 0}/100
                  </span>
                </div>
              </div>

            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <div className="text-xs text-slate-400 font-mono">
                Agent Pipeline: <span className="text-emerald-400 font-semibold">4/4 Active</span>
              </div>

              <Link to={`/investigations/${inv.id}`}>
                <Button variant="outline" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                  Open Full Case Telemetry
                </Button>
              </Link>
            </div>

          </Card>
        ))}
      </div>

    </div>
  );
};
