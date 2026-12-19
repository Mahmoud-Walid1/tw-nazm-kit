import {
  boolFlag,
  clampedInt,
  enumOption,
  record,
  text,
  webUrl,
} from '../../lib/merchant-fields';
import { readThemeOverrides, type ThemeOverrides } from '../../lib/theme-vars';

export const TESTIMONIAL_STYLES = [
  'stars-focus',
  'floating-avatar',
  'editorial',
  'spotlight',
  'minimal',
] as const;
export type TestimonialStyle = (typeof TESTIMONIAL_STYLES)[number];

export const TESTIMONIAL_DATA_MODES = ['hybrid', 'dynamic', 'manual'] as const;
export type TestimonialDataMode = (typeof TESTIMONIAL_DATA_MODES)[number];

export const REVIEW_OVERLAY_STRENGTHS = ['light', 'medium', 'strong'] as const;
export type ReviewOverlayStrength = (typeof REVIEW_OVERLAY_STRENGTHS)[number];

export interface TestimonialItem {
  id: string;
  author: string;
  role?: string;
  comment?: string;
  avatar?: string;
  initials: string;
  rating: number;
  verified: boolean;
}

export interface TestimonialsSliderConfig {
  heading: string;
  subtitle: string;
  viewAll: { label: string; url: string } | undefined;
  layoutStyle: TestimonialStyle;
  dataSource: TestimonialDataMode;
  limit: number;
  showRating: boolean;
  showVerified: boolean;
  showProgress: boolean;
  autoPlay: boolean;
  autoPlaySeconds: number;
  backgroundImage: string | undefined;
  overlayStrength: ReviewOverlayStrength;
  theme: ThemeOverrides;
  manualItems: TestimonialItem[];
}

export function extractInitials(name: string): string {
  const parts = text(name)
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'ع';
  if (parts.length === 1) return parts[0].slice(0, 2);
  return `${parts[0].slice(0, 1)}${parts[1].slice(0, 1)}`;
}

export function normalizeTestimonialItem(
  raw: unknown,
  index: number,
  prefix = 'manual',
): TestimonialItem | undefined {
  const item = record(raw);
  const author = text(item.author ?? item.name).slice(0, 60);
  if (!author) return undefined;

  const role = text(item.role ?? item.subtitle).slice(0, 50) || undefined;
  const comment = text(item.comment ?? item.content).slice(0, 280) || undefined;
  const avatar = webUrl(item.avatar ?? item.image);

  const rawRating = Number(item.rating ?? item.stars);
  const rating = Number.isFinite(rawRating)
    ? Math.min(5, Math.max(1, Math.round(rawRating)))
    : 5;

  return {
    id: `${prefix}-${index}-${author.slice(0, 12)}`,
    author,
    role,
    comment,
    avatar,
    initials: extractInitials(author),
    rating,
    verified: boolFlag(item.verified, true),
  };
}

export function readTestimonialsConfig(config: unknown): TestimonialsSliderConfig {
  const settings = record(config);
  const viewAllLabel = text(settings.viewAllLabel).slice(0, 32);
  const viewAllUrl = webUrl(settings.viewAllUrl);

  const rawItems = Array.isArray(settings.items) ? settings.items : [];
  const manualItems = rawItems
    .flatMap((entry, idx) => {
      const normalized = normalizeTestimonialItem(entry, idx, 'manual');
      return normalized ? [normalized] : [];
    })
    .slice(0, 24);

  return {
    heading: text(settings.heading).slice(0, 80),
    subtitle: text(settings.subtitle).slice(0, 140),
    viewAll: viewAllLabel && viewAllUrl ? { label: viewAllLabel, url: viewAllUrl } : undefined,
    layoutStyle: enumOption(settings.layoutStyle, TESTIMONIAL_STYLES, 'floating-avatar'),
    dataSource: enumOption(settings.dataSource, TESTIMONIAL_DATA_MODES, 'hybrid'),
    limit: clampedInt(settings.limit, 3, 24, 9),
    showRating: boolFlag(settings.showRating, true),
    showVerified: boolFlag(settings.showVerified, true),
    showProgress: boolFlag(settings.showProgress, false),
    autoPlay: boolFlag(settings.autoPlay, true),
    autoPlaySeconds: clampedInt(settings.autoPlaySeconds, 1, 12, 2),
    backgroundImage: webUrl(settings.backgroundImage),
    overlayStrength: enumOption(settings.overlayStrength, REVIEW_OVERLAY_STRENGTHS, 'medium'),
    theme: readThemeOverrides(settings),
    manualItems,
  };
}
