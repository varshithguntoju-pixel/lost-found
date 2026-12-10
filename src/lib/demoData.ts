import { LostReport, FoundReport, Investigation, SystemStats, AgentEventLog, AppNotification } from '../types';

export const INITIAL_LOST_REPORTS: LostReport[] = [
  {
    id: 'lost-001',
    title: 'Blue Hydro Flask Water Bottle',
    category: 'Water Bottles & Containers',
    description: 'Dark blue 32oz insulated metal water bottle with a flex cap. Has a couple of stickers on the exterior.',
    primaryColor: 'Blue',
    secondaryColors: ['Black', 'White'],
    brand: 'Hydro Flask',
    locationLost: 'Main Library (2nd Floor)',
    dateLost: new Date(Date.now() - 3600000 * 18).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=800',
    visualAttributes: {
      category: 'Water Bottles & Containers',
      primaryColor: 'Navy Blue',
      secondaryColors: ['Black'],
      visibleBrand: 'Hydro Flask',
      objectType: 'Insulated Flask',
      distinctiveFeatures: ['Decal stickers attached', 'Black flex strap', 'Powder coat finish'],
      confidenceScore: 0.94,
      isAiExtracted: true
    },
    reporterName: 'Alex Rivera',
    reporterContact: 'alex.rivera@university.edu',
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString(),
    status: 'OPEN',
    privateDetails: {
      uniqueIdentifiers: [
        'NASA meatball sticker on lower left base',
        'CS Club 2024 sticker near top',
        'Small dent on bottom stainless steel rim'
      ],
      internalContents: 'Filled with cold lemon water',
      customAnswers: {
        'sticker1': 'NASA logo sticker',
        'bottom_feature': 'Small dent on bottom rim'
      }
    }
  },
  {
    id: 'lost-002',
    title: 'Apple AirPods Pro 2nd Gen in Charging Case',
    category: 'Audio Equipment',
    description: 'White AirPods Pro charging case with lanyard loop. Might have a clear silicone protective shell.',
    primaryColor: 'White',
    secondaryColors: ['Clear'],
    brand: 'Apple',
    locationLost: 'Student Union Center',
    dateLost: new Date(Date.now() - 3600000 * 42).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&q=80&w=800',
    visualAttributes: {
      category: 'Audio Equipment',
      primaryColor: 'White',
      secondaryColors: ['Silver'],
      visibleBrand: 'Apple',
      objectType: 'Wireless Earbuds Case',
      distinctiveFeatures: ['Lanyard attachment loop', 'Clear protective case'],
      confidenceScore: 0.96,
      isAiExtracted: true
    },
    reporterName: 'Jordan Chen',
    createdAt: new Date(Date.now() - 3600000 * 42).toISOString(),
    status: 'OPEN',
    privateDetails: {
      uniqueIdentifiers: ['Initials "JC" engraved on back of case', 'Left earbud has minor scratch on silicone tip'],
      customAnswers: {
        'engraving': 'JC'
      }
    }
  },
  {
    id: 'lost-003',
    title: 'Dell 65W USB-C Laptop Charger',
    category: 'Electronics',
    description: 'Black AC power adapter with USB-C connector. Cable has velcro wrap tag.',
    primaryColor: 'Black',
    secondaryColors: ['Gray'],
    brand: 'Dell',
    locationLost: 'Engineering Quad',
    dateLost: new Date(Date.now() - 3600000 * 70).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&q=80&w=800',
    reporterName: 'Sam Taylor',
    createdAt: new Date(Date.now() - 3600000 * 70).toISOString(),
    status: 'OPEN'
  },
  {
    id: 'lost-004',
    title: 'Black Moleskine Grid Journal',
    category: 'Books & Stationary',
    description: 'Hardcover black notebook with elastic closure band and ribbon bookmark.',
    primaryColor: 'Black',
    secondaryColors: [],
    brand: 'Moleskine',
    locationLost: 'Lecture Hall A',
    dateLost: new Date(Date.now() - 3600000 * 90).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800',
    reporterName: 'Maya Patel',
    createdAt: new Date(Date.now() - 3600000 * 90).toISOString(),
    status: 'OPEN'
  }
];

export const INITIAL_FOUND_REPORTS: FoundReport[] = [
  {
    id: 'found-001',
    title: 'Blue Metal Water Bottle with Decals',
    category: 'Water Bottles & Containers',
    description: 'Found a dark blue insulated flask with stickers on the side left on desk #14 in silent study area.',
    primaryColor: 'Blue',
    secondaryColors: ['Black', 'Multicolor'],
    brand: 'Hydro Flask',
    locationFound: 'Main Library (2nd Floor)',
    dateFound: new Date(Date.now() - 3600000 * 12).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=800',
    visualAttributes: {
      category: 'Water Bottles & Containers',
      primaryColor: 'Blue',
      secondaryColors: ['White', 'Red'],
      visibleBrand: 'Hydro Flask',
      objectType: 'Insulated Bottle',
      distinctiveFeatures: ['NASA sticker', 'Black cap strap', 'CS sticker'],
      confidenceScore: 0.95,
      isAiExtracted: true
    },
    finderName: 'Campus Library Staff',
    holdingLocation: 'Library Lost & Found Desk - Desk 2B',
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    status: 'UNCLAIMED'
  },
  {
    id: 'found-002',
    title: 'White AirPods Charging Case',
    category: 'Audio Equipment',
    description: 'Found near couch in 1st floor lounge area.',
    primaryColor: 'White',
    secondaryColors: [],
    brand: 'Apple',
    locationFound: 'Student Union Center',
    dateFound: new Date(Date.now() - 3600000 * 30).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&q=80&w=800',
    finderName: 'Marcus Vance',
    holdingLocation: 'Student Union Information Desk',
    createdAt: new Date(Date.now() - 3600000 * 30).toISOString(),
    status: 'UNCLAIMED'
  },
  {
    id: 'found-003',
    title: 'North Face Black Backpack',
    category: 'Bags & Backpacks',
    description: 'Black backpack containing notebooks and a calculator found near row 4.',
    primaryColor: 'Black',
    secondaryColors: ['Gray'],
    brand: 'The North Face',
    locationFound: 'Science & Tech Building',
    dateFound: new Date(Date.now() - 3600000 * 50).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800',
    finderName: 'Lab Assistant Sarah',
    holdingLocation: 'Campus Security Central Station',
    createdAt: new Date(Date.now() - 3600000 * 50).toISOString(),
    status: 'UNCLAIMED'
  },
  {
    id: 'found-004',
    title: 'TI-84 Plus CE Graphing Calculator',
    category: 'Electronics',
    description: 'Black TI-84 calculator with blue slide cover.',
    primaryColor: 'Black',
    secondaryColors: ['Blue'],
    brand: 'Texas Instruments',
    locationFound: 'Engineering Quad',
    dateFound: new Date(Date.now() - 3600000 * 80).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&q=80&w=800',
    finderName: 'David Kim',
    holdingLocation: 'Engineering Dean Office',
    createdAt: new Date(Date.now() - 3600000 * 80).toISOString(),
    status: 'UNCLAIMED'
  }
];

export const INITIAL_INVESTIGATION: Investigation = {
  id: 'inv-89241',
  lostReport: INITIAL_LOST_REPORTS[0],
  candidates: [
    {
      foundReport: INITIAL_FOUND_REPORTS[0],
      scoreBreakdown: {
        categoryScore: 25,
        colorBrandScore: 25,
        featuresScore: 23,
        locationScore: 15,
        timeScore: 10,
        totalScore: 98,
        matchingFactors: [
          'Identical item category (Water Bottles & Containers)',
          'Matching primary color (Blue / Navy Blue)',
          'Brand match confirmed (Hydro Flask)',
          'Exact campus location match (Main Library 2nd Floor)',
          'Time delta under 6 hours between lost & found timestamps',
          'Decal stickers identified on both items'
        ],
        conflictingFactors: [],
        missingFactors: ['Minor shade variance in secondary color tag'],
        explanation: 'Extremely high match probability based on visual attributes, brand verification, exact room location, and time proximity.'
      },
      matchRank: 1
    }
  ],
  selectedMatchId: 'found-001',
  status: 'POTENTIAL_MATCH',
  agentStates: {
    VISION_INTAKE: {
      agentName: 'VISION_INTAKE',
      displayName: 'Agent 1: Vision Intake Agent',
      status: 'COMPLETED',
      startedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
      completedAt: new Date(Date.now() - 3600000 * 2 + 1450).toISOString(),
      durationMs: 1450,
      outputSummary: 'Extracted: Category=Water Bottles, Color=Blue, Brand=Hydro Flask, Features=[Stickers, Strap]. Confidence=94%'
    },
    SPATIAL_TEMPORAL_MATCHING: {
      agentName: 'SPATIAL_TEMPORAL_MATCHING',
      displayName: 'Agent 2: Spatial-Temporal Matching Agent',
      status: 'COMPLETED',
      startedAt: new Date(Date.now() - 3600000 * 2 + 1500).toISOString(),
      completedAt: new Date(Date.now() - 3600000 * 2 + 2100).toISOString(),
      durationMs: 600,
      outputSummary: 'Ranked 1 candidate match. Top Candidate found-001 Score: 98/100 (Location & Time aligned).'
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
      outputSummary: 'Pending verification completion & staff approval.'
    }
  },
  verificationQuestions: [
    {
      id: 'q1',
      question: 'What specific logo or emblem sticker is affixed to the lower left base of the bottle?',
      hint: 'Describe the sticker organization or graphic'
    },
    {
      id: 'q2',
      question: 'Is there any physical mark, dent, or engraving on the bottom stainless steel rim?',
      hint: 'Describe any physical damage or unique marking'
    }
  ],
  createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  updatedAt: new Date(Date.now() - 3600000 * 2).toISOString()
};

export const INITIAL_SYSTEM_STATS: SystemStats = {
  totalLostReports: 24,
  totalFoundReports: 19,
  potentialMatchesCount: 14,
  pendingVerificationsCount: 5,
  completedRecoveriesCount: 12
};

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-001',
    title: 'High Confidence Match Discovered!',
    message: 'Agent 2 matched Blue Hydro Flask (#lost-001) with Candidate found-001 at 98/100 score.',
    type: 'MATCH',
    caseId: 'inv-89241',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    read: false
  },
  {
    id: 'notif-002',
    title: 'Verification Action Requested',
    message: 'Agent 3 requires private detail answers for Investigation #inv-89241.',
    type: 'VERIFICATION',
    caseId: 'inv-89241',
    createdAt: new Date(Date.now() - 3600000 * 1).toISOString(),
    read: false
  },
  {
    id: 'notif-003',
    title: 'Staff Portal Review Pending',
    message: 'Campus Security Officer review queued for Hydro Flask claim.',
    type: 'STAFF',
    caseId: 'inv-89241',
    createdAt: new Date(Date.now() - 1800000).toISOString(),
    read: true
  }
];

export const INITIAL_AGENT_EVENT_LOGS: AgentEventLog[] = [
  {
    id: 'evt-101',
    investigationId: 'inv-89241',
    agentName: 'CENTRAL_ORCHESTRATOR',
    eventType: 'START',
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
    message: 'Initiated investigation sequence for Lost Report #lost-001',
    isDemoData: true
  },
  {
    id: 'evt-102',
    investigationId: 'inv-89241',
    agentName: 'VISION_INTAKE',
    eventType: 'SUCCESS',
    timestamp: new Date(Date.now() - 3600000 * 2 + 1450).toISOString(),
    message: 'Gemini Vision analysis completed successfully. Extracted 7 visual features.',
    sanitizedDetails: {
      category: 'Water Bottles & Containers',
      primaryColor: 'Blue',
      brand: 'Hydro Flask',
      confidenceScore: 0.94
    },
    isDemoData: true
  },
  {
    id: 'evt-103',
    investigationId: 'inv-89241',
    agentName: 'SPATIAL_TEMPORAL_MATCHING',
    eventType: 'SUCCESS',
    timestamp: new Date(Date.now() - 3600000 * 2 + 2100).toISOString(),
    message: 'Evaluated 19 candidate found items. Found high confidence match (98/100).',
    sanitizedDetails: {
      matchCount: 1,
      topCandidateId: 'found-001',
      score: 98
    },
    isDemoData: true
  }
];
