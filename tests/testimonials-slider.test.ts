import { describe, expect, it } from 'vitest';
import {
  extractInitials,
  normalizeTestimonialItem,
  readTestimonialsConfig,
} from '../src/components/testimonials-slider/config';

describe('testimonials-slider', () => {
  it('extracts initials cleanly for Arabic and Latin names', () => {
    expect(extractInitials('تركي العنزي')).toBe('تا');
    expect(extractInitials('محمود وليد')).toBe('مو');
    expect(extractInitials('سارة')).toBe('سا');
    expect(extractInitials('Mahmoud Walid')).toBe('MW');
    expect(extractInitials('')).toBe('ع');
  });

  it('normalizes testimonial items, clamps rating, and rejects unsafe avatar URLs', () => {
    const item = normalizeTestimonialItem(
      {
        author: 'ام لانا الزهراني',
        role: 'معلمة علوم',
        comment: 'ممتاز جدًا',
        avatar: 'javascript:alert(1)',
        rating: 9,
        verified: true,
      },
      0,
    );

    expect(item).toMatchObject({
      author: 'ام لانا الزهراني',
      role: 'معلمة علوم',
      comment: 'ممتاز جدًا',
      avatar: undefined,
      rating: 5,
      verified: true,
    });
  });

  it('parses layout styles, overlay strength, viewAll pair, and limit bounds', () => {
    const cfg = readTestimonialsConfig({
      heading: 'قالوا عنا',
      viewAllLabel: 'عرض الكل',
      viewAllUrl: '/reviews',
      layoutStyle: [{ value: 'spotlight' }],
      overlayStrength: 'strong',
      backgroundImage: '/__demo-art/backdrop-nafes.svg',
      limit: 50,
      items: [{ author: 'عميل 1' }, { author: '' }, { author: 'عميل 2' }],
    });

    expect(cfg.layoutStyle).toBe('spotlight');
    expect(cfg.overlayStrength).toBe('strong');
    expect(cfg.backgroundImage).toBe('/__demo-art/backdrop-nafes.svg');
    expect(cfg.viewAll).toEqual({ label: 'عرض الكل', url: '/reviews' });
    expect(cfg.limit).toBe(24);
    expect(cfg.manualItems).toHaveLength(2);
    expect(cfg.autoPlay).toBe(true);
    expect(cfg.autoPlaySeconds).toBe(2);
    expect(cfg.showProgress).toBe(false);

    const starsCfg = readTestimonialsConfig({
      layoutStyle: 'stars-focus',
      autoPlaySeconds: 0,
      showProgress: true,
    });
    expect(starsCfg.layoutStyle).toBe('stars-focus');
    expect(starsCfg.autoPlaySeconds).toBe(1);
    expect(starsCfg.showProgress).toBe(true);

    const maxDelayCfg = readTestimonialsConfig({
      autoPlaySeconds: 20,
    });
    expect(maxDelayCfg.autoPlaySeconds).toBe(12);
  });
});
