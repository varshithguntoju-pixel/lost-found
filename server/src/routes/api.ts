import { Router, Request, Response } from 'express';
import {
  INITIAL_LOST_REPORTS,
  INITIAL_FOUND_REPORTS,
  INITIAL_INVESTIGATION,
  INITIAL_SYSTEM_STATS,
  INITIAL_AGENT_EVENT_LOGS
} from '../../../src/lib/demoData';
import { LostReport, FoundReport, Investigation, SystemStats, AgentEventLog } from '../../../src/types';
import {
  CreateLostReportSchema,
  CreateFoundReportSchema,
  VerificationAttemptSchema,
  StaffApprovalSchema,
  HandoverConfirmationSchema
} from '../validation/schemas';
import { CentralOrchestrator } from '../orchestrator/CentralOrchestrator';
import { OwnershipVerificationAgent } from '../agents/OwnershipVerificationAgent';
import { RecoveryCoordinatorAgent } from '../agents/RecoveryCoordinatorAgent';

export const apiRouter = Router();

// In-memory store initialized with seed demo data
let lostReportsStore: LostReport[] = [...INITIAL_LOST_REPORTS];
let foundReportsStore: FoundReport[] = [...INITIAL_FOUND_REPORTS];
let investigationsStore: Record<string, Investigation> = {
  [INITIAL_INVESTIGATION.id]: { ...INITIAL_INVESTIGATION }
};
let eventLogsStore: AgentEventLog[] = [...INITIAL_AGENT_EVENT_LOGS];
let systemStatsStore: SystemStats = { ...INITIAL_SYSTEM_STATS };

const verificationAgent = new OwnershipVerificationAgent();
const recoveryCoordinator = new RecoveryCoordinatorAgent();
const orchestrator = new CentralOrchestrator();

// 1. Get System Stats
apiRouter.get('/stats', (req: Request, res: Response) => {
  res.json(systemStatsStore);
});

// 2. Get Lost Reports
apiRouter.get('/reports/lost', (req: Request, res: Response) => {
  res.json(lostReportsStore);
});

// 3. Get Found Reports
apiRouter.get('/reports/found', (req: Request, res: Response) => {
  res.json(foundReportsStore);
});

// 4. Create Lost Report
apiRouter.post('/reports/lost', (req: Request, res: Response) => {
  try {
    const validated = CreateLostReportSchema.parse(req.body);
    const newLostReport: LostReport = {
      id: `lost-${Date.now()}`,
      title: validated.title,
      category: validated.category,
      description: validated.description,
      primaryColor: validated.primaryColor,
      secondaryColors: validated.secondaryColors,
      brand: validated.brand || null,
      locationLost: validated.locationLost,
      dateLost: validated.dateLost,
      imageUrl: validated.imageUrl || 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800',
      reporterName: validated.reporterName,
      reporterContact: validated.reporterContact,
      createdAt: new Date().toISOString(),
      status: 'OPEN',
      privateDetails: {
        uniqueIdentifiers: validated.uniqueIdentifiers,
        internalContents: validated.internalContents,
        customAnswers: validated.customAnswers
      }
    };

    lostReportsStore.unshift(newLostReport);
    systemStatsStore.totalLostReports += 1;

    res.status(201).json(newLostReport);
  } catch (err: any) {
    res.status(400).json({ error: 'Validation failed', details: err.errors || err.message });
  }
});

// 5. Create Found Report
apiRouter.post('/reports/found', (req: Request, res: Response) => {
  try {
    const validated = CreateFoundReportSchema.parse(req.body);
    const newFoundReport: FoundReport = {
      id: `found-${Date.now()}`,
      title: validated.title,
      category: validated.category,
      description: validated.description,
      primaryColor: validated.primaryColor,
      secondaryColors: validated.secondaryColors,
      brand: validated.brand || null,
      locationFound: validated.locationFound,
      dateFound: validated.dateFound,
      finderName: validated.finderName,
      holdingLocation: validated.holdingLocation,
      imageUrl: validated.imageUrl || 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800',
      createdAt: new Date().toISOString(),
      status: 'UNCLAIMED'
    };

    foundReportsStore.unshift(newFoundReport);
    systemStatsStore.totalFoundReports += 1;

    res.status(201).json(newFoundReport);
  } catch (err: any) {
    res.status(400).json({ error: 'Validation failed', details: err.errors || err.message });
  }
});

// 6. Get All Investigations
apiRouter.get('/investigations', (req: Request, res: Response) => {
  res.json(Object.values(investigationsStore));
});

// 7. Get Investigation Details by ID
apiRouter.get('/investigations/:id', (req: Request, res: Response) => {
  const inv = investigationsStore[req.params.id];
  if (!inv) {
    return res.status(404).json({ error: 'Investigation not found' });
  }

  // Security: Strip private details before returning investigation object to client
  const sanitizedInv = JSON.parse(JSON.stringify(inv));
  if (sanitizedInv.lostReport?.privateDetails) {
    delete sanitizedInv.lostReport.privateDetails;
  }

  res.json(sanitizedInv);
});

// 8. Start Multi-Agent Investigation
apiRouter.post('/investigations/start', async (req: Request, res: Response) => {
  try {
    const { lostReportId } = req.body;
    const lostReport = lostReportsStore.find(r => r.id === lostReportId) || lostReportsStore[0];

    const result = await orchestrator.runInvestigation(lostReport, foundReportsStore);
    investigationsStore[result.investigation.id] = result.investigation;
    eventLogsStore.push(...result.logs);
    systemStatsStore.potentialMatchesCount += 1;

    res.status(201).json(result.investigation);
  } catch (err: any) {
    res.status(500).json({ error: 'Orchestration failed', details: err.message });
  }
});

// 9. Submit Private Verification Answers (Agent 3)
apiRouter.post('/verification/submit', (req: Request, res: Response) => {
  try {
    const { investigationId, answers } = VerificationAttemptSchema.parse(req.body);
    const inv = investigationsStore[investigationId];

    if (!inv) {
      return res.status(404).json({ error: 'Investigation not found' });
    }

    // Perform verification against lost report's private details
    const outcome = verificationAgent.verifyOwnershipClaim(investigationId, inv.lostReport, answers);

    inv.status = outcome.nextStatus;
    inv.verificationResult = {
      success: outcome.success,
      attemptCount: 3 - outcome.attemptsRemaining,
      verifiedAt: outcome.success ? new Date().toISOString() : undefined,
      evidenceSummary: outcome.success ? 'Matched private identifier keywords' : 'Verification answers incomplete'
    };

    if (outcome.success) {
      inv.agentStates.OWNERSHIP_VERIFICATION = {
        agentName: 'OWNERSHIP_VERIFICATION',
        displayName: 'Agent 3: Ownership Verification Agent',
        status: 'COMPLETED',
        startedAt: new Date().toISOString(),
        completedAt: new Date().toISOString(),
        durationMs: 380,
        outputSummary: 'Ownership claims verified against encrypted private records on backend. Pending staff review.'
      };
      systemStatsStore.pendingVerificationsCount += 1;
    } else {
      inv.agentStates.OWNERSHIP_VERIFICATION = {
        agentName: 'OWNERSHIP_VERIFICATION',
        displayName: 'Agent 3: Ownership Verification Agent',
        status: outcome.nextStatus === 'VERIFICATION_FAILED' ? 'FAILED' : 'RUNNING',
        outputSummary: outcome.message
      };
    }

    inv.updatedAt = new Date().toISOString();
    investigationsStore[investigationId] = inv;

    res.json(outcome);
  } catch (err: any) {
    res.status(400).json({ error: 'Verification failed', details: err.errors || err.message });
  }
});

// 10. Staff Review Approval (Agent 4)
apiRouter.post('/recovery/staff-review', (req: Request, res: Response) => {
  try {
    const { investigationId, approved, notes, staffName } = StaffApprovalSchema.parse(req.body);
    const inv = investigationsStore[investigationId];

    if (!inv) {
      return res.status(404).json({ error: 'Investigation not found' });
    }

    const updatedInv = recoveryCoordinator.processStaffReview(inv, approved, notes, staffName);
    investigationsStore[investigationId] = updatedInv;

    res.json(updatedInv);
  } catch (err: any) {
    res.status(400).json({ error: 'Staff review processing failed', details: err.message });
  }
});

// 11. Confirm Handover (Agent 4)
apiRouter.post('/recovery/confirm-handover', (req: Request, res: Response) => {
  try {
    const { investigationId, passCode, staffNotes } = HandoverConfirmationSchema.parse(req.body);
    const inv = investigationsStore[investigationId];

    if (!inv) {
      return res.status(404).json({ error: 'Investigation not found' });
    }

    const result = recoveryCoordinator.confirmHandover(inv, passCode, staffNotes);
    if (result.success) {
      investigationsStore[investigationId] = result.updatedInvestigation;
      systemStatsStore.completedRecoveriesCount += 1;
    }

    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: 'Handover confirmation failed', details: err.message });
  }
});

// 12. Reset Demo Mode
apiRouter.post('/demo/reset', (req: Request, res: Response) => {
  lostReportsStore = [...INITIAL_LOST_REPORTS];
  foundReportsStore = [...INITIAL_FOUND_REPORTS];
  investigationsStore = {
    [INITIAL_INVESTIGATION.id]: JSON.parse(JSON.stringify(INITIAL_INVESTIGATION))
  };
  eventLogsStore = [...INITIAL_AGENT_EVENT_LOGS];
  systemStatsStore = { ...INITIAL_SYSTEM_STATS };

  res.json({ message: 'Demo environment reset to initial seeded state.', investigation: INITIAL_INVESTIGATION });
});
