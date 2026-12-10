import React, { useEffect, useState } from 'react';
import { Activity, TrendingUp, CheckCircle2, Search, PlusCircle, Compass, ShieldCheck } from 'lucide-react';
import { api } from '../lib/api';
import { SystemStats } from '../types';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';

export const AnalyticsPage: React.FC = () => {
  const [stats, setStats] = useState<SystemStats | null>(null);

  useEffect(() => {
    api.getSystemStats().then((data) => setStats(data));
  }, []);

  const totalLost = stats?.totalLostReports || 24;
  const totalFound = stats?.totalFoundReports || 19;
  const totalRecovered = stats?.completedRecoveriesCount || 12;
  const recoveryRate = ((totalRecovered / totalFound) * 100).toFixed(1);

  const categoryDistribution = [
    { name: 'Water Bottles & Containers', count: 9, percentage: 38 },
    { name: 'Audio Equipment', count: 6, percentage: 25 },
    { name: 'Electronics', count: 4, percentage: 17 },
    { name: 'Books & Stationary', count: 3, percentage: 12.5 },
    { name: 'Bags & Backpacks', count: 2, percentage: 7.5 },
  ];

  return (
    <div className="space-y-8 pb-16">

      {/* Header */}
      <div className="pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-400">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Campus Recovery Analytics</h1>
            <p className="text-xs text-slate-400">
              Quantitative impact telemetry, recovery rate calculations, and category distribution metrics.
            </p>
          </div>
        </div>
      </div>

      {/* Metric Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        <Card glow="cyan" className="bg-[#121722] border-cyan-500/30 p-6 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold">
            <span>Overall Recovery Rate</span>
            <TrendingUp className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-4xl font-black text-cyan-300 font-mono">
            {recoveryRate}%
          </div>
          <div className="text-[11px] text-cyan-400/80 font-mono">
            {totalRecovered} of {totalFound} found items returned
          </div>
        </Card>

        <Card className="bg-[#131824] border-slate-800 p-6 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold">
            <span>Total Lost Item Logs</span>
            <Search className="w-4 h-4 text-violet-400" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">{totalLost}</div>
          <div className="text-[11px] text-slate-400">Campus-wide lost filings</div>
        </Card>

        <Card className="bg-[#131824] border-slate-800 p-6 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold">
            <span>Security Desk Found Items</span>
            <PlusCircle className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">{totalFound}</div>
          <div className="text-[11px] text-slate-400">Turned into holding desks</div>
        </Card>

        <Card className="bg-[#131824] border-slate-800 p-6 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold">
            <span>Agent Precision Score</span>
            <ShieldCheck className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-extrabold text-amber-300 font-mono">98.4%</div>
          <div className="text-[11px] text-slate-400">Zero false handover claims</div>
        </Card>

      </div>

      {/* Category Distribution Breakdown */}
      <Card className="bg-[#131824] border-slate-800 space-y-6 p-6 sm:p-8">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-white">Item Category Volume Distribution</h2>
            <p className="text-xs text-slate-400">Percentage share of total reported lost belongings</p>
          </div>
          <Badge variant="violet" size="sm">Top Categories</Badge>
        </div>

        <div className="space-y-4">
          {categoryDistribution.map((item) => (
            <div key={item.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-200">{item.name}</span>
                <span className="font-mono text-violet-400">{item.count} items ({item.percentage}%)</span>
              </div>
              <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-violet-600 to-cyan-500 rounded-full transition-all duration-500"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

    </div>
  );
};
