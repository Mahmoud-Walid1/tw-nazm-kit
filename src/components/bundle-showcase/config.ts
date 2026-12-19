import {
  boolFlag,
  clampedInt,
  enumOption,
  extractIds,
  record,
  safeColor,
  text,
  webUrl,
} from '../../lib/merchant-fields';
import type { SallaProductSource } from '../../lib/salla-products';
import { readThemeOverrides, type ThemeOverrides } from '../../lib/theme-vars';

export type DisplayStyle = 'bookshelf' | 'folder-deck';
export type BundleMode = 'single-bundle' | 'multi-bundles' | 'multi-items';
export type ThemePreset = 'inherit' | 'warm-paper' | 'dark-studio';
export type OverlayStrength = 'light' | 'medium' | 'strong';
export type DataSource = 'manual' | 'salla';

export interface BundleItem {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
  formatBadge?: string;
  spineColor: string;
  category?: string;
  price?: string;
  regularPrice?: string;
  url?: string;
  productId?: string;
}

export interface UnifiedBundleInfo {
  title: string;
  subtitle?: string;
  price?: string;
  regularPrice?: string;
  url?: string;
  productId?: string;
  ctaLabel: string;
  includedBadge: string;
}

export interface BundleShowcaseConfig {
  heading: string;
  subtitle?: string;
  displayStyle: DisplayStyle;
  bundleMode: BundleMode;
  themePreset: ThemePreset;
  backgroundImage?: string;
  overlayStrength: OverlayStrength;
  dataSource: DataSource;
  sallaSource: SallaProductSource;
  categoryIds: string[];
  limit: number;
  autoPlay: boolean;
  autoPlaySeconds: number;
  showContentsStrip: boolean;
  bundle: UnifiedBundleInfo;
  items: BundleItem[];
  overrides: ThemeOverrides;
}

export const DEFAULT_SPINE_COLORS = [
  '#0f766e',
  '#1e3a5f',
  '#9a3412',
  '#3730a3',
  '#047857',
  '#9f1239',
  '#334155',
  '#7c2d12',
] as const;

const MAX_ITEMS = 16;

function normalizePrice(value: unknown): string | undefined {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
    return Number.isInteger(value) ? String(value) : value.toFixed(2);
  }
  const raw = text(value).replace(/[^\d.]/g, '');
  if (!raw) return undefined;
  const num = Number(raw);
  if (!Number.isFinite(num) || num <= 0) return undefined;
  return Number.isInteger(num) ? String(num) : num.toFixed(2);
}

function normalizeBundleItem(raw: unknown, index: number): BundleItem | undefined {
  const obj = record(raw);
  const title = text(obj.title || obj.name);
  if (!title) return undefined;

  const fallbackColor = DEFAULT_SPINE_COLORS[index % DEFAULT_SPINE_COLORS.length];

  return {
    id: text(obj.id) || `bundle-item-${index + 1}`,
    title,
    subtitle: text(obj.subtitle) || undefined,
    description: text(obj.description) || undefined,
    image: webUrl(obj.image),
    formatBadge: text(obj.formatBadge || obj.badge) || undefined,
    spineColor: safeColor(obj.spineColor) ?? fallbackColor,
    category: text(obj.category) || undefined,
    price: normalizePrice(obj.price),
    regularPrice: normalizePrice(obj.regularPrice),
    url: webUrl(obj.url),
    productId: extractIds(obj.productId ?? obj.product)[0],
  };
}

export function extractFilterTabs(items: BundleItem[]): string[] {
  const seen = new Set<string>();
  const tabs: string[] = [];
  for (const item of items) {
    const cat = item.category?.trim();
    if (cat && !seen.has(cat)) {
      seen.add(cat);
      tabs.push(cat);
    }
  }
  return tabs;
}

export function readBundleShowcase(raw: unknown): BundleShowcaseConfig {
  const cfg = record(raw);
  const rawItems = Array.isArray(cfg.items) ? cfg.items : [];
  const limit = clampedInt(cfg.limit, 1, MAX_ITEMS, 10);

  const items = rawItems
    .slice(0, MAX_ITEMS)
    .flatMap((entry, idx) => {
      const normalized = normalizeBundleItem(entry, idx);
      return normalized ? [normalized] : [];
    });

  const bundleObj = record(cfg.bundle);
  const heading = text(cfg.heading) || 'محتويات البكج المتكامل';

  return {
    heading,
    subtitle: text(cfg.subtitle) || undefined,
    displayStyle: enumOption(cfg.displayStyle, ['bookshelf', 'folder-deck'], 'bookshelf'),
    bundleMode: enumOption(cfg.bundleMode, ['single-bundle', 'multi-bundles', 'multi-items'], 'single-bundle'),
    themePreset: enumOption(cfg.themePreset, ['inherit', 'warm-paper', 'dark-studio'], 'inherit'),
    backgroundImage: webUrl(cfg.backgroundImage),
    overlayStrength: enumOption(cfg.overlayStrength, ['light', 'medium', 'strong'], 'medium'),
    dataSource: enumOption(cfg.dataSource, ['manual', 'salla'], 'manual'),
    sallaSource: enumOption(
      cfg.sallaSource,
      ['latest', 'offers', 'categories', 'selected'],
      'latest',
    ),
    categoryIds: extractIds(cfg.categoryId ?? cfg.categories),
    limit,
    autoPlay: boolFlag(cfg.autoPlay, true),
    autoPlaySeconds: clampedInt(cfg.autoPlaySeconds, 1, 12, 3),
    showContentsStrip: boolFlag(cfg.showContentsStrip, true),
    bundle: {
      title: text(cfg.bundleTitle ?? bundleObj.title) || heading,
      subtitle: text(cfg.bundleSubtitle ?? bundleObj.subtitle) || undefined,
      price: normalizePrice(cfg.bundlePrice ?? bundleObj.price),
      regularPrice: normalizePrice(cfg.bundleRegularPrice ?? bundleObj.regularPrice),
      url: webUrl(cfg.bundleUrl ?? bundleObj.url),
      productId: extractIds(cfg.bundleProductId ?? bundleObj.productId)[0],
      ctaLabel: text(cfg.bundleCtaLabel ?? bundleObj.ctaLabel) || 'احصل على البكج كاملًا',
      includedBadge: text(cfg.bundleIncludedBadge ?? bundleObj.includedBadge) || 'جزء من البكج',
    },
    items,
    overrides: readThemeOverrides(cfg),
  };
}
