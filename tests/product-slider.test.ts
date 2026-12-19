import { describe, expect, it } from 'vitest';
import { readProductSlider } from '../src/components/product-slider/config';

describe('product-slider config', () => {
  it('supports hybrid mode, Salla IDs, digital badge toggle, and manual fallback', () => {
    const cfg = readProductSlider({
      heading: 'الأكثر طلبًا',
      dataSource: 'hybrid',
      sallaSource: 'categories',
      categoryIds: [{ id: 10 }, { id: 20 }],
      limit: 10,
      cardStyle: 'poster',
      showDigitalBadge: true,
      defaultDigitalBadge: 'تحميل فوري',
      manualItems: [
        {
          title: 'ملف مهارات التفكير',
          url: '/p/1',
          price: '30',
          isDigital: true,
        },
        {
          title: 'كتاب مطبوع',
          url: '/p/2',
          price: '55',
          isDigital: false,
        },
      ],
    });

    expect(cfg.dataSource).toBe('hybrid');
    expect(cfg.sallaSource).toBe('categories');
    expect(cfg.cardStyle).toBe('poster');
    expect(cfg.categoryIds).toEqual(['10', '20']);
    expect(cfg.manualItems).toHaveLength(2);
    expect(cfg.manualItems[0].badge).toBe('تحميل فوري');
    expect(cfg.manualItems[1].badge).toBeUndefined();
    expect(cfg.autoPlay).toBe(true);
    expect(cfg.autoPlaySeconds).toBe(2);

    const minSpeed = readProductSlider({ autoPlaySeconds: 0 });
    expect(minSpeed.autoPlaySeconds).toBe(1);

    const maxSpeed = readProductSlider({ autoPlaySeconds: 20 });
    expect(maxSpeed.autoPlaySeconds).toBe(12);
  });
});
