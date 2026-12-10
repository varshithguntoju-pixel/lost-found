import { LostReport, FoundReport, Investigation, AgentEventLog } from '../../../src/types';
import { VisionIntakeAgent } from '../agents/VisionIntakeAgent';
import { SpatialTemporalMatchingAgent } from '../agents/SpatialTemporalMatchingAgent';
import { OwnershipVerificationAgent } from '../agents/OwnershipVerificationAgent';
import { RecoveryCoordinatorAgent } from '../agents/RecoveryCoordinatorAgent';

export class CentralOrchestrator {
  private visionAgent: VisionIntakeAgent;
  private matchingAgent: SpatialTemporalMatchingAgent;
  private verificationAgent: OwnershipVerificationAgent;
  private recoveryAgent: RecoveryCoordinatorAgent;
  private eventLogs: AgentEventLog[] = [];

  constructor() {
    this.visionAgent = new VisionIntakeAgent();
    this.matchingAgent = new SpatialTemporalMatchingAgent();
    this.verificationAgent = new OwnershipVerificationAgent();
    this.recoveryAgent = new RecoveryCoordinatorAgent();
  }

  getLogs(): AgentEventLog[] {
    return this.eventLogs;
  }

  /**
   * Executes full multi-agent investigation sequence
   */
  async runInvestigation(
    lostReport: LostReport,
    allFoundReports: FoundReport[]
  ): Promise<{ investigation: Investigation; logs: AgentEventLog[] }> {
    const investigationId = `inv-${Math.floor(10000 + Math.random() * 90000)}`;
    const now = new Date().toISOString();

    this.logEvent(investigationId, 'CENTRAL_ORCHESTRATOR', 'START', `Initiated investigation sequence for Lost Report #${lostReport.id}`);

    // Agent 1: Vision Intake Agent
    const visionStart = Date.now();
    this.logEvent(investigationId, 'VISION_INTAKE', 'START', 'Agent 1: Extracting visual attributes from report images...');

    const visualAttrs = await this.visionAgent.analyzeItemImage(
      lostReport.imageUrl || '',
      {
        title: lostReport.title,
        category: lostReport.category,
        description: lostReport.description,
        primaryColor: lostReport.primaryColor,
        brand: lostReport.brand
      }
    );
    lostReport.visualAttributes = visualAttrs;
    const visionDuration = Date.now() - visionStart;

    this.logEvent(investigationId, 'VISION_INTAKE', 'SUCCESS', `Vision analysis completed in ${visionDuration}ms.`, {
      category: visualAttrs.category,
      primaryColor: visualAttrs.primaryColor,
      confidenceScore: visualAttrs.confidenceScore
    });

    // Agent 2: Spatial-Temporal Matching Agent
    const matchingStart = Date.now();
    this.logEvent(investigationId, 'SPATIAL_TEMPORAL_MATCHING', 'START', 'Agent 2: Scoring and ranking candidate found reports...');

    const rankedCandidates = this.matchingAgent.rankCandidates(lostReport, allFoundReports);
    const topCandidate = rankedCandidates[0];
    const matchingDuration = Date.now() - matchingStart;

    this.logEvent(investigationId, 'SPATIAL_TEMPORAL_MATCHING', 'SUCCESS', `Evaluated ${allFoundReports.length} candidate reports in ${matchingDuration}ms. Top match score: ${topCandidate?.scoreBreakdown.totalScore || 0}/100`, {
      matchCount: rankedCandidates.length,
      topCandidateId: topCandidate?.foundReport.id,
      topScore: topCandidate?.scoreBreakdown.totalScore
    });

    // Construct initial investigation object
    const investigation: Investigation = {
      id: investigationId,
      lostReport,
      candidates: rankedCandidates,
      selectedMatchId: topCandidate?.foundReport.id,
      status: 'POTENTIAL_MATCH',
      agentStates: {
        VISION_INTAKE: {
          agentName: 'VISION_INTAKE',
          displayName: 'Agent 1: Vision Intake Agent',
          status: 'COMPLETED',
          startedAt: new Date(visionStart).toISOString(),
          completedAt: new Date().toISOString(),
          durationMs: visionDuration,
          outputSummary: `Extracted: Category=${visualAttrs.category}, Color=${visualAttrs.primaryColor}, Brand=${visualAttrs.visibleBrand || 'N/A'}, Confidence=${(visualAttrs.confidenceScore * 100).toFixed(0)}%`
        },
        SPATIAL_TEMPORAL_MATCHING: {
          agentName: 'SPATIAL_TEMPORAL_MATCHING',
          displayName: 'Agent 2: Spatial-Temporal Matching Agent',
          status: 'COMPLETED',
          startedAt: new Date(matchingStart).toISOString(),
          completedAt: new Date().toISOString(),
          durationMs: matchingDuration,
          outputSummary: `Ranked ${rankedCandidates.length} candidate matches. Top Candidate Score: ${topCandidate?.scoreBreakdown.totalScore || 0}/100 (${topCandidate?.scoreBreakdown.explanation})`
        },
        OWNERSHIP_VERIFICATION: {
          agentName: 'OWNERSHIP_VERIFICATION',
          displayName: 'Agent 3: Ownership Verification Agent',
          status: 'PENDING',
          outputSummary: 'Awaiting private ownership claim response from owner.'
        },
        RECOVERY_COORDINATOR: {
          agentName: 'RECOVERY_COORDINATOR',
          displayName: 'Agent 4: Recovery Coordinator Agent',
          status: 'PENDING',
          outputSummary: 'Pending verification completion & staff review.'
        }
      },
      verificationQuestions: [
        {
          id: 'q1',
          question: 'What specific sticker, decal, or custom marking is on the item?',
          hint: 'Describe any unique graphic or text'
        },
        {
          id: 'q2',
          question: 'Are there any specific scratches, dents, or internal contents?',
          hint: 'Describe physical marks or inside items'
        }
      ],
      createdAt: now,
      updatedAt: now
    };

    return { investigation, logs: this.eventLogs };
  }

  private logEvent(
    investigationId: string,
    agentName: string,
    eventType: 'START' | 'PROGRESS' | 'SUCCESS' | 'FAILURE',
    message: string,
    sanitizedDetails?: Record<string, any>
  ) {
    const event: AgentEventLog = {
      id: `evt-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      investigationId,
      agentName,
      eventType,
      timestamp: new Date().toISOString(),
      message,
      sanitizedDetails,
      isDemoData: false
    };
    this.eventLogs.push(event);
  }
}
