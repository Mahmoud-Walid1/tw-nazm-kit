import { describe, expect, it } from 'vitest';
import { relativeOffset, wrapIndex } from '../src/components/seasonal-carousel/carousel-math';
import { readSeasonalCarousel } from '../src/components/seasonal-carousel/config';

describe('seasonal-carousel', () => {
  it('wraps circular indices cleanly', () => {
    expect(wrapIndex(-1, 5)).toBe(4);
    expect(wrapIndex(5, 5)).toBe(0);
    expect(wrapIndex(7, 5)).toBe(2);
  });

  it('computes shortest signed relative offsets around the center card', () => {
    expect(relativeOffset(0, 0, 5)).toBe(0);
    expect(relativeOffset(1, 0, 5)).toBe(1);
    expect(relativeOffset(4, 0, 5)).toBe(-1);
    expect(relativeOffset(3, 0, 5)).toBe(-2);
    expect(relativeOffset(0, 4, 5)).toBe(1);
  });

  it('validates background image, overlay strength, auto-play bounds, and limits', () => {
    const cfg = readSeasonalCarousel({
      heading: 'عروض نافس',
      backgroundImage: '/__demo-art/backdrop-nafes.svg',
      overlayStrength: [{ value: 'strong' }],
      stageStyle: 'spotlight',
      cardStyle: 'poster',
      autoPlay: true,
      autoPlaySeconds: 0,
      limit: 50,
    });

    expect(cfg.backgroundImage).toBe('/__demo-art/backdrop-nafes.svg');
    expect(cfg.overlayStrength).toBe('strong');
    expect(cfg.stageStyle).toBe('spotlight');
    expect(cfg.cardStyle).toBe('poster');
    expect(cfg.autoPlay).toBe(true);
    expect(cfg.autoPlaySeconds).toBe(1);
    expect(cfg.limit).toBe(24);

    const softCfg = readSeasonalCarousel({
      heading: 'عروض هادئة',
      cardStyle: 'soft',
    });
    expect(softCfg.cardStyle).toBe('soft');
    expect(softCfg.autoPlaySeconds).toBe(2);
    expect(softCfg.controlsMode).toBe('none');

    const arrowsCfg = readSeasonalCarousel({ controlsMode: 'arrows' });
    expect(arrowsCfg.controlsMode).toBe('arrows');

    const fullCfg = readSeasonalCarousel({ controlsMode: 'full' });
    expect(fullCfg.controlsMode).toBe('full');

    const invalidBg = readSeasonalCarousel({
      backgroundImage: 'javascript:alert(1)',
      overlayStrength: 'unknown',
    });
    expect(invalidBg.backgroundImage).toBeUndefined();
    expect(invalidBg.overlayStrength).toBe('medium');
  });
});
