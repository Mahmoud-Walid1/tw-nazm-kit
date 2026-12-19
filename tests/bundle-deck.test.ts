import { describe, expect, it } from 'vitest';
import { nextFrame, readBundleDeck } from '../src/components/bundle-showcase/bundle-deck';

const config = {
  bundleMode: [{ value: 'multi-bundles' }],
  displayStyle: 'folder-deck',
  bundleProductId: '999',
  bundlePrice: '999',
  bundles: [
    { bundleKey: 'a', title: 'علوم', price: '89', productId: '123' },
    { bundleKey: 'b', title: 'رياضيات', price: '65', url: '/math' },
    { bundleKey: 'a', title: 'مكرر' },
    { bundleKey: 'c', title: 'فارغ' },
  ],
  items: [
    { bundleKey: 'a', title: 'تدريبات', price: '15' },
    { bundleKey: 'b', title: 'مسائل' },
    { bundleKey: 'a', title: 'مراجعة' },
    { title: 'بدون رمز' },
  ],
};

describe('bundle deck', () => {
  it('keeps files, prices and checkout destinations scoped to one pack', () => {
    const deck = readBundleDeck(config);
    expect(deck).toHaveLength(2);
    expect(deck[0].bundle).toMatchObject({ price: '89', productId: '123' });
    expect(deck[1].bundle).toMatchObject({ price: '65', url: '/math' });
    expect(deck[1].bundle.productId).toBeUndefined();
    expect(deck.map(p => p.items.map(i => i.title))).toEqual([['تدريبات', 'مراجعة'], ['مسائل']]);
    expect(deck[0].items[0].price).toBe('15');
    expect(deck[1].displayStyle).toBe('folder-deck');
  });

  it('applies the file limit per pack and does not mix unassigned files', () => {
    expect(readBundleDeck({ ...config, limit: 1 }).map(p => p.items.length)).toEqual([1, 1]);
    expect(readBundleDeck({ ...config, bundles: [] })).toEqual([]);
  });

  it('finishes each pack before advancing and wraps after a one-file pack', () => {
    expect(nextFrame(0, 0, 2, 2)).toEqual({ pack: 0, file: 1 });
    expect(nextFrame(0, 1, 2, 2)).toEqual({ pack: 1, file: 0 });
    expect(nextFrame(1, 0, 2, 1)).toEqual({ pack: 0, file: 0 });
  });

  it('crosses unequal pack boundaries in both directions, including single files', () => {
    expect(nextFrame(1, 0, 3, 2, -1, 3)).toEqual({ pack: 0, file: 2 });
    expect(nextFrame(0, 0, 3, 3, -1, 1)).toEqual({ pack: 2, file: 0 });
    expect(nextFrame(1, 1, 3, 2, -1, 3)).toEqual({ pack: 1, file: 0 });
    expect(nextFrame(1, 0, 3, 1)).toEqual({ pack: 2, file: 0 });
    expect(nextFrame(0, 0, 1, 7, -1)).toEqual({ pack: 0, file: 6 });
  });

  it.each(['single-bundle', 'multi-items'])('preserves %s mode', bundleMode => {
    const deck = readBundleDeck({ ...config, bundleMode });
    expect(deck).toHaveLength(1);
    expect(deck[0].bundleMode).toBe(bundleMode);
    expect(deck[0].items).toHaveLength(4);
  });
});
