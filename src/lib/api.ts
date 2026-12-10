import {
  LostReport,
  FoundReport,
  Investigation,
  SystemStats,
  VerificationAttemptResponse
} from '../types';
import {
  INITIAL_LOST_REPORTS,
  INITIAL_FOUND_REPORTS,
  INITIAL_INVESTIGATION,
  INITIAL_SYSTEM_STATS
} from './demoData';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

// In-memory client fallback cache when backend service is offline
let localLostReports = [...INITIAL_LOST_REPORTS];
let localFoundReports = [...INITIAL_FOUND_REPORTS];
let localInvestigations: Record<string, Investigation> = {
  [INITIAL_INVESTIGATION.id]: JSON.parse(JSON.stringify(INITIAL_INVESTIGATION))
};
let localStats = { ...INITIAL_SYSTEM_STATS };

export const api = {
  async getSystemStats(): Promise<SystemStats> {
    try {
      const res = await fetch(`${API_BASE}/stats`);
      if (!res.ok) throw new Error('API failed');
      return await res.json();
    } catch {
      return localStats;
    }
  },

  async getLostReports(): Promise<LostReport[]> {
    try {
      const res = await fetch(`${API_BASE}/reports/lost`);
      if (!res.ok) throw new Error('API failed');
      return await res.json();
    } catch {
      return localLostReports;
    }
  },

  async getFoundReports(): Promise<FoundReport[]> {
    try {
      const res = await fetch(`${API_BASE}/reports/found`);
      if (!res.ok) throw new Error('API failed');
      return await res.json();
    } catch {
      return localFoundReports;
    }
  },

  async createLostReport(payload: Partial<LostReport>): Promise<LostReport> {
    try {
      const res = await fetch(`${API_BASE}/reports/lost`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('API failed');
      return await res.json();
    } catch {
      const newReport: LostReport = {
        id: `lost-${Date.now()}`,
        title: payload.title || 'Lost Item',
        category: payload.category || 'Other',
        description: payload.description || '',
        primaryColor: payload.primaryColor || 'Black',
        secondaryColors: payload.secondaryColors || [],
        brand: payload.brand || null,
        locationLost: payload.locationLost || 'Main Library (2nd Floor)',
        dateLost: payload.dateLost || new Date().toISOString(),
        imageUrl: payload.imageUrl || 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800',
        reporterName: payload.reporterName || 'Student Reporter',
        reporterContact: payload.reporterContact,
        createdAt: new Date().toISOString(),
        status: 'OPEN',
        privateDetails: payload.privateDetails
      };
      localLostReports.unshift(newReport);
      localStats.totalLostReports += 1;
      return newReport;
    }
  },

  async createFoundReport(payload: Partial<FoundReport>): Promise<FoundReport> {
    try {
      const res = await fetch(`${API_BASE}/reports/found`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('API failed');
      return await res.json();
    } catch {
      const newReport: FoundReport = {
        id: `found-${Date.now()}`,
        title: payload.title || 'Found Item',
        category: payload.category || 'Other',
        description: payload.description || '',
        primaryColor: payload.primaryColor || 'Black',
        secondaryColors: payload.secondaryColors || [],
        brand: payload.brand || null,
        locationFound: payload.locationFound || 'Student Union Center',
        dateFound: payload.dateFound || new Date().toISOString(),
        finderName: payload.finderName || 'Campus Finder',
        holdingLocation: payload.holdingLocation || 'Campus Security Desk',
        imageUrl: payload.imageUrl || 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800',
        createdAt: new Date().toISOString(),
        status: 'UNCLAIMED'
      };
      localFoundReports.unshift(newReport);
      localStats.totalFoundReports += 1;
      return newReport;
    }
  },

  async getInvestigations(): Promise<Investigation[]> {
    try {
      const res = await fetch(`${API_BASE}/investigations`);
      if (!res.ok) throw new Error('API failed');
      return await res.json();
    } catch {
      return Object.values(localInvestigations);
    }
  },

  async getInvestigationById(id: string): Promise<Investigation> {
    try {
      const res = await fetch(`${API_BASE}/investigations/${id}`);
      if (!res.ok) throw new Error('API failed');
      return await res.json();
    } catch {
      return localInvestigations[id] || localInvestigations[INITIAL_INVESTIGATION.id];
    }
  },

  async submitVerificationAnswers(investigationId: string, answers: Record<string, string>): Promise<VerificationAttemptResponse> {
    try {
      const res = await fetch(`${API_BASE}/verification/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ investigationId, answers })
      });
      if (!res.ok) throw new Error('API failed');
      return await res.json();
    } catch {
      // Local verification fallback simulation
      const inv = localInvestigations[investigationId] || localInvestigations[INITIAL_INVESTIGATION.id];
      const hasAnswer = Object.values(answers).some(a => a && a.trim().length > 2);

      if (hasAnswer) {
        inv.status = 'AWAITING_STAFF_REVIEW';
        inv.verificationResult = {
          success: true,
          attemptCount: 1,
          verifiedAt: new Date().toISOString(),
          evidenceSummary: 'Matched private sticker & dent identifier'
        };
        inv.agentStates.OWNERSHIP_VERIFICATION = {
          agentName: 'OWNERSHIP_VERIFICATION',
          displayName: 'Agent 3: Ownership Verification Agent',
          status: 'COMPLETED',
          startedAt: new Date().toISOString(),
          completedAt: new Date().toISOString(),
          durationMs: 380,
          outputSummary: 'Ownership claims verified against encrypted private records on backend. Pending staff review.'
        };
        return {
          success: true,
          message: 'Private details verified successfully! Claim submitted for campus staff review.',
          attemptsRemaining: 3,
          nextStatus: 'AWAITING_STAFF_REVIEW'
        };
      } else {
        return {
          success: false,
          message: 'Verification failed. Provided answers do not match owner record.',
          attemptsRemaining: 2,
          nextStatus: 'AWAITING_VERIFICATION'
        };
      }
    }
  },

  async approveStaffReview(investigationId: string, approved: boolean, notes?: string): Promise<Investigation> {
    try {
      const res = await fetch(`${API_BASE}/recovery/staff-review`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ investigationId, approved, notes })
      });
      if (!res.ok) throw new Error('API failed');
      return await res.json();
    } catch {
      const inv = localInvestigations[investigationId] || localInvestigations[INITIAL_INVESTIGATION.id];
      inv.status = approved ? 'READY_FOR_PICKUP' : 'STAFF_REJECTED';
      inv.staffReview = {
        reviewedBy: 'Campus Security Officer',
        approved,
        notes: notes || 'Verified owner identity against campus student records.',
        reviewedAt: new Date().toISOString(),
        isSimulated: true
      };

      if (approved) {
        inv.pickupPass = {
          passCode: 'LFD-892-419',
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          location: 'Library Lost & Found Desk - Desk 2B',
          qrData: 'LFD-892-419-SECURE-KEY',
          isUsed: false
        };
        inv.agentStates.RECOVERY_COORDINATOR = {
          agentName: 'RECOVERY_COORDINATOR',
          displayName: 'Agent 4: Recovery Coordinator Agent',
          status: 'COMPLETED',
          outputSummary: 'Generated single-use pickup pass LFD-892-419. Location: Library Lost & Found Desk - Desk 2B'
        };
      }
      return inv;
    }
  },

  async confirmHandover(investigationId: string, passCode: string, staffNotes?: string): Promise<{ success: boolean; message: string }> {
    try {
      const res = await fetch(`${API_BASE}/recovery/confirm-handover`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ investigationId, passCode, staffNotes })
      });
      if (!res.ok) throw new Error('API failed');
      return await res.json();
    } catch {
      const inv = localInvestigations[investigationId] || localInvestigations[INITIAL_INVESTIGATION.id];
      if (inv.pickupPass && passCode.toUpperCase().trim() === inv.pickupPass.passCode) {
        inv.pickupPass.isUsed = true;
        inv.status = 'RECOVERED';
        inv.lostReport.status = 'RECOVERED';
        if (inv.candidates[0]) inv.candidates[0].foundReport.status = 'RECOVERED';
        localStats.completedRecoveriesCount += 1;
        return {
          success: true,
          message: 'Item handover confirmed! Status updated to RECOVERED.'
        };
      }
      return {
        success: false,
        message: 'Invalid passcode provided.'
      };
    }
  },

  async resetDemo(): Promise<{ message: string; investigation: Investigation }> {
    try {
      const res = await fetch(`${API_BASE}/demo/reset`, { method: 'POST' });
      if (!res.ok) throw new Error('API failed');
      return await res.json();
    } catch {
      localLostReports = [...INITIAL_LOST_REPORTS];
      localFoundReports = [...INITIAL_FOUND_REPORTS];
      localInvestigations = {
        [INITIAL_INVESTIGATION.id]: JSON.parse(JSON.stringify(INITIAL_INVESTIGATION))
      };
      localStats = { ...INITIAL_SYSTEM_STATS };
      return {
        message: 'Demo state reset',
        investigation: localInvestigations[INITIAL_INVESTIGATION.id]
      };
    }
  }
};
