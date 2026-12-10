import { describe, it, expect } from 'vitest';
import {
  CreateLostReportSchema,
  CreateFoundReportSchema,
  VerificationAttemptSchema,
  HandoverConfirmationSchema
} from '../schemas';

describe('Zod Validation Schemas', () => {
  it('should validate correct CreateLostReport payload', () => {
    const validData = {
      title: 'Blue Hydro Flask',
      category: 'Water Bottles & Containers',
      description: '32oz water bottle left in library',
      primaryColor: 'Blue',
      secondaryColors: ['Black'],
      brand: 'Hydro Flask',
      locationLost: 'Main Library (2nd Floor)',
      dateLost: '2026-12-10T10:00:00.000Z',
      reporterName: 'Alex Rivera',
      uniqueIdentifiers: ['NASA sticker'],
    };

    const result = CreateLostReportSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should fail CreateLostReport payload if title is too short or category is invalid', () => {
    const invalidData = {
      title: 'A', // min 3 chars
      category: 'Invalid Category Name',
      description: 'short',
      primaryColor: 'Blue',
      locationLost: 'Main Library (2nd Floor)',
      dateLost: '2026-12-10T10:00:00.000Z',
      reporterName: 'Alex',
    };

    const result = CreateLostReportSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('should validate VerificationAttemptSchema', () => {
    const validData = {
      investigationId: 'inv-12345',
      answers: { q1: 'NASA sticker' }
    };
    expect(VerificationAttemptSchema.safeParse(validData).success).toBe(true);
  });

  it('should validate HandoverConfirmationSchema', () => {
    const validData = {
      investigationId: 'inv-12345',
      passCode: 'LFD-892-419'
    };
    expect(HandoverConfirmationSchema.safeParse(validData).success).toBe(true);
  });
});
