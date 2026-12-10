import React from 'react';
import { Search, Shield, Cpu, ExternalLink, Github } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B0E14] border-t border-slate-800/80 pt-12 pb-8 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-800/60">

          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-500 p-0.5">
                <div className="w-full h-full bg-[#0B0E14] rounded-[6px] flex items-center justify-center">
                  <Search className="w-4 h-4 text-violet-400" />
                </div>
              </div>
              <span className="font-extrabold text-white text-base">
                LOST & FOUND <span className="text-violet-400">DETECTIVE</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              An intelligent campus Lost & Found platform powered by 4 collaborating AI agents. Intelligently connecting reports, verifying ownership, and coordinating secure recovery.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 bg-cyan-950/40 border border-cyan-500/20 px-3 py-1.5 rounded-lg w-fit">
              <Cpu className="w-3.5 h-3.5" />
              <span>Multi-Agent Architecture v1.0</span>
            </div>
          </div>

          {/* Core Navigation */}
          <div>
            <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-4 font-mono">Platform</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="/dashboard" className="hover:text-violet-400 transition-colors">Main Dashboard</a></li>
              <li><a href="/report-lost" className="hover:text-violet-400 transition-colors">Report Lost Item</a></li>
              <li><a href="/report-found" className="hover:text-violet-400 transition-colors">Report Found Item</a></li>
              <li><a href="/investigations" className="hover:text-violet-400 transition-colors">Live Investigations</a></li>
            </ul>
          </div>

          {/* Agent Architecture */}
          <div>
            <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-4 font-mono">4-Agent Engine</h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-1.5 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400"></span>
                <span>Vision Intake (Gemini AI)</span>
              </li>
              <li className="flex items-center gap-1.5 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>Spatial-Temporal Matcher</span>
              </li>
              <li className="flex items-center gap-1.5 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                <span>Ownership Verification</span>
              </li>
              <li className="flex items-center gap-1.5 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>Recovery Coordinator</span>
              </li>
            </ul>
          </div>

          {/* Security & Hackathon Specs */}
          <div>
            <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-4 font-mono">Security & Compliance</h4>
            <div className="space-y-2 text-xs text-slate-400">
              <p className="flex items-center gap-1.5 text-emerald-400">
                <Shield className="w-3.5 h-3.5" />
                <span>Zero Private Data Exposure</span>
              </p>
              <p>• HMAC Keyed Handover Passcodes</p>
              <p>• EXIF/GPS Image Metadata Stripped</p>
              <p>• Backend Deterministic Verification</p>
              <p>• Supabase RLS Row-Level Security</p>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} The Lost & Found Detective. Hackathon Demonstration Project.</p>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">Built with React, Vite, Tailwind CSS, Supabase & Google Gemini</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
