import { css } from 'lit';
import { productCardStyles } from '../../lib/product-card-styles';

export const styles = [
  css`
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
      --_space-10: 40px;

      --_radius-lg: 16px;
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

    .slider-shell {
      --_section-bg: var(--_user-section-bg, transparent);
      --_ink: var(--_user-text, var(--text-primary, currentColor));
      --_ink-muted: var(
        --text-secondary,
        color-mix(in oklch, var(--_ink) 68%, transparent)
      );
      --_accent: var(--_user-accent, var(--color-primary, oklch(0.42 0.08 192)));
      --_accent-ink: var(
        --color-primary-reverse,
        var(--bg-primary, oklch(0.985 0.005 192))
      );
      --_surface: var(--_user-surface-bg, var(--bg-primary, oklch(1 0 0)));
      --_media-bg: var(
        --bg-secondary,
        color-mix(in oklch, var(--_ink) 5%, transparent)
      );
      --_border: var(
        --border-color,
        color-mix(in oklch, var(--_ink) 12%, transparent)
      );
      --_shadow-rest:
        0 1px 2px color-mix(in oklch, var(--_ink) 5%, transparent),
        0 8px 20px -12px color-mix(in oklch, var(--_ink) 10%, transparent);
      --_shadow-hover:
        0 6px 14px -4px color-mix(in oklch, var(--_ink) 8%, transparent),
        0 20px 36px -14px color-mix(in oklch, var(--_ink) 16%, transparent);

      container-type: inline-size;
      inline-size: 100%;
      background-color: var(--_section-bg);
      color: var(--_ink);
    }

    .slider-inner {
      inline-size: 100%;
      max-inline-size: 1280px;
      margin-inline: auto;
      padding-block: var(--_space-6);
      padding-inline: var(--_space-4);
    }

    .slider-header {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: var(--_space-4);
      margin-block-end: var(--_space-5);
      padding-block-end: var(--_space-3);
      border-block-end: 1px solid var(--_border);
    }

    .header-copy {
      display: flex;
      flex-direction: column;
      gap: var(--_space-1);
      min-inline-size: 0;
    }

    .slider-heading {
      margin: 0;
      color: var(--_ink);
      font-family: inherit;
      font-size: clamp(1.25rem, 1.1rem + 0.75cqi, 1.75rem);
      font-weight: 700;
      line-height: 1.3;
      text-align: start;
      overflow-wrap: anywhere;
    }

    .slider-subtitle {
      margin: 0;
      color: var(--_ink-muted);
      font-size: 0.9375rem;
      line-height: 1.5;
      overflow-wrap: anywhere;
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
      gap: var(--_space-1);
      min-block-size: 48px;
      padding-inline: var(--_space-3);
      color: var(--_accent);
      font-size: 0.875rem;
      font-weight: 700;
      text-decoration: none;
      border-radius: 10px;
      transition: background-color 180ms var(--_ease-out);
    }

    .view-all-link:focus-visible {
      outline: 2px solid var(--_accent);
      outline-offset: 2px;
    }

    .icon-arrow {
      inline-size: 15px;
      block-size: 15px;
    }

    :dir(rtl) .icon-arrow,
    :host([dir='rtl']) .icon-arrow {
      transform: scaleX(-1);
    }

    .nav-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      inline-size: 48px;
      block-size: 48px;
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

    .slider-track {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: clamp(196px, 58%, 228px);
      gap: var(--_space-3);
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scroll-padding-inline: 2px;
      padding-block: var(--_space-1) var(--_space-3);
      margin-block-end: calc(var(--_space-2) * -1);
      scrollbar-width: none;
      -ms-overflow-style: none;
    }

    @container (max-width: 480px) {
      .product-body {
        padding: 10px 10px 12px;
      }

      .product-title-link {
        font-size: 0.8125rem;
      }

      .product-price {
        font-size: 0.9375rem;
      }

      .product-cta {
        min-block-size: 36px;
        padding-block: 6px;
        padding-inline: 10px;
        font-size: 0.75rem;
      }
    }

    .slider-track::-webkit-scrollbar {
      display: none;
    }

    .slider-slide {
      scroll-snap-align: start;
      min-inline-size: 0;
    }

    /* Mirrored shimmer skeleton */
    .skeleton-card {
      display: flex;
      flex-direction: column;
      gap: var(--_space-3);
      padding: var(--_space-3);
      border: 1px solid var(--_border);
      border-radius: var(--_radius-lg);
      background-color: var(--_surface);
    }

    .skeleton-box,
    .skeleton-line {
      border-radius: 10px;
      background: linear-gradient(
        90deg,
        var(--_media-bg) 25%,
        color-mix(in oklch, var(--_ink) 8%, var(--_media-bg)) 50%,
        var(--_media-bg) 75%
      );
      background-size: 200% 100%;
      animation: slider-shimmer 1.5s ease-in-out infinite;
    }

    .skeleton-box {
      aspect-ratio: 1 / 1;
      inline-size: 100%;
    }

    .skeleton-line {
      block-size: 14px;
      inline-size: 86%;
    }

    .skeleton-line--short {
      inline-size: 48%;
    }

    @keyframes slider-shimmer {
      0% {
        background-position: 200% 0;
      }
      100% {
        background-position: -200% 0;
      }
    }

    @media (hover: hover) and (pointer: fine) {
      .view-all-link:hover {
        background-color: color-mix(in oklch, var(--_accent) 10%, transparent);
      }

      .nav-btn:hover {
        border-color: var(--_accent);
        background-color: var(--_accent);
        color: var(--_accent-ink);
      }
    }

    @container (min-width: 560px) {
      .slider-inner {
        padding-block: var(--_space-8);
        padding-inline: var(--_space-6);
      }

      .slider-track {
        grid-auto-columns: calc((100% - var(--_space-4)) / 2);
        gap: var(--_space-4);
      }
    }

    @container (min-width: 820px) {
      .slider-track {
        grid-auto-columns: calc((100% - (var(--_space-4) * 2)) / 3);
      }
    }

    @container (min-width: 1060px) {
      .slider-inner {
        padding-block: var(--_space-10);
        padding-inline: var(--_space-8);
      }

      .slider-track {
        grid-auto-columns: calc((100% - (var(--_space-5) * 3)) / 4);
        gap: var(--_space-5);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .nav-btn,
      .view-all-link,
      .skeleton-box,
      .skeleton-line {
        transition: none;
        animation: none;
      }
    }
  `,
  productCardStyles,
];
