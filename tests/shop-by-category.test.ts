import { describe, expect, it } from 'vitest';
import { readCategorySection } from '../src/components/shop-by-category/config';

describe('shop-by-category config', () => {
  it('preserves ordering, filters invalid items, and caps at 24', () => {
    const items = Array.from({ length: 26 }, (_, idx) => ({
      title: `تصنيف ${idx + 1}`,
      url: `/cat/${idx + 1}`,
      image: idx % 2 === 0 ? `https://cdn.example.com/${idx + 1}.jpg` : 'javascript:bad()',
    }));
    items.unshift({ title: 'بدون رابط', url: '', image: '' });

    const section = readCategorySection({
      heading: 'تصفح الأقسام',
      layoutStyle: [{ value: 'pills' }],
      displayMode: 'slider',
      desktopColumns: '5',
      autoPlay: true,
      autoPlaySeconds: 0,
      accentColor: '#004e66',
      items,
    });

    expect(section.heading).toBe('تصفح الأقسام');
    expect(section.layoutStyle).toBe('pills');
    expect(section.displayMode).toBe('slider');
    expect(section.desktopColumns).toBe('5');
    expect(section.autoPlay).toBe(true);
    expect(section.autoPlaySeconds).toBe(1);
    expect(section.theme.accentColor).toBe('#004e66');
    expect(section.items).toHaveLength(24);
    expect(section.items[0].title).toBe('تصنيف 1');
    expect(section.items[1].image).toBeUndefined();
  });
});
