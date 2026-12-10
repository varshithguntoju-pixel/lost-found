import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  PlusCircle,
  Compass,
  CheckCircle2,
  Clock,
  RefreshCw,
  Filter,
  ArrowUpRight,
  MapPin
} from 'lucide-react';
import { api } from '../lib/api';
import { LostReport, FoundReport, SystemStats, Investigation } from '../types';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { formatTimeAgo } from '../lib/utils';

export const DashboardPage: React.FC = () => {
  const [stats, setStats] = useState<SystemStats | null>(null);
  const [lostReports, setLostReports] = useState<LostReport[]>([]);
  const [foundReports, setFoundReports] = useState<FoundReport[]>([]);
  const [investigations, setInvestigations] = useState<Investigation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [s, lost, found, invs] = await Promise.all([
        api.getSystemStats(),
        api.getLostReports(),
        api.getFoundReports(),
        api.getInvestigations()
      ]);
      setStats(s);
      setLostReports(lost);
      setFoundReports(found);
      setInvestigations(invs);
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleResetDemo = async () => {
    await api.resetDemo();
    await fetchData();
  };

  const filteredLost = selectedCategory === 'ALL'
    ? lostReports
    : lostReports.filter(r => r.category === selectedCategory);

  const filteredFound = selectedCategory === 'ALL'
    ? foundReports
    : foundReports.filter(r => r.category === selectedCategory);

  return (
    <div className="space-y-8 pb-16">

      {/* Header & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Campus Command Center
            </h1>
            <span className="px-2.5 py-0.5 rounded text-xs font-mono font-semibold bg-violet-500/20 text-violet-300 border border-violet-500/30">
              Live AI Pipeline
            </span>
          </div>
          <p className="text-slate-400 text-sm mt-1">
            Real-time analytics, report telemetry, and multi-agent recovery statistics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link to="/report-lost">
            <Button variant="primary" size="sm" leftIcon={<Search className="w-4 h-4" aria-hidden="true" />}>
              Report Lost
            </Button>
          </Link>
          <Link to="/report-found">
            <Button variant="cyan" size="sm" leftIcon={<PlusCircle className="w-4 h-4" aria-hidden="true" />}>
              Report Found
            </Button>
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={handleResetDemo}
            leftIcon={<RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />}
          >
            Reset Demo State
          </Button>
        </div>
      </div>

      {/* 5 Core Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">

        <Card className="bg-[#131824] border-slate-800 p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Total Lost Reports</span>
            <Search className="w-4 h-4 text-violet-400" aria-hidden="true" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white">
            {stats?.totalLostReports || 24}
          </div>
          <div className="text-[11px] text-violet-400 font-mono">Active campus logs</div>
        </Card>

        <Card className="bg-[#131824] border-slate-800 p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Total Found Reports</span>
            <PlusCircle className="w-4 h-4 text-cyan-400" aria-hidden="true" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white">
            {stats?.totalFoundReports || 19}
          </div>
          <div className="text-[11px] text-cyan-400 font-mono">Turned into security</div>
        </Card>

        <Card className="bg-[#131824] border-slate-800 p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Potential Matches</span>
            <Compass className="w-4 h-4 text-amber-400" aria-hidden="true" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-400">
            {stats?.potentialMatchesCount || 14}
          </div>
          <div className="text-[11px] text-amber-400/80 font-mono">Ranked &gt; 80% score</div>
        </Card>

        <Card className="bg-[#131824] border-slate-800 p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Pending Verifications</span>
            <Clock className="w-4 h-4 text-blue-400" aria-hidden="true" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-blue-400">
            {stats?.pendingVerificationsCount || 5}
          </div>
          <div className="text-[11px] text-blue-400/80 font-mono">Awaiting Q&A / Review</div>
        </Card>

        <Card className="bg-[#131824] border-slate-800 p-5 space-y-2 col-span-2 md:col-span-1">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Completed Recoveries</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" aria-hidden="true" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400">
            {stats?.completedRecoveriesCount || 12}
          </div>
          <div className="text-[11px] text-emerald-400/80 font-mono">Passcode verified</div>
        </Card>

      </div>

      {/* Featured Active Investigation Banner */}
      {investigations.length > 0 && (
        <Card glow="violet" className="bg-gradient-to-r from-violet-950/40 via-[#151A24] to-cyan-950/30 border-violet-500/30 p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2">
                <Badge variant="violet" size="sm">Active Feature Investigation</Badge>
                <span className="text-xs font-mono text-slate-400">ID: {investigations[0].id}</span>
              </div>
              <h2 className="text-xl font-extrabold text-white">
                {investigations[0].lostReport.title}
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Matched against <strong>{investigations[0].candidates[0]?.foundReport.title}</strong> at {investigations[0].lostReport.locationLost}. Total Agent Score: <span className="text-cyan-300 font-bold font-mono">{investigations[0].candidates[0]?.scoreBreakdown.totalScore || 98}/100</span>.
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-3">
              <Link to={`/investigations/${investigations[0].id}`}>
                <Button variant="cyan" size="md" rightIcon={<ArrowUpRight className="w-4 h-4" aria-hidden="true" />}>
                  Inspect 4-Agent Pipeline
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      )}

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#101521] p-4 rounded-xl border border-slate-800">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
          <Filter className="w-4 h-4 text-violet-400" aria-hidden="true" />
          <span>Filter Reports by Category:</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {['ALL', 'Water Bottles & Containers', 'Audio Equipment', 'Electronics', 'Books & Stationary', 'Bags & Backpacks'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                selectedCategory === cat
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 2 Column Grid: Lost Reports vs Found Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Lost Reports Feed */}
        <section aria-labelledby="lost-reports-heading" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 id="lost-reports-heading" className="text-lg font-bold text-white flex items-center gap-2">
              <Search className="w-4 h-4 text-violet-400" aria-hidden="true" />
              <span>Recent Lost Item Reports</span>
            </h2>
            <span className="text-xs text-slate-400">{filteredLost.length} items</span>
          </div>

          <div className="space-y-3">
            {filteredLost.map((report) => (
              <Card key={report.id} hoverEffect className="p-4 bg-[#131824] border-slate-800 flex gap-4">
                <img
                  src={report.imageUrl}
                  alt={`Photo of lost item: ${report.title}`}
                  loading="lazy"
                  decoding="async"
                  className="w-20 h-20 rounded-xl object-cover border border-slate-800 shrink-0"
                />
                <div className="flex-1 space-y-1.5 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-white truncate">{report.title}</h3>
                    <Badge variant="violet" size="sm">{report.category}</Badge>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-2">{report.description}</p>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 pt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-500" aria-hidden="true" />
                      {report.locationLost}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-500" aria-hidden="true" />
                      {formatTimeAgo(report.dateLost)}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Found Reports Feed */}
        <section aria-labelledby="found-reports-heading" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 id="found-reports-heading" className="text-lg font-bold text-white flex items-center gap-2">
              <PlusCircle className="w-4 h-4 text-cyan-400" aria-hidden="true" />
              <span>Recent Found Item Reports</span>
            </h2>
            <span className="text-xs text-slate-400">{filteredFound.length} items</span>
          </div>

          <div className="space-y-3">
            {filteredFound.map((report) => (
              <Card key={report.id} hoverEffect className="p-4 bg-[#131824] border-slate-800 flex gap-4">
                <img
                  src={report.imageUrl}
                  alt={`Photo of found item: ${report.title}`}
                  loading="lazy"
                  decoding="async"
                  className="w-20 h-20 rounded-xl object-cover border border-slate-800 shrink-0"
                />
                <div className="flex-1 space-y-1.5 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-white truncate">{report.title}</h3>
                    <Badge variant="cyan" size="sm">{report.category}</Badge>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-2">{report.description}</p>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 pt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-500" aria-hidden="true" />
                      {report.locationFound}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-500" aria-hidden="true" />
                      {formatTimeAgo(report.dateFound)}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

      </div>

    </div>
  );
};
