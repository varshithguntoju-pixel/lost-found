import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import {
  Lock,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  ShieldAlert,
  Clock
} from 'lucide-react';
import { Investigation } from '../types';
import { api } from '../lib/api';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

export const VerificationPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const investigationId = searchParams.get('investigationId') || 'inv-89241';

  const [investigation, setInvestigation] = useState<Investigation | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({
    q1: 'NASA meatball sticker on bottom base',
    q2: 'Small dent on bottom stainless steel rim'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [verificationOutcome, setVerificationOutcome] = useState<{
    success: boolean;
    message: string;
    attemptsRemaining: number;
  } | null>(null);

  useEffect(() => {
    api.getInvestigationById(investigationId).then((inv) => {
      setInvestigation(inv);
      if (inv.verificationResult) {
        setVerificationOutcome({
          success: inv.verificationResult.success,
          message: inv.verificationResult.success
            ? 'Private details verified successfully! Claim submitted for campus staff review.'
            : 'Verification failed.',
          attemptsRemaining: 3 - inv.verificationResult.attemptCount
        });
      }
    });
  }, [investigationId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await api.submitVerificationAnswers(investigationId, answers);
      setVerificationOutcome({
        success: res.success,
        message: res.message,
        attemptsRemaining: res.attemptsRemaining
      });
      if (res.success) {
        const updated = await api.getInvestigationById(investigationId);
        setInvestigation(updated);
      }
    } catch (err: any) {
      setVerificationOutcome({
        success: false,
        message: err.message || 'Verification request failed.',
        attemptsRemaining: 2
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!investigation) {
    return <div className="py-20 text-center text-slate-400">Loading verification portal...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-16">

      {/* Header */}
      <div className="pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Agent 3: Ownership Verification
            </h1>
            <p className="text-xs text-slate-400">
              Investigation #{investigation.id} • Item: {investigation.lostReport.title}
            </p>
          </div>
        </div>
      </div>

      {/* Security Privacy Notice */}
      <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/20 text-xs text-amber-200 flex items-start gap-3">
        <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <span>
          <strong>Strict Privacy Protocol:</strong> Expected owner answers are NEVER transmitted to your browser. Answers provided below are submitted directly to the backend for deterministic verification. You have 3 attempts before a temporary cooldown.
        </span>
      </div>

      {/* Outcome Alert */}
      {verificationOutcome && (
        <div
          className={`p-4 rounded-xl border text-xs font-semibold flex items-center justify-between gap-3 ${
            verificationOutcome.success
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          }`}
        >
          <div className="flex items-center gap-2">
            {verificationOutcome.success ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            )}
            <span>{verificationOutcome.message}</span>
          </div>

          {!verificationOutcome.success && (
            <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-rose-500/20">
              {verificationOutcome.attemptsRemaining} attempt(s) remaining
            </span>
          )}
        </div>
      )}

      {/* Verification Form */}
      <Card glow="amber" className="bg-[#131824] border-slate-800 space-y-6 p-6 sm:p-8">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-amber-400" />
            <span>Private Ownership Verification Questions</span>
          </h3>
          <Badge variant="amber" size="sm">3-Attempt Limit</Badge>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {investigation.verificationQuestions?.map((q, idx) => (
            <div key={q.id} className="space-y-2">
              <label className="block text-xs font-bold text-slate-200">
                Question {idx + 1}: {q.question}
              </label>
              {q.hint && (
                <span className="text-[11px] text-slate-400 block -mt-1 font-mono">
                  Hint: {q.hint}
                </span>
              )}
              <input
                type="text"
                required
                value={answers[q.id] || ''}
                onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                placeholder="Enter unique private feature detail..."
                disabled={verificationOutcome?.success}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500 disabled:opacity-60"
              />
            </div>
          ))}

          {!verificationOutcome?.success ? (
            <div className="pt-4 flex justify-end">
              <Button
                type="submit"
                variant="primary"
                size="md"
                isLoading={isSubmitting}
                leftIcon={<Lock className="w-4 h-4" />}
                className="bg-amber-600 hover:bg-amber-500 text-white font-bold"
              >
                Verify Private Details with Agent 3
              </Button>
            </div>
          ) : (
            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Verification Completed & Logged</span>
              </div>

              <Link to={`/staff-portal`}>
                <Button variant="cyan" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Proceed to Staff Review (Agent 4)
                </Button>
              </Link>
            </div>
          )}

        </form>
      </Card>

    </div>
  );
};
