import { css as I, LitElement as P, html as i, nothing as o } from "lit";
import { property as M, state as p } from "lit/decorators.js";
import { t as u, w as y, a as R, d as g, c as $, b as m, r as S, q as z, x as T, y as q, z as f, o as O, p as j, g as C, h as E, f as L } from "./theme-vars-BYL3ouGi.js";
const F = [
  "stars-focus",
  "floating-avatar",
  "editorial",
  "spotlight",
  "minimal"
], D = ["hybrid", "dynamic", "manual"], V = ["light", "medium", "strong"];
function W(n) {
  const e = u(n).split(/\s+/).filter(Boolean);
  return e.length === 0 ? "ع" : e.length === 1 ? e[0].slice(0, 2) : `${e[0].slice(0, 1)}${e[1].slice(0, 1)}`;
}
function A(n, e, r = "manual") {
  const a = S(n), t = u(a.author ?? a.name).slice(0, 60);
  if (!t) return;
  const s = u(a.role ?? a.subtitle).slice(0, 50) || void 0, l = u(a.comment ?? a.content).slice(0, 280) || void 0, v = y(a.avatar ?? a.image), d = Number(a.rating ?? a.stars), w = Number.isFinite(d) ? Math.min(5, Math.max(1, Math.round(d))) : 5;
  return {
    id: `${r}-${e}-${t.slice(0, 12)}`,
    author: t,
    role: s,
    comment: l,
    avatar: v,
    initials: W(t),
    rating: w,
    verified: m(a.verified, !0)
  };
}
function b(n) {
  const e = S(n), r = u(e.viewAllLabel).slice(0, 32), a = y(e.viewAllUrl), s = (Array.isArray(e.items) ? e.items : []).flatMap((l, v) => {
    const d = A(l, v, "manual");
    return d ? [d] : [];
  }).slice(0, 24);
  return {
    heading: u(e.heading).slice(0, 80),
    subtitle: u(e.subtitle).slice(0, 140),
    viewAll: r && a ? { label: r, url: a } : void 0,
    layoutStyle: g(e.layoutStyle, F, "floating-avatar"),
    dataSource: g(e.dataSource, D, "hybrid"),
    limit: $(e.limit, 3, 24, 9),
    showRating: m(e.showRating, !0),
    showVerified: m(e.showVerified, !0),
    showProgress: m(e.showProgress, !1),
    autoPlay: m(e.autoPlay, !0),
    autoPlaySeconds: $(e.autoPlaySeconds, 1, 12, 2),
    backgroundImage: y(e.backgroundImage),
    overlayStrength: g(e.overlayStrength, V, "medium"),
    theme: R(e),
    manualItems: s
  };
}
function B() {
  var r, a, t, s;
  if (typeof window > "u") return;
  const n = window, e = n.salla ?? n.Salla;
  if (e) {
    if (typeof ((r = e.reviews) == null ? void 0 : r.fetch) == "function") return e.reviews.fetch;
    if (typeof ((t = (a = e.api) == null ? void 0 : a.store) == null ? void 0 : t.reviews) == "function") return e.api.store.reviews;
    if (typeof ((s = e.rating) == null ? void 0 : s.fetch) == "function") return e.rating.fetch;
  }
}
async function H(n) {
  const e = B();
  if (!e) return [];
  try {
    const r = await e({ limit: n, page: 1 });
    return (Array.isArray(r == null ? void 0 : r.data) ? r.data : []).slice(0, n).flatMap((t, s) => {
      const l = A(t, s, "salla");
      return l ? [l] : [];
    });
  } catch {
    return [];
  }
}
const N = I`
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
var U = Object.defineProperty, h = (n, e, r, a) => {
  for (var t = void 0, s = n.length - 1, l; s >= 0; s--)
    (l = n[s]) && (t = l(e, r, t) || t);
  return t && U(e, r, t), t;
};
const x = class x extends P {
  constructor() {
    super(...arguments), this.dynamicItems = [], this.loadingDynamic = !1, this.failedAvatars = /* @__PURE__ */ new Set(), this.bgFailed = !1, this.scrollRatio = 0, this.thumbPercent = 40, this.hasOverflow = !1, this.userPaused = !1, this.fetchSeq = 0, this.pointerHover = !1, this.focusInside = !1, this.headingId = "testimonials-slider-heading", this.handleVisibility = () => {
      this.syncAutoPlay();
    };
  }
  connectedCallback() {
    super.connectedCallback(), document.addEventListener("visibilitychange", this.handleVisibility);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), document.removeEventListener("visibilitychange", this.handleVisibility), this.clearAutoPlay();
  }
  willUpdate(e) {
    if (e.has("config")) {
      this.failedAvatars = /* @__PURE__ */ new Set(), this.bgFailed = !1;
      const r = b(this.config);
      this.syncReviews(r);
    }
  }
  updated() {
    this.measureProgress(), this.syncAutoPlay();
  }
  async syncReviews(e) {
    const r = ++this.fetchSeq;
    if (e.dataSource === "manual") {
      this.loadingDynamic = !1, this.dynamicItems = [];
      return;
    }
    this.loadingDynamic = !0;
    const a = await H(e.limit);
    r === this.fetchSeq && (this.dynamicItems = a, this.loadingDynamic = !1);
  }
  resolveItems(e) {
    return e.dataSource === "manual" ? e.manualItems.slice(0, e.limit) : e.dataSource === "dynamic" ? this.dynamicItems.slice(0, e.limit) : (this.dynamicItems.length > 0 ? this.dynamicItems : e.manualItems).slice(
      0,
      e.limit
    );
  }
  clearAutoPlay() {
    this.autoPlayTimer !== void 0 && (window.clearInterval(this.autoPlayTimer), this.autoPlayTimer = void 0);
  }
  syncAutoPlay() {
    var t;
    this.clearAutoPlay();
    const e = b(this.config), r = this.resolveItems(e), a = (t = window.matchMedia) == null ? void 0 : t.call(window, "(prefers-reduced-motion: reduce)").matches;
    !e.autoPlay || r.length <= 1 || this.userPaused || this.pointerHover || this.focusInside || a || document.visibilityState !== "visible" || (this.autoPlayTimer = window.setInterval(() => {
      this.scrollTrack("next", !0);
    }, e.autoPlaySeconds * 1e3));
  }
  measureProgress() {
    const e = this.renderRoot.querySelector(".reviews-track");
    if (!e) return;
    const r = e.scrollWidth - e.clientWidth;
    if (r <= 4) {
      this.hasOverflow && (this.hasOverflow = !1);
      return;
    }
    const a = !0, t = Math.max(24, Math.min(72, e.clientWidth / e.scrollWidth * 100)), s = Math.min(1, Math.max(0, Math.abs(e.scrollLeft) / r));
    this.hasOverflow !== a && (this.hasOverflow = a), Math.abs(this.thumbPercent - t) > 0.5 && (this.thumbPercent = t), Math.abs(this.scrollRatio - s) > 0.01 && (this.scrollRatio = s);
  }
  scrollTrack(e, r = !1) {
    var _;
    const a = this.renderRoot.querySelector(".reviews-track");
    if (!a) return;
    const t = a.scrollWidth - a.clientWidth;
    if (t <= 4) return;
    const s = getComputedStyle(this).direction === "rtl", l = a.querySelector(".review-slide"), v = parseFloat(getComputedStyle(a).columnGap || "16") || 16, d = l ? Math.round(l.getBoundingClientRect().width + v) : Math.max(260, a.clientWidth * 0.6), w = e === "next" ? s ? -1 : 1 : s ? 1 : -1, k = (_ = window.matchMedia) == null ? void 0 : _.call(window, "(prefers-reduced-motion: reduce)").matches;
    if (r && e === "next" && Math.abs(a.scrollLeft) >= t - 12) {
      a.scrollTo({ left: 0, behavior: k ? "auto" : "smooth" });
      return;
    }
    a.scrollBy({
      left: d * w,
      behavior: k ? "auto" : "smooth"
    });
  }
  handleAvatarError(e) {
    if (this.failedAvatars.has(e)) return;
    const r = new Set(this.failedAvatars);
    r.add(e), this.failedAvatars = r;
  }
  renderAvatar(e) {
    const r = !!(e.avatar && !this.failedAvatars.has(e.avatar));
    return i`
      <div class="review-avatar" aria-hidden="true">
        ${r ? i`
              <img
                src=${e.avatar}
                alt=""
                loading="lazy"
                decoding="async"
                @error=${() => this.handleAvatarError(e.avatar)}
              />
            ` : i`<span>${e.initials}</span>`}
      </div>
    `;
  }
  renderStars(e) {
    return i`
      <div class="review-stars" aria-label=${`تقييم ${e} من 5 نجوم`}>
        ${[1, 2, 3, 4, 5].map((r) => r <= e ? z() : T())}
      </div>
    `;
  }
  renderAuthorMeta(e, r) {
    return i`
      <div class="review-author-block">
        <div class="review-author-row">
          <span class="review-author">${e.author}</span>
          ${r.showVerified && e.verified ? i`
                <span class="review-verified">
                  ${q()}
                  <span>عميل موثق</span>
                </span>
              ` : o}
        </div>
        ${e.role ? i`<span class="review-role">${e.role}</span>` : o}
      </div>
    `;
  }
  renderCard(e, r) {
    const a = e.comment ? "true" : "false";
    if (r.layoutStyle === "stars-focus") {
      const t = e.rating >= 5 ? "تقييم ممتاز" : e.rating >= 4 ? "تقييم رائع" : "تقييم جيد";
      return i`
        <article class="review-card" data-has-comment=${a}>
          <div class="review-star-head">
            <div class="review-identity">
              ${this.renderAvatar(e)}
              ${this.renderAuthorMeta(e, r)}
            </div>
          </div>
          ${e.comment ? i`<p class="review-comment">${e.comment}</p>` : o}
          ${r.showRating ? i`
                <div class="review-star-bar">
                  ${this.renderStars(e.rating)}
                  <span class="review-star-tag">
                    <strong dir="ltr">${e.rating}.0</strong>
                    <span>· ${t}</span>
                  </span>
                </div>
              ` : o}
        </article>
      `;
    }
    return r.layoutStyle === "floating-avatar" ? i`
        <article class="review-card" data-has-comment=${a}>
          ${f("review-quote-mark")}
          ${this.renderAvatar(e)}
          ${this.renderAuthorMeta(e, r)}
          ${r.showRating ? this.renderStars(e.rating) : o}
          ${e.comment ? i`<p class="review-comment">${e.comment}</p>` : o}
        </article>
      ` : r.layoutStyle === "editorial" ? i`
        <article class="review-card" data-has-comment=${a}>
          <div class="review-top">
            <div class="review-identity">
              ${this.renderAvatar(e)}
              ${this.renderAuthorMeta(e, r)}
            </div>
            ${r.showRating ? this.renderStars(e.rating) : o}
          </div>
          ${e.comment ? i`<p class="review-comment">${e.comment}</p>` : o}
          ${f("review-quote-mark")}
        </article>
      ` : i`
      <article class="review-card" data-has-comment=${a}>
        ${r.layoutStyle === "spotlight" ? f("review-quote-mark") : o}
        ${r.showRating ? this.renderStars(e.rating) : o}
        ${e.comment ? i`<p class="review-comment">${e.comment}</p>` : o}
        <div class="review-top">
          <div class="review-identity">
            ${this.renderAvatar(e)}
            ${this.renderAuthorMeta(e, r)}
          </div>
        </div>
      </article>
    `;
  }
  render() {
    const e = b(this.config), r = this.resolveItems(e);
    if (!this.loadingDynamic && r.length === 0)
      return o;
    const a = O(e.theme), t = e.backgroundImage && !this.bgFailed ? e.backgroundImage : void 0, s = e.layoutStyle === "stars-focus" && e.showRating && r.length >= 2, l = s ? (r.reduce((v, d) => v + d.rating, 0) / r.length).toFixed(1) : "";
    return i`
      <section
        class="reviews-shell"
        data-style=${e.layoutStyle}
        data-has-bg=${t ? "true" : "false"}
        data-overlay=${e.overlayStrength}
        style=${a || o}
        aria-labelledby=${e.heading ? this.headingId : o}
        @mouseenter=${() => {
      this.pointerHover = !0, this.syncAutoPlay();
    }}
        @mouseleave=${() => {
      this.pointerHover = !1, this.syncAutoPlay();
    }}
        @focusin=${() => {
      this.focusInside = !0, this.syncAutoPlay();
    }}
        @focusout=${(v) => {
      const d = v.relatedTarget;
      (!d || !this.renderRoot.contains(d)) && (this.focusInside = !1, this.syncAutoPlay());
    }}
      >
        ${t ? i`
              <div class="reviews-bg-layer" aria-hidden="true">
                <img
                  class="reviews-bg-image"
                  src=${t}
                  alt=""
                  decoding="async"
                  @error=${() => {
      this.bgFailed = !0;
    }}
                />
                <div class="reviews-bg-scrim"></div>
              </div>
            ` : o}

        <div class="reviews-inner">
          <header class="reviews-header">
            <div class="header-copy">
              ${e.heading || s ? i`
                    <div class="reviews-heading-row">
                      ${e.heading ? i`<h2 id=${this.headingId} class="reviews-heading">${e.heading}</h2>` : o}
                      ${s ? i`
                            <span class="reviews-summary-pill">
                              ${z()}
                              <strong dir="ltr">${l} / 5</strong>
                              <span class="reviews-summary-count">(${r.length} تقييم)</span>
                            </span>
                          ` : o}
                    </div>
                  ` : o}
              ${e.subtitle ? i`<p class="reviews-subtitle">${e.subtitle}</p>` : o}
            </div>
            <div class="header-actions">
              ${e.viewAll ? i`
                    <a class="view-all-link" href=${e.viewAll.url}>
                      <span>${e.viewAll.label}</span>
                    </a>
                  ` : o}
              ${e.autoPlay && r.length > 1 ? i`
                    <button
                      type="button"
                      class="nav-btn"
                      aria-label=${this.userPaused ? "تشغيل التمرير التلقائي" : "إيقاف التمرير التلقائي"}
                      aria-pressed=${this.userPaused ? "true" : "false"}
                      @click=${() => {
      this.userPaused = !this.userPaused, this.syncAutoPlay();
    }}
                    >
                      ${this.userPaused ? j() : C()}
                    </button>
                  ` : o}
              <button
                type="button"
                class="nav-btn"
                aria-label="السابق"
                @click=${() => this.scrollTrack("prev")}
              >
                ${E()}
              </button>
              <button
                type="button"
                class="nav-btn"
                aria-label="التالي"
                @click=${() => this.scrollTrack("next")}
              >
                ${L()}
              </button>
            </div>
          </header>

          <div
            class="reviews-track"
            @scroll=${() => this.measureProgress()}
          >
            ${r.map(
      (v) => i`
                <div class="review-slide">${this.renderCard(v, e)}</div>
              `
    )}
          </div>

          ${e.showProgress && this.hasOverflow ? i`
                <div class="reviews-progress-wrap" aria-hidden="true">
                  <div class="reviews-progress-track">
                    <div
                      class="reviews-progress-thumb"
                      style=${`width:${this.thumbPercent}%;inset-inline-start:calc(${this.scrollRatio} * (100% - ${this.thumbPercent}%));`}
                    ></div>
                  </div>
                </div>
              ` : o}
        </div>
      </section>
    `;
  }
};
x.styles = N;
let c = x;
h([
  M({ type: Object })
], c.prototype, "config");
h([
  p()
], c.prototype, "dynamicItems");
h([
  p()
], c.prototype, "loadingDynamic");
h([
  p()
], c.prototype, "failedAvatars");
h([
  p()
], c.prototype, "bgFailed");
h([
  p()
], c.prototype, "scrollRatio");
h([
  p()
], c.prototype, "thumbPercent");
h([
  p()
], c.prototype, "hasOverflow");
h([
  p()
], c.prototype, "userPaused");
typeof c < "u" && c.registerSallaComponent("salla-testimonials-slider");
export {
  c as default
};
