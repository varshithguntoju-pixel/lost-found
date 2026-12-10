export type ItemCategory =
  | 'Electronics'
  | 'Water Bottles & Containers'
  | 'Keys & Keychains'
  | 'Bags & Backpacks'
  | 'Clothing & Apparel'
  | 'Eyewear'
  | 'Books & Stationary'
  | 'Audio Equipment'
  | 'Other';

export type CampusLocation =
  | 'Main Library (2nd Floor)'
  | 'Student Union Center'
  | 'Science & Tech Building'
  | 'Engineering Quad'
  | 'Campus Cafeteria'
  | 'Athletic Complex & Gym'
  | 'Lecture Hall A'
  | 'West Dormitory Complex'
  | 'North Parking Garage'
  | 'Unknown / Other';

export type ReportType = 'LOST' | 'FOUND';

export type InvestigationStatus =
  | 'POTENTIAL_MATCH'
  | 'AWAITING_VERIFICATION'
  | 'VERIFICATION_FAILED'
  | 'AWAITING_STAFF_REVIEW'
  | 'STAFF_REJECTED'
  | 'READY_FOR_PICKUP'
  | 'RECOVERED'
  | 'CANCELLED'
  | 'EXPIRED';

export interface VisualAttributes {
  category: ItemCategory;
  primaryColor: string;
  secondaryColors: string[];
  visibleBrand: string | null;
  objectType: string;
  distinctiveFeatures: string[];
  confidenceScore: number; // 0 to 1
  isAiExtracted: boolean;
}

export interface LostReport {
  id: string;
  title: string;
  category: ItemCategory;
  description: string;
  primaryColor: string;
  secondaryColors: string[];
  brand: string | null;
  locationLost: CampusLocation;
  dateLost: string; // ISO string
  imageUrl?: string;
  visualAttributes?: VisualAttributes;
  reporterId?: string;
  reporterName: string;
  reporterContact?: string;
  createdAt: string;
  status: 'OPEN' | 'MATCHED' | 'RECOVERED' | 'CLOSED';
  // Private attributes (stored separately & protected server-side)
  privateDetails?: {
    uniqueIdentifiers: string[];
    internalContents?: string;
    customAnswers?: Record<string, string>;
  };
}

export interface FoundReport {
  id: string;
  title: string;
  category: ItemCategory;
  description: string;
  primaryColor: string;
  secondaryColors: string[];
  brand: string | null;
  locationFound: CampusLocation;
  dateFound: string; // ISO string
  imageUrl?: string;
  visualAttributes?: VisualAttributes;
  finderId?: string;
  finderName: string;
  holdingLocation: string; // e.g. "Campus Security Desk - Office 102"
  createdAt: string;
  status: 'UNCLAIMED' | 'PENDING_VERIFICATION' | 'RECOVERED' | 'EXPIRED';
}

export interface ScoreBreakdown {
  categoryScore: number;     // max 25
  colorBrandScore: number;   // max 25
  featuresScore: number;     // max 25
  locationScore: number;     // max 15
  timeScore: number;         // max 10
  totalScore: number;        // max 100
  matchingFactors: string[];
  conflictingFactors: string[];
  missingFactors: string[];
  explanation: string;
}

export interface CandidateMatch {
  foundReport: FoundReport;
  scoreBreakdown: ScoreBreakdown;
  matchRank: number;
}

export interface AgentExecutionState {
  agentName: 'VISION_INTAKE' | 'SPATIAL_TEMPORAL_MATCHING' | 'OWNERSHIP_VERIFICATION' | 'RECOVERY_COORDINATOR';
  displayName: string;
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'SKIPPED';
  startedAt?: string;
  completedAt?: string;
  durationMs?: number;
  outputSummary?: string;
  error?: string;
}

export interface AgentEventLog {
  id: string;
  investigationId: string;
  agentName: string;
  eventType: 'START' | 'PROGRESS' | 'SUCCESS' | 'FAILURE';
  timestamp: string;
  message: string;
  sanitizedDetails?: Record<string, any>;
  isDemoData?: boolean;
}

export interface Investigation {
  id: string;
  lostReport: LostReport;
  candidates: CandidateMatch[];
  selectedMatchId?: string;
  status: InvestigationStatus;
  agentStates: Record<string, AgentExecutionState>;
  verificationQuestions?: {
    id: string;
    question: string;
    hint?: string;
  }[];
  verificationResult?: {
    success: boolean;
    attemptCount: number;
    verifiedAt?: string;
    evidenceSummary?: string;
  };
  staffReview?: {
    reviewedBy: string;
    approved: boolean;
    notes?: string;
    reviewedAt: string;
    isSimulated: boolean;
  };
  pickupPass?: {
    passCode: string;
    expiresAt: string;
    location: string;
    qrData: string;
    isUsed: boolean;
  };
  createdAt: string;
  updatedAt: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'MATCH' | 'VERIFICATION' | 'STAFF' | 'PASS' | 'RECOVERY' | 'SYSTEM';
  caseId?: string;
  createdAt: string;
  read: boolean;
}

export interface VerificationAttemptRequest {
  investigationId: string;
  answers: Record<string, string>;
}

export interface VerificationAttemptResponse {
  success: boolean;
  message: string;
  attemptsRemaining: number;
  nextStatus: InvestigationStatus;
}

export interface HandoverConfirmationRequest {
  investigationId: string;
  passCode: string;
  staffNotes?: string;
}

export interface SystemStats {
  totalLostReports: number;
  totalFoundReports: number;
  potentialMatchesCount: number;
  pendingVerificationsCount: number;
  completedRecoveriesCount: number;
}
