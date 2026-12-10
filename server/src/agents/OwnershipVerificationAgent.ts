import { LostReport, VerificationAttemptResponse } from '../../../src/types';
import { safeCompareStrings } from '../security/encryption';

interface AttemptTracker {
  count: number;
  lastAttemptTime: number;
}

export class OwnershipVerificationAgent {
  private attemptStore: Map<string, AttemptTracker> = new Map();
  private MAX_ATTEMPTS = 3;
  private COOLDOWN_MS = 15 * 60 * 1000; // 15 minutes cooldown after max attempts

  /**
   * Verifies claimant answers against private owner details stored securely on backend.
   * NEVER sends expected answers to the client.
   */
  verifyOwnershipClaim(
    investigationId: string,
    lostReport: LostReport,
    claimantAnswers: Record<string, string>
  ): VerificationAttemptResponse {
    console.log(`[OwnershipVerificationAgent] Processing verification claim for investigation ${investigationId}`);

    // Check rate limiting / attempt count
    const tracker = this.attemptStore.get(investigationId) || { count: 0, lastAttemptTime: 0 };
    const now = Date.now();

    if (tracker.count >= this.MAX_ATTEMPTS) {
      const timePassed = now - tracker.lastAttemptTime;
      if (timePassed < this.COOLDOWN_MS) {
        const remainingMinutes = Math.ceil((this.COOLDOWN_MS - timePassed) / 60000);
        return {
          success: false,
          message: `Too many failed attempts. Verification locked for ${remainingMinutes} minute(s) to protect owner privacy.`,
          attemptsRemaining: 0,
          nextStatus: 'VERIFICATION_FAILED'
        };
      } else {
        // Reset after cooldown
        tracker.count = 0;
      }
    }

    const privateDetails = lostReport.privateDetails;
    if (!privateDetails || !privateDetails.uniqueIdentifiers || privateDetails.uniqueIdentifiers.length === 0) {
      return {
        success: false,
        message: 'No private verification criteria registered for this item.',
        attemptsRemaining: this.MAX_ATTEMPTS - tracker.count,
        nextStatus: 'VERIFICATION_FAILED'
      };
    }

    // Deterministic keyword and string comparison logic
    let correctCount = 0;
    const requiredIdentifiers = privateDetails.uniqueIdentifiers;
    const GENERIC_WORDS = new Set(['sticker', 'stickers', 'logo', 'bottle', 'color', 'black', 'blue', 'front', 'back', 'left', 'right', 'item']);

    Object.entries(claimantAnswers).forEach(([key, value]) => {
      if (!value || value.trim().length === 0) return;

      const trimmedVal = value.toLowerCase().trim();

      // Check if claimant answer matches any stored private identifier or custom answer key
      const isMatch = requiredIdentifiers.some((identifier) => {
        const identifierLower = identifier.toLowerCase();
        // Extract specific non-generic key terms from expected answer
        const keyTerms = identifierLower.split(/\s+/).filter(w => w.length > 3 && !GENERIC_WORDS.has(w));
        const matchesSpecificTerm = keyTerms.length > 0 && keyTerms.some(term => trimmedVal.includes(term));
        return matchesSpecificTerm || safeCompareStrings(trimmedVal, identifierLower);
      });

      if (isMatch) {
        correctCount++;
      }
    });

    const isVerified = correctCount > 0;

    if (isVerified) {
      console.log(`[OwnershipVerificationAgent] Verification SUCCESS for investigation ${investigationId}`);
      this.attemptStore.delete(investigationId);
      return {
        success: true,
        message: 'Private ownership details verified successfully. Claim submitted for campus staff review.',
        attemptsRemaining: this.MAX_ATTEMPTS,
        nextStatus: 'AWAITING_STAFF_REVIEW'
      };
    } else {
      tracker.count += 1;
      tracker.lastAttemptTime = now;
      this.attemptStore.set(investigationId, tracker);

      const remaining = this.MAX_ATTEMPTS - tracker.count;
      console.warn(`[OwnershipVerificationAgent] Verification FAILED for ${investigationId}. Attempts remaining: ${remaining}`);

      return {
        success: false,
        message: remaining > 0
          ? `Verification failed. Details did not match owner record. ${remaining} attempt(s) remaining.`
          : 'Verification failed. Maximum attempts reached.',
        attemptsRemaining: remaining,
        nextStatus: remaining > 0 ? 'AWAITING_VERIFICATION' : 'VERIFICATION_FAILED'
      };
    }
  }
}
