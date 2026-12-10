import React, { useState } from 'react';
import { MapPin, ShieldCheck, Search, PlusCircle, Compass } from 'lucide-react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';

interface CampusZone {
  id: string;
  name: string;
  code: string;
  lostCount: number;
  foundCount: number;
  unresolvedMatches: number;
  securityDesk: string;
  coords: { x: number; y: number };
}

export const CampusZoneMap: React.FC = () => {
  const [selectedZoneId, setSelectedZoneId] = useState<string>('zone-lib');

  const zones: CampusZone[] = [
    {
      id: 'zone-lib',
      name: 'Main Library (2nd Floor)',
      code: 'LIB-2F',
      lostCount: 8,
      foundCount: 6,
      unresolvedMatches: 4,
      securityDesk: 'Desk 2B • Ext. 4410',
      coords: { x: 220, y: 140 }
    },
    {
      id: 'zone-[#union]',
      name: 'Student Union Center',
      code: 'UNION',
      lostCount: 5,
      foundCount: 4,
      unresolvedMatches: 3,
      securityDesk: 'Info Desk 1st Floor • Ext. 4420',
      coords: { x: 480, y: 180 }
    },
    {
      id: 'zone-sci',
      name: 'Science & Tech Building',
      code: 'SCI-TECH',
      lostCount: 4,
      foundCount: 3,
      unresolvedMatches: 2,
      securityDesk: 'Lab Safety Office 104 • Ext. 4435',
      coords: { x: 180, y: 340 }
    },
    {
      id: 'zone-eng',
      name: 'Engineering Quad',
      code: 'ENG-QUAD',
      lostCount: 4,
      foundCount: 4,
      unresolvedMatches: 3,
      securityDesk: 'Dean Office Lobby • Ext. 4450',
      coords: { x: 440, y: 360 }
    },
    {
      id: 'zone-gym',
      name: 'Athletic Complex & Gym',
      code: 'GYM-ATH',
      lostCount: 3,
      foundCount: 2,
      unresolvedMatches: 2,
      securityDesk: 'Rec Center Desk • Ext. 4460',
      coords: { x: 680, y: 260 }
    }
  ];

  const activeZone = zones.find(z => z.id === selectedZoneId) || zones[0];

  return (
    <Card className="bg-[#121722] border-slate-800 space-y-6 p-6 sm:p-8">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="cyan" size="md">Local Campus Map</Badge>
            <h2 className="text-xl font-extrabold text-white">Campus Zone Intelligence</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time report density heatmap and security desk locations across university zones.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 bg-cyan-950/40 border border-cyan-500/20 px-3 py-1.5 rounded-lg">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Zero External API Dependency</span>
        </div>
      </div>

      {/* SVG Campus Map Graphic */}
      <div className="relative rounded-2xl bg-slate-950/80 border border-slate-800 p-4 overflow-hidden">
        <svg
          viewBox="0 0 850 480"
          className="w-full h-auto max-h-[380px] rounded-xl"
          aria-label="Campus Zone Interactive Map"
        >
          {/* Background grid */}
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Campus Zone Outlines */}
          <rect x="140" y="70" width="160" height="130" rx="16" fill="rgba(139, 92, 246, 0.08)" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="1.5" />
          <text x="155" y="95" fill="#A78BFA" fontSize="12" fontFamily="mono" fontWeight="bold">LIBRARY ZONE</text>

          <rect x="400" y="110" width="160" height="120" rx="16" fill="rgba(6, 182, 212, 0.08)" stroke="rgba(6, 182, 212, 0.3)" strokeWidth="1.5" />
          <text x="415" y="135" fill="#22D3EE" fontSize="12" fontFamily="mono" fontWeight="bold">STUDENT UNION</text>

          <rect x="100" y="270" width="170" height="130" rx="16" fill="rgba(16, 185, 129, 0.08)" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1.5" />
          <text x="115" y="295" fill="#34D399" fontSize="12" fontFamily="mono" fontWeight="bold">SCIENCE & TECH</text>

          <rect x="360" y="280" width="160" height="130" rx="16" fill="rgba(245, 158, 11, 0.08)" stroke="rgba(245, 158, 11, 0.3)" strokeWidth="1.5" />
          <text x="375" y="305" fill="#FBBF24" fontSize="12" fontFamily="mono" fontWeight="bold">ENGINEERING</text>

          <rect x="600" y="190" width="170" height="140" rx="16" fill="rgba(244, 63, 94, 0.08)" stroke="rgba(244, 63, 94, 0.3)" strokeWidth="1.5" />
          <text x="615" y="215" fill="#FB7185" fontSize="12" fontFamily="mono" fontWeight="bold">ATHLETICS / GYM</text>

          {/* Pathways */}
          <path d="M 300 140 L 400 160 M 270 200 L 210 270 M 480 230 L 440 280 M 560 170 L 600 230" stroke="rgba(255,255,255,0.15)" strokeWidth="2" strokeDasharray="4 4" />

          {/* Interactive Pin Markers */}
          {zones.map((zone) => {
            const isSelected = zone.id === selectedZoneId;
            return (
              <g
                key={zone.id}
                onClick={() => setSelectedZoneId(zone.id)}
                className="cursor-pointer group"
              >
                <circle
                  cx={zone.coords.x}
                  cy={zone.coords.y}
                  r={isSelected ? 22 : 16}
                  fill={isSelected ? 'rgba(139, 92, 246, 0.3)' : 'rgba(6, 182, 212, 0.2)'}
                  className="transition-all duration-300"
                />
                <circle
                  cx={zone.coords.x}
                  cy={zone.coords.y}
                  r={isSelected ? 10 : 7}
                  fill={isSelected ? '#8B5CF6' : '#06B6D4'}
                  className="transition-all duration-300"
                />
                <text
                  x={zone.coords.x}
                  y={zone.coords.y + 35}
                  textAnchor="middle"
                  fill={isSelected ? '#FFFFFF' : '#94A3B8'}
                  fontSize="11"
                  fontFamily="sans-serif"
                  fontWeight={isSelected ? 'bold' : 'normal'}
                >
                  {zone.code} ({zone.lostCount + zone.foundCount})
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Zone Intelligence Details */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400 uppercase block">Selected Zone</span>
          <strong className="text-white text-sm block">{activeZone.name}</strong>
        </div>

        <div className="p-4 rounded-xl bg-violet-950/20 border border-violet-500/20 space-y-1">
          <span className="text-[11px] font-mono text-violet-300 uppercase block">Active Lost Reports</span>
          <div className="text-2xl font-black text-violet-300">{activeZone.lostCount}</div>
        </div>

        <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 space-y-1">
          <span className="text-[11px] font-mono text-cyan-300 uppercase block">Found Security Items</span>
          <div className="text-2xl font-black text-cyan-300">{activeZone.foundCount}</div>
        </div>

        <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/20 space-y-1">
          <span className="text-[11px] font-mono text-amber-300 uppercase block">Assigned Security Desk</span>
          <strong className="text-amber-200 text-xs block">{activeZone.securityDesk}</strong>
        </div>

      </div>

    </Card>
  );
};
