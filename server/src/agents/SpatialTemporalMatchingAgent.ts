import { LostReport, FoundReport, CandidateMatch, ScoreBreakdown } from '../../../src/types';

export class SpatialTemporalMatchingAgent {
  /**
   * Evaluates a lost report against a list of candidate found reports.
   * Calculates a 100-point heuristic score and returns ranked candidate matches.
   */
  rankCandidates(lostReport: LostReport, foundReports: FoundReport[]): CandidateMatch[] {
    console.log(`[SpatialTemporalMatchingAgent] Evaluating ${foundReports.length} candidate reports for lost item ${lostReport.id}`);

    const candidateMatches: CandidateMatch[] = foundReports.map((foundReport) => {
      const scoreBreakdown = this.calculateMatchScore(lostReport, foundReport);
      return {
        foundReport,
        scoreBreakdown,
        matchRank: 0 // set after sorting
      };
    });

    // Sort descending by total match score
    candidateMatches.sort((a, b) => b.scoreBreakdown.totalScore - a.scoreBreakdown.totalScore);

    // Assign rank
    candidateMatches.forEach((match, index) => {
      match.matchRank = index + 1;
    });

    return candidateMatches;
  }

  /**
   * Calculates detailed 100-point match score for lost and found report pair
   */
  calculateMatchScore(lost: LostReport, found: FoundReport): ScoreBreakdown {
    const matchingFactors: string[] = [];
    const conflictingFactors: string[] = [];
    const missingFactors: string[] = [];

    // 1. Category Score (Max 25 pts)
    let categoryScore = 0;
    if (lost.category === found.category) {
      categoryScore = 25;
      matchingFactors.push(`Exact item category match: "${lost.category}"`);
    } else {
      categoryScore = 0;
      conflictingFactors.push(`Category mismatch: Lost is "${lost.category}", Found is "${found.category}"`);
    }

    // 2. Color & Brand Score (Max 25 pts)
    let colorBrandScore = 0;
    const lostPrimary = lost.primaryColor.toLowerCase().trim();
    const foundPrimary = found.primaryColor.toLowerCase().trim();

    if (lostPrimary === foundPrimary || lostPrimary.includes(foundPrimary) || foundPrimary.includes(lostPrimary)) {
      colorBrandScore += 15;
      matchingFactors.push(`Primary color match: "${lost.primaryColor}"`);
    } else {
      conflictingFactors.push(`Primary color difference: Lost="${lost.primaryColor}", Found="${found.primaryColor}"`);
    }

    if (lost.brand && found.brand) {
      if (lost.brand.toLowerCase().trim() === found.brand.toLowerCase().trim()) {
        colorBrandScore += 10;
        matchingFactors.push(`Brand match confirmed: "${lost.brand}"`);
      } else {
        conflictingFactors.push(`Brand mismatch: Lost="${lost.brand}", Found="${found.brand}"`);
      }
    } else {
      colorBrandScore += 5; // Neutral partial points
      missingFactors.push('Brand unverified on one or both reports');
    }
    colorBrandScore = Math.min(25, colorBrandScore);

    // 3. Distinctive Features & Description Score (Max 25 pts)
    let featuresScore = 0;
    const lostDesc = lost.description.toLowerCase();
    const foundDesc = found.description.toLowerCase();

    // Word overlap comparison
    const lostWords = new Set(lostDesc.split(/\s+/).filter(w => w.length > 3));
    const foundWords = new Set(foundDesc.split(/\s+/).filter(w => w.length > 3));

    let commonWordsCount = 0;
    lostWords.forEach(word => {
      if (foundWords.has(word)) commonWordsCount++;
    });

    if (commonWordsCount >= 3) {
      featuresScore += 15;
      matchingFactors.push(`Strong description keyword alignment (${commonWordsCount} key terms)`);
    } else if (commonWordsCount >= 1) {
      featuresScore += 10;
      matchingFactors.push('Moderate description overlap');
    } else {
      featuresScore += 5;
      missingFactors.push('Limited text description overlap');
    }

    // Check extracted visual features if present
    const lostFeatures = lost.visualAttributes?.distinctiveFeatures || [];
    const foundFeatures = found.visualAttributes?.distinctiveFeatures || [];

    if (lostFeatures.length > 0 && foundFeatures.length > 0) {
      const featureMatch = lostFeatures.some(lf =>
        foundFeatures.some(ff => ff.toLowerCase().includes(lf.toLowerCase()) || lf.toLowerCase().includes(ff.toLowerCase()))
      );
      if (featureMatch) {
        featuresScore += 10;
        matchingFactors.push('Distinctive visual features match (e.g. stickers/decals)');
      }
    } else {
      featuresScore += 5;
    }
    featuresScore = Math.min(25, featuresScore);

    // 4. Campus Location Score (Max 15 pts)
    let locationScore = 0;
    if (lost.locationLost === found.locationFound) {
      locationScore = 15;
      matchingFactors.push(`Exact campus location match: "${lost.locationLost}"`);
    } else if (
      (lost.locationLost.includes('Library') && found.locationFound.includes('Library')) ||
      (lost.locationLost.includes('Union') && found.locationFound.includes('Union')) ||
      (lost.locationLost.includes('Engineering') && found.locationFound.includes('Engineering'))
    ) {
      locationScore = 10;
      matchingFactors.push(`Nearby building proximity match: "${lost.locationLost}" vs "${found.locationFound}"`);
    } else {
      locationScore = 3;
      conflictingFactors.push(`Different campus locations: Lost at "${lost.locationLost}", Found at "${found.locationFound}"`);
    }

    // 5. Timestamp Relevance Score (Max 10 pts)
    let timeScore = 0;
    const lostTime = new Date(lost.dateLost).getTime();
    const foundTime = new Date(found.dateFound).getTime();
    const diffHours = Math.abs(foundTime - lostTime) / (1000 * 60 * 60);

    // Items found AFTER or slightly before being reported lost (within margin)
    if (diffHours <= 24) {
      timeScore = 10;
      matchingFactors.push(`Timestamps closely aligned (${Math.round(diffHours)} hours apart)`);
    } else if (diffHours <= 72) {
      timeScore = 7;
      matchingFactors.push(`Timestamps within 3 days window (${Math.round(diffHours / 24)} days)`);
    } else if (diffHours <= 168) {
      timeScore = 4;
      missingFactors.push('Time gap greater than 3 days');
    } else {
      timeScore = 1;
      conflictingFactors.push('Significant time lapse between lost and found dates');
    }

    const totalScore = categoryScore + colorBrandScore + featuresScore + locationScore + timeScore;

    // Generate human readable summary explanation
    let explanation = `Match Score: ${totalScore}/100. `;
    if (totalScore >= 85) {
      explanation += 'Extremely high confidence match. Category, color, and location are strongly correlated.';
    } else if (totalScore >= 60) {
      explanation += 'Moderate match confidence. Requires careful private ownership verification.';
    } else {
      explanation += 'Low match confidence due to attribute or location variances.';
    }

    return {
      categoryScore,
      colorBrandScore,
      featuresScore,
      locationScore,
      timeScore,
      totalScore,
      matchingFactors,
      conflictingFactors,
      missingFactors,
      explanation
    };
  }
}
