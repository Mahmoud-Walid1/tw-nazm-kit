import { record, safeColor } from './merchant-fields';

export interface ThemeOverrides {
  sectionBg?: string;
  surfaceBg?: string;
  textColor?: string;
  accentColor?: string;
}

export function readThemeOverrides(settings: Record<string, unknown>): ThemeOverrides {
  const safeSettings = record(settings);
  const surfaceSource = safeSettings.surfaceBg ?? safeSettings.cardBg;

  return {
    sectionBg: safeColor(safeSettings.sectionBg),
    surfaceBg: safeColor(surfaceSource),
    textColor: safeColor(safeSettings.textColor),
    accentColor: safeColor(safeSettings.accentColor),
  };
}

export function themeStyleAttr(overrides: ThemeOverrides): string {
  const declarations: string[] = [];

  if (overrides.sectionBg) declarations.push(`--_user-section-bg:${overrides.sectionBg}`);
  if (overrides.surfaceBg) declarations.push(`--_user-surface-bg:${overrides.surfaceBg}`);
  if (overrides.textColor) declarations.push(`--_user-text:${overrides.textColor}`);
  if (overrides.accentColor) declarations.push(`--_user-accent:${overrides.accentColor}`);

  return declarations.join(';');
}
