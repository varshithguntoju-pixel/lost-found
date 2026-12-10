import { Investigation, InvestigationStatus } from '../../../src/types';
import { generateHighEntropyPassCode } from '../security/encryption';

export class RecoveryCoordinatorAgent {
  private VALID_TRANSITIONS: Record<InvestigationStatus, InvestigationStatus[]> = {
    POTENTIAL_MATCH: ['AWAITING_VERIFICATION', 'CANCELLED'],
    AWAITING_VERIFICATION: ['AWAITING_STAFF_REVIEW', 'VERIFICATION_FAILED', 'CANCELLED'],
    VERIFICATION_FAILED: ['AWAITING_VERIFICATION', 'CANCELLED'],
    AWAITING_STAFF_REVIEW: ['READY_FOR_PICKUP', 'STAFF_REJECTED', 'CANCELLED'],
    STAFF_REJECTED: ['AWAITING_VERIFICATION', 'CANCELLED'],
    READY_FOR_PICKUP: ['RECOVERED', 'EXPIRED', 'CANCELLED'],
    RECOVERED: [],
    CANCELLED: [],
    EXPIRED: []
  };

  /**
   * Validates state transition according to security protocol
   */
  validateStateTransition(current: InvestigationStatus, target: InvestigationStatus): boolean {
    const allowed = this.VALID_TRANSITIONS[current] || [];
    return allowed.includes(target);
  }

  /**
   * Processes staff approval action and generates single-use pickup pass
   */
  processStaffReview(
    investigation: Investigation,
    approved: boolean,
    staffNotes?: string,
    staffName: string = 'Campus Security Officer'
  ): Investigation {
    console.log(`[RecoveryCoordinatorAgent] Staff review for ${investigation.id}: approved=${approved}`);

    const nextStatus: InvestigationStatus = approved ? 'READY_FOR_PICKUP' : 'STAFF_REJECTED';

    if (!this.validateStateTransition(investigation.status, nextStatus)) {
      throw new Error(`Invalid state transition from ${investigation.status} to ${nextStatus}`);
    }

    investigation.status = nextStatus;
    investigation.staffReview = {
      reviewedBy: staffName,
      approved,
      notes: staffNotes || (approved ? 'Verified owner claim against campus records.' : 'Claim rejected by security officer.'),
      reviewedAt: new Date().toISOString(),
      isSimulated: true
    };

    if (approved) {
      const passCode = generateHighEntropyPassCode();
      const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(); // 7 days valid
      const holdingLocation = investigation.candidates[0]?.foundReport.holdingLocation || 'Main Campus Security Desk';

      investigation.pickupPass = {
        passCode,
        expiresAt,
        location: holdingLocation,
        qrData: JSON.stringify({ passCode, investigationId: investigation.id, expiresAt }),
        isUsed: false
      };

      investigation.agentStates.RECOVERY_COORDINATOR = {
        agentName: 'RECOVERY_COORDINATOR',
        displayName: 'Agent 4: Recovery Coordinator Agent',
        status: 'COMPLETED',
        startedAt: new Date().toISOString(),
        completedAt: new Date().toISOString(),
        durationMs: 450,
        outputSummary: `Generated single-use pickup pass: ${passCode}. Valid until ${new Date(expiresAt).toLocaleDateString()}. Holding location: ${holdingLocation}`
      };
    } else {
      investigation.agentStates.RECOVERY_COORDINATOR = {
        agentName: 'RECOVERY_COORDINATOR',
        displayName: 'Agent 4: Recovery Coordinator Agent',
        status: 'FAILED',
        outputSummary: `Staff review rejected claim. Notes: ${staffNotes || 'No notes provided'}`
      };
    }

    investigation.updatedAt = new Date().toISOString();
    return investigation;
  }

  /**
   * Validates item handover with passcode and confirms recovery completion
   */
  confirmHandover(
    investigation: Investigation,
    submittedPassCode: string,
    staffNotes?: string
  ): { success: boolean; message: string; updatedInvestigation: Investigation } {
    console.log(`[RecoveryCoordinatorAgent] Handover attempt for ${investigation.id}`);

    if (investigation.status !== 'READY_FOR_PICKUP') {
      return {
        success: false,
        message: `Handover rejected: Investigation is in state ${investigation.status}, expected READY_FOR_PICKUP.`,
        updatedInvestigation: investigation
      };
    }

    if (!investigation.pickupPass) {
      return {
        success: false,
        message: 'Handover rejected: No active pickup pass found.',
        updatedInvestigation: investigation
      };
    }

    if (investigation.pickupPass.isUsed) {
      return {
        success: false,
        message: 'Handover rejected: Pickup pass has already been consumed.',
        updatedInvestigation: investigation
      };
    }

    if (new Date(investigation.pickupPass.expiresAt).getTime() < Date.now()) {
      investigation.status = 'EXPIRED';
      return {
        success: false,
        message: 'Handover rejected: Pickup pass has expired.',
        updatedInvestigation: investigation
      };
    }

    // Passcode validation
    const cleanSubmitted = submittedPassCode.toUpperCase().trim();
    const cleanExpected = investigation.pickupPass.passCode.toUpperCase().trim();

    if (cleanSubmitted !== cleanExpected) {
      return {
        success: false,
        message: 'Invalid pickup pass code. Verification failed.',
        updatedInvestigation: investigation
      };
    }

    // Mark pass used atomically
    investigation.pickupPass.isUsed = true;
    investigation.status = 'RECOVERED';
    investigation.lostReport.status = 'RECOVERED';
    if (investigation.candidates[0]) {
      investigation.candidates[0].foundReport.status = 'RECOVERED';
    }

    investigation.updatedAt = new Date().toISOString();

    return {
      success: true,
      message: 'Item handover confirmed! Item successfully marked as RECOVERED.',
      updatedInvestigation: investigation
    };
  }
}
