import React from 'react';
import { ShieldAlert, Sparkles, RefreshCw } from 'lucide-react';
import { Button } from './Button';

interface DemoBannerProps {
  onResetDemo?: () => void;
}

export const DemoBanner: React.FC<DemoBannerProps> = ({ onResetDemo }) => {
  return (
    <div className="bg-gradient-to-r from-violet-950/70 via-slate-900 to-cyan-950/70 border-b border-violet-500/20 py-2.5 px-4 text-xs font-medium">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-violet-300">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30 font-semibold uppercase tracking-wider text-[10px]">
            <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" />
            Hackathon Live Demo Mode
          </span>
          <span className="hidden sm:inline text-slate-400">|</span>
          <span className="hidden md:inline text-slate-300">
            Simulated Campus Environment • 4 Autonomous AI Agents Enabled
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-amber-400/90 text-[11px] bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20">
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
            <span>DEMO SIMULATION — NOT REAL AUTHENTICATION</span>
          </div>

          {onResetDemo && (
            <Button
              variant="outline"
              size="sm"
              onClick={onResetDemo}
              leftIcon={<RefreshCw className="w-3 h-3" />}
              className="py-1 px-2.5 text-xs h-7 border-slate-700 text-slate-300 hover:text-white"
            >
              Reset Demo
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
