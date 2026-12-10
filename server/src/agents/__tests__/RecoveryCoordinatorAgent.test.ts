import { describe, it, expect } from 'vitest';
import { RecoveryCoordinatorAgent } from '../RecoveryCoordinatorAgent';
import { Investigation } from '../../../../src/types';

describe('RecoveryCoordinatorAgent', () => {
  const agent = new RecoveryCoordinatorAgent();

  const createMockInvestigation = (): Investigation => ({
    id: 'inv-rec-1',
    lostReport: {
      id: 'lost-1',
      title: 'Lost Backpack',
      category: 'Bags & Backpacks',
      description: 'Black North Face backpack',
      primaryColor: 'Black',
      secondaryColors: [],
      brand: 'North Face',
      locationLost: 'Engineering Quad',
      dateLost: '2026-12-10T10:00:00.000Z',
      reporterName: 'Sam',
      createdAt: '2026-12-10T10:00:00.000Z',
      status: 'OPEN',
    },
    candidates: [],
    status: 'AWAITING_STAFF_REVIEW',
    agentStates: {},
    createdAt: '2026-12-10T10:00:00.000Z',
    updatedAt: '2026-12-10T10:00:00.000Z',
  });

  it('should validate legal state transitions and reject invalid state leaps', () => {
    expect(agent.validateStateTransition('POTENTIAL_MATCH', 'AWAITING_VERIFICATION')).toBe(true);
    expect(agent.validateStateTransition('AWAITING_VERIFICATION', 'AWAITING_STAFF_REVIEW')).toBe(true);
    expect(agent.validateStateTransition('AWAITING_STAFF_REVIEW', 'READY_FOR_PICKUP')).toBe(true);
    expect(agent.validateStateTransition('READY_FOR_PICKUP', 'RECOVERED')).toBe(true);

    // Invalid transition
    expect(agent.validateStateTransition('POTENTIAL_MATCH', 'RECOVERED')).toBe(false);
  });

  it('should generate high-entropy pickup pass upon staff approval', () => {
    const inv = createMockInvestigation();
    const updated = agent.processStaffReview(inv, true, 'Approved by Officer', 'Officer Davis');

    expect(updated.status).toBe('READY_FOR_PICKUP');
    expect(updated.pickupPass).toBeDefined();
    expect(updated.pickupPass?.passCode).toMatch(/^LFD-\d{3}-\d{3}$/);
    expect(updated.pickupPass?.isUsed).toBe(false);
  });

  it('should confirm physical handover atomically when valid pass code is submitted', () => {
    const inv = createMockInvestigation();
    const approvedInv = agent.processStaffReview(inv, true, 'Approved');
    const passCode = approvedInv.pickupPass!.passCode;

    const result = agent.confirmHandover(approvedInv, passCode, 'Handed over to owner');

    expect(result.success).toBe(true);
    expect(result.updatedInvestigation.status).toBe('RECOVERED');
    expect(result.updatedInvestigation.pickupPass?.isUsed).toBe(true);
  });

  it('should reject handover if passcode is invalid', () => {
    const inv = createMockInvestigation();
    const approvedInv = agent.processStaffReview(inv, true, 'Approved');

    const result = agent.confirmHandover(approvedInv, 'INVALID-PASSCODE');

    expect(result.success).toBe(false);
    expect(result.message).toContain('Invalid pickup pass code');
  });
});
