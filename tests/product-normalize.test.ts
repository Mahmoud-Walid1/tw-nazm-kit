import { describe, expect, it } from 'vitest';
import {
  computeDiscountPercent,
  formatPrice,
  normalizeManualProduct,
  normalizeSallaProduct,
  parseDisplayPrice,
} from '../src/lib/product-normalize';

describe('product-normalize', () => {
  it('computes discount percentages accurately', () => {
    expect(computeDiscountPercent(75, 100)).toBe(25);
    expect(computeDiscountPercent(100, 100)).toBeUndefined();
    expect(computeDiscountPercent(0, 100)).toBeUndefined();
  });

  it('formats numeric and Salla price objects cleanly and detects SAR symbol', () => {
    expect(formatPrice(49, 'SAR')).toBe('49 ر.س');
    expect(formatPrice({ amount: 39.5, currency: 'SAR' })).toBe('39.50 ر.س');
    expect(formatPrice('29 ر.س')).toBe('29 ر.س');

    expect(parseDisplayPrice(75, 'SAR')).toEqual({
      amount: '75',
      currency: 'SAR',
      isSar: true,
    });
    expect(parseDisplayPrice({ amount: 25, currency: 'USD' })).toEqual({
      amount: '25',
      currency: 'USD',
      isSar: false,
    });
  });

  it('normalizes manual product with digital badge and discount', () => {
    const card = normalizeManualProduct(
      {
        title: 'حقيبة اختبارات نافس',
        url: '/products/nafes-pack',
        image: 'https://cdn.example.com/nafes.png',
        price: '45',
        regularPrice: '60',
        isDigital: true,
        inStock: true,
        rating: 4.9,
      },
      0,
      'ملف رقمي',
    );

    expect(card).toBeDefined();
    expect(card?.discountPercent).toBe(25);
    expect(card?.badge).toBe('ملف رقمي');
    expect(card?.inStock).toBe(true);
    expect(card?.rating).toBe(4.9);
  });

  it('normalizes Salla API product payload', () => {
    const card = normalizeSallaProduct(
      {
        id: 98765,
        name: 'عروض بوربوينت علوم',
        url: 'https://store.salla.sa/p/98765',
        image: { url: 'https://cdn.salla.sa/img.jpg' },
        price: { amount: 80, currency: 'SAR' },
        sale_price: { amount: 60, currency: 'SAR' },
        regular_price: { amount: 80, currency: 'SAR' },
        rating: { stars: 4.7, count: 18 },
        is_available: false,
        type: 'digital',
      },
      'ملف رقمي',
    );

    expect(card).toMatchObject({
      sallaProductId: '98765',
      title: 'عروض بوربوينت علوم',
      price: '60 ر.س',
      regularPrice: '80 ر.س',
      discountPercent: 25,
      rating: 4.7,
      ratingCount: 18,
      inStock: false,
      badge: 'ملف رقمي',
      isDynamic: true,
    });
  });
});
