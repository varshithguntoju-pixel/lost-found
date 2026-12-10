import { describe, it, expect, beforeEach } from 'vitest';
import { OwnershipVerificationAgent } from '../OwnershipVerificationAgent';
import { LostReport } from '../../../../src/types';

describe('OwnershipVerificationAgent', () => {
  let agent: OwnershipVerificationAgent;

  beforeEach(() => {
    agent = new OwnershipVerificationAgent();
  });

  const mockLostReport: LostReport = {
    id: 'lost-verify-1',
    title: 'Blue Water Bottle',
    category: 'Water Bottles & Containers',
    description: 'Blue flask',
    primaryColor: 'Blue',
    secondaryColors: [],
    brand: 'Hydro Flask',
    locationLost: 'Main Library (2nd Floor)',
    dateLost: '2026-12-10T10:00:00.000Z',
    reporterName: 'Test Owner',
    createdAt: '2026-12-10T10:00:00.000Z',
    status: 'OPEN',
    privateDetails: {
      uniqueIdentifiers: ['NASA sticker on lower left base', 'Small dent on bottom rim'],
      internalContents: 'Filled with lemon water',
    },
  };

  it('should verify ownership when claimant provides correct private details', () => {
    const response = agent.verifyOwnershipClaim('inv-test-1', mockLostReport, {
      q1: 'NASA sticker on lower left base',
    });

    expect(response.success).toBe(true);
    expect(response.nextStatus).toBe('AWAITING_STAFF_REVIEW');
  });

  it('should reject verification when claimant provides incorrect answers', () => {
    const response = agent.verifyOwnershipClaim('inv-test-2', mockLostReport, {
      q1: 'Nike logo sticker',
    });

    expect(response.success).toBe(false);
    expect(response.attemptsRemaining).toBe(2);
    expect(response.nextStatus).toBe('AWAITING_VERIFICATION');
  });

  it('should lock out claimant after 3 failed verification attempts', () => {
    const invId = 'inv-lockout-test';

    agent.verifyOwnershipClaim(invId, mockLostReport, { q1: 'wrong1' });
    agent.verifyOwnershipClaim(invId, mockLostReport, { q1: 'wrong2' });
    const thirdAttempt = agent.verifyOwnershipClaim(invId, mockLostReport, { q1: 'wrong3' });

    expect(thirdAttempt.success).toBe(false);
    expect(thirdAttempt.attemptsRemaining).toBe(0);

    const fourthAttempt = agent.verifyOwnershipClaim(invId, mockLostReport, { q1: 'NASA sticker' });
    expect(fourthAttempt.success).toBe(false);
    expect(fourthAttempt.message).toContain('locked');
  });
});
