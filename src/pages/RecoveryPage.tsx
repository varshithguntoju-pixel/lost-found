import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Key,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Clock,
  QrCode,
  AlertCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Investigation } from '../types';
import { api } from '../lib/api';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { formatDate } from '../lib/utils';

export const RecoveryPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const investigationId = searchParams.get('investigationId') || 'inv-89241';

  const [investigation, setInvestigation] = useState<Investigation | null>(null);
  const [passInput, setPassInput] = useState('LFD-892-419');
  const [isConfirming, setIsConfirming] = useState(false);
  const [handoverMsg, setHandoverMsg] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    api.getInvestigationById(investigationId).then((inv) => setInvestigation(inv));
  }, [investigationId]);

  const handleConfirmHandover = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsConfirming(true);
    try {
      const res = await api.confirmHandover(investigationId, passInput);
      setHandoverMsg(res);
      if (res.success) {
        const updated = await api.getInvestigationById(investigationId);
        setInvestigation(updated);
      }
    } catch (err: any) {
      setHandoverMsg({ success: false, message: err.message || 'Handover failed.' });
    } finally {
      setIsConfirming(false);
    }
  };

  if (!investigation) {
    return <div className="py-20 text-center text-slate-400">Loading Recovery Portal...</div>;
  }

  const pass = investigation.pickupPass;
  const isRecovered = investigation.status === 'RECOVERED';

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-16">

      {/* Header */}
      <div className="pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Key className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Agent 4: Recovery Pass & Handover
            </h1>
            <p className="text-xs text-slate-400">
              Investigation #{investigation.id} • Item: {investigation.lostReport.title}
            </p>
          </div>
        </div>
      </div>

      {handoverMsg && (
        <div
          className={`p-4 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
            handoverMsg.success
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          }`}
        >
          {handoverMsg.success ? <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" /> : <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />}
          <span>{handoverMsg.message}</span>
        </div>
      )}

      {/* PICKUP PASS CARD */}
      <Card glow="cyan" className="bg-gradient-to-r from-[#131926] via-[#151D2C] to-[#131926] border-cyan-500/40 p-6 sm:p-8 space-y-6">

        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Badge variant={isRecovered ? 'success' : 'cyan'} size="md">
              {isRecovered ? 'Item Recovered' : 'Pass Active — Ready for Pickup'}
            </Badge>
          </div>
          <span className="text-xs font-mono text-slate-400">Single-Use Security Token</span>
        </div>

        {/* Passcode Display */}
        <div className="text-center py-6 bg-slate-950/80 rounded-2xl border border-cyan-500/30 space-y-3">
          <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block">
            Authorized Pickup Passcode
          </span>
          <div className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-cyan-300 to-emerald-300 font-mono tracking-wider">
            {pass?.passCode || 'LFD-892-419'}
          </div>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-1">
            <QrCode className="w-4 h-4 text-cyan-400" />
            <span>Present passcode or QR at campus desk</span>
          </div>
        </div>

        {/* Pickup Location & Expiration details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase block text-[10px]">Pickup Location</span>
            <strong className="text-white text-sm flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
              {pass?.location || 'Library Lost & Found Desk - Desk 2B'}
            </strong>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase block text-[10px]">Pass Expiration</span>
            <strong className="text-white text-sm flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              {pass ? formatDate(pass.expiresAt) : '7 Days Valid'}
            </strong>
          </div>
        </div>

      </Card>

      {/* HANDOVER CONFIRMATION FORM (STAFF DESK VERIFICATION) */}
      {!isRecovered ? (
        <Card className="bg-[#131824] border-slate-800 space-y-4 p-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Confirm Physical Handover (Staff Desk Action)</span>
            </h3>
            <Badge variant="neutral" size="sm">Atomic Transaction</Badge>
          </div>

          <form onSubmit={handleConfirmHandover} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Enter Claimant Passcode to Confirm Handover:
              </label>
              <input
                type="text"
                required
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
                placeholder="LFD-XXX-XXX"
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm text-white font-mono uppercase focus:outline-none focus:border-emerald-500"
              />
            </div>

            <Button
              type="submit"
              variant="cyan"
              size="md"
              isLoading={isConfirming}
              leftIcon={<CheckCircle2 className="w-4 h-4" />}
              className="w-full justify-center font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20"
            >
              Confirm Handover & Complete Recovery
            </Button>
          </form>
        </Card>
      ) : (
        <Card className="bg-emerald-950/20 border-emerald-500/30 p-6 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
          <h3 className="text-xl font-extrabold text-white">Item Successfully Recovered</h3>
          <p className="text-xs text-slate-300 max-w-md mx-auto">
            The item has been physically handed over to its verified owner. All agent records have been updated to RECOVERED.
          </p>
        </Card>
      )}

    </div>
  );
};
