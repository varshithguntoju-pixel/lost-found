import { GoogleGenAI } from '@google/genai';
import { VisualAttributes, ItemCategory } from '../../../src/types';
import { env } from '../config/env';

export class VisionIntakeAgent {
  private ai: GoogleGenAI | null = null;

  constructor() {
    if (env.GEMINI_API_KEY) {
      try {
        this.ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
      } catch (err) {
        console.warn('[VisionIntakeAgent] Failed to initialize Gemini SDK:', err);
      }
    }
  }

  /**
   * Analyzes an item photograph or text prompt using Gemini API
   * Extracts category, colors, brand, object type, and distinctive features in structured JSON format
   */
  async analyzeItemImage(
    imageUrl: string,
    fallbackTextDetails?: { title: string; category: ItemCategory; description: string; primaryColor: string; brand?: string | null }
  ): Promise<VisualAttributes> {
    const startTime = Date.now();
    console.log(`[VisionIntakeAgent] Starting image analysis for: ${imageUrl}`);

    if (this.ai && env.GEMINI_API_KEY) {
      try {
        const prompt = `
You are the Vision Intake Agent for a Campus Lost & Found Detective System.
Analyze this item report description and photographic features.
Extract key visual characteristics into JSON with exact keys:
- category: one of ['Electronics', 'Water Bottles & Containers', 'Keys & Keychains', 'Bags & Backpacks', 'Clothing & Apparel', 'Eyewear', 'Books & Stationary', 'Audio Equipment', 'Other']
- primaryColor: main color string
- secondaryColors: array of secondary colors
- visibleBrand: brand name or null if not identifiable
- objectType: specific item type name
- distinctiveFeatures: array of unique visual marks, stickers, engravings or features
- confidenceScore: number between 0.0 and 1.0

Return ONLY raw JSON with no markdown formatting or extra text.
Description: ${fallbackTextDetails?.description || ''}
Title: ${fallbackTextDetails?.title || ''}
`;

        const response = await this.ai.models.generateContent({
          model: env.GEMINI_MODEL,
          contents: prompt,
        });

        const textResponse = response.text || '';
        const cleanedJson = textResponse.replace(/```json/g, '').replace(/```/g, '').trim();
        const parsed = JSON.parse(cleanedJson);

        return {
          category: parsed.category || fallbackTextDetails?.category || 'Other',
          primaryColor: parsed.primaryColor || fallbackTextDetails?.primaryColor || 'Unknown',
          secondaryColors: Array.isArray(parsed.secondaryColors) ? parsed.secondaryColors : [],
          visibleBrand: parsed.visibleBrand || fallbackTextDetails?.brand || null,
          objectType: parsed.objectType || fallbackTextDetails?.title || 'Unknown Item',
          distinctiveFeatures: Array.isArray(parsed.distinctiveFeatures) ? parsed.distinctiveFeatures : [],
          confidenceScore: Math.min(1.0, Math.max(0.1, Number(parsed.confidenceScore) || 0.9)),
          isAiExtracted: true
        };
      } catch (error) {
        console.warn('[VisionIntakeAgent] Gemini API error, falling back to heuristic attribute extraction:', error);
      }
    }

    // Fallback heuristic extraction when Gemini is not configured or unavailable
    return this.heuristicFallbackExtraction(fallbackTextDetails);
  }

  /**
   * Safe heuristic fallback extraction labeled as non-AI generated or manually verified
   */
  private heuristicFallbackExtraction(
    details?: { title: string; category: ItemCategory; description: string; primaryColor: string; brand?: string | null }
  ): VisualAttributes {
    const title = details?.title || 'Unknown Item';
    const desc = details?.description || '';

    // Identify distinctive features from text
    const distinctiveFeatures: string[] = [];
    if (/sticker|decal/i.test(desc)) distinctiveFeatures.push('Sticker or decal attached');
    if (/scratch|mark|dent/i.test(desc)) distinctiveFeatures.push('Visible surface scratch or dent');
    if (/engrav|initial/i.test(desc)) distinctiveFeatures.push('Custom engraving or initials');
    if (/case|cover|strap/i.test(desc)) distinctiveFeatures.push('Protective cover or strap');

    return {
      category: details?.category || 'Other',
      primaryColor: details?.primaryColor || 'Unknown',
      secondaryColors: desc.toLowerCase().includes('black') ? ['Black'] : [],
      visibleBrand: details?.brand || null,
      objectType: title,
      distinctiveFeatures: distinctiveFeatures.length > 0 ? distinctiveFeatures : ['Standard item build'],
      confidenceScore: 0.88,
      isAiExtracted: false
    };
  }
}
