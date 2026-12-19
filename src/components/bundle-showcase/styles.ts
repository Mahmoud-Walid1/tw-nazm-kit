import { css } from 'lit';

export const styles = css`
  :host {
    display: block;
    width: 100%;
    max-width: 100%;
    font-family: var(--font-main, 'Cairo', 'Tajawal', 'Segoe UI', system-ui, -apple-system, sans-serif);
    container-type: inline-size;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  .bundle-shell {
    --_section-bg: var(--_user-section-bg, var(--bg-primary, #ffffff));
    --_surface: var(--_user-surface-bg, var(--bg-secondary, #f8fafc));
    --_ink: var(--_user-text, var(--text-primary, #0f172a));
    --_muted: var(--text-secondary, #475569);
    --_accent: var(--_user-accent, var(--color-primary, #004e66));
    --_accent-fg: var(--color-primary-reverse, #ffffff);
    --_border: var(--border-color, rgba(15, 23, 42, 0.12));
    --_ease-out: cubic-bezier(0.16, 1, 0.3, 1);

    position: relative;
    width: 100%;
    max-width: 100%;
    overflow: hidden;
    background-color: var(--_section-bg);
    color: var(--_ink);
    padding-block: 24px;
    padding-inline: 16px;
    transition: background-color 220ms var(--_ease-out), color 220ms var(--_ease-out);
  }

  .bundle-shell[data-preset='warm-paper'] {
    --_section-bg: var(--_user-section-bg, #f6efe2);
    --_surface: var(--_user-surface-bg, #fbf7ee);
    --_ink: var(--_user-text, #292218);
    --_muted: #6c6152;
    --_border: rgba(71, 56, 37, 0.14);
  }

  .bundle-shell[data-preset='dark-studio'] {
    --_section-bg: var(--_user-section-bg, #071923);
    --_surface: var(--_user-surface-bg, #0d2634);
    --_ink: var(--_user-text, #f8fafc);
    --_muted: #cbd5e1;
    --_border: rgba(255, 255, 255, 0.14);
  }

  /* Only text directly over the photo needs the overlay palette. */
  .bundle-shell[data-has-bg='true'] :is(
    .active-caption > .file-format, .active-caption > h3, .active-caption > p,
    .active-caption .price-group, .active-caption .standalone-price, .empty-state
  ) {
    --_ink: var(--_user-text, #ffffff);
    --_muted: rgba(255, 255, 255, 0.84);
    color: var(--_ink);
  }

  .backdrop-media,
  .backdrop-overlay {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .backdrop-media {
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: 0;
  }

  .backdrop-overlay {
    z-index: 1;
    background: linear-gradient(180deg, rgba(7, 25, 35, 0.62) 0%, rgba(7, 25, 35, 0.78) 100%);
  }

  .bundle-shell[data-overlay='light'] .backdrop-overlay {
    background: linear-gradient(180deg, rgba(7, 25, 35, 0.42) 0%, rgba(7, 25, 35, 0.58) 100%);
  }

  .bundle-shell[data-overlay='strong'] .backdrop-overlay {
    background: linear-gradient(180deg, rgba(7, 25, 35, 0.78) 0%, rgba(7, 25, 35, 0.90) 100%);
  }

  .bundle-inner {
    position: relative;
    z-index: 2;
    width: 100%;
    max-width: 1200px;
    min-width: 0;
    margin-inline: auto;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .bundle-shell[data-preset='inherit'][data-has-bg='false'] .shelf-wrapper {
    --_panel-edge: color-mix(in srgb, var(--_accent) 12%, var(--_section-bg));
    --_panel-shade: color-mix(in srgb, var(--_ink) 12%, transparent);
    --_panel-tint: color-mix(in srgb, var(--_accent) 5%, var(--_section-bg));
    border: 1px solid var(--_panel-edge);
    border-radius: 20px;
    padding: 12px 16px;
    background: linear-gradient(115deg, var(--_section-bg) 28%, var(--_panel-tint));
    box-shadow: 0 8px 20px -8px var(--_panel-shade), 0 2px 4px var(--_panel-shade);
  }

  @container (max-width: 751px) {
    .bundle-shell[data-preset='inherit'][data-has-bg='false'] .shelf-wrapper {
      padding: 8px;
      border-radius: 16px;
    }
  }

  .folder-thumb:focus-visible,
  .open-cover:focus-visible,
  .file-preview-btn:focus-visible,
  .stage-btn:focus-visible,
  .cta-btn:focus-visible {
    outline: 2px solid var(--_accent);
    outline-offset: 2px;
  }

  /* Shared Controls */
  .stage-controls {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .stage-btn {
    width: 36px;
    height: 36px;
    border-radius: 999px;
    border: 1px solid var(--_border);
    background: var(--_surface);
    color: var(--_ink);
    display: grid;
    place-items: center;
    cursor: pointer;
    transition: transform 150ms var(--_ease-out), border-color 150ms var(--_ease-out);
  }

  .stage-btn:hover {
    border-color: var(--_accent);
  }

  .counter-pill {
    padding: 4px 12px;
    border-radius: 999px;
    border: 1px solid var(--_border);
    background: var(--_surface);
    color: var(--_ink);
    font-size: 0.8125rem;
    font-weight: 800;
  }

  /* Unified Bundle Action Bar & Item Price Bar */
  .bundle-cta-bar {
    width: min(100%, 840px);
    margin-inline: auto;
    background: var(--_surface);
    border: 1px solid var(--_border);
    border-radius: 18px;
    padding: 16px 20px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08);
  }

  .bundle-cta-info {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }

  .bundle-cta-icon {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--_accent) 14%, transparent);
    color: var(--_accent);
    display: grid;
    place-items: center;
    flex-shrink: 0;
  }

  .bundle-shell[data-preset='dark-studio'] .bundle-cta-icon {
    color: #5eead4;
  }

  .bundle-cta-text h4 {
    margin: 0;
    font-size: 1rem;
    font-weight: 800;
    color: var(--_ink);
  }

  .bundle-cta-text p {
    margin: 2px 0 0;
    font-size: 0.8125rem;
    font-weight: 600;
    color: var(--_muted);
  }

  .bundle-cta-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }

  .standalone-price {
    display: inline-flex;
    align-items: baseline;
    gap: 4px;
    color: var(--_muted);
    font-size: .8125rem;
    font-weight: 500;
  }

  .standalone-price strong {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--_ink);
    font-weight: 700;
  }

  .standalone-price svg { width: 1em; height: 1em; }

  .price-group {
    display: inline-flex;
    align-items: baseline;
    gap: 8px;
  }

  .price-now {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 1.25rem;
    font-weight: 800;
    color: var(--_ink);
  }

  .price-old {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-size: 0.875rem;
    font-weight: 700;
    color: var(--_muted);
    text-decoration: line-through;
  }

  .save-pill {
    padding: 3px 8px;
    border-radius: 999px;
    background: #dc2626;
    color: #ffffff;
    font-size: 0.75rem;
    font-weight: 800;
  }

  .cta-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 44px;
    padding: 10px 20px;
    border-radius: 999px;
    border: none;
    background: var(--_accent);
    color: var(--_accent-fg);
    font-family: inherit;
    font-size: 0.9375rem;
    font-weight: 800;
    text-decoration: none;
    cursor: pointer;
    transition: transform 150ms var(--_ease-out), filter 150ms var(--_ease-out);
  }

  .cta-btn:hover {
    transform: translateY(-1px);
    filter: brightness(1.06);
  }

  .cta-btn[data-state='added'] {
    background: #047857;
    color: #ffffff;
  }

  .item-multi-action {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 12px;
    margin-top: 4px;
  }

  .empty-state {
    text-align: center;
    padding: 36px 20px;
    border-radius: 16px;
    border: 1px dashed var(--_border);
    color: var(--_muted);
  }

  /* ==================== MOBILE COMPACT ADAPTATION ==================== */
  @container (max-width: 720px) {
    .bundle-shell {
      padding-block: 20px;
      padding-inline: 10px;
    }

    .bundle-cta-bar {
      flex-direction: column;
      align-items: stretch;
      text-align: center;
    }

    .bundle-cta-info {
      justify-content: center;
    }

    .bundle-cta-actions {
      justify-content: center;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .file-preview-btn,
    .active-cover-wrap,
    .cta-btn {
      animation: none;
      transition: none;
    }
  }
`;
