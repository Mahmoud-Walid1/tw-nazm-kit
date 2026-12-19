import { boolFlag, clampedInt, enumOption, record, text, webUrl } from '../../lib/merchant-fields';
import { readThemeOverrides, type ThemeOverrides } from '../../lib/theme-vars';

export const OFFER_BANNER_STYLES = ['split', 'overlay', 'spotlight', 'minimal'] as const;
export type OfferBannerStyle = (typeof OFFER_BANNER_STYLES)[number];

export const OFFER_MEDIA_POSITIONS = ['end', 'start'] as const;
export type OfferMediaPosition = (typeof OFFER_MEDIA_POSITIONS)[number];

export const OFFER_OVERLAY_STRENGTHS = ['light', 'medium', 'strong'] as const;
export type OfferOverlayStrength = (typeof OFFER_OVERLAY_STRENGTHS)[number];

export const OFFER_CONTROLS_MODES = ['none', 'arrows', 'full'] as const;
export type OfferControlsMode = (typeof OFFER_CONTROLS_MODES)[number];

export interface OfferBannerAction {
  label: string;
  url: string;
}

export interface OfferBannerSlide {
  heading: string;
  description: string;
  image: string | undefined;
  backgroundImage: string | undefined;
  action: OfferBannerAction | undefined;
}

export interface OfferBannerConfig {
  heading: string;
  description: string;
  image: string | undefined;
  backgroundImage: string | undefined;
  overlayStrength: OfferOverlayStrength;
  action: OfferBannerAction | undefined;
  offers: OfferBannerSlide[];
  autoPlay: boolean;
  autoPlaySeconds: number;
  controlsMode: OfferControlsMode;
  layoutStyle: OfferBannerStyle;
  mediaPosition: OfferMediaPosition;
  theme: ThemeOverrides;
}

function readOfferSlide(
  source: Record<string, unknown>,
  sharedBg: string | undefined,
): OfferBannerSlide | undefined {
  const heading = text(source.heading).slice(0, 80);
  if (!heading) return undefined;

  const label = text(source.actionLabel).slice(0, 36);
  const url = webUrl(source.actionUrl);

  return {
    heading,
    description: text(source.description).slice(0, 200),
    image: webUrl(source.image),
    backgroundImage: webUrl(source.backgroundImage) ?? sharedBg,
    action: label && url ? { label, url } : undefined,
  };
}

export function readOfferBanner(config: unknown): OfferBannerConfig {
  const settings = record(config);
  const sharedBg = webUrl(settings.backgroundImage);
  const primary = readOfferSlide(settings, sharedBg);
  const rawOffers = Array.isArray(settings.offers) ? settings.offers : [];
  const extraOffers = rawOffers.flatMap((entry) => {
    const slide = readOfferSlide(record(entry), sharedBg);
    return slide ? [slide] : [];
  });
  const offers = [...(primary ? [primary] : []), ...extraOffers].slice(0, 8);
  const lead = primary ?? offers[0];

  return {
    heading: lead?.heading ?? '',
    description: lead?.description ?? '',
    image: lead?.image,
    backgroundImage: lead?.backgroundImage ?? sharedBg,
    overlayStrength: enumOption(settings.overlayStrength, OFFER_OVERLAY_STRENGTHS, 'medium'),
    action: lead?.action,
    offers,
    autoPlay: boolFlag(settings.autoPlay, true),
    autoPlaySeconds: clampedInt(settings.autoPlaySeconds, 1, 12, 3),
    controlsMode: enumOption(settings.controlsMode, OFFER_CONTROLS_MODES, 'none'),
    layoutStyle: enumOption(settings.layoutStyle, OFFER_BANNER_STYLES, 'split'),
    mediaPosition: enumOption(settings.mediaPosition, OFFER_MEDIA_POSITIONS, 'end'),
    theme: readThemeOverrides(settings),
  };
}
