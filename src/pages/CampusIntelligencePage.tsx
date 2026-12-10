import React from 'react';
import { Compass, ShieldCheck, MapPin, Activity, CheckCircle2 } from 'lucide-react';
import { CampusZoneMap } from '../components/campus/CampusZoneMap';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';

export const CampusIntelligencePage: React.FC = () => {
  return (
    <div className="space-y-8 pb-16">

      {/* Header */}
      <div className="pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-cyan-600/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Campus Spatial Intelligence</h1>
            <p className="text-xs text-slate-400">
              Interactive campus zone analytics, density heatmaps, and security desk pickup locations.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Map Component */}
      <CampusZoneMap />

      {/* Campus Hotspots Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <Card className="bg-[#131824] border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <MapPin className="w-4 h-4 text-violet-400" />
              <span>Highest Density Hotspot</span>
            </h3>
            <Badge variant="violet" size="sm">Main Library</Badge>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Main Library 2nd Floor handles 34% of all campus lost water bottles and electronics due to silent study desk turnover.
          </p>
        </Card>

        <Card className="bg-[#131824] border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" />
              <span>Fastest Recovery Location</span>
            </h3>
            <Badge variant="cyan" size="sm">Student Union</Badge>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Student Union Info Desk achieves an average recovery time under 4 hours thanks to high staff turnover and immediate logging.
          </p>
        </Card>

        <Card className="bg-[#131824] border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Security Desk Coverage</span>
            </h3>
            <Badge variant="success" size="sm">5 Desks Active</Badge>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            All 5 major campus zones feature verified holding security desks trained to validate Agent 4 single-use pickup passes.
          </p>
        </Card>

      </div>

    </div>
  );
};
