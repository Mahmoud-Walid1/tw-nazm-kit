import { describe, expect, it } from 'vitest';
import {
  DEFAULT_SPINE_COLORS,
  extractFilterTabs,
  readBundleShowcase,
} from '../src/components/bundle-showcase/config';
import { computeDiscountPercent, computeShelfLayout } from '../src/components/bundle-showcase/math';

describe('bundle-showcase math', () => {
  it('handles empty and single-item layouts cleanly', () => {
    expect(computeShelfLayout(0, 0, 5)).toEqual({ startIndices: [], activeIndex: -1, endIndices: [] });
    expect(computeShelfLayout(1, 0, 5)).toEqual({ startIndices: [], activeIndex: 0, endIndices: [] });
  });

  it('balances flanking spines without duplicating activeIndex on mobile and desktop', () => {
    const mid = computeShelfLayout(7, 3, 5);
    expect(mid.activeIndex).toBe(3);
    expect(mid.startIndices).toEqual([0, 1, 2]);
    expect(mid.endIndices).toEqual([4, 5, 6]);

    const mobile = computeShelfLayout(10, 4, 2);
    expect(mobile.activeIndex).toBe(4);
    expect(mobile.startIndices).toEqual([2, 3]);
    expect(mobile.endIndices).toEqual([5, 6]);

    const first = computeShelfLayout(6, 0, 2);
    expect(first.activeIndex).toBe(0);
    expect(first.startIndices.length).toBeGreaterThan(0);
    expect(first.endIndices.length).toBeGreaterThan(0);
    expect([...first.startIndices, first.activeIndex, ...first.endIndices]).not.toContain(-1);
  });

  it('keeps the cover centered when wrapping through the ends of the shelf', () => {
    for (const limit of [2, 5]) {
      for (let i = 0; i < 7; i++) {
        const { startIndices, endIndices } = computeShelfLayout(7, i, limit);
        expect(startIndices.length).toBe(Math.min(limit, 3));
        expect(endIndices.length).toBe(startIndices.length);
        expect(new Set([...startIndices, i, ...endIndices]).size).toBe(2 * startIndices.length + 1);
        expect(endIndices[0]).toBe((i + 1) % 7);
      }
    }
  });

  it('computes discount percentages only when regularPrice exceeds price', () => {
    expect(computeDiscountPercent('199', '399')).toBe(50);
    expect(computeDiscountPercent('150', '150')).toBeUndefined();
    expect(computeDiscountPercent('150', '100')).toBeUndefined();
    expect(computeDiscountPercent('abc', '200')).toBeUndefined();
  });
});

describe('readBundleShowcase config normalization', () => {
  it('parses defaults cleanly and extracts unique non-empty filter tabs', () => {
    const parsed = readBundleShowcase({
      heading: 'بكج التأسيس المتكامل',
      displayStyle: 'folder-deck',
      bundleMode: 'single-bundle',
      themePreset: 'warm-paper',
      autoPlay: false,
      autoPlaySeconds: 99,
      bundlePrice: 149,
      bundleRegularPrice: '299',
      items: [
        { title: 'عروض البوربوينت', category: 'عروض', formatBadge: 'PPTX' },
        { title: 'أوراق العمل', category: 'أوراق عمل', spineColor: '#123456' },
        { title: 'نماذج الاختبارات', category: 'عروض' },
        { title: '' },
      ],
    });

    expect(parsed.displayStyle).toBe('folder-deck');
    expect(parsed.bundleMode).toBe('single-bundle');
    expect(parsed.themePreset).toBe('warm-paper');
    expect(parsed.autoPlay).toBe(false);
    expect(parsed.autoPlaySeconds).toBe(12);
    expect(parsed.bundle.price).toBe('149');
    expect(parsed.bundle.regularPrice).toBe('299');
    expect(parsed.items).toHaveLength(3);
    expect(parsed.items[0]?.spineColor).toBe(DEFAULT_SPINE_COLORS[0]);
    expect(parsed.items[1]?.spineColor).toBe('#123456');
    expect(extractFilterTabs(parsed.items)).toEqual(['عروض', 'أوراق عمل']);
  });

  it('returns empty filter tabs when items have no categories', () => {
    const parsed = readBundleShowcase({
      items: [{ title: 'ملف 1' }, { title: 'ملف 2' }],
    });
    expect(extractFilterTabs(parsed.items)).toEqual([]);
  });
});
