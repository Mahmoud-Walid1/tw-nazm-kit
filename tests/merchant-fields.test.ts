import { describe, expect, it } from 'vitest';
import {
  boolFlag,
  clampedInt,
  enumOption,
  extractIds,
  safeColor,
  text,
  webUrl,
} from '../src/lib/merchant-fields';

describe('merchant-fields', () => {
  it('trims text safely', () => {
    expect(text('  مرحبا  ')).toBe('مرحبا');
    expect(text(42)).toBe('');
  });

  it('validates relative and http/https URLs and rejects unsafe schemes', () => {
    expect(webUrl('/categories/math')).toBe('/categories/math');
    expect(webUrl('https://salla.sa/store/item')).toBe('https://salla.sa/store/item');
    expect(webUrl('//evil.com')).toBeUndefined();
    expect(webUrl('javascript:alert(1)')).toBeUndefined();
  });

  it('validates hex colors and rejects invalid CSS values', () => {
    expect(safeColor(' #0f766e ')).toBe('#0f766e');
    expect(safeColor('#fff')).toBe('#fff');
    expect(safeColor('#11223344')).toBe('#11223344');
    expect(safeColor('red')).toBeUndefined();
    expect(safeColor('rgb(0,0,0);background:url(x)')).toBeUndefined();
  });

  it('extracts enum options from strings, objects, or Salla dropdown arrays', () => {
    const allowed = ['elevated', 'overlay', 'circles'] as const;
    expect(enumOption('overlay', allowed, 'elevated')).toBe('overlay');
    expect(enumOption({ label: 'Overlay', value: 'circles' }, allowed, 'elevated')).toBe('circles');
    expect(enumOption([{ value: 'overlay' }], allowed, 'elevated')).toBe('overlay');
    expect(enumOption('unknown', allowed, 'elevated')).toBe('elevated');
  });

  it('parses boolean flags and clamped integers', () => {
    expect(boolFlag(false, true)).toBe(false);
    expect(boolFlag('false', true)).toBe(false);
    expect(boolFlag('true', false)).toBe(true);
    expect(boolFlag(undefined, true)).toBe(true);

    expect(clampedInt(1, 3, 12, 5)).toBe(3);
    expect(clampedInt('99', 3, 12, 5)).toBe(12);
    expect(clampedInt('not-a-number', 3, 12, 5)).toBe(5);
    expect(clampedInt(undefined, 2, 20, 8)).toBe(8);
    expect(clampedInt('', 2, 20, 8)).toBe(8);
    expect(clampedInt(null, 3, 12, 7)).toBe(7);
  });

  it('extracts unique IDs from strings, numbers, and Salla objects', () => {
    expect(extractIds([{ id: 101 }, { value: '202' }, { id: '101' }])).toEqual(['101', '202']);
    expect(extractIds('12, 34, 12')).toEqual(['12', '34']);
  });
});
