import {
  boolFlag,
  clampedInt,
  enumOption,
  extractIds,
  record,
  text,
  webUrl,
} from '../../lib/merchant-fields';
import { normalizeManualProduct, type ProductCardData } from '../../lib/product-normalize';
import type { SallaProductSource } from '../../lib/salla-products';
import { readThemeOverrides, type ThemeOverrides } from '../../lib/theme-vars';

export const DATA_SOURCE_MODES = ['hybrid', 'dynamic', 'manual'] as const;
export type ProductDataSourceMode = (typeof DATA_SOURCE_MODES)[number];

export const SALLA_SOURCES = ['latest', 'offers', 'categories', 'selected'] as const;

export const CARD_STYLES = ['poster', 'elevated', 'bordered', 'soft'] as const;
export type ProductCardStyle = (typeof CARD_STYLES)[number];

export interface ProductSliderConfig {
  heading: string;
  subtitle: string;
  viewAll: { label: string; url: string } | undefined;
  dataSource: ProductDataSourceMode;
  sallaSource: SallaProductSource;
  categoryIds: string[];
  productIds: string[];
  limit: number;
  manualItems: ProductCardData[];
  cardStyle: ProductCardStyle;
  showDigitalBadge: boolean;
  defaultDigitalBadge: string;
  showRating: boolean;
  showAddToCart: boolean;
  autoPlay: boolean;
  autoPlaySeconds: number;
  theme: ThemeOverrides;
}

export function readProductSlider(config: unknown): ProductSliderConfig {
  const settings = record(config);
  const viewAllLabel = text(settings.viewAllLabel).slice(0, 32);
  const viewAllUrl = webUrl(settings.viewAllUrl);

  const showDigitalBadge = boolFlag(settings.showDigitalBadge, true);
  const defaultDigitalBadge =
    text(settings.defaultDigitalBadge).slice(0, 28) || 'ملف رقمي';

  const rawManual = Array.isArray(settings.manualItems) ? settings.manualItems : [];
  const manualItems = rawManual
    .flatMap((entry, index) => {
      const normalized = normalizeManualProduct(
        entry,
        index,
        showDigitalBadge ? defaultDigitalBadge : undefined,
      );
      return normalized ? [normalized] : [];
    })
    .slice(0, 16);

  return {
    heading: text(settings.heading).slice(0, 80),
    subtitle: text(settings.subtitle).slice(0, 140),
    viewAll: viewAllLabel && viewAllUrl ? { label: viewAllLabel, url: viewAllUrl } : undefined,
    dataSource: enumOption(settings.dataSource, DATA_SOURCE_MODES, 'hybrid'),
    sallaSource: enumOption(settings.sallaSource, SALLA_SOURCES, 'latest'),
    categoryIds: extractIds(settings.categoryIds),
    productIds: extractIds(settings.productIds),
    limit: clampedInt(settings.limit, 2, 20, 8),
    manualItems,
    cardStyle: enumOption(settings.cardStyle, CARD_STYLES, 'elevated'),
    showDigitalBadge,
    defaultDigitalBadge,
    showRating: boolFlag(settings.showRating, true),
    showAddToCart: boolFlag(settings.showAddToCart, true),
    autoPlay: boolFlag(settings.autoPlay, true),
    autoPlaySeconds: clampedInt(settings.autoPlaySeconds, 1, 12, 2),
    theme: readThemeOverrides(settings),
  };
}
