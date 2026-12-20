import { css as w, LitElement as $, nothing as c, html as n } from "lit";
import { property as P, state as p } from "lit/decorators.js";
import { t as b, w as S, b as x, a as A, c as z, d as h, e as I, r as T, o as Y, h as X, p as D, g as C, f as M, l as E } from "./theme-vars-BYL3ouGi.js";
import { S as R, D as L, p as O, a as B } from "./product-card-styles-DGVd8Mw7.js";
import { n as j, f as F, a as H } from "./salla-products-CWWRisER.js";
import { w as y, r as U } from "./carousel-math-YzUrB7CH.js";
const q = ["floating", "spotlight", "minimal"], N = ["poster", "elevated", "bordered", "soft"], V = ["light", "medium", "strong"], G = ["none", "arrows", "full"];
function k(u) {
  const a = T(u), t = b(a.viewAllLabel).slice(0, 32), e = S(a.viewAllUrl), r = x(a.showDigitalBadge, !0), o = b(a.defaultDigitalBadge).slice(0, 28) || "ملف رقمي", l = (Array.isArray(a.manualItems) ? a.manualItems : []).flatMap((m, v) => {
    const g = j(
      m,
      v,
      r ? o : void 0
    );
    return g ? [g] : [];
  }).slice(0, 24);
  return {
    heading: b(a.heading).slice(0, 80),
    subtitle: b(a.subtitle).slice(0, 140),
    backgroundImage: S(a.backgroundImage),
    overlayStrength: h(a.overlayStrength, V, "medium"),
    viewAll: t && e ? { label: t, url: e } : void 0,
    dataSource: h(a.dataSource, L, "hybrid"),
    sallaSource: h(a.sallaSource, R, "categories"),
    categoryIds: I(a.categoryIds),
    productIds: I(a.productIds),
    limit: z(a.limit, 3, 24, 8),
    manualItems: l,
    stageStyle: h(a.stageStyle, q, "floating"),
    cardStyle: h(a.cardStyle, N, "poster"),
    controlsMode: h(a.controlsMode, G, "none"),
    autoPlay: x(a.autoPlay, !0),
    autoPlaySeconds: z(a.autoPlaySeconds, 1, 12, 2),
    showDigitalBadge: r,
    defaultDigitalBadge: o,
    showRating: x(a.showRating, !0),
    showAddToCart: x(a.showAddToCart, !0),
    theme: A(a)
  };
}
const K = [
  w`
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
      --_space-12: 48px;

      --_ease-out: cubic-bezier(0.16, 1, 0.3, 1);
      --_ease-stage: cubic-bezier(0.22, 1, 0.36, 1);
      --_dir: 1;
    }

    :host([hidden]) {
      display: none;
    }

    :host([dir='rtl']),
    :dir(rtl) {
      --_dir: -1;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .seasonal-shell {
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
        0 2px 6px color-mix(in oklch, var(--_ink) 6%, transparent),
        0 12px 28px -12px color-mix(in oklch, var(--_ink) 14%, transparent);
      --_shadow-hover:
        0 8px 20px -6px color-mix(in oklch, var(--_ink) 12%, transparent),
        0 24px 48px -16px color-mix(in oklch, var(--_ink) 20%, transparent);
      --_shadow-center:
        0 14px 28px -8px oklch(0.08 0.02 250 / 0.28),
        0 30px 60px -18px color-mix(in oklch, var(--_accent) 32%, oklch(0.08 0.02 250 / 0.24));

      position: relative;
      container-type: inline-size;
      inline-size: 100%;
      background-color: var(--_section-bg);
      color: var(--_ink);
      overflow: hidden;
    }

    .seasonal-bg-layer {
      position: absolute;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      overflow: hidden;
    }

    .seasonal-bg-image {
      display: block;
      inline-size: 100%;
      block-size: 100%;
      object-fit: cover;
      object-position: center;
    }

    .seasonal-bg-scrim {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        180deg,
        oklch(0.14 0.02 250 / 0.56) 0%,
        oklch(0.14 0.02 250 / 0.42) 50%,
        oklch(0.14 0.02 250 / 0.66) 100%
      );
    }

    .seasonal-shell[data-overlay='light'] .seasonal-bg-scrim {
      background: linear-gradient(
        180deg,
        oklch(0.14 0.02 250 / 0.36) 0%,
        oklch(0.14 0.02 250 / 0.24) 50%,
        oklch(0.14 0.02 250 / 0.46) 100%
      );
    }

    .seasonal-shell[data-overlay='strong'] .seasonal-bg-scrim {
      background: linear-gradient(
        180deg,
        oklch(0.14 0.02 250 / 0.74) 0%,
        oklch(0.14 0.02 250 / 0.62) 50%,
        oklch(0.14 0.02 250 / 0.82) 100%
      );
    }

    .seasonal-inner {
      position: relative;
      z-index: 1;
      inline-size: 100%;
      max-inline-size: 1280px;
      margin-inline: auto;
      padding-block: var(--_space-4);
      padding-inline: var(--_space-4);
    }

    .seasonal-header {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: var(--_space-1);
      max-inline-size: 640px;
      margin-inline: auto;
      margin-block-end: 10px;
    }

    .seasonal-heading {
      margin: 0;
      color: var(--_ink);
      font-family: inherit;
      font-size: clamp(1.25rem, 1.05rem + 0.9cqi, 1.875rem);
      font-weight: 800;
      line-height: 1.3;
      overflow-wrap: anywhere;
    }

    .seasonal-subtitle {
      margin: 0;
      color: var(--_ink-muted);
      font-size: 0.9375rem;
      line-height: 1.55;
      overflow-wrap: anywhere;
    }

    .seasonal-shell[data-has-bg='true'] .seasonal-heading {
      color: oklch(0.99 0.004 250);
      text-shadow: 0 2px 12px oklch(0.1 0.02 250 / 0.45);
    }

    .seasonal-shell[data-has-bg='true'] .seasonal-subtitle {
      color: oklch(0.92 0.01 250);
    }

    .seasonal-stage {
      position: relative;
      inline-size: 100%;
      outline: none;
    }

    /* Spotlight stage: illuminated ambient beam & floor highlight */
    .seasonal-shell[data-stage='spotlight'] .seasonal-stage::before {
      content: '';
      position: absolute;
      inset-inline: 16%;
      inset-block: 4% 12%;
      border-radius: 999px;
      background: radial-gradient(
        ellipse at center,
        color-mix(in oklch, var(--_accent) 34%, white 10%) 0%,
        color-mix(in oklch, var(--_accent) 14%, transparent) 46%,
        transparent 74%
      );
      filter: blur(18px);
      pointer-events: none;
      z-index: 0;
    }

    .seasonal-shell[data-stage='spotlight'] .seasonal-stage::after {
      content: '';
      position: absolute;
      inset-block-end: 56px;
      inset-inline-start: 50%;
      inline-size: 280px;
      block-size: 26px;
      margin-inline-start: -140px;
      border-radius: 999px;
      background: radial-gradient(
        ellipse at center,
        color-mix(in oklch, var(--_accent) 55%, white 20%) 0%,
        transparent 72%
      );
      filter: blur(8px);
      pointer-events: none;
      z-index: 0;
    }

    .stage-viewport {
      --_slot-w: clamp(178px, 52cqi, 210px);
      position: relative;
      z-index: 1;
      margin-inline: calc(var(--_space-4) * -1);
      inline-size: calc(100% + (var(--_space-4) * 2));
      block-size: 296px;
      perspective: 1200px;
      overflow: hidden;
      touch-action: pan-y;
    }

    .seasonal-shell:not([data-card-style='poster']) .stage-viewport {
      block-size: 338px;
    }

    .stage-slot {
      position: absolute;
      inset-block-start: 22px;
      left: 50%;
      inline-size: var(--_slot-w);
      margin-left: calc(var(--_slot-w) / -2);
      transform-origin: center center;
      transition:
        transform 340ms var(--_ease-stage),
        opacity 280ms var(--_ease-stage),
        filter 280ms var(--_ease-stage);
    }

    /* Stage 1: Floating (default) — 3D coverflow depth */
    .stage-slot[data-slot='0'] {
      z-index: 4;
      opacity: 1;
      transform: translateY(-8px);
      pointer-events: auto;
    }

    .stage-slot[data-slot='0'] .product-card {
      border-color: color-mix(in oklch, var(--_accent) 48%, var(--_border));
      box-shadow: var(--_shadow-center);
    }

    .stage-slot[data-slot='1'] {
      z-index: 3;
      opacity: 0.74;
      filter: brightness(0.78);
      transform: translateX(calc(45% * var(--_dir))) translateY(10px) scale(0.76)
        rotateY(calc(-12deg * var(--_dir)));
      pointer-events: auto;
      cursor: pointer;
    }

    .stage-slot[data-slot='-1'] {
      z-index: 3;
      opacity: 0.74;
      filter: brightness(0.78);
      transform: translateX(calc(-45% * var(--_dir))) translateY(10px) scale(0.76)
        rotateY(calc(12deg * var(--_dir)));
      pointer-events: auto;
      cursor: pointer;
    }

    .stage-slot[data-slot='2'],
    .stage-slot[data-slot='-2'],
    .stage-slot[data-slot='hidden'] {
      z-index: 1;
      opacity: 0;
      pointer-events: none;
      visibility: hidden;
      transform: translateX(0) translateY(24px) scale(0.74);
    }

    /* Stage 2: Spotlight — vivid center halo + dimmed peripheral cards */
    .seasonal-shell[data-stage='spotlight'] .stage-slot[data-slot='0'] {
      transform: translateY(-12px);
    }

    .seasonal-shell[data-stage='spotlight'] .stage-slot[data-slot='0'] .product-card {
      border-color: color-mix(in oklch, var(--_accent) 72%, white);
      box-shadow:
        0 0 0 2px color-mix(in oklch, var(--_accent) 72%, white),
        0 0 46px -2px color-mix(in oklch, var(--_accent) 65%, transparent),
        0 28px 56px -14px oklch(0.08 0.02 250 / 0.56);
    }

    .seasonal-shell[data-stage='spotlight'] .stage-slot[data-slot='1'],
    .seasonal-shell[data-stage='spotlight'] .stage-slot[data-slot='-1'] {
      opacity: 0.72;
      filter: brightness(0.72) saturate(0.82);
    }

    /* Stage 3: Minimal — clean 3-card non-overlapping balanced row */
    .seasonal-shell[data-stage='minimal'] .stage-slot[data-slot='0'] {
      transform: translateY(-4px);
    }

    .seasonal-shell[data-stage='minimal'] .stage-slot[data-slot='1'] {
      opacity: 0.78;
      transform: translateX(calc(48% * var(--_dir))) translateY(6px) scale(0.76);
    }

    .seasonal-shell[data-stage='minimal'] .stage-slot[data-slot='-1'] {
      opacity: 0.78;
      transform: translateX(calc(-48% * var(--_dir))) translateY(6px) scale(0.76);
    }

    .seasonal-shell[data-stage='minimal'] .stage-slot[data-slot='2'],
    .seasonal-shell[data-stage='minimal'] .stage-slot[data-slot='-2'] {
      opacity: 0;
      pointer-events: none;
      visibility: hidden;
    }

    .stage-controls {
      display: flex;
      flex-wrap: nowrap;
      align-items: center;
      justify-content: center;
      gap: var(--_space-2);
      margin-block-start: 4px;
    }

    .stage-progress {
      display: inline-flex;
      align-items: center;
      gap: var(--_space-2);
      min-inline-size: 0;
      padding-block: 6px;
      padding-inline: 12px;
      border-radius: 999px;
      border: 1px solid var(--_border);
      background-color: var(--bg-primary, oklch(1 0 0));
      color: var(--_ink);
    }

    .stage-progress-count {
      font-size: 0.8125rem;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    .stage-progress-track {
      position: relative;
      display: block;
      inline-size: 56px;
      block-size: 4px;
      border-radius: 999px;
      background-color: color-mix(in oklch, var(--_ink) 18%, transparent);
      overflow: hidden;
    }

    .stage-progress-fill {
      display: block;
      block-size: 100%;
      border-radius: 999px;
      background-color: var(--_accent);
      transition: width 260ms var(--_ease-out);
    }

    .seasonal-shell[data-has-bg='true'] .stage-progress {
      background-color: oklch(0.16 0.02 250 / 0.55);
      border-color: oklch(0.99 0.004 250 / 0.28);
      color: oklch(0.99 0.004 250);
      backdrop-filter: blur(8px);
    }

    .seasonal-shell[data-has-bg='true'] .stage-progress-track {
      background-color: oklch(0.99 0.004 250 / 0.28);
    }

    .seasonal-shell[data-has-bg='true'] .stage-progress-fill {
      background-color: oklch(0.99 0.004 250);
    }

    .stage-btn {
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

    .seasonal-shell[data-has-bg='true'] .stage-btn {
      background-color: oklch(0.16 0.02 250 / 0.55);
      border-color: oklch(0.99 0.004 250 / 0.28);
      color: oklch(0.99 0.004 250);
      backdrop-filter: blur(8px);
    }

    .stage-btn:focus-visible,
    .stage-dot-btn:focus-visible,
    .view-all-link:focus-visible {
      outline: 2px solid var(--_accent);
      outline-offset: 2px;
    }

    .stage-btn:active {
      transform: scale(0.94);
    }

    :dir(rtl) .stage-btn .icon-chevron,
    :host([dir='rtl']) .stage-btn .icon-chevron {
      transform: scaleX(-1);
    }

    .stage-dots {
      display: flex;
      align-items: center;
      gap: var(--_space-1);
    }

    .stage-dot-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-inline-size: 26px;
      min-block-size: 44px;
      padding: 0;
      background: transparent;
      border: 0;
      cursor: pointer;
    }

    .stage-dot {
      display: block;
      inline-size: 8px;
      block-size: 8px;
      border-radius: 999px;
      background-color: color-mix(in oklch, var(--_ink) 24%, transparent);
      transition:
        inline-size 240ms var(--_ease-out),
        background-color 240ms var(--_ease-out);
    }

    .stage-dot-btn[aria-current='true'] .stage-dot {
      inline-size: 24px;
      background-color: var(--_accent);
    }

    .seasonal-shell[data-has-bg='true'] .stage-dot {
      background-color: oklch(0.99 0.004 250 / 0.42);
    }

    .seasonal-shell[data-has-bg='true'] .stage-dot-btn[aria-current='true'] .stage-dot {
      background-color: oklch(0.99 0.004 250);
    }

    .stage-footer-action {
      display: flex;
      justify-content: center;
      margin-block-start: var(--_space-2);
    }

    .view-all-link {
      display: inline-flex;
      align-items: center;
      gap: var(--_space-2);
      min-block-size: 44px;
      padding-inline: var(--_space-5);
      border-radius: 999px;
      border: 1px solid color-mix(in oklch, var(--_accent) 28%, transparent);
      background-color: color-mix(in oklch, var(--_accent) 8%, transparent);
      color: var(--_accent);
      font-size: 0.875rem;
      font-weight: 700;
      text-decoration: none;
      transition: background-color 180ms var(--_ease-out);
    }

    .seasonal-shell[data-has-bg='true'] .view-all-link {
      background-color: oklch(0.16 0.02 250 / 0.55);
      border-color: oklch(0.99 0.004 250 / 0.34);
      color: oklch(0.99 0.004 250);
      backdrop-filter: blur(8px);
    }

    .icon-arrow {
      inline-size: 15px;
      block-size: 15px;
    }

    :dir(rtl) .icon-arrow,
    :host([dir='rtl']) .icon-arrow {
      transform: scaleX(-1);
    }

    @media (hover: hover) and (pointer: fine) {
      .stage-btn:hover {
        border-color: var(--_accent);
        background-color: var(--_accent);
        color: var(--_accent-ink);
      }

      .stage-slot[data-slot='1']:hover,
      .stage-slot[data-slot='-1']:hover {
        opacity: 0.98;
        filter: none;
      }

      .view-all-link:hover {
        background-color: var(--_accent);
        color: var(--_accent-ink);
      }
    }

    @container (min-width: 760px) {
      .seasonal-inner {
        padding-block: 22px;
        padding-inline: var(--_space-6);
      }

      .stage-viewport {
        --_slot-w: 238px;
        margin-inline: 0;
        inline-size: 100%;
        block-size: 376px;
      }

      .seasonal-shell:not([data-card-style='poster']) .stage-viewport {
        block-size: 408px;
      }

      .stage-slot {
        inset-block-start: 30px;
      }

      .stage-slot[data-slot='1'] {
        opacity: 0.9;
        filter: none;
        transform: translateX(calc(90% * var(--_dir))) translateY(10px) scale(0.84)
          rotateY(calc(-10deg * var(--_dir)));
      }

      .stage-slot[data-slot='-1'] {
        opacity: 0.9;
        filter: none;
        transform: translateX(calc(-90% * var(--_dir))) translateY(10px) scale(0.84)
          rotateY(calc(10deg * var(--_dir)));
      }

      .stage-slot[data-slot='2'] {
        z-index: 2;
        visibility: visible;
        opacity: 0.56;
        pointer-events: auto;
        cursor: pointer;
        transform: translateX(calc(164% * var(--_dir))) translateY(24px) scale(0.73)
          rotateY(calc(-16deg * var(--_dir)));
      }

      .stage-slot[data-slot='-2'] {
        z-index: 2;
        visibility: visible;
        opacity: 0.56;
        pointer-events: auto;
        cursor: pointer;
        transform: translateX(calc(-164% * var(--_dir))) translateY(24px) scale(0.73)
          rotateY(calc(16deg * var(--_dir)));
      }

      .seasonal-shell[data-stage='spotlight'] .stage-slot[data-slot='2'],
      .seasonal-shell[data-stage='spotlight'] .stage-slot[data-slot='-2'] {
        opacity: 0.36;
        filter: brightness(0.56) saturate(0.7);
      }

      .seasonal-shell[data-stage='minimal'] .stage-slot[data-slot='1'] {
        opacity: 0.94;
        transform: translateX(calc(108% * var(--_dir))) translateY(4px) scale(0.9);
      }

      .seasonal-shell[data-stage='minimal'] .stage-slot[data-slot='-1'] {
        opacity: 0.94;
        transform: translateX(calc(-108% * var(--_dir))) translateY(4px) scale(0.9);
      }

      .seasonal-shell[data-stage='minimal'] .stage-slot[data-slot='2'],
      .seasonal-shell[data-stage='minimal'] .stage-slot[data-slot='-2'] {
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
      }
    }

    @container (min-width: 1060px) {
      .stage-viewport {
        --_slot-w: 254px;
        block-size: 388px;
      }

      .seasonal-shell:not([data-card-style='poster']) .stage-viewport {
        block-size: 426px;
      }

      .stage-slot[data-slot='1'] {
        transform: translateX(calc(96% * var(--_dir))) translateY(10px) scale(0.84)
          rotateY(calc(-10deg * var(--_dir)));
      }

      .stage-slot[data-slot='-1'] {
        transform: translateX(calc(-96% * var(--_dir))) translateY(10px) scale(0.84)
          rotateY(calc(10deg * var(--_dir)));
      }

      .stage-slot[data-slot='2'] {
        transform: translateX(calc(172% * var(--_dir))) translateY(24px) scale(0.73)
          rotateY(calc(-16deg * var(--_dir)));
      }

      .stage-slot[data-slot='-2'] {
        transform: translateX(calc(-172% * var(--_dir))) translateY(24px) scale(0.73)
          rotateY(calc(16deg * var(--_dir)));
      }

      .seasonal-shell[data-stage='minimal'] .stage-slot[data-slot='1'] {
        transform: translateX(calc(110% * var(--_dir))) translateY(4px) scale(0.9);
      }

      .seasonal-shell[data-stage='minimal'] .stage-slot[data-slot='-1'] {
        transform: translateX(calc(-110% * var(--_dir))) translateY(4px) scale(0.9);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .stage-slot,
      .stage-btn,
      .stage-dot,
      .stage-progress-fill,
      .view-all-link {
        transition: none;
      }
    }
  `,
  O,
  w`
    /* Compact card sizing tailored to the floating stage */
    .stage-slot .product-card {
      inline-size: 100%;
      max-inline-size: 100%;
    }

    .product-card:not([data-card-style='poster']) {
      border-radius: 16px;
    }

    .product-card:not([data-card-style='poster']) .product-media-wrap {
      aspect-ratio: 1 / 1;
    }

    .product-card[data-card-style='elevated'] .product-body {
      gap: 5px;
      padding: 10px 12px 12px;
    }

    .product-card[data-card-style='bordered'] .product-body {
      gap: 5px;
      padding: 10px 4px 4px;
    }

    .product-card[data-card-style='poster'] {
      min-block-size: 0;
      aspect-ratio: 3 / 3.75;
    }

    .product-title-link {
      font-size: 0.8125rem;
      line-height: 1.38;
    }

    .product-pricing {
      gap: 5px;
    }

    .product-price {
      font-size: 0.9375rem;
    }

    .product-regular-price {
      font-size: 0.75rem;
    }

    .product-cta {
      min-block-size: 38px;
      padding-block: 6px;
      padding-inline: 10px;
      font-size: 0.75rem;
      border-radius: 9px;
    }

    @container (max-width: 520px) {
      .product-badges {
        inset-block-start: 8px;
        inset-inline: 8px;
      }

      .product-pill {
        padding-block: 3px;
        padding-inline: 7px;
        font-size: 0.6875rem;
      }

      .product-card[data-card-style='poster'] .product-body {
        padding: 34px 10px 10px;
        gap: 4px;
      }

      .product-card[data-card-style='poster'] .product-rating {
        padding: 2px 7px;
        font-size: 0.6875rem;
      }

      .product-title-link {
        font-size: 0.78125rem;
        line-height: 1.35;
      }

      .product-price {
        font-size: 0.875rem;
      }

      .product-regular-price {
        font-size: 0.6875rem;
      }

      .product-cta {
        min-block-size: 34px;
        padding-block: 5px;
        padding-inline: 9px;
        font-size: 0.72rem;
      }
    }
  `
];
var J = Object.defineProperty, d = (u, a, t, e) => {
  for (var r = void 0, o = u.length - 1, s; o >= 0; o--)
    (s = u[o]) && (r = s(a, t, r) || r);
  return r && J(a, t, r), r;
};
const _ = class _ extends $ {
  constructor() {
    super(...arguments), this.dynamicItems = [], this.loadingDynamic = !1, this.activeIndex = 0, this.userPaused = !1, this.pointerHover = !1, this.focusInside = !1, this.bgFailed = !1, this.failedImages = /* @__PURE__ */ new Set(), this.cartStates = /* @__PURE__ */ new Map(), this.fetchSequence = 0, this.cartTimers = /* @__PURE__ */ new Map(), this.headingId = "seasonal-carousel-heading", this.handleVisibilityChange = () => {
      this.syncAutoPlay();
    };
  }
  connectedCallback() {
    super.connectedCallback(), document.addEventListener("visibilitychange", this.handleVisibilityChange), this.syncAutoPlay();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), document.removeEventListener("visibilitychange", this.handleVisibilityChange), this.clearAutoPlay();
    for (const a of this.cartTimers.values())
      window.clearTimeout(a);
    this.cartTimers.clear();
  }
  willUpdate(a) {
    if (a.has("config")) {
      this.failedImages = /* @__PURE__ */ new Set(), this.bgFailed = !1, this.activeIndex = 0;
      const t = k(this.config);
      this.syncProducts(t);
    }
  }
  updated() {
    this.syncAutoPlay();
  }
  async syncProducts(a) {
    const t = ++this.fetchSequence;
    if (a.dataSource === "manual") {
      this.loadingDynamic = !1, this.dynamicItems = [];
      return;
    }
    this.loadingDynamic = !0;
    const e = await F({
      source: a.sallaSource,
      categoryIds: a.categoryIds,
      productIds: a.productIds,
      limit: a.limit,
      defaultBadge: a.showDigitalBadge ? a.defaultDigitalBadge : void 0
    });
    t === this.fetchSequence && (this.dynamicItems = e.items, this.loadingDynamic = !1);
  }
  resolveItems(a) {
    return a.dataSource === "manual" ? a.manualItems.slice(0, a.limit) : a.dataSource === "dynamic" ? this.dynamicItems.slice(0, a.limit) : (this.dynamicItems.length > 0 ? this.dynamicItems : a.manualItems).slice(
      0,
      a.limit
    );
  }
  clearAutoPlay() {
    this.autoPlayTimer !== void 0 && (window.clearInterval(this.autoPlayTimer), this.autoPlayTimer = void 0);
  }
  syncAutoPlay() {
    var r;
    this.clearAutoPlay();
    const a = k(this.config), t = this.resolveItems(a), e = (r = window.matchMedia) == null ? void 0 : r.call(window, "(prefers-reduced-motion: reduce)").matches;
    !a.autoPlay || t.length <= 1 || this.userPaused || this.pointerHover || this.focusInside || e || document.visibilityState !== "visible" || (this.autoPlayTimer = window.setInterval(() => {
      this.activeIndex = y(this.activeIndex + 1, t.length);
    }, a.autoPlaySeconds * 1e3));
  }
  stepSlide(a, t) {
    t <= 1 || (this.activeIndex = y(this.activeIndex + a, t));
  }
  handleStageKeydown(a, t) {
    if (t <= 1) return;
    const e = getComputedStyle(this).direction === "rtl";
    a.key === "ArrowRight" ? (a.preventDefault(), this.stepSlide(e ? -1 : 1, t)) : a.key === "ArrowLeft" && (a.preventDefault(), this.stepSlide(e ? 1 : -1, t));
  }
  handlePointerDown(a) {
    this.dragStartX = a.clientX;
  }
  handlePointerUp(a, t) {
    if (this.dragStartX === void 0 || t <= 1) return;
    const e = a.clientX - this.dragStartX;
    this.dragStartX = void 0, this.applySwipeDelta(e, t);
  }
  handleTouchStart(a) {
    a.touches.length === 1 && (this.dragStartX = a.touches[0].clientX);
  }
  handleTouchEnd(a, t) {
    if (this.dragStartX === void 0 || t <= 1 || a.changedTouches.length === 0) return;
    const e = a.changedTouches[0].clientX - this.dragStartX;
    this.dragStartX = void 0, this.applySwipeDelta(e, t);
  }
  applySwipeDelta(a, t) {
    if (Math.abs(a) < 38) return;
    const e = getComputedStyle(this).direction === "rtl", r = a < 0 ? e ? -1 : 1 : e ? 1 : -1;
    this.stepSlide(r, t);
  }
  handleImageError(a) {
    if (this.failedImages.has(a)) return;
    const t = new Set(this.failedImages);
    t.add(a), this.failedImages = t;
  }
  async handleAddToCart(a) {
    if (!a.sallaProductId || !a.inStock || this.cartStates.get(a.id) === "loading") return;
    const t = new Map(this.cartStates);
    t.set(a.id, "loading"), this.cartStates = t;
    const e = await H(a.sallaProductId), r = new Map(this.cartStates);
    if (r.set(a.id, e ? "added" : "idle"), this.cartStates = r, e) {
      const o = this.cartTimers.get(a.id);
      o !== void 0 && window.clearTimeout(o);
      const s = window.setTimeout(() => {
        const l = new Map(this.cartStates);
        l.set(a.id, "idle"), this.cartStates = l, this.cartTimers.delete(a.id);
      }, 2200);
      this.cartTimers.set(a.id, s);
    }
  }
  slotAttribute(a) {
    return a >= -2 && a <= 2 ? String(a) : "hidden";
  }
  render() {
    const a = k(this.config), t = this.resolveItems(a);
    if (!this.loadingDynamic && t.length === 0)
      return c;
    if (this.loadingDynamic && t.length === 0)
      return n`
        <section class="seasonal-shell" aria-busy="true">
          <div class="seasonal-inner">
            <div class="stage-viewport">
              <div class="stage-slot" data-slot="0">
                <div class="product-card" aria-hidden="true">
                  <div class="product-media-wrap"></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      `;
    const e = y(this.activeIndex, Math.max(1, t.length)), r = Y(a.theme), o = a.backgroundImage && !this.bgFailed ? a.backgroundImage : void 0;
    return n`
      <section
        class="seasonal-shell"
        data-stage=${a.stageStyle}
        data-card-style=${a.cardStyle}
        data-has-bg=${o ? "true" : "false"}
        data-overlay=${a.overlayStrength}
        style=${r || c}
        aria-labelledby=${a.heading ? this.headingId : c}
      >
        ${o ? n`
              <div class="seasonal-bg-layer" aria-hidden="true">
                <img
                  class="seasonal-bg-image"
                  src=${o}
                  alt=""
                  decoding="async"
                  @error=${() => {
      this.bgFailed = !0;
    }}
                />
                <div class="seasonal-bg-scrim"></div>
              </div>
            ` : c}

        <div class="seasonal-inner">
          ${a.heading || a.subtitle ? n`
                <header class="seasonal-header">
                  ${a.heading ? n`<h2 id=${this.headingId} class="seasonal-heading">${a.heading}</h2>` : c}
                  ${a.subtitle ? n`<p class="seasonal-subtitle">${a.subtitle}</p>` : c}
                </header>
              ` : c}

          <div
            class="seasonal-stage"
            role="region"
            aria-roledescription="carousel"
            aria-label=${a.heading || "العرض الموسمي"}
            tabindex="0"
            @keydown=${(s) => this.handleStageKeydown(s, t.length)}
            @focusin=${() => {
      this.focusInside = !0;
    }}
            @focusout=${(s) => {
      const l = s.relatedTarget;
      (!l || !this.renderRoot.contains(l)) && (this.focusInside = !1);
    }}
          >
            <div
              class="stage-viewport"
              @mouseleave=${() => {
      this.pointerHover = !1;
    }}
              @pointerdown=${(s) => this.handlePointerDown(s)}
              @pointerup=${(s) => this.handlePointerUp(s, t.length)}
              @touchstart=${(s) => this.handleTouchStart(s)}
              @touchend=${(s) => this.handleTouchEnd(s, t.length)}
            >
              ${t.map((s, l) => {
      const m = U(l, e, t.length), v = this.slotAttribute(m), g = m === 0;
      return n`
                  <div
                    class="stage-slot"
                    data-slot=${v}
                    aria-hidden=${g ? "false" : "true"}
                    @mouseenter=${() => {
        g && (this.pointerHover = !0);
      }}
                    @mouseleave=${() => {
        g && (this.pointerHover = !1);
      }}
                    @click=${() => {
        !g && v !== "hidden" && (this.activeIndex = l);
      }}
                  >
                    ${B({
        item: s,
        cardStyle: a.cardStyle,
        showDigitalBadge: a.showDigitalBadge,
        showRating: a.showRating,
        showAddToCart: a.showAddToCart,
        imageFailed: !!(s.image && this.failedImages.has(s.image)),
        cartState: this.cartStates.get(s.id) ?? "idle",
        disableNavigation: !g,
        onImageError: (f) => this.handleImageError(f),
        onAddToCart: (f) => void this.handleAddToCart(f)
      })}
                  </div>
                `;
    })}
            </div>

            ${t.length > 1 && a.controlsMode !== "none" ? n`
                  <div class="stage-controls">
                    <button
                      type="button"
                      class="stage-btn"
                      aria-label="السابق"
                      @click=${() => this.stepSlide(-1, t.length)}
                    >
                      ${X()}
                    </button>

                    ${a.controlsMode === "full" ? t.length <= 5 ? n`
                            <div class="stage-dots">
                              ${t.map(
      (s, l) => n`
                                  <button
                                    type="button"
                                    class="stage-dot-btn"
                                    aria-label=${`عرض ${s.title}`}
                                    aria-current=${l === e ? "true" : "false"}
                                    @click=${() => {
        this.activeIndex = l;
      }}
                                  >
                                    <span class="stage-dot" aria-hidden="true"></span>
                                  </button>
                                `
    )}
                            </div>
                          ` : n`
                            <div
                              class="stage-progress"
                              aria-label=${`المنتج ${e + 1} من ${t.length}`}
                            >
                              <span class="stage-progress-count" dir="ltr">
                                ${e + 1} / ${t.length}
                              </span>
                              <span class="stage-progress-track" aria-hidden="true">
                                <span
                                  class="stage-progress-fill"
                                  style=${`width:${(e + 1) / t.length * 100}%`}
                                ></span>
                              </span>
                            </div>
                          ` : c}

                    ${a.autoPlay ? n`
                          <button
                            type="button"
                            class="stage-btn"
                            aria-label=${this.userPaused ? "تشغيل التمرير التلقائي" : "إيقاف التمرير التلقائي"}
                            aria-pressed=${this.userPaused ? "true" : "false"}
                            @click=${() => {
      this.userPaused = !this.userPaused;
    }}
                          >
                            ${this.userPaused ? D() : C()}
                          </button>
                        ` : c}

                    <button
                      type="button"
                      class="stage-btn"
                      aria-label="التالي"
                      @click=${() => this.stepSlide(1, t.length)}
                    >
                      ${M()}
                    </button>
                  </div>
                ` : c}
          </div>

          ${a.viewAll ? n`
                <div class="stage-footer-action">
                  <a class="view-all-link" href=${a.viewAll.url}>
                    <span>${a.viewAll.label}</span>
                    ${E()}
                  </a>
                </div>
              ` : c}
        </div>
      </section>
    `;
  }
};
_.styles = K;
let i = _;
d([
  P({ type: Object })
], i.prototype, "config");
d([
  p()
], i.prototype, "dynamicItems");
d([
  p()
], i.prototype, "loadingDynamic");
d([
  p()
], i.prototype, "activeIndex");
d([
  p()
], i.prototype, "userPaused");
d([
  p()
], i.prototype, "pointerHover");
d([
  p()
], i.prototype, "focusInside");
d([
  p()
], i.prototype, "bgFailed");
d([
  p()
], i.prototype, "failedImages");
d([
  p()
], i.prototype, "cartStates");
typeof i < "u" && i.registerSallaComponent("salla-seasonal-carousel");
export {
  i as default
};
