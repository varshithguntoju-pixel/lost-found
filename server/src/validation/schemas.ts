import { z } from 'zod';

export const CategoryEnum = z.enum([
  'Electronics',
  'Water Bottles & Containers',
  'Keys & Keychains',
  'Bags & Backpacks',
  'Clothing & Apparel',
  'Eyewear',
  'Books & Stationary',
  'Audio Equipment',
  'Other'
]);

export const LocationEnum = z.enum([
  'Main Library (2nd Floor)',
  'Student Union Center',
  'Science & Tech Building',
  'Engineering Quad',
  'Campus Cafeteria',
  'Athletic Complex & Gym',
  'Lecture Hall A',
  'West Dormitory Complex',
  'North Parking Garage',
  'Unknown / Other'
]);

export const CreateLostReportSchema = z.object({
  title: z.string().min(3).max(100),
  category: CategoryEnum,
  description: z.string().min(5).max(1000),
  primaryColor: z.string().min(2).max(50),
  secondaryColors: z.array(z.string()).default([]),
  brand: z.string().nullable().optional(),
  locationLost: LocationEnum,
  dateLost: z.string(),
  reporterName: z.string().min(2).max(100),
  reporterContact: z.string().optional(),
  imageUrl: z.string().optional(),
  // Private attributes submitted separately
  uniqueIdentifiers: z.array(z.string()).default([]),
  internalContents: z.string().optional(),
  customAnswers: z.record(z.string()).optional()
});

export const CreateFoundReportSchema = z.object({
  title: z.string().min(3).max(100),
  category: CategoryEnum,
  description: z.string().min(5).max(1000),
  primaryColor: z.string().min(2).max(50),
  secondaryColors: z.array(z.string()).default([]),
  brand: z.string().nullable().optional(),
  locationFound: LocationEnum,
  dateFound: z.string(),
  finderName: z.string().min(2).max(100),
  holdingLocation: z.string().min(3).max(200),
  imageUrl: z.string().optional()
});

export const VerificationAttemptSchema = z.object({
  investigationId: z.string(),
  answers: z.record(z.string())
});

export const StaffApprovalSchema = z.object({
  investigationId: z.string(),
  approved: z.boolean(),
  notes: z.string().optional(),
  staffName: z.string().default('Campus Security Officer')
});

export const HandoverConfirmationSchema = z.object({
  investigationId: z.string(),
  passCode: z.string().min(6),
  staffNotes: z.string().optional()
});
