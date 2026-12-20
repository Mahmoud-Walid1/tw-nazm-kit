import { css as w, LitElement as z, html as o, nothing as l } from "lit";
import { property as P, state as u } from "lit/decorators.js";
import { a as $, c as S, b as O, d as h, t as x, w as f, r as k, u as I, l as C, o as A, p as M, g as R, h as T, f as E } from "./theme-vars-BYL3ouGi.js";
const q = ["pills", "elevated", "overlay", "circles", "minimal"], j = ["auto", "slider", "grid"], L = ["auto", "3", "4", "5", "6"];
function _(p) {
  const e = k(p), a = Array.isArray(e.items) ? e.items : [];
  return {
    heading: x(e.heading).slice(0, 80),
    items: a.flatMap((t) => {
      const r = k(t), s = x(r.title).slice(0, 80), i = f(r.url);
      return s && i ? [{ title: s, url: i, image: f(r.image) }] : [];
    }).slice(0, 24),
    layoutStyle: h(e.layoutStyle, q, "elevated"),
    displayMode: h(e.displayMode, j, "auto"),
    desktopColumns: h(e.desktopColumns, L, "auto"),
    autoPlay: O(e.autoPlay, !0),
    autoPlaySeconds: S(e.autoPlaySeconds, 1, 12, 2),
    theme: $(e)
  };
}
const Y = w`
  :host {
    display: block;
    font-family: inherit;
    color: inherit;

    /* 4px modular spacing scale */
    --_sc-space-1: 4px;
    --_sc-space-2: 8px;
    --_sc-space-3: 12px;
    --_sc-space-4: 16px;
    --_sc-space-5: 20px;
    --_sc-space-6: 24px;
    --_sc-space-8: 32px;
    --_sc-space-10: 40px;

    --_sc-radius: 16px;
    --_sc-ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  }

  :host([hidden]) {
    display: none;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  .section-shell {
    /* Scoped semantic tokens honoring merchant overrides and Salla store variables */
    --_sc-section-bg: var(--_user-section-bg, transparent);
    --_sc-ink: var(--_user-text, var(--text-primary, currentColor));
    --_sc-ink-muted: var(
      --text-secondary,
      color-mix(in oklch, var(--_sc-ink) 68%, transparent)
    );
    --_sc-accent: var(--_user-accent, var(--color-primary, oklch(0.42 0.08 192)));
    --_sc-accent-ink: var(--color-primary-reverse, var(--bg-primary, oklch(0.985 0.005 192)));
    --_sc-card-bg: var(--_user-surface-bg, var(--bg-primary, transparent));
    --_sc-media-bg: var(
      --bg-secondary,
      color-mix(in oklch, var(--_sc-ink) 4%, transparent)
    );
    --_sc-fallback-bg: color-mix(in oklch, var(--_sc-accent) 6%, var(--_sc-media-bg));
    --_sc-border: var(
      --border-color,
      color-mix(in oklch, var(--_sc-ink) 12%, transparent)
    );
    --_sc-border-hover: color-mix(in oklch, var(--_sc-accent) 44%, var(--_sc-border));
    --_sc-shadow-rest:
      0 1px 2px color-mix(in oklch, var(--_sc-ink) 5%, transparent),
      0 6px 18px -12px color-mix(in oklch, var(--_sc-ink) 10%, transparent);
    --_sc-shadow-hover:
      0 4px 10px -2px color-mix(in oklch, var(--_sc-ink) 8%, transparent),
      0 18px 34px -14px color-mix(in oklch, var(--_sc-ink) 18%, transparent);

    container-type: inline-size;
    inline-size: 100%;
    background-color: var(--_sc-section-bg);
    color: var(--_sc-ink);
  }

  .section-inner {
    inline-size: 100%;
    max-inline-size: 1280px;
    margin-inline: auto;
    padding-block: var(--_sc-space-6);
    padding-inline: var(--_sc-space-4);
  }

  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--_sc-space-4);
    margin-block-end: var(--_sc-space-5);
    padding-block-end: var(--_sc-space-3);
    border-block-end: 1px solid var(--_sc-border);
  }

  .section-heading {
    margin: 0;
    color: var(--_sc-ink);
    font-family: inherit;
    font-size: clamp(1.25rem, 1.1rem + 0.75cqi, 1.75rem);
    font-weight: 700;
    line-height: 1.3;
    text-align: start;
    overflow-wrap: anywhere;
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: var(--_sc-space-2);
    flex-shrink: 0;
  }

  .nav-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    inline-size: 40px;
    block-size: 40px;
    padding: 0;
    background-color: var(--bg-primary, oklch(1 0 0));
    color: var(--_sc-ink);
    border: 1px solid var(--_sc-border);
    border-radius: 999px;
    cursor: pointer;
    transition:
      border-color 180ms var(--_sc-ease-out),
      background-color 180ms var(--_sc-ease-out),
      color 180ms var(--_sc-ease-out),
      transform 140ms var(--_sc-ease-out);
  }

  .nav-btn:focus-visible {
    outline: 2px solid var(--_sc-accent);
    outline-offset: 2px;
  }

  .nav-btn:active {
    transform: scale(0.95);
  }

  :dir(rtl) .nav-btn .icon-chevron,
  :host([dir='rtl']) .nav-btn .icon-chevron {
    transform: scaleX(-1);
  }

  .category-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--_sc-space-3);
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .category-grid[data-count='1'] {
    grid-template-columns: minmax(0, 1fr);
    max-inline-size: 400px;
  }

  .category-item {
    min-inline-size: 0;
  }

  .category-card {
    position: relative;
    display: flex;
    flex-direction: column;
    block-size: 100%;
    min-block-size: 48px;
    background-color: var(--_sc-card-bg);
    border: 1px solid var(--_sc-border);
    border-radius: var(--_sc-radius);
    box-shadow: var(--_sc-shadow-rest);
    overflow: hidden;
    color: inherit;
    text-decoration: none;
    transition:
      border-color 200ms var(--_sc-ease-out),
      box-shadow 240ms var(--_sc-ease-out),
      transform 200ms var(--_sc-ease-out),
      background-color 200ms var(--_sc-ease-out);
  }

  .category-card:focus-visible {
    outline: 2px solid var(--_sc-accent);
    outline-offset: 2px;
    border-color: var(--_sc-accent);
  }

  .category-card:active {
    transform: scale(0.985);
  }

  .card-media {
    position: relative;
    inline-size: 100%;
    aspect-ratio: 1 / 1;
    background-color: var(--_sc-media-bg);
    overflow: hidden;
    flex-shrink: 0;
  }

  .category-grid[data-count='1'] .card-media {
    aspect-ratio: 4 / 3;
  }

  .card-image {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
    transition: transform 360ms var(--_sc-ease-out);
  }

  .card-fallback {
    display: flex;
    align-items: center;
    justify-content: center;
    inline-size: 100%;
    block-size: 100%;
    padding: var(--_sc-space-6);
    background-color: var(--_sc-fallback-bg);
    color: var(--_sc-ink-muted);
  }

  .fallback-frame {
    display: flex;
    align-items: center;
    justify-content: center;
    inline-size: 100%;
    block-size: 100%;
    border: 1px solid color-mix(in oklch, var(--_sc-ink) 8%, transparent);
    border-radius: var(--_sc-space-2);
  }

  .fallback-glyph {
    inline-size: var(--_sc-space-10);
    block-size: var(--_sc-space-10);
    opacity: 0.44;
    transition: opacity 200ms var(--_sc-ease-out);
  }

  .card-body {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--_sc-space-2);
    flex: 1 1 auto;
    padding-block: var(--_sc-space-3);
    padding-inline: var(--_sc-space-3);
  }

  .card-title {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    min-inline-size: 0;
    color: var(--_sc-ink);
    font-family: inherit;
    font-size: 0.9375rem;
    font-weight: 600;
    line-height: 1.4;
    text-align: start;
    overflow-wrap: anywhere;
    transition: color 200ms var(--_sc-ease-out);
  }

  .card-cue {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    inline-size: 28px;
    block-size: 28px;
    border-radius: 999px;
    background-color: color-mix(in oklch, var(--_sc-accent) 10%, transparent);
    color: var(--_sc-accent);
    transition:
      background-color 200ms var(--_sc-ease-out),
      color 200ms var(--_sc-ease-out),
      transform 200ms var(--_sc-ease-out);
  }

  .icon-arrow {
    inline-size: 14px;
    block-size: 14px;
  }

  :dir(rtl) .icon-arrow,
  :host([dir='rtl']) .icon-arrow {
    transform: scaleX(-1);
  }

  /* Style 1: Elevated (default) — inset media frame */
  .section-shell[data-style='elevated'] .category-card {
    padding: var(--_sc-space-2);
  }

  .section-shell[data-style='elevated'] .card-media {
    border-radius: calc(var(--_sc-radius) - var(--_sc-space-2));
  }

  .section-shell[data-style='elevated'] .card-body {
    padding-block: var(--_sc-space-3) var(--_sc-space-2);
    padding-inline: var(--_sc-space-2);
  }

  /* Style 2: Overlay — full-bleed photo with dark gradient scrim */
  .section-shell[data-style='overlay'] .category-card {
    border-color: color-mix(in oklch, var(--_sc-ink) 14%, transparent);
  }

  .section-shell[data-style='overlay'] .card-media {
    aspect-ratio: 4 / 5;
  }

  .section-shell[data-style='overlay'] .card-media::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to top,
      oklch(0.12 0.02 250 / 0.94) 0%,
      oklch(0.12 0.02 250 / 0.56) 46%,
      transparent 76%
    );
    pointer-events: none;
  }

  .section-shell[data-style='overlay'] .card-body {
    position: absolute;
    inset-block-end: 0;
    inset-inline: 0;
    z-index: 1;
    gap: 8px;
    padding: 12px;
  }

  .section-shell[data-style='overlay'] .card-title {
    color: oklch(0.985 0.005 250);
    font-size: 0.875rem;
    font-weight: 700;
  }

  .section-shell[data-style='overlay'] .card-cue {
    background-color: oklch(0.985 0.005 250 / 0.18);
    color: oklch(0.985 0.005 250);
    backdrop-filter: blur(6px);
  }

  /* Style 3: Circles — centered avatar thumbnails with highlight ring */
  .section-shell[data-style='circles'] .category-card {
    align-items: center;
    padding: var(--_sc-space-4) var(--_sc-space-3);
    background-color: transparent;
    border-color: transparent;
    box-shadow: none;
  }

  .section-shell[data-style='circles'] .card-media {
    inline-size: min(100%, 152px);
    aspect-ratio: 1 / 1;
    border-radius: 999px;
    border: 2px solid var(--_sc-border);
    box-shadow: var(--_sc-shadow-rest);
    transition:
      border-color 220ms var(--_sc-ease-out),
      box-shadow 220ms var(--_sc-ease-out),
      transform 220ms var(--_sc-ease-out);
  }

  .section-shell[data-style='circles'] .card-body {
    justify-content: center;
    padding-block: var(--_sc-space-3) 0;
    padding-inline: var(--_sc-space-1);
  }

  .section-shell[data-style='circles'] .card-title {
    text-align: center;
  }

  .section-shell[data-style='circles'] .card-cue {
    display: none;
  }

  /* Style 4: Minimal — sleek horizontal category tiles */
  .section-shell[data-style='minimal'] .category-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .section-shell[data-style='minimal'] .category-card {
    flex-direction: row;
    align-items: center;
    gap: var(--_sc-space-3);
    padding: var(--_sc-space-2);
    border-radius: 12px;
  }

  .section-shell[data-style='minimal'] .card-media {
    inline-size: 64px;
    block-size: 64px;
    aspect-ratio: 1 / 1;
    border-radius: 8px;
  }

  .section-shell[data-style='minimal'] .card-fallback {
    padding: var(--_sc-space-2);
  }

  .section-shell[data-style='minimal'] .fallback-glyph {
    inline-size: 24px;
    block-size: 24px;
  }

  .section-shell[data-style='minimal'] .card-body {
    padding: 0 var(--_sc-space-2) 0 0;
  }

  /* Style 5: Pills — compact horizontal chips tailored for many long-named categories */
  .section-shell[data-style='pills'] .category-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }

  .section-shell[data-style='pills'] .category-card {
    flex-direction: row;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: 14px;
    background-color: var(--_sc-card-bg);
    box-shadow: 0 2px 8px -4px color-mix(in oklch, var(--_sc-ink) 12%, transparent);
  }

  .section-shell[data-style='pills'] .card-media {
    inline-size: 46px;
    block-size: 46px;
    aspect-ratio: 1 / 1;
    border-radius: 10px;
  }

  .section-shell[data-style='pills'] .card-fallback {
    padding: 6px;
  }

  .section-shell[data-style='pills'] .fallback-glyph {
    inline-size: 20px;
    block-size: 20px;
  }

  .section-shell[data-style='pills'] .card-body {
    padding: 0;
    gap: 8px;
  }

  .section-shell[data-style='pills'] .card-title {
    font-size: 0.875rem;
    font-weight: 700;
    line-height: 1.35;
  }

  .section-shell[data-style='pills'] .card-cue {
    inline-size: 24px;
    block-size: 24px;
  }

  @media (hover: hover) and (pointer: fine) {
    .nav-btn:hover {
      border-color: var(--_sc-accent);
      background-color: var(--_sc-accent);
      color: var(--_sc-accent-ink);
    }
    .category-card:hover {
      border-color: var(--_sc-border-hover);
      box-shadow: var(--_sc-shadow-hover);
      transform: translateY(-2px);
    }

    .category-card:hover .card-image {
      transform: scale(1.045);
    }

    .category-card:hover .fallback-glyph {
      opacity: 0.72;
    }

    .section-shell:not([data-style='overlay']) .category-card:hover .card-title {
      color: var(--_sc-accent);
    }

    .section-shell:not([data-style='overlay']) .category-card:hover .card-cue {
      background-color: var(--_sc-accent);
      color: var(--_sc-accent-ink);
    }

    .section-shell[data-style='circles'] .category-card:hover {
      border-color: transparent;
      box-shadow: none;
      transform: translateY(-2px);
    }

    .section-shell[data-style='circles'] .category-card:hover .card-media {
      border-color: var(--_sc-accent);
      box-shadow: var(--_sc-shadow-hover);
    }
  }

  @container (min-width: 560px) {
    .section-inner {
      padding-block: var(--_sc-space-8);
      padding-inline: var(--_sc-space-6);
    }

    .section-header {
      margin-block-end: var(--_sc-space-6);
    }

    .category-grid {
      gap: var(--_sc-space-4);
    }

    .category-grid[data-count='1'] {
      max-inline-size: 360px;
    }

    .category-grid[data-count='2'] {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      max-inline-size: 680px;
    }

    .category-grid[data-count='3'],
    .category-grid[data-count='5'],
    .category-grid[data-count='6'],
    .category-grid[data-count='9'],
    .category-grid[data-count='10'] {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .category-grid[data-count='4'],
    .category-grid[data-count='7'],
    .category-grid[data-count='8'],
    .category-grid[data-count='11'],
    .category-grid[data-count='12'] {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    .section-shell[data-style='minimal'] .category-grid,
    .section-shell[data-style='pills'] .category-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      max-inline-size: none;
    }

    .nav-btn {
      inline-size: 44px;
      block-size: 44px;
    }

    .card-title {
      font-size: 1rem;
    }
  }

  @container (min-width: 800px) {
    .category-grid[data-count='3'] {
      max-inline-size: 960px;
    }

    .category-grid[data-count='5'],
    .category-grid[data-count='10'] {
      grid-template-columns: repeat(5, minmax(0, 1fr));
    }

    .section-shell[data-style='minimal'] .category-grid,
    .section-shell[data-style='pills'] .category-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  @container (min-width: 1040px) {
    .section-inner {
      padding-block: var(--_sc-space-10);
      padding-inline: var(--_sc-space-8);
    }

    .category-grid {
      gap: var(--_sc-space-5);
    }

    .category-grid[data-count='1'] {
      max-inline-size: 360px;
    }

    .category-grid[data-count='2'] {
      max-inline-size: 720px;
    }

    .category-grid[data-count='3'] {
      max-inline-size: 1020px;
    }

    .category-grid[data-count='4'],
    .category-grid[data-count='7'],
    .category-grid[data-count='8'] {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    .category-grid[data-count='5'],
    .category-grid[data-count='9'],
    .category-grid[data-count='10'] {
      grid-template-columns: repeat(5, minmax(0, 1fr));
    }

    .category-grid[data-count='6'],
    .category-grid[data-count='11'],
    .category-grid[data-count='12'] {
      grid-template-columns: repeat(6, minmax(0, 1fr));
    }

    .section-shell[data-style='minimal'] .category-grid,
    .section-shell[data-style='pills'] .category-grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    /* Merchant column overrides on desktop */
    .category-grid[data-cols='3'] {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      max-inline-size: none;
    }

    .category-grid[data-cols='4'] {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      max-inline-size: none;
    }

    .category-grid[data-cols='5'] {
      grid-template-columns: repeat(5, minmax(0, 1fr));
      max-inline-size: none;
    }

    .category-grid[data-cols='6'] {
      grid-template-columns: repeat(6, minmax(0, 1fr));
      max-inline-size: none;
    }
  }

  /* Horizontal auto-sliding track rules (slider always, or auto on mobile < 680px) */
  .section-shell[data-display='slider'] .category-grid {
    display: grid;
    grid-template-columns: none;
    grid-auto-flow: column;
    grid-auto-columns: clamp(148px, 44cqi, 184px);
    gap: 12px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-padding-inline: 2px;
    padding-block: 4px 8px;
    max-inline-size: none;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  .section-shell[data-display='slider'] .category-grid::-webkit-scrollbar {
    display: none;
  }

  .section-shell[data-display='slider'] .category-item {
    scroll-snap-align: start;
  }

  .section-shell[data-display='slider'][data-style='pills'] .category-grid,
  .section-shell[data-display='slider'][data-style='minimal'] .category-grid {
    grid-auto-columns: clamp(224px, 72cqi, 268px);
    gap: 10px;
  }

  .section-shell[data-display='slider'][data-style='pills'][data-many='true'] .category-grid,
  .section-shell[data-display='slider'][data-style='minimal'][data-many='true'] .category-grid {
    grid-template-rows: repeat(2, auto);
  }

  .section-shell[data-display='slider'][data-style='circles'] .category-grid {
    grid-auto-columns: clamp(104px, 30cqi, 128px);
  }

  @container (min-width: 680px) {
    .section-shell[data-display='slider'][data-style='elevated'] .category-grid,
    .section-shell[data-display='slider'][data-style='overlay'] .category-grid {
      grid-auto-columns: 208px;
      gap: 16px;
    }

    .section-shell[data-display='slider'][data-style='circles'] .category-grid {
      grid-auto-columns: 148px;
    }

    .section-shell[data-display='slider'][data-style='pills'] .category-grid,
    .section-shell[data-display='slider'][data-style='minimal'] .category-grid {
      grid-auto-columns: 268px;
      gap: 14px;
    }
  }

  @container (max-width: 679px) {
    .section-shell[data-display='auto'] .category-grid {
      display: grid;
      grid-template-columns: none;
      grid-auto-flow: column;
      grid-auto-columns: clamp(148px, 44cqi, 184px);
      gap: 12px;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scroll-padding-inline: 2px;
      padding-block: 4px 8px;
      max-inline-size: none;
      scrollbar-width: none;
      -ms-overflow-style: none;
    }

    .section-shell[data-display='auto'] .category-grid::-webkit-scrollbar {
      display: none;
    }

    .section-shell[data-display='auto'] .category-item {
      scroll-snap-align: start;
    }

    .section-shell[data-display='auto'][data-style='pills'] .category-grid,
    .section-shell[data-display='auto'][data-style='minimal'] .category-grid {
      grid-auto-columns: clamp(224px, 72cqi, 268px);
      gap: 10px;
    }

    .section-shell[data-display='auto'][data-style='pills'][data-many='true'] .category-grid,
    .section-shell[data-display='auto'][data-style='minimal'][data-many='true'] .category-grid {
      grid-template-rows: repeat(2, auto);
    }

    .section-shell[data-display='auto'][data-style='circles'] .category-grid {
      grid-auto-columns: clamp(104px, 30cqi, 128px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .category-card,
    .card-image,
    .card-media,
    .fallback-glyph,
    .card-title,
    .card-cue,
    .nav-btn {
      transition: none;
    }

    .category-card:active,
    .category-card:hover {
      transform: none;
    }

    @media (hover: hover) and (pointer: fine) {
      .category-card:hover .card-image {
        transform: none;
      }
    }
  }
`;
var F = Object.defineProperty, g = (p, e, a, t) => {
  for (var r = void 0, s = p.length - 1, i; s >= 0; s--)
    (i = p[s]) && (r = i(e, a, r) || r);
  return r && F(e, a, r), r;
};
const v = class v extends z {
  constructor() {
    super(...arguments), this.failedImages = /* @__PURE__ */ new Set(), this.hasOverflow = !1, this.userPaused = !1, this.pointerHover = !1, this.focusInside = !1, this.headingId = "shop-by-category-heading", this.handleResize = () => {
      this.measureOverflow();
    }, this.handleVisibilityChange = () => {
      this.syncAutoPlay();
    };
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("resize", this.handleResize), document.addEventListener("visibilitychange", this.handleVisibilityChange);
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), window.removeEventListener("resize", this.handleResize), document.removeEventListener("visibilitychange", this.handleVisibilityChange), (e = this.resizeObserver) == null || e.disconnect(), this.resizeObserver = void 0, this.clearAutoPlay();
  }
  firstUpdated() {
    const e = this.renderRoot.querySelector(".section-shell");
    e && typeof ResizeObserver < "u" && (this.resizeObserver = new ResizeObserver(() => {
      this.measureOverflow();
    }), this.resizeObserver.observe(e)), this.measureOverflow();
  }
  willUpdate(e) {
    e.has("config") && this.failedImages.size > 0 && (this.failedImages = /* @__PURE__ */ new Set());
  }
  updated() {
    this.measureOverflow(), this.syncAutoPlay();
  }
  measureOverflow() {
    const e = this.renderRoot.querySelector(".category-grid");
    if (!e) return;
    const a = e.scrollWidth - e.clientWidth > 6;
    this.hasOverflow !== a && (this.hasOverflow = a);
  }
  clearAutoPlay() {
    this.autoPlayTimer !== void 0 && (window.clearInterval(this.autoPlayTimer), this.autoPlayTimer = void 0);
  }
  syncAutoPlay() {
    var t;
    this.clearAutoPlay();
    const e = _(this.config), a = (t = window.matchMedia) == null ? void 0 : t.call(window, "(prefers-reduced-motion: reduce)").matches;
    !e.autoPlay || !this.hasOverflow || e.items.length <= 1 || this.userPaused || this.pointerHover || this.focusInside || a || document.visibilityState !== "visible" || (this.autoPlayTimer = window.setInterval(() => {
      this.scrollTrack("next", !0);
    }, e.autoPlaySeconds * 1e3));
  }
  scrollTrack(e, a = !1) {
    var b;
    const t = this.renderRoot.querySelector(".category-grid");
    if (!t) return;
    const r = t.scrollWidth - t.clientWidth;
    if (r <= 6) return;
    const s = getComputedStyle(this).direction === "rtl", i = t.querySelector(".category-item"), m = parseFloat(getComputedStyle(t).columnGap || "12") || 12, y = i ? Math.round(i.getBoundingClientRect().width + m) : Math.max(220, t.clientWidth * 0.72), n = e === "next" ? s ? -1 : 1 : s ? 1 : -1, d = (b = window.matchMedia) == null ? void 0 : b.call(window, "(prefers-reduced-motion: reduce)").matches;
    if (a && e === "next" && Math.abs(t.scrollLeft) >= r - 12) {
      t.scrollTo({ left: 0, behavior: d ? "auto" : "smooth" });
      return;
    }
    t.scrollBy({
      left: y * n,
      behavior: d ? "auto" : "smooth"
    });
  }
  handleImageError(e) {
    if (this.failedImages.has(e)) return;
    const a = new Set(this.failedImages);
    a.add(e), this.failedImages = a;
  }
  renderFallbackMedia() {
    return o`
      <div class="card-fallback" aria-hidden="true">
        <div class="fallback-frame">${I()}</div>
      </div>
    `;
  }
  renderCardMedia(e, a) {
    return !e || this.failedImages.has(e) ? this.renderFallbackMedia() : o`
      <img
        class="card-image"
        src=${e}
        alt=${a}
        loading="lazy"
        decoding="async"
        @error=${() => this.handleImageError(e)}
      />
    `;
  }
  renderCard(e) {
    return o`
      <li class="category-item">
        <a class="category-card" href=${e.url}>
          <div class="card-media">${this.renderCardMedia(e.image, e.title)}</div>
          <div class="card-body">
            <span class="card-title">${e.title}</span>
            <span class="card-cue" aria-hidden="true">${C()}</span>
          </div>
        </a>
      </li>
    `;
  }
  render() {
    const { heading: e, items: a, layoutStyle: t, displayMode: r, desktopColumns: s, autoPlay: i, theme: m } = _(this.config);
    if (a.length === 0)
      return l;
    const y = A(m);
    return o`
      <section
        class="section-shell"
        data-style=${t}
        data-display=${r}
        data-many=${a.length >= 6 ? "true" : "false"}
        style=${y || l}
        aria-labelledby=${e ? this.headingId : l}
      >
        <div class="section-inner">
          ${e || this.hasOverflow ? o`
                <header class="section-header">
                  ${e ? o`<h2 id=${this.headingId} class="section-heading">${e}</h2>` : o`<span></span>`}
                  ${this.hasOverflow ? o`
                        <div class="header-actions">
                          ${i ? o`
                                <button
                                  type="button"
                                  class="nav-btn"
                                  aria-label=${this.userPaused ? "تشغيل التمرير التلقائي" : "إيقاف التمرير التلقائي"}
                                  aria-pressed=${this.userPaused ? "true" : "false"}
                                  @click=${() => {
      this.userPaused = !this.userPaused, this.syncAutoPlay();
    }}
                                >
                                  ${this.userPaused ? M() : R()}
                                </button>
                              ` : l}
                          <button
                            type="button"
                            class="nav-btn"
                            aria-label="السابق"
                            @click=${() => this.scrollTrack("prev")}
                          >
                            ${T()}
                          </button>
                          <button
                            type="button"
                            class="nav-btn"
                            aria-label="التالي"
                            @click=${() => this.scrollTrack("next")}
                          >
                            ${E()}
                          </button>
                        </div>
                      ` : l}
                </header>
              ` : l}
          <ul
            class="category-grid"
            role="list"
            data-count=${a.length}
            data-cols=${s}
            @mouseenter=${() => {
      this.pointerHover = !0, this.syncAutoPlay();
    }}
            @mouseleave=${() => {
      this.pointerHover = !1, this.syncAutoPlay();
    }}
            @focusin=${() => {
      this.focusInside = !0, this.syncAutoPlay();
    }}
            @focusout=${(n) => {
      const d = n.relatedTarget;
      (!d || !this.renderRoot.contains(d)) && (this.focusInside = !1, this.syncAutoPlay());
    }}
          >
            ${a.map((n) => this.renderCard(n))}
          </ul>
        </div>
      </section>
    `;
  }
};
v.styles = Y;
let c = v;
g([
  P({ type: Object })
], c.prototype, "config");
g([
  u()
], c.prototype, "failedImages");
g([
  u()
], c.prototype, "hasOverflow");
g([
  u()
], c.prototype, "userPaused");
typeof c < "u" && c.registerSallaComponent("salla-shop-by-category");
export {
  c as default
};
