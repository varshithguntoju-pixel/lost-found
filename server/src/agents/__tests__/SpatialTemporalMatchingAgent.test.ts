import { describe, it, expect } from 'vitest';
import { SpatialTemporalMatchingAgent } from '../SpatialTemporalMatchingAgent';
import { LostReport, FoundReport } from '../../../../src/types';

describe('SpatialTemporalMatchingAgent', () => {
  const agent = new SpatialTemporalMatchingAgent();

  const mockLostReport: LostReport = {
    id: 'lost-101',
    title: 'Blue Hydro Flask 32oz',
    category: 'Water Bottles & Containers',
    description: 'Dark blue insulated water bottle with stickers on side',
    primaryColor: 'Blue',
    secondaryColors: ['Black'],
    brand: 'Hydro Flask',
    locationLost: 'Main Library (2nd Floor)',
    dateLost: '2026-12-10T10:00:00.000Z',
    reporterName: 'Alex',
    createdAt: '2026-12-10T10:00:00.000Z',
    status: 'OPEN',
  };

  const mockExactFoundReport: FoundReport = {
    id: 'found-101',
    title: 'Blue Metal Bottle',
    category: 'Water Bottles & Containers',
    description: 'Dark blue bottle with stickers found near study desk',
    primaryColor: 'Blue',
    secondaryColors: ['Black'],
    brand: 'Hydro Flask',
    locationFound: 'Main Library (2nd Floor)',
    dateFound: '2026-12-10T12:00:00.000Z', // 2 hours later
    finderName: 'Staff',
    holdingLocation: 'Library Lost Desk',
    createdAt: '2026-12-10T12:00:00.000Z',
    status: 'UNCLAIMED',
  };

  const mockMismatchedFoundReport: FoundReport = {
    id: 'found-102',
    title: 'Black Headphones',
    category: 'Audio Equipment',
    description: 'Wireless noise cancelling headphones',
    primaryColor: 'Black',
    secondaryColors: [],
    brand: 'Sony',
    locationFound: 'Athletic Complex & Gym',
    dateFound: '2026-12-01T10:00:00.000Z', // 9 days prior
    finderName: 'Gym Staff',
    holdingLocation: 'Gym Desk',
    createdAt: '2026-12-01T10:00:00.000Z',
    status: 'UNCLAIMED',
  };

  it('should score an exact match highly (>90 points)', () => {
    const score = agent.calculateMatchScore(mockLostReport, mockExactFoundReport);
    expect(score.totalScore).toBeGreaterThanOrEqual(90);
    expect(score.categoryScore).toBe(25);
    expect(score.colorBrandScore).toBe(25);
    expect(score.locationScore).toBe(15);
    expect(score.timeScore).toBe(10);
    expect(score.matchingFactors.length).toBeGreaterThan(0);
  });

  it('should assign 0 category points for mismatched item categories', () => {
    const score = agent.calculateMatchScore(mockLostReport, mockMismatchedFoundReport);
    expect(score.categoryScore).toBe(0);
    expect(score.totalScore).toBeLessThan(40);
    expect(score.conflictingFactors.length).toBeGreaterThan(0);
  });

  it('should correctly rank candidate matches in descending score order', () => {
    const candidates = agent.rankCandidates(mockLostReport, [
      mockMismatchedFoundReport,
      mockExactFoundReport,
    ]);

    expect(candidates).toHaveLength(2);
    expect(candidates[0].foundReport.id).toBe('found-101');
    expect(candidates[0].matchRank).toBe(1);
    expect(candidates[1].foundReport.id).toBe('found-102');
    expect(candidates[1].matchRank).toBe(2);
  });
});
