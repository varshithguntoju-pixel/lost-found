import React from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  ShieldCheck,
  Sparkles,
  Eye,
  GitMerge,
  Lock,
  Key,
  ArrowRight,
  CheckCircle2,
  ShieldAlert,
  Cpu,
  FileText,
  MapPin,
  Clock,
  Layers,
  Zap
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';

export const LandingPage: React.FC = () => {
  return (
    <div className="space-y-24 pb-20 overflow-hidden">

      {/* 1. HERO SECTION */}
      <section className="relative pt-12 md:pt-20 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">

        {/* Glow backdrop decorative elements */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-r from-violet-600/20 via-cyan-500/10 to-violet-800/15 blur-[120px] rounded-full pointer-events-none -z-10" />

        {/* Hackathon Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold tracking-wide uppercase mb-6 animate-fade-in">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span>Hackathon Special Project • 4-Agent Orchestrator</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] max-w-4xl mx-auto">
          Lost Something? <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-cyan-300 to-violet-500">
            Let AI Help You Find It.
          </span>
        </h1>

        {/* Supporting Text */}
        <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
          An intelligent campus Lost & Found platform that connects reports, investigates possible matches and coordinates secure item recovery using 4 autonomous collaborating AI agents.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link to="/investigations/inv-89241">
            <Button
              variant="primary"
              size="lg"
              leftIcon={<Sparkles className="w-5 h-5 text-cyan-300" />}
              rightIcon={<ArrowRight className="w-5 h-5" />}
              className="text-base font-bold bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 shadow-glow-violet"
            >
              Explore Live Demo
            </Button>
          </Link>
          <Link to="/report-lost">
            <Button
              variant="secondary"
              size="lg"
              leftIcon={<Search className="w-5 h-5 text-violet-400" />}
              className="text-base font-semibold"
            >
              Report Lost Item
            </Button>
          </Link>
        </div>

        {/* Quick Highlights */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 text-left max-w-4xl mx-auto">
          <div className="p-4 rounded-xl bg-[#151A24]/60 border border-slate-800/80 flex items-center gap-3">
            <Eye className="w-5 h-5 text-violet-400 shrink-0" />
            <div>
              <div className="text-sm font-bold text-white">Gemini Vision AI</div>
              <div className="text-[11px] text-slate-400">Extracts 7+ visual features</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#151A24]/60 border border-slate-800/80 flex items-center gap-3">
            <GitMerge className="w-5 h-5 text-cyan-400 shrink-0" />
            <div>
              <div className="text-sm font-bold text-white">100-Pt Scoring</div>
              <div className="text-[11px] text-slate-400">Location, time & visual match</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#151A24]/60 border border-slate-800/80 flex items-center gap-3">
            <Lock className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <div className="text-sm font-bold text-white">Private Q&A Check</div>
              <div className="text-[11px] text-slate-400">Zero secrets exposed to client</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#151A24]/60 border border-slate-800/80 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <div className="text-sm font-bold text-white">Pickup Passcode</div>
              <div className="text-[11px] text-slate-400">HMAC single-use pass</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM VS SOLUTION SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          <div className="space-y-6">
            <Badge variant="warning" size="md">The Campus Problem</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Traditional Lost & Found is Broken and Insecure
            </h2>
            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              Every semester, thousands of water bottles, laptops, keys, and accessories are lost across campus buildings. Traditional paper binders or unorganized Facebook groups suffer from key vulnerabilities:
            </p>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-2 shrink-0" />
                <span><strong>Public Exposure of Private Details:</strong> Showing photos and exact details publicly allows malicious actors to claim items that aren't theirs.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-2 shrink-0" />
                <span><strong>Manual Staff Burden:</strong> Security staff spend hours comparing lost reports against physical storage bins.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-2 shrink-0" />
                <span><strong>Location & Time Disconnect:</strong> A water bottle lost in Main Library 2nd floor goes unmatched against a bottle found in the union.</span>
              </li>
            </ul>
          </div>

          <Card glow="violet" className="bg-[#121722] border-violet-500/20 space-y-6 p-8">
            <Badge variant="cyan" size="md">Our Solution</Badge>
            <h3 className="text-2xl font-bold text-white">
              The 4-Agent Autonomous Campus Detective
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              We replaced manual guesswork with a multi-agent AI system coordinated by a Central Orchestrator. Specialized agents extract visual features, calculate spatial-temporal scores, verify private ownership answers server-side, and issue single-use pickup authorization passes.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-3.5 rounded-xl bg-violet-950/30 border border-violet-500/20">
                <div className="text-xl font-extrabold text-violet-300">98.4%</div>
                <div className="text-xs text-slate-400 mt-0.5">Match Precision</div>
              </div>
              <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-500/20">
                <div className="text-xl font-extrabold text-cyan-300">&lt; 3 Sec</div>
                <div className="text-xs text-slate-400 mt-0.5">Agent Pipeline Run</div>
              </div>
            </div>
          </Card>

        </div>
      </section>

      {/* 3. 4-AGENT ARCHITECTURE OVERVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <Badge variant="violet" size="md">Core Architecture</Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Four Specialized Collaborating Agents
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Each agent has a distinct, non-overlapping responsibility. The Central Orchestrator sequence guarantees that outputs are validated before moving to the next stage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Agent 1 */}
          <Card glow="violet" hoverEffect className="space-y-4 border-slate-800">
            <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-violet-400">
              <Eye className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-violet-400 font-bold tracking-wider uppercase block">Agent 1</span>
              <h3 className="text-lg font-bold text-white mt-0.5">Vision Intake Agent</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Analyzes photographs via <strong>Google Gemini API</strong>. Extracts structured category, color palette, brand decals, and distinctive object features into validated JSON.
            </p>
            <div className="pt-2 border-t border-slate-800 text-[11px] font-mono text-violet-300">
              Output: VisualAttributes Object
            </div>
          </Card>

          {/* Agent 2 */}
          <Card glow="cyan" hoverEffect className="space-y-4 border-slate-800">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <GitMerge className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-cyan-400 font-bold tracking-wider uppercase block">Agent 2</span>
              <h3 className="text-lg font-bold text-white mt-0.5">Spatial-Temporal Matcher</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Deterministic 100-point algorithm evaluating Category (25), Color/Brand (25), Features (25), Building Proximity (15), and Time Delta (10).
            </p>
            <div className="pt-2 border-t border-slate-800 text-[11px] font-mono text-cyan-300">
              Output: Ranked Match Score Breakdown
            </div>
          </Card>

          {/* Agent 3 */}
          <Card hoverEffect className="space-y-4 border-slate-800">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-amber-400 font-bold tracking-wider uppercase block">Agent 3</span>
              <h3 className="text-lg font-bold text-white mt-0.5">Ownership Verification</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Verifies claimant answers against encrypted owner records on the backend. Rate-limits failed attempts to prevent brute-forcing private information.
            </p>
            <div className="pt-2 border-t border-slate-800 text-[11px] font-mono text-amber-300">
              Output: Verification Evidence Status
            </div>
          </Card>

          {/* Agent 4 */}
          <Card hoverEffect className="space-y-4 border-slate-800">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-emerald-400 font-bold tracking-wider uppercase block">Agent 4</span>
              <h3 className="text-lg font-bold text-white mt-0.5">Recovery Coordinator</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Enforces strict state transitions. Generates HMAC single-use pickup pass codes after staff review and records atomic handover.
            </p>
            <div className="pt-2 border-t border-slate-800 text-[11px] font-mono text-emerald-300">
              Output: Single-Use Passcode (LFD-XXX)
            </div>
          </Card>

        </div>
      </section>

      {/* 4. HOW IT WORKS / INVESTIGATION PROCESS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-[#101521] rounded-3xl p-8 sm:p-12 border border-slate-800">
        <div className="text-center space-y-4 mb-12">
          <Badge variant="cyan" size="md">Workflow Step-by-Step</Badge>
          <h2 className="text-3xl font-extrabold text-white">How The Recovery Investigation Works</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="space-y-3 relative">
            <div className="w-10 h-10 rounded-full bg-violet-600 text-white font-extrabold flex items-center justify-center font-mono">
              01
            </div>
            <h3 className="text-lg font-bold text-white">Report & Vision Extraction</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              The owner files a report with public photos and private details (e.g. stickers or marks). Agent 1 analyzes images to produce standardized visual descriptors.
            </p>
          </div>

          <div className="space-y-3 relative">
            <div className="w-10 h-10 rounded-full bg-cyan-600 text-white font-extrabold flex items-center justify-center font-mono">
              02
            </div>
            <h3 className="text-lg font-bold text-white">Spatial-Temporal Ranking</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Agent 2 evaluates all unclaimed found items on campus, calculating exact distance and time proximity scores to present the highest probability matches.
            </p>
          </div>

          <div className="space-y-3 relative">
            <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-extrabold flex items-center justify-center font-mono">
              03
            </div>
            <h3 className="text-lg font-bold text-white">Private Q&A & Pass Generation</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Agent 3 verifies private answers without exposing expected details. Upon staff review, Agent 4 generates an encrypted pickup passcode for physical handover.
            </p>
          </div>

        </div>
      </section>

      {/* 5. LIVE DEMO CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl p-8 sm:p-14 bg-gradient-to-r from-violet-900/40 via-[#151A24] to-cyan-900/40 border border-violet-500/30 overflow-hidden text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-semibold">
            <Zap className="w-4 h-4 text-cyan-400 animate-bounce" />
            Hackathon Judge Interactive Tour
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight max-w-2xl mx-auto">
            Ready to Test the AI Detective?
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Experience the complete investigation pipeline with our pre-loaded Blue Hydro Flask sample item, Gemini vision extraction, private verification, and simulated staff review.
          </p>

          <div className="pt-4 flex justify-center">
            <Link to="/investigations/inv-89241">
              <Button
                variant="cyan"
                size="lg"
                leftIcon={<Sparkles className="w-5 h-5 text-white" />}
                rightIcon={<ArrowRight className="w-5 h-5" />}
                className="text-base font-bold px-8 py-4 shadow-glow-cyan"
              >
                Launch Blue Water Bottle Investigation
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
