import { describe, expect, it } from 'vitest';
import { readThemeOverrides, themeStyleAttr } from '../src/lib/theme-vars';

describe('theme-vars', () => {
  it('returns empty style attribute when all colors are unset or invalid', () => {
    const overrides = readThemeOverrides({
      sectionBg: '',
      cardBg: 'invalid-color',
      textColor: null,
      accentColor: undefined,
    });
    expect(themeStyleAttr(overrides)).toBe('');
  });

  it('serializes validated hex overrides into scoped CSS custom properties', () => {
    const overrides = readThemeOverrides({
      sectionBg: '#f8fafc',
      surfaceBg: '#ffffff',
      textColor: '#0f172a',
      accentColor: '#004e66',
    });
    expect(themeStyleAttr(overrides)).toBe(
      '--_user-section-bg:#f8fafc;--_user-surface-bg:#ffffff;--_user-text:#0f172a;--_user-accent:#004e66',
    );
  });
});
