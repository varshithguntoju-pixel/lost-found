import { describe, it, expect } from 'vitest';
import { VisionIntakeAgent } from '../VisionIntakeAgent';

describe('VisionIntakeAgent', () => {
  const agent = new VisionIntakeAgent();

  it('should extract visual attributes using heuristic fallback when Gemini API key is unconfigured', async () => {
    const attrs = await agent.analyzeItemImage('https://example.com/image.jpg', {
      title: 'Blue Water Bottle',
      category: 'Water Bottles & Containers',
      description: 'Blue insulated flask with sticker decal and minor scratch',
      primaryColor: 'Blue',
      brand: 'Hydro Flask',
    });

    expect(attrs.category).toBe('Water Bottles & Containers');
    expect(attrs.primaryColor).toBe('Blue');
    expect(attrs.visibleBrand).toBe('Hydro Flask');
    expect(attrs.confidenceScore).toBeGreaterThan(0.5);
    expect(attrs.distinctiveFeatures.length).toBeGreaterThan(0);
  });
});
