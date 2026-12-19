import { describe, expect, it } from 'vitest';
import { readOfferBanner } from '../src/components/offer-banner/config';

describe('offer-banner config', () => {
  it('renders action only when both label and valid URL are provided', () => {
    const incomplete = readOfferBanner({
      heading: 'عرض العودة للمدارس',
      actionLabel: 'تسوق الآن',
      actionUrl: '',
    });
    expect(incomplete.action).toBeUndefined();

    const complete = readOfferBanner({
      heading: 'باقات الفصل الدراسي',
      description: 'خصومات تصل إلى 40%',
      image: 'https://cdn.example.com/offer.webp',
      backgroundImage: 'https://cdn.example.com/animated-offer.gif',
      overlayStrength: [{ value: 'strong' }],
      actionLabel: 'استفد من العرض',
      actionUrl: '/offers',
      layoutStyle: { value: 'spotlight' },
      mediaPosition: 'start',
    });

    expect(complete.action).toEqual({ label: 'استفد من العرض', url: '/offers' });
    expect(complete.backgroundImage).toBe('https://cdn.example.com/animated-offer.gif');
    expect(complete.overlayStrength).toBe('strong');
    expect(complete.layoutStyle).toBe('spotlight');
    expect(complete.mediaPosition).toBe('start');

    const unsafeBg = readOfferBanner({
      heading: 'اختبار',
      backgroundImage: 'javascript:alert(1)',
      overlayStrength: 'invalid',
    });
    expect(unsafeBg.backgroundImage).toBeUndefined();
    expect(unsafeBg.overlayStrength).toBe('medium');
  });

  it('supports multi-offer slides with shared backdrop fallback, 8-slide cap, and auto-play controls', () => {
    const extraOffers = Array.from({ length: 9 }, (_, idx) => ({
      heading: `عرض ${idx + 2}`,
      description: `تفاصيل العرض ${idx + 2}`,
      actionLabel: 'اكتشف',
      actionUrl: `/offer/${idx + 2}`,
    }));
    extraOffers.unshift({ heading: '', description: 'يتجاهل الفارغ', actionLabel: '', actionUrl: '' });

    const cfg = readOfferBanner({
      heading: 'العرض الرئيسي',
      backgroundImage: '/shared-bg.svg',
      autoPlaySeconds: 0,
      offers: extraOffers,
    });

    expect(cfg.autoPlay).toBe(true);
    expect(cfg.autoPlaySeconds).toBe(1);
    expect(cfg.controlsMode).toBe('none');
    expect(cfg.offers).toHaveLength(8);
    expect(cfg.offers[0].heading).toBe('العرض الرئيسي');
    expect(cfg.offers[1].heading).toBe('عرض 2');
    expect(cfg.offers[1].backgroundImage).toBe('/shared-bg.svg');

    const controlsCfg = readOfferBanner({
      controlsMode: 'full',
      autoPlaySeconds: 20,
      offers: [{ heading: 'عرض بدون رئيسي' }],
    });
    expect(controlsCfg.controlsMode).toBe('full');
    expect(controlsCfg.autoPlaySeconds).toBe(12);
    expect(controlsCfg.heading).toBe('عرض بدون رئيسي');
  });
});
