import { css as z, LitElement as I, nothing as d, html as l } from "lit";
import { property as S, state as u } from "lit/decorators.js";
import { w as v, a as $, d as g, c as P, b as A, r as k, t as f, o as O, l as E, h as T, p as C, g as X, f as R } from "./theme-vars-BYL3ouGi.js";
import { w as y } from "./carousel-math-YzUrB7CH.js";
const M = ["split", "overlay", "spotlight", "minimal"], B = ["end", "start"], j = ["light", "medium", "strong"], F = ["none", "arrows", "full"];
function _(o, a) {
  const e = f(o.heading).slice(0, 80);
  if (!e) return;
  const n = f(o.actionLabel).slice(0, 36), t = v(o.actionUrl);
  return {
    heading: e,
    description: f(o.description).slice(0, 200),
    image: v(o.image),
    backgroundImage: v(o.backgroundImage) ?? a,
    action: n && t ? { label: n, url: t } : void 0
  };
}
function w(o) {
  const a = k(o), e = v(a.backgroundImage), n = _(a, e), s = (Array.isArray(a.offers) ? a.offers : []).flatMap((m) => {
    const r = _(k(m), e);
    return r ? [r] : [];
  }), b = [...n ? [n] : [], ...s].slice(0, 8), i = n ?? b[0];
  return {
    heading: (i == null ? void 0 : i.heading) ?? "",
    description: (i == null ? void 0 : i.description) ?? "",
    image: i == null ? void 0 : i.image,
    backgroundImage: (i == null ? void 0 : i.backgroundImage) ?? e,
    overlayStrength: g(a.overlayStrength, j, "medium"),
    action: i == null ? void 0 : i.action,
    offers: b,
    autoPlay: A(a.autoPlay, !0),
    autoPlaySeconds: P(a.autoPlaySeconds, 1, 12, 3),
    controlsMode: g(a.controlsMode, F, "none"),
    layoutStyle: g(a.layoutStyle, M, "split"),
    mediaPosition: g(a.mediaPosition, B, "end"),
    theme: $(a)
  };
}
const L = z`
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
var D = Object.defineProperty, h = (o, a, e, n) => {
  for (var t = void 0, s = o.length - 1, b; s >= 0; s--)
    (b = o[s]) && (t = b(a, e, t) || t);
  return t && D(a, e, t), t;
};
const x = class x extends I {
  constructor() {
    super(...arguments), this.activeIndex = 0, this.userPaused = !1, this.failedImages = /* @__PURE__ */ new Set(), this.failedBgImages = /* @__PURE__ */ new Set(), this.pointerHover = !1, this.focusInside = !1, this.headingId = "offer-banner-heading", this.handleVisibilityChange = () => {
      this.syncAutoPlay();
    };
  }
  connectedCallback() {
    super.connectedCallback(), document.addEventListener("visibilitychange", this.handleVisibilityChange);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), document.removeEventListener("visibilitychange", this.handleVisibilityChange), this.clearAutoPlay();
  }
  willUpdate(a) {
    a.has("config") && (this.failedImages = /* @__PURE__ */ new Set(), this.failedBgImages = /* @__PURE__ */ new Set(), this.activeIndex = 0);
  }
  updated() {
    this.syncAutoPlay();
  }
  clearAutoPlay() {
    this.autoPlayTimer !== void 0 && (window.clearInterval(this.autoPlayTimer), this.autoPlayTimer = void 0);
  }
  syncAutoPlay() {
    var n;
    this.clearAutoPlay();
    const a = w(this.config), e = (n = window.matchMedia) == null ? void 0 : n.call(window, "(prefers-reduced-motion: reduce)").matches;
    !a.autoPlay || a.offers.length <= 1 || this.userPaused || this.pointerHover || this.focusInside || e || document.visibilityState !== "visible" || (this.autoPlayTimer = window.setInterval(() => {
      this.activeIndex = y(this.activeIndex + 1, a.offers.length);
    }, a.autoPlaySeconds * 1e3));
  }
  stepSlide(a, e) {
    e <= 1 || (this.activeIndex = y(this.activeIndex + a, e));
  }
  handleKeydown(a, e) {
    if (e <= 1) return;
    const n = getComputedStyle(this).direction === "rtl";
    a.key === "ArrowRight" ? (a.preventDefault(), this.stepSlide(n ? -1 : 1, e)) : a.key === "ArrowLeft" && (a.preventDefault(), this.stepSlide(n ? 1 : -1, e));
  }
  applySwipeDelta(a, e) {
    if (e <= 1 || Math.abs(a) < 36) return;
    const n = getComputedStyle(this).direction === "rtl", t = a < 0 ? n ? -1 : 1 : n ? 1 : -1;
    this.stepSlide(t, e);
  }
  handleImageError(a) {
    if (this.failedImages.has(a)) return;
    const e = new Set(this.failedImages);
    e.add(a), this.failedImages = e;
  }
  handleBgError(a) {
    if (this.failedBgImages.has(a)) return;
    const e = new Set(this.failedBgImages);
    e.add(a), this.failedBgImages = e;
  }
  render() {
    const a = w(this.config);
    if (a.offers.length === 0)
      return d;
    const e = y(this.activeIndex, a.offers.length), n = a.offers[e], t = n.image && !this.failedImages.has(n.image) ? n.image : void 0, s = n.backgroundImage && !this.failedBgImages.has(n.backgroundImage) ? n.backgroundImage : void 0, b = t ? "media" : "editorial", i = O(a.theme), m = a.offers.length > 1;
    return l`
      <section
        class="banner-shell"
        style=${i || d}
        aria-labelledby=${this.headingId}
      >
        <div class="banner-inner">
          <div
            class="banner-card"
            data-style=${a.layoutStyle}
            data-variant=${b}
            data-media-pos=${a.mediaPosition}
            data-has-bg=${s ? "true" : "false"}
            data-overlay=${a.overlayStrength}
            data-has-action=${n.action ? "true" : "false"}
            data-slide-index=${e}
            tabindex=${m ? "0" : d}
            @keydown=${(r) => this.handleKeydown(r, a.offers.length)}
            @mouseenter=${() => {
      this.pointerHover = !0, this.syncAutoPlay();
    }}
            @mouseleave=${() => {
      this.pointerHover = !1, this.syncAutoPlay();
    }}
            @focusin=${() => {
      this.focusInside = !0, this.syncAutoPlay();
    }}
            @focusout=${(r) => {
      const p = r.relatedTarget;
      (!p || !this.renderRoot.contains(p)) && (this.focusInside = !1, this.syncAutoPlay());
    }}
            @pointerdown=${(r) => {
      r.pointerType !== "touch" && (this.dragStartX = r.clientX);
    }}
            @pointerup=${(r) => {
      r.pointerType !== "touch" && this.dragStartX !== void 0 && this.applySwipeDelta(r.clientX - this.dragStartX, a.offers.length), this.dragStartX = void 0;
    }}
            @touchstart=${(r) => {
      r.touches.length === 1 && (this.dragStartX = r.touches[0].clientX);
    }}
            @touchend=${(r) => {
      this.dragStartX !== void 0 && r.changedTouches.length > 0 && this.applySwipeDelta(
        r.changedTouches[0].clientX - this.dragStartX,
        a.offers.length
      ), this.dragStartX = void 0;
    }}
          >
            ${s ? l`
                  <div class="banner-bg-layer" aria-hidden="true">
                    <img
                      class="banner-bg-image"
                      src=${s}
                      alt=""
                      decoding="async"
                      @error=${() => this.handleBgError(s)}
                    />
                    <div class="banner-bg-scrim"></div>
                  </div>
                ` : d}

            <div class="banner-content">
              <div class="banner-copy">
                ${t || s || a.layoutStyle === "spotlight" ? l`<span class="banner-rule" aria-hidden="true"></span>` : d}
                <h2 id=${this.headingId} class="banner-heading">${n.heading}</h2>
                ${n.description ? l`<p class="banner-description">${n.description}</p>` : d}
              </div>
              ${n.action ? l`
                    <div class="banner-action-wrap">
                      <a class="banner-action" href=${n.action.url}>
                        <span class="banner-action-label">${n.action.label}</span>
                        ${E("action-icon")}
                      </a>
                    </div>
                  ` : d}
            </div>
            ${t ? l`
                  <div class="banner-media" aria-hidden="true">
                    <img
                      class="banner-image"
                      src=${t}
                      alt=""
                      decoding="async"
                      @error=${() => this.handleImageError(t)}
                    />
                  </div>
                ` : d}
          </div>

          ${m && a.controlsMode !== "none" ? l`
                <div class="banner-controls">
                  <button
                    type="button"
                    class="banner-ctrl-btn"
                    aria-label="العرض السابق"
                    @click=${() => this.stepSlide(-1, a.offers.length)}
                  >
                    ${T()}
                  </button>

                  ${a.controlsMode === "full" ? l`
                        <div class="banner-dots">
                          ${a.offers.map(
      (r, p) => l`
                              <button
                                type="button"
                                class="banner-dot-btn"
                                aria-label=${`عرض ${r.heading}`}
                                aria-current=${p === e ? "true" : "false"}
                                @click=${() => {
        this.activeIndex = p;
      }}
                              >
                                <span class="banner-dot" aria-hidden="true"></span>
                              </button>
                            `
    )}
                        </div>
                      ` : d}

                  ${a.autoPlay ? l`
                        <button
                          type="button"
                          class="banner-ctrl-btn"
                          aria-label=${this.userPaused ? "تشغيل التمرير التلقائي" : "إيقاف التمرير التلقائي"}
                          aria-pressed=${this.userPaused ? "true" : "false"}
                          @click=${() => {
      this.userPaused = !this.userPaused, this.syncAutoPlay();
    }}
                        >
                          ${this.userPaused ? C() : X()}
                        </button>
                      ` : d}

                  <button
                    type="button"
                    class="banner-ctrl-btn"
                    aria-label="العرض التالي"
                    @click=${() => this.stepSlide(1, a.offers.length)}
                  >
                    ${R()}
                  </button>
                </div>
              ` : d}
        </div>
      </section>
    `;
  }
};
x.styles = L;
let c = x;
h([
  S({ type: Object })
], c.prototype, "config");
h([
  u()
], c.prototype, "activeIndex");
h([
  u()
], c.prototype, "userPaused");
h([
  u()
], c.prototype, "failedImages");
h([
  u()
], c.prototype, "failedBgImages");
typeof c < "u" && c.registerSallaComponent("salla-offer-banner");
export {
  c as default
};
