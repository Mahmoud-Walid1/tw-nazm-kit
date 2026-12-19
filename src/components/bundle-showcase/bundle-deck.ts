import { record, text } from '../../lib/merchant-fields';
import { readBundleShowcase, type BundleShowcaseConfig } from './config';

export function readBundleDeck(raw: unknown): BundleShowcaseConfig[] {
  const base = readBundleShowcase(raw);
  if (base.bundleMode !== 'multi-bundles') return [base];

  const cfg = record(raw);
  const rows = Array.isArray(cfg.bundles) ? cfg.bundles.slice(0, 8) : [];
  const files = Array.isArray(cfg.items) ? cfg.items : [];
  const keys = new Set<string>();
  return rows.flatMap(entry => {
    const bundle = record(entry);
    const key = text(bundle.bundleKey);
    if (!key || !text(bundle.title) || keys.has(key)) return [];
    keys.add(key);
    const items = files.filter(file => text(record(file).bundleKey) === key);
    // Each pack owns its purchase target. Never inherit the single-pack product.
    const normalized = readBundleShowcase({ bundle, items, limit: cfg.limit ?? 16 });
    if (!normalized.items.length) return [];
    return [{
      ...base,
      bundleMode: 'single-bundle' as const,
      bundle: { ...normalized.bundle, ctaLabel: base.bundle.ctaLabel },
      dataSource: 'manual' as const,
      limit: normalized.limit,
      items: normalized.items.slice(0, normalized.limit),
    }];
  });
}

export function nextFrame(pack: number, file: number, packs: number, files: number,
  delta = 1, previousFiles = files,
) {
  if (delta < 0) {
    return file > 0
      ? { pack, file: file - 1 }
      : { pack: (pack - 1 + packs) % Math.max(1, packs), file: Math.max(0, previousFiles - 1) };
  }
  return file + 1 < files
    ? { pack, file: file + 1 }
    : { pack: (pack + 1) % Math.max(1, packs), file: 0 };
}
