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
import { DATA_SOURCE_MODES, SALLA_SOURCES, type ProductDataSourceMode } from '../product-slider/config';

export const STAGE_STYLES = ['floating', 'spotlight', 'minimal'] as const;
export type SeasonalStageStyle = (typeof STAGE_STYLES)[number];

export const SEASONAL_CARD_STYLES = ['poster', 'elevated', 'bordered', 'soft'] as const;
export type SeasonalCardStyle = (typeof SEASONAL_CARD_STYLES)[number];

export const OVERLAY_STRENGTHS = ['light', 'medium', 'strong'] as const;
export type SeasonalOverlayStrength = (typeof OVERLAY_STRENGTHS)[number];

export const CONTROLS_MODES = ['none', 'arrows', 'full'] as const;
export type SeasonalControlsMode = (typeof CONTROLS_MODES)[number];

export interface SeasonalCarouselConfig {
  heading: string;
  subtitle: string;
  backgroundImage: string | undefined;
  overlayStrength: SeasonalOverlayStrength;
  viewAll: { label: string; url: string } | undefined;
  dataSource: ProductDataSourceMode;
  sallaSource: SallaProductSource;
  categoryIds: string[];
  productIds: string[];
  limit: number;
  manualItems: ProductCardData[];
  stageStyle: SeasonalStageStyle;
  cardStyle: SeasonalCardStyle;
  controlsMode: SeasonalControlsMode;
  autoPlay: boolean;
  autoPlaySeconds: number;
  showDigitalBadge: boolean;
  defaultDigitalBadge: string;
  showRating: boolean;
  showAddToCart: boolean;
  theme: ThemeOverrides;
}

export function readSeasonalCarousel(config: unknown): SeasonalCarouselConfig {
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
    .slice(0, 24);

  return {
    heading: text(settings.heading).slice(0, 80),
    subtitle: text(settings.subtitle).slice(0, 140),
    backgroundImage: webUrl(settings.backgroundImage),
    overlayStrength: enumOption(settings.overlayStrength, OVERLAY_STRENGTHS, 'medium'),
    viewAll: viewAllLabel && viewAllUrl ? { label: viewAllLabel, url: viewAllUrl } : undefined,
    dataSource: enumOption(settings.dataSource, DATA_SOURCE_MODES, 'hybrid'),
    sallaSource: enumOption(settings.sallaSource, SALLA_SOURCES, 'categories'),
    categoryIds: extractIds(settings.categoryIds),
    productIds: extractIds(settings.productIds),
    limit: clampedInt(settings.limit, 3, 24, 8),
    manualItems,
    stageStyle: enumOption(settings.stageStyle, STAGE_STYLES, 'floating'),
    cardStyle: enumOption(settings.cardStyle, SEASONAL_CARD_STYLES, 'poster'),
    controlsMode: enumOption(settings.controlsMode, CONTROLS_MODES, 'none'),
    autoPlay: boolFlag(settings.autoPlay, true),
    autoPlaySeconds: clampedInt(settings.autoPlaySeconds, 1, 12, 2),
    showDigitalBadge,
    defaultDigitalBadge,
    showRating: boolFlag(settings.showRating, true),
    showAddToCart: boolFlag(settings.showAddToCart, true),
    theme: readThemeOverrides(settings),
  };
}
