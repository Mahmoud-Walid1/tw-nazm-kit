import { css } from 'lit';

export const styles = css`
  :host {
    display: block;
    font-family: inherit;
    color: inherit;

    /* 4px modular spacing scale */
    --_ob-space-1: 4px;
    --_ob-space-2: 8px;
    --_ob-space-3: 12px;
    --_ob-space-4: 16px;
    --_ob-space-5: 20px;
    --_ob-space-6: 24px;
    --_ob-space-8: 32px;
    --_ob-space-10: 40px;
    --_ob-space-12: 48px;

    --_ob-radius-sm: 10px;
    --_ob-radius-lg: 20px;
    --_ob-ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  }

  :host([hidden]) {
    display: none;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  .banner-shell {
    /* Scoped semantic tokens honoring merchant overrides and Salla store variables */
    --_ob-section-bg: var(--_user-section-bg, transparent);
    --_ob-ink: var(--_user-text, var(--text-primary, currentColor));
    --_ob-ink-muted: var(
      --text-secondary,
      color-mix(in oklch, var(--_ob-ink) 70%, transparent)
    );
    --_ob-brand: var(--_user-accent, var(--color-primary, oklch(0.4 0.09 192)));
    --_ob-brand-ink: var(
      --color-primary-reverse,
      var(--bg-primary, oklch(0.985 0.005 192))
    );
    --_ob-surface: var(
      --_user-surface-bg,
      var(--bg-secondary, color-mix(in oklch, var(--_ob-ink) 4%, transparent))
    );
    --_ob-surface-editorial: color-mix(in oklch, var(--_ob-brand) 6%, var(--_ob-surface));
    --_ob-media-bg: color-mix(in oklch, var(--_ob-ink) 6%, var(--_ob-surface));
    --_ob-border: var(
      --border-color,
      color-mix(in oklch, var(--_ob-ink) 12%, transparent)
    );
    --_ob-shadow:
      0 2px 8px -2px color-mix(in oklch, var(--_ob-ink) 6%, transparent),
      0 14px 36px -16px color-mix(in oklch, var(--_ob-ink) 12%, transparent);

    container-type: inline-size;
    inline-size: 100%;
    background-color: var(--_ob-section-bg);
    color: var(--_ob-ink);
  }

  .banner-inner {
    inline-size: 100%;
    max-inline-size: 1280px;
    margin-inline: auto;
    padding-block: var(--_ob-space-5);
    padding-inline: var(--_ob-space-4);
  }

  .banner-card {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    background-color: var(--_ob-surface);
    border: 1px solid var(--_ob-border);
    border-radius: var(--_ob-radius-lg);
    box-shadow: var(--_ob-shadow);
    overflow: hidden;
  }

  .banner-card[data-variant='editorial']:not([data-style='spotlight']):not([data-has-bg='true']) {
    background-color: var(--_ob-surface-editorial);
    border-inline-start: var(--_ob-space-1) solid var(--_ob-brand);
  }

  .banner-bg-layer {
    position: absolute;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    overflow: hidden;
  }

  .banner-bg-image {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
    object-position: center;
  }

  .banner-bg-scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to inline-end,
      oklch(0.12 0.02 250 / 0.78) 0%,
      oklch(0.12 0.02 250 / 0.56) 55%,
      oklch(0.12 0.02 250 / 0.34) 100%
    );
  }

  .banner-card[data-overlay='light'] .banner-bg-scrim {
    background: linear-gradient(
      to inline-end,
      oklch(0.12 0.02 250 / 0.58) 0%,
      oklch(0.12 0.02 250 / 0.36) 55%,
      oklch(0.12 0.02 250 / 0.18) 100%
    );
  }

  .banner-card[data-overlay='strong'] .banner-bg-scrim {
    background: linear-gradient(
      to inline-end,
      oklch(0.12 0.02 250 / 0.9) 0%,
      oklch(0.12 0.02 250 / 0.74) 55%,
      oklch(0.12 0.02 250 / 0.54) 100%
    );
  }

  .banner-card[data-has-bg='true'] .banner-rule {
    background-color: oklch(0.99 0.004 250 / 0.8);
  }

  .banner-card[data-has-bg='true'] .banner-heading {
    color: oklch(0.99 0.004 250);
    text-shadow: 0 2px 12px oklch(0.08 0.02 250 / 0.45);
  }

  .banner-card[data-has-bg='true'] .banner-description {
    color: oklch(0.92 0.01 250);
  }

  .banner-card[data-has-bg='true'] .banner-action {
    background-color: oklch(0.99 0.004 250);
    color: var(--_ob-brand);
    border-color: transparent;
    font-weight: 800;
    box-shadow: 0 8px 24px -8px oklch(0.08 0.02 250 / 0.45);
  }

  .banner-content {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: var(--_ob-space-3);
    min-inline-size: 0;
    padding-block: var(--_ob-space-5);
    padding-inline: var(--_ob-space-4);
  }

  .banner-copy {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--_ob-space-3);
    min-inline-size: 0;
  }

  .banner-rule {
    display: block;
    inline-size: var(--_ob-space-8);
    block-size: var(--_ob-space-1);
    border-radius: var(--_ob-space-1);
    background-color: var(--_ob-brand);
    flex-shrink: 0;
  }

  .banner-heading {
    margin: 0;
    color: var(--_ob-ink);
    font-family: inherit;
    font-size: clamp(1.375rem, 1.15rem + 1.25cqi, 2.25rem);
    font-weight: 800;
    line-height: 1.28;
    text-align: start;
    overflow-wrap: anywhere;
  }

  .banner-description {
    margin: 0;
    max-inline-size: 56ch;
    color: var(--_ob-ink-muted);
    font-family: inherit;
    font-size: clamp(0.9375rem, 0.875rem + 0.25cqi, 1.0625rem);
    font-weight: 400;
    line-height: 1.65;
    text-align: start;
    overflow-wrap: anywhere;
  }

  .banner-action-wrap {
    margin-block-start: var(--_ob-space-2);
    min-inline-size: 0;
  }

  .banner-action {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--_ob-space-2);
    inline-size: 100%;
    max-inline-size: 100%;
    min-block-size: var(--_ob-space-12);
    padding-block: var(--_ob-space-3);
    padding-inline: var(--_ob-space-6);
    background-color: var(--_ob-brand);
    color: var(--_ob-brand-ink);
    border: 1px solid color-mix(in oklch, var(--_ob-brand) 86%, var(--_ob-ink));
    border-radius: var(--_ob-radius-sm);
    font-family: inherit;
    font-size: 0.9375rem;
    font-weight: 700;
    line-height: 1.4;
    text-align: center;
    text-decoration: none;
    transition:
      background-color 180ms var(--_ob-ease-out),
      border-color 180ms var(--_ob-ease-out),
      box-shadow 180ms var(--_ob-ease-out),
      transform 140ms var(--_ob-ease-out);
  }

  .banner-action:focus-visible {
    outline: 2px solid var(--_ob-brand);
    outline-offset: 3px;
  }

  .banner-action:active {
    transform: scale(0.985);
  }

  .banner-action-label {
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }

  .action-icon {
    flex-shrink: 0;
    inline-size: var(--_ob-space-4);
    block-size: var(--_ob-space-4);
    transition: translate 180ms var(--_ob-ease-out);
  }

  :dir(rtl) .action-icon,
  :host([dir='rtl']) .action-icon {
    transform: scaleX(-1);
  }

  .banner-media {
    position: relative;
    z-index: 1;
    order: -1;
    inline-size: 100%;
    aspect-ratio: 16 / 10;
    max-block-size: 260px;
    background-color: var(--_ob-media-bg);
    overflow: hidden;
  }

  .banner-image {
    position: absolute;
    inset: 0;
    display: block;
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
    transition: transform 420ms var(--_ob-ease-out);
  }

  /* Style: Spotlight — bold architectural brand stage with floating media & inverted CTA */
  .banner-card[data-style='spotlight'] {
    background: linear-gradient(
      135deg,
      var(--_ob-brand) 0%,
      color-mix(in oklch, var(--_ob-brand) 58%, oklch(0.11 0.02 250)) 100%
    );
    border-color: oklch(1 0 0 / 0.14);
    box-shadow:
      0 8px 20px -6px oklch(0.1 0.02 250 / 0.18),
      0 28px 56px -18px color-mix(in oklch, var(--_ob-brand) 42%, oklch(0.1 0.02 250 / 0.25));
  }

  .banner-card[data-style='spotlight']::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 0;
    background-image:
      linear-gradient(to right, oklch(1 0 0 / 0.05) 1px, transparent 1px),
      linear-gradient(to bottom, oklch(1 0 0 / 0.05) 1px, transparent 1px);
    background-size: 36px 36px;
    pointer-events: none;
  }

  .banner-card[data-style='spotlight'][data-has-bg='true']::before {
    display: none;
  }

  .banner-card[data-style='spotlight'][data-variant='media'] {
    padding: var(--_ob-space-4);
    gap: var(--_ob-space-4);
  }

  .banner-card[data-style='spotlight'] .banner-rule {
    inline-size: var(--_ob-space-12);
    background-color: oklch(0.99 0.004 250 / 0.78);
  }

  .banner-card[data-style='spotlight'] .banner-heading {
    color: oklch(0.99 0.004 250);
  }

  .banner-card[data-style='spotlight'] .banner-description {
    color: oklch(0.91 0.01 250);
  }

  .banner-card[data-style='spotlight'] .banner-action {
    background-color: oklch(0.99 0.004 250);
    color: var(--_ob-brand);
    border-color: transparent;
    font-weight: 800;
    box-shadow: 0 8px 24px -8px oklch(0.08 0.02 250 / 0.45);
  }

  .banner-card[data-style='spotlight'] .banner-media {
    z-index: 1;
    border-radius: calc(var(--_ob-radius-lg) - var(--_ob-space-2));
    border: 1px solid oklch(1 0 0 / 0.22);
    box-shadow: 0 18px 40px -12px oklch(0.06 0.02 250 / 0.55);
  }

  /* Style: Overlay — full-bleed background media with directional scrim */
  .banner-card[data-style='overlay'][data-variant='media'] {
    min-block-size: 320px;
    border-color: transparent;
  }

  .banner-card[data-style='overlay'][data-variant='media'] .banner-media {
    position: absolute;
    inset: 0;
    order: 0;
    aspect-ratio: auto;
    max-block-size: none;
    block-size: 100%;
    z-index: 0;
  }

  .banner-card[data-style='overlay'][data-variant='media'] .banner-media::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to inline-end,
      oklch(0.14 0.02 250 / 0.9) 0%,
      oklch(0.14 0.02 250 / 0.72) 52%,
      oklch(0.14 0.02 250 / 0.28) 100%
    );
  }

  .banner-card[data-style='overlay'][data-variant='media'] .banner-content {
    padding-block: var(--_ob-space-8);
    padding-inline: var(--_ob-space-6);
    max-inline-size: 620px;
  }

  .banner-card[data-style='overlay'][data-variant='media'] .banner-heading {
    color: oklch(0.99 0.004 250);
  }

  .banner-card[data-style='overlay'][data-variant='media'] .banner-description {
    color: oklch(0.91 0.01 250);
  }

  .banner-card[data-style='overlay'][data-variant='media'] .banner-rule {
    background-color: oklch(0.99 0.004 250);
  }

  /* Style: Minimal — compact editorial strip */
  .banner-card[data-style='minimal'] {
    border-radius: 14px;
    box-shadow: none;
    background-color: var(--_ob-surface-editorial);
  }

  .banner-card[data-style='minimal'] .banner-media {
    max-block-size: 180px;
  }

  .banner-card[data-style='minimal'] .banner-heading {
    font-size: clamp(1.125rem, 1rem + 0.75cqi, 1.5rem);
  }

  @media (hover: hover) and (pointer: fine) {
    .banner-action:hover {
      background-color: color-mix(in oklch, var(--_ob-brand) 88%, var(--_ob-ink));
      border-color: color-mix(in oklch, var(--_ob-brand) 76%, var(--_ob-ink));
      box-shadow: 0 8px 20px -8px color-mix(in oklch, var(--_ob-brand) 55%, transparent);
    }

    .banner-card[data-style='spotlight'] .banner-action:hover,
    .banner-card[data-has-bg='true'] .banner-action:hover {
      background-color: oklch(0.96 0.005 250);
      border-color: transparent;
      box-shadow: 0 12px 28px -8px oklch(0.06 0.02 250 / 0.55);
    }

    .banner-action:hover .action-icon {
      translate: var(--_ob-space-1) 0;
    }

    :dir(rtl) .banner-action:hover .action-icon,
    :host([dir='rtl']) .banner-action:hover .action-icon {
      translate: calc(var(--_ob-space-1) * -1) 0;
    }

    .banner-card:hover .banner-image {
      transform: scale(1.03);
    }
  }

  @container (min-width: 480px) {
    .banner-content {
      gap: var(--_ob-space-4);
      padding-block: var(--_ob-space-6);
      padding-inline: var(--_ob-space-6);
    }

    .banner-action {
      inline-size: auto;
      min-inline-size: 156px;
    }
  }

  @container (min-width: 720px) {
    .banner-inner {
      padding-block: var(--_ob-space-8);
      padding-inline: var(--_ob-space-6);
    }

    .banner-card[data-style='split'][data-variant='media'],
    .banner-card[data-style='spotlight'][data-variant='media'] {
      grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.15fr);
      align-items: stretch;
    }

    .banner-card[data-style='split'][data-variant='media'][data-media-pos='start'],
    .banner-card[data-style='spotlight'][data-variant='media'][data-media-pos='start'] {
      grid-template-columns: minmax(0, 1.15fr) minmax(0, 1.05fr);
    }

    .banner-card[data-style='split'] .banner-media,
    .banner-card[data-style='spotlight'] .banner-media {
      order: 0;
      aspect-ratio: auto;
      block-size: 100%;
      min-block-size: 320px;
      max-block-size: none;
    }

    .banner-card[data-style='split'][data-media-pos='start'] .banner-media,
    .banner-card[data-style='spotlight'][data-media-pos='start'] .banner-media {
      order: -1;
    }

    .banner-card[data-style='split'] .banner-media {
      border-inline-start: 1px solid var(--_ob-border);
    }

    .banner-card[data-style='split'][data-media-pos='start'] .banner-media {
      border-inline-start: none;
      border-inline-end: 1px solid var(--_ob-border);
    }

    .banner-card[data-style='split'][data-has-bg='true'] .banner-media {
      border-inline-start-color: oklch(1 0 0 / 0.16);
    }

    .banner-card[data-style='split'][data-has-bg='true'][data-media-pos='start'] .banner-media {
      border-inline-end-color: oklch(1 0 0 / 0.16);
    }

  .banner-card[data-style='spotlight'][data-variant='media'] {
      padding: var(--_ob-space-5);
      gap: var(--_ob-space-5);
    }

    .banner-card[data-style='split'] .banner-content,
    .banner-card[data-style='spotlight'] .banner-content {
      padding: var(--_ob-space-8);
    }

    .banner-card[data-style='minimal'][data-variant='media'] {
      grid-template-columns: 200px minmax(0, 1fr);
      align-items: center;
    }

    .banner-card[data-style='minimal'] .banner-media {
      order: -1;
      aspect-ratio: 4 / 3;
      max-block-size: none;
      block-size: 100%;
      border-inline-end: 1px solid var(--_ob-border);
    }

    .banner-card[data-style='minimal'][data-has-action='true'] .banner-content,
    .banner-card[data-variant='editorial'][data-has-action='true']:not([data-style='overlay'])
      .banner-content {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      column-gap: var(--_ob-space-8);
    }

    .banner-card[data-style='minimal'][data-has-action='true'] .banner-action-wrap,
    .banner-card[data-variant='editorial'][data-has-action='true']:not([data-style='overlay'])
      .banner-action-wrap {
      margin-block-start: 0;
      max-inline-size: 280px;
    }

    .banner-card[data-style='overlay'][data-variant='media'] {
      min-block-size: 380px;
      align-items: center;
    }

    .banner-card[data-style='overlay'][data-variant='media'] .banner-content {
      padding: var(--_ob-space-10);
    }
  }

  @container (min-width: 1040px) {
    .banner-inner {
      padding-block: var(--_ob-space-10);
      padding-inline: var(--_ob-space-8);
    }

    .banner-card[data-style='split'] .banner-media,
    .banner-card[data-style='spotlight'] .banner-media {
      min-block-size: 360px;
    }

    .banner-card[data-style='split'][data-variant='media'] .banner-content,
    .banner-card[data-style='spotlight'][data-variant='media'] .banner-content {
      padding: var(--_ob-space-12);
    }
  }

  .banner-card[data-slide-index] .banner-copy,
  .banner-card[data-slide-index] .banner-media {
    animation: ob-slide-fade 260ms var(--_ob-ease-out);
  }

  @keyframes ob-slide-fade {
    from {
      opacity: 0.4;
      transform: translateY(4px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .banner-controls {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    justify-content: center;
    gap: var(--_ob-space-2);
    margin-block-start: var(--_ob-space-4);
  }

  .banner-ctrl-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    inline-size: 40px;
    block-size: 40px;
    padding: 0;
    background-color: var(--bg-primary, oklch(1 0 0));
    color: var(--_ob-ink);
    border: 1px solid var(--_ob-border);
    border-radius: 999px;
    cursor: pointer;
    transition:
      border-color 180ms var(--_ob-ease-out),
      background-color 180ms var(--_ob-ease-out),
      color 180ms var(--_ob-ease-out),
      transform 140ms var(--_ob-ease-out);
  }

  .banner-ctrl-btn:focus-visible,
  .banner-dot-btn:focus-visible {
    outline: 2px solid var(--_ob-brand);
    outline-offset: 2px;
  }

  .banner-ctrl-btn:active {
    transform: scale(0.94);
  }

  :dir(rtl) .banner-ctrl-btn .icon-chevron,
  :host([dir='rtl']) .banner-ctrl-btn .icon-chevron {
    transform: scaleX(-1);
  }

  .banner-dots {
    display: flex;
    align-items: center;
    gap: var(--_ob-space-1);
  }

  .banner-dot-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-inline-size: 24px;
    min-block-size: 40px;
    padding: 0;
    background: transparent;
    border: 0;
    cursor: pointer;
  }

  .banner-dot {
    display: block;
    inline-size: 8px;
    block-size: 8px;
    border-radius: 999px;
    background-color: color-mix(in oklch, var(--_ob-ink) 24%, transparent);
    transition:
      inline-size 220ms var(--_ob-ease-out),
      background-color 220ms var(--_ob-ease-out);
  }

  .banner-dot-btn[aria-current='true'] .banner-dot {
    inline-size: 24px;
    background-color: var(--_ob-brand);
  }

  @media (hover: hover) and (pointer: fine) {
    .banner-ctrl-btn:hover {
      border-color: var(--_ob-brand);
      background-color: var(--_ob-brand);
      color: var(--_ob-brand-ink);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .banner-action,
    .action-icon,
    .banner-image,
    .banner-ctrl-btn,
    .banner-dot {
      transition: none;
    }

    .banner-card[data-slide-index] .banner-copy,
    .banner-card[data-slide-index] .banner-media {
      animation: none;
    }

    .banner-action:active,
    .banner-ctrl-btn:active {
      transform: none;
    }

    @media (hover: hover) and (pointer: fine) {
      .banner-action:hover .action-icon {
        translate: none;
      }

      .banner-card:hover .banner-image {
        transform: none;
      }
    }
  }
`;
