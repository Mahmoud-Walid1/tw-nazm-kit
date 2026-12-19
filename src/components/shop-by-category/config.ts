import { boolFlag, clampedInt, enumOption, record, text, webUrl } from '../../lib/merchant-fields';
import { readThemeOverrides, type ThemeOverrides } from '../../lib/theme-vars';

export const CATEGORY_STYLES = ['pills', 'elevated', 'overlay', 'circles', 'minimal'] as const;
export type CategoryLayoutStyle = (typeof CATEGORY_STYLES)[number];

export const CATEGORY_DISPLAY_MODES = ['auto', 'slider', 'grid'] as const;
export type CategoryDisplayMode = (typeof CATEGORY_DISPLAY_MODES)[number];

export const CATEGORY_COLUMNS = ['auto', '3', '4', '5', '6'] as const;
export type CategoryDesktopColumns = (typeof CATEGORY_COLUMNS)[number];

export interface CategoryCard {
  title: string;
  image: string | undefined;
  url: string;
}

export interface CategorySection {
  heading: string;
  items: CategoryCard[];
  layoutStyle: CategoryLayoutStyle;
  displayMode: CategoryDisplayMode;
  desktopColumns: CategoryDesktopColumns;
  autoPlay: boolean;
  autoPlaySeconds: number;
  theme: ThemeOverrides;
}

export function readCategorySection(config: unknown): CategorySection {
  const settings = record(config);
  const items = Array.isArray(settings.items) ? settings.items : [];

  return {
    heading: text(settings.heading).slice(0, 80),
    items: items
      .flatMap((value) => {
        const item = record(value);
        const title = text(item.title).slice(0, 80);
        const url = webUrl(item.url);

        return title && url ? [{ title, url, image: webUrl(item.image) }] : [];
      })
      .slice(0, 24),
    layoutStyle: enumOption(settings.layoutStyle, CATEGORY_STYLES, 'elevated'),
    displayMode: enumOption(settings.displayMode, CATEGORY_DISPLAY_MODES, 'auto'),
    desktopColumns: enumOption(settings.desktopColumns, CATEGORY_COLUMNS, 'auto'),
    autoPlay: boolFlag(settings.autoPlay, true),
    autoPlaySeconds: clampedInt(settings.autoPlaySeconds, 1, 12, 2),
    theme: readThemeOverrides(settings),
  };
}
