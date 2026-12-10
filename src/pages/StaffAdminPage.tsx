import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  UserCheck,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Key,
  Sparkles,
  MapPin,
  Clock,
  ArrowRight
} from 'lucide-react';
import { Investigation } from '../types';
import { api } from '../lib/api';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

export const StaffAdminPage: React.FC = () => {
  const navigate = useNavigate();
  const [investigation, setInvestigation] = useState<Investigation | null>(null);
  const [staffNotes, setStaffNotes] = useState('Verified student ID and matched item description.');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    api.getInvestigationById('inv-89241').then((inv) => setInvestigation(inv));
  }, []);

  const handleReview = async (approved: boolean) => {
    if (!investigation) return;
    setIsProcessing(true);
    try {
      const updated = await api.approveStaffReview(investigation.id, approved, staffNotes);
      setInvestigation(updated);
      if (approved) {
        navigate(`/recovery?investigationId=${updated.id}`);
      }
    } catch (err) {
      console.error('Staff review failed:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  if (!investigation) {
    return <div className="py-20 text-center text-slate-400">Loading Staff Portal...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">

      {/* DEMO NOTICE BANNER (MANDATORY REQUIREMENT SECTION 9.C) */}
      <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" />
          <span>SIMULATED STAFF ACTION — DEMO ONLY</span>
        </div>
        <span className="text-[10px] font-mono bg-amber-500/20 px-2 py-0.5 rounded text-amber-200">
          DEMO SIMULATION — NOT REAL AUTHENTICATION
        </span>
      </div>

      {/* Header */}
      <div className="pb-4 border-b border-slate-800 flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Campus Staff Review Portal</h1>
          <p className="text-xs text-slate-400 mt-1">
            Review verified ownership claims and authorize Agent 4 pickup pass generation.
          </p>
        </div>
        <Badge variant="amber" size="md">Staff Role: Security Desk</Badge>
      </div>

      {/* Pending Item Review Card */}
      <Card glow="cyan" className="bg-[#131824] border-slate-800 space-y-6 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <span className="text-xs font-mono text-cyan-400 font-bold uppercase">Pending Verification Review</span>
            <h3 className="text-lg font-bold text-white mt-0.5">
              Claim for: {investigation.lostReport.title}
            </h3>
          </div>
          <Badge variant="cyan" size="sm">Investigation #{investigation.id}</Badge>
        </div>

        {/* Item Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
          <div className="space-y-1 text-xs">
            <span className="text-slate-400 block font-mono uppercase">Lost Item Reporter</span>
            <strong className="text-white text-sm block">{investigation.lostReport.reporterName}</strong>
            <span className="text-slate-400">{investigation.lostReport.reporterContact}</span>
          </div>

          <div className="space-y-1 text-xs">
            <span className="text-slate-400 block font-mono uppercase">Holding Location</span>
            <strong className="text-cyan-300 text-sm block">
              {investigation.candidates[0]?.foundReport.holdingLocation || 'Library Security Desk'}
            </strong>
          </div>
        </div>

        {/* Verification Evidence Summary */}
        <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 space-y-2 text-xs">
          <div className="flex items-center gap-2 text-emerald-400 font-bold uppercase font-mono">
            <CheckCircle2 className="w-4 h-4" />
            <span>Agent 3 Verification Result: PASSED</span>
          </div>
          <p className="text-slate-300 leading-relaxed font-mono text-[11px]">
            Evidence Summary: Matched private sticker keywords ("NASA meatball sticker") & dent details on bottom rim. Attempt count: 1/3.
          </p>
        </div>

        {/* Staff Notes Form */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-300">
            Staff Review Notes / Security Log:
          </label>
          <textarea
            rows={2}
            value={staffNotes}
            onChange={(e) => setStaffNotes(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
          />
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-end gap-3">
          <Button
            variant="danger"
            size="md"
            onClick={() => handleReview(false)}
            isLoading={isProcessing}
            leftIcon={<XCircle className="w-4 h-4" />}
          >
            Reject Claim
          </Button>

          <Button
            variant="cyan"
            size="md"
            onClick={() => handleReview(true)}
            isLoading={isProcessing}
            leftIcon={<Key className="w-4 h-4" />}
            rightIcon={<ArrowRight className="w-4 h-4" />}
            className="font-bold shadow-glow-cyan"
          >
            Approve Claim & Generate Pickup Pass
          </Button>
        </div>

      </Card>

    </div>
  );
};
