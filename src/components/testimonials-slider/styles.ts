import { css } from 'lit';

export const styles = css`
  :host {
    display: block;
    font-family: inherit;
    color: inherit;

    --_space-1: 4px;
    --_space-2: 8px;
    --_space-3: 12px;
    --_space-4: 16px;
    --_space-5: 20px;
    --_space-6: 24px;
    --_space-8: 32px;

    --_ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  }

  :host([hidden]) {
    display: none;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  .reviews-shell {
    --_section-bg: var(--_user-section-bg, color-mix(in oklch, var(--color-primary, oklch(0.42 0.08 192)) 6%, var(--bg-primary, oklch(1 0 0))));
    --_ink: var(--_user-text, var(--text-primary, currentColor));
    --_ink-muted: var(
      --text-secondary,
      color-mix(in oklch, var(--_ink) 68%, transparent)
    );
    --_accent: var(--_user-accent, var(--color-primary, oklch(0.42 0.08 192)));
    --_accent-ink: var(--color-primary-reverse, var(--bg-primary, oklch(0.985 0.005 192)));
    --_surface: var(--_user-surface-bg, var(--bg-primary, oklch(1 0 0)));
    --_border: var(--border-color, color-mix(in oklch, var(--_ink) 12%, transparent));
    --_star: oklch(0.77 0.17 80);
    --_shadow-rest:
      0 2px 6px color-mix(in oklch, var(--_ink) 5%, transparent),
      0 14px 32px -14px color-mix(in oklch, var(--_ink) 12%, transparent);
    --_shadow-hover:
      0 6px 14px -4px color-mix(in oklch, var(--_ink) 8%, transparent),
      0 22px 42px -14px color-mix(in oklch, var(--_ink) 18%, transparent);

    position: relative;
    container-type: inline-size;
    inline-size: 100%;
    background-color: var(--_section-bg);
    color: var(--_ink);
    overflow: hidden;
  }

  .reviews-bg-layer {
    position: absolute;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    overflow: hidden;
  }

  .reviews-bg-image {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
    object-position: center;
  }

  .reviews-bg-scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      oklch(0.14 0.02 250 / 0.56) 0%,
      oklch(0.14 0.02 250 / 0.42) 50%,
      oklch(0.14 0.02 250 / 0.64) 100%
    );
  }

  .reviews-shell[data-overlay='light'] .reviews-bg-scrim {
    background: linear-gradient(
      180deg,
      oklch(0.14 0.02 250 / 0.34) 0%,
      oklch(0.14 0.02 250 / 0.22) 50%,
      oklch(0.14 0.02 250 / 0.44) 100%
    );
  }

  .reviews-shell[data-overlay='strong'] .reviews-bg-scrim {
    background: linear-gradient(
      180deg,
      oklch(0.14 0.02 250 / 0.76) 0%,
      oklch(0.14 0.02 250 / 0.62) 50%,
      oklch(0.14 0.02 250 / 0.84) 100%
    );
  }

  .reviews-inner {
    position: relative;
    z-index: 1;
    inline-size: 100%;
    max-inline-size: 1280px;
    margin-inline: auto;
    padding-block: var(--_space-6);
    padding-inline: var(--_space-4);
  }

  .reviews-header {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: var(--_space-4);
    margin-block-end: var(--_space-4);
  }

  .header-copy {
    display: flex;
    flex-direction: column;
    gap: var(--_space-1);
    min-inline-size: 0;
  }

  .reviews-heading-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--_space-3);
  }

  .reviews-heading {
    margin: 0;
    color: var(--_ink);
    font-family: inherit;
    font-size: clamp(1.25rem, 1.05rem + 0.8cqi, 1.75rem);
    font-weight: 800;
    line-height: 1.3;
    text-align: start;
    overflow-wrap: anywhere;
  }

  .reviews-summary-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 12px;
    border-radius: 999px;
    background-color: var(--bg-primary, oklch(1 0 0));
    border: 1px solid var(--_border);
    box-shadow: 0 1px 4px color-mix(in oklch, var(--_ink) 7%, transparent);
    color: var(--_ink);
    font-size: 0.8125rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .reviews-summary-pill .icon-star {
    color: var(--_star);
    inline-size: 15px;
    block-size: 15px;
    flex-shrink: 0;
  }

  .reviews-summary-count {
    font-weight: 500;
    color: var(--_ink-muted);
  }

  .reviews-shell[data-has-bg='true'] .reviews-summary-pill {
    background-color: oklch(0.14 0.02 250 / 0.56);
    border-color: oklch(0.99 0.004 250 / 0.28);
    color: oklch(0.99 0.004 250);
    backdrop-filter: blur(8px);
  }

  .reviews-shell[data-has-bg='true'] .reviews-summary-count {
    color: oklch(0.88 0.01 250);
  }

  .reviews-subtitle {
    margin: 0;
    color: var(--_ink-muted);
    font-size: 0.9375rem;
    line-height: 1.5;
    overflow-wrap: anywhere;
  }

  .reviews-shell[data-has-bg='true'] .reviews-heading {
    color: oklch(0.99 0.004 250);
    text-shadow: 0 2px 12px oklch(0.08 0.02 250 / 0.45);
  }

  .reviews-shell[data-has-bg='true'] .reviews-subtitle {
    color: oklch(0.92 0.01 250);
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: var(--_space-2);
    flex-shrink: 0;
  }

  .view-all-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-block-size: 44px;
    padding-inline: var(--_space-3);
    color: var(--_accent);
    font-size: 0.875rem;
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 6px;
    text-decoration-thickness: 2px;
    border-radius: 10px;
    transition: opacity 180ms var(--_ease-out);
  }

  .reviews-shell[data-has-bg='true'] .view-all-link {
    color: oklch(0.99 0.004 250);
  }

  .view-all-link:focus-visible {
    outline: 2px solid var(--_accent);
    outline-offset: 2px;
  }

  .nav-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    inline-size: 44px;
    block-size: 44px;
    padding: 0;
    background-color: var(--bg-primary, oklch(1 0 0));
    color: var(--_ink);
    border: 1px solid var(--_border);
    border-radius: 999px;
    cursor: pointer;
    transition:
      border-color 180ms var(--_ease-out),
      background-color 180ms var(--_ease-out),
      color 180ms var(--_ease-out),
      transform 140ms var(--_ease-out);
  }

  .reviews-shell[data-has-bg='true'] .nav-btn {
    background-color: oklch(0.16 0.02 250 / 0.56);
    border-color: oklch(0.99 0.004 250 / 0.28);
    color: oklch(0.99 0.004 250);
    backdrop-filter: blur(8px);
  }

  .nav-btn:focus-visible {
    outline: 2px solid var(--_accent);
    outline-offset: 2px;
  }

  .nav-btn:active {
    transform: scale(0.95);
  }

  :dir(rtl) .nav-btn .icon-chevron,
  :host([dir='rtl']) .nav-btn .icon-chevron {
    transform: scaleX(-1);
  }

  /* Horizontal snap track */
  .reviews-track {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: calc(86% - var(--_space-2));
    gap: var(--_space-4);
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-padding-inline: 2px;
    padding-block: 10px 14px;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  .reviews-shell[data-style='floating-avatar'] .reviews-track {
    padding-block-start: 42px;
  }

  .reviews-track::-webkit-scrollbar {
    display: none;
  }

  .review-slide {
    scroll-snap-align: start;
    min-inline-size: 0;
  }

  .review-card {
    position: relative;
    display: flex;
    flex-direction: column;
    block-size: 100%;
    padding: var(--_space-5);
    background-color: var(--_surface);
    border: 1px solid var(--_border);
    border-radius: 18px;
    box-shadow: var(--_shadow-rest);
    color: var(--_ink);
    transition:
      border-color 200ms var(--_ease-out),
      box-shadow 240ms var(--_ease-out),
      transform 220ms var(--_ease-out);
  }

  .review-quote-mark {
    color: color-mix(in oklch, var(--_ink) 12%, transparent);
    pointer-events: none;
    flex-shrink: 0;
  }

  .review-avatar {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    inline-size: 52px;
    block-size: 52px;
    border-radius: 999px;
    overflow: hidden;
    flex-shrink: 0;
    background: linear-gradient(
      135deg,
      var(--_accent),
      color-mix(in oklch, var(--_accent) 65%, oklch(0.16 0.04 250))
    );
    color: var(--_accent-ink);
    font-size: 1rem;
    font-weight: 800;
    letter-spacing: 0.02em;
  }

  .review-avatar img {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
  }

  .review-author-block {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-inline-size: 0;
  }

  .review-author-row {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
  }

  .review-author {
    font-size: 0.9375rem;
    font-weight: 800;
    line-height: 1.35;
    color: inherit;
    overflow-wrap: anywhere;
  }

  .review-verified {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    padding: 2px 7px;
    border-radius: 999px;
    background-color: color-mix(in oklch, oklch(0.54 0.15 155) 14%, transparent);
    color: oklch(0.42 0.14 155);
    font-size: 0.7rem;
    font-weight: 700;
    line-height: 1.3;
  }

  .review-role {
    font-size: 0.78125rem;
    color: var(--_ink-muted);
    line-height: 1.35;
  }

  .review-stars {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    color: var(--_star);
  }

  .review-stars svg {
    inline-size: 17px;
    block-size: 17px;
  }

  .icon-star-empty {
    color: color-mix(in oklch, var(--_ink) 24%, transparent);
  }

  .review-card[data-has-comment='false'] .review-stars {
    gap: 8px;
    justify-content: center;
    padding-block: 6px;
  }

  .review-card[data-has-comment='false'] .review-stars svg {
    inline-size: 28px;
    block-size: 28px;
    filter: drop-shadow(0 2px 6px color-mix(in oklch, var(--_star) 36%, transparent));
  }

  .review-comment {
    margin: 0;
    color: var(--_ink-muted);
    font-size: 0.875rem;
    line-height: 1.65;
    overflow-wrap: anywhere;
  }

  /* Style 0: Stars-Focus — compact modern trust card for star-first teacher reviews */
  .reviews-shell[data-style='stars-focus'] .review-card {
    border-radius: 16px;
    padding: 16px;
    gap: 12px;
    border: 1px solid var(--_border);
  }

  .reviews-shell[data-style='stars-focus'] .review-star-head .review-identity {
    display: flex;
    align-items: center;
    gap: 10px;
    min-inline-size: 0;
  }

  .reviews-shell[data-style='stars-focus'] .review-avatar {
    inline-size: 42px;
    block-size: 42px;
    font-size: 0.875rem;
  }

  .reviews-shell[data-style='stars-focus'] .review-comment {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-align: start;
    font-size: 0.8125rem;
    line-height: 1.5;
    color: var(--_ink-muted);
  }

  .reviews-shell[data-style='stars-focus'] .review-star-bar {
    margin-block-start: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 10px 12px;
    border-radius: 12px;
    background-color: color-mix(in oklch, var(--_accent) 4%, var(--_surface));
    border: 1px solid color-mix(in oklch, var(--_ink) 7%, transparent);
  }

  .reviews-shell[data-style='stars-focus'] .review-stars {
    gap: 4px;
    padding-block: 0;
    justify-content: flex-start;
  }

  .reviews-shell[data-style='stars-focus'] .review-stars svg {
    inline-size: 21px;
    block-size: 21px;
    filter: drop-shadow(0 1px 4px color-mix(in oklch, var(--_star) 30%, transparent));
  }

  .reviews-shell[data-style='stars-focus'] .review-star-tag {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 0.78125rem;
    color: var(--_ink-muted);
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }

  .reviews-shell[data-style='stars-focus'] .review-star-tag strong {
    color: var(--_ink);
    font-weight: 800;
  }

  /* Style 1: Floating Avatar (elevated evolution of reference) */
  .reviews-shell[data-style='floating-avatar'] .review-card {
    align-items: center;
    text-align: center;
    padding-block: 0 var(--_space-5);
    padding-inline: var(--_space-5);
    gap: var(--_space-3);
  }

  .reviews-shell[data-style='floating-avatar'] .review-quote-mark {
    position: absolute;
    inset-block-start: var(--_space-4);
    inset-inline-start: var(--_space-4);
  }

  .reviews-shell[data-style='floating-avatar'] .review-avatar {
    inline-size: 64px;
    block-size: 64px;
    margin-block-start: -32px;
    border: 4px solid var(--_surface);
    box-shadow: 0 6px 18px -6px color-mix(in oklch, var(--_ink) 22%, transparent);
    font-size: 1.125rem;
  }

  .reviews-shell[data-style='floating-avatar'] .review-author-block {
    align-items: center;
  }

  .reviews-shell[data-style='floating-avatar'] .review-author-row {
    justify-content: center;
  }

  .reviews-shell[data-style='floating-avatar'] .review-comment {
    max-inline-size: 40ch;
  }

  /* Style 2: Editorial — structured top meta + accent border */
  .reviews-shell[data-style='editorial'] .review-card {
    border-inline-start: 4px solid var(--_accent);
    gap: var(--_space-3);
  }

  .reviews-shell[data-style='editorial'] .review-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--_space-3);
  }

  .reviews-shell[data-style='editorial'] .review-identity {
    display: flex;
    align-items: center;
    gap: var(--_space-3);
    min-inline-size: 0;
  }

  .reviews-shell[data-style='editorial'] .review-avatar {
    inline-size: 44px;
    block-size: 44px;
    font-size: 0.875rem;
  }

  .reviews-shell[data-style='editorial'] .review-quote-mark {
    position: absolute;
    inset-block-end: var(--_space-4);
    inset-inline-end: var(--_space-4);
    opacity: 0.65;
  }

  /* Style 3: Spotlight — deep brand stage card */
  .reviews-shell[data-style='spotlight'] .review-card {
    background: linear-gradient(
      145deg,
      var(--_accent) 0%,
      color-mix(in oklch, var(--_accent) 56%, oklch(0.12 0.02 250)) 100%
    );
    border-color: oklch(1 0 0 / 0.16);
    color: oklch(0.99 0.004 250);
    gap: var(--_space-3);
  }

  .reviews-shell[data-style='spotlight'] .review-quote-mark {
    color: oklch(1 0 0 / 0.18);
  }

  .reviews-shell[data-style='spotlight'] .review-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--_space-3);
    margin-block-start: auto;
    padding-block-start: var(--_space-3);
    border-block-start: 1px solid oklch(1 0 0 / 0.14);
  }

  .reviews-shell[data-style='spotlight'] .review-identity {
    display: flex;
    align-items: center;
    gap: var(--_space-3);
    min-inline-size: 0;
  }

  .reviews-shell[data-style='spotlight'] .review-avatar {
    inline-size: 44px;
    block-size: 44px;
    background: oklch(1 0 0 / 0.16);
    border: 1px solid oklch(1 0 0 / 0.28);
    color: oklch(0.99 0.004 250);
    font-size: 0.875rem;
  }

  .reviews-shell[data-style='spotlight'] .review-role {
    color: oklch(0.9 0.01 250);
  }

  .reviews-shell[data-style='spotlight'] .review-comment {
    color: oklch(0.94 0.01 250);
    font-size: 0.9375rem;
  }

  .reviews-shell[data-style='spotlight'] .review-verified {
    background-color: oklch(0.99 0.004 250 / 0.16);
    color: oklch(0.99 0.004 250);
  }

  .reviews-shell[data-style='spotlight'] .icon-star-empty {
    color: oklch(1 0 0 / 0.28);
  }

  /* Style 4: Minimal — clean flat tinted card */
  .reviews-shell[data-style='minimal'] .review-card {
    background-color: color-mix(in oklch, var(--_accent) 6%, var(--_surface));
    border-color: color-mix(in oklch, var(--_accent) 14%, var(--_border));
    border-radius: 20px;
    box-shadow: none;
    gap: var(--_space-4);
  }

  .reviews-shell[data-style='minimal'] .review-comment {
    color: var(--_ink);
    font-size: 0.9375rem;
    font-weight: 500;
  }

  .reviews-shell[data-style='minimal'] .review-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--_space-2);
    margin-block-start: auto;
  }

  .reviews-shell[data-style='minimal'] .review-identity {
    display: flex;
    align-items: center;
    gap: var(--_space-2);
    min-inline-size: 0;
  }

  .reviews-shell[data-style='minimal'] .review-avatar {
    inline-size: 36px;
    block-size: 36px;
    font-size: 0.78125rem;
  }

  /* Bottom live scroll progress indicator */
  .reviews-progress-wrap {
    display: flex;
    justify-content: center;
    margin-block-start: var(--_space-3);
  }

  .reviews-progress-track {
    position: relative;
    inline-size: 168px;
    block-size: 4px;
    border-radius: 999px;
    background-color: color-mix(in oklch, var(--_ink) 16%, transparent);
    overflow: hidden;
  }

  .reviews-progress-thumb {
    position: absolute;
    inset-block: 0;
    inset-inline-start: 0;
    border-radius: 999px;
    background-color: var(--_accent);
    transition: inset-inline-start 140ms var(--_ease-out);
  }

  .reviews-shell[data-has-bg='true'] .reviews-progress-track {
    background-color: oklch(0.99 0.004 250 / 0.28);
  }

  .reviews-shell[data-has-bg='true'] .reviews-progress-thumb {
    background-color: oklch(0.99 0.004 250);
  }

  @media (hover: hover) and (pointer: fine) {
    .view-all-link:hover {
      opacity: 0.78;
    }

    .nav-btn:hover {
      border-color: var(--_accent);
      background-color: var(--_accent);
      color: var(--_accent-ink);
    }

    .review-card:hover {
      box-shadow: var(--_shadow-hover);
      transform: translateY(-3px);
    }

    .reviews-shell[data-style='minimal'] .review-card:hover {
      box-shadow: none;
      border-color: color-mix(in oklch, var(--_accent) 32%, var(--_border));
    }
  }

  @container (min-width: 600px) {
    .reviews-inner {
      padding-block: var(--_space-8);
      padding-inline: var(--_space-6);
    }

    .reviews-track {
      grid-auto-columns: calc((100% - var(--_space-4)) / 2);
    }

    .reviews-shell[data-style='stars-focus'] .review-stars {
      gap: 5px;
    }

    .reviews-shell[data-style='stars-focus'] .review-stars svg {
      inline-size: 24px;
      block-size: 24px;
    }
  }

  @container (min-width: 960px) {
    .reviews-track {
      grid-auto-columns: calc((100% - (var(--_space-5) * 2)) / 3);
      gap: var(--_space-5);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .review-card,
    .nav-btn,
    .reviews-progress-thumb {
      transition: none;
    }

    .review-card:hover {
      transform: none;
    }
  }
`;
