import { css as x, nothing as d, html as s, LitElement as D } from "lit";
import { property as R, state as b } from "lit/decorators.js";
import { c as A, r as v, t as p, a as O, e as S, w as y, b as z, d as m, s as N, f as U, p as Y, g as X, h as K, i as I, j as M, k as B, l as F, m as _, n as H, o as V } from "./theme-vars-BYL3ouGi.js";
import { f as Z, a as W } from "./salla-products-CWWRisER.js";
const w = [
  "#0f766e",
  "#1e3a5f",
  "#9a3412",
  "#3730a3",
  "#047857",
  "#9f1239",
  "#334155",
  "#7c2d12"
], T = 16;
function k(n) {
  if (typeof n == "number" && Number.isFinite(n) && n > 0)
    return Number.isInteger(n) ? String(n) : n.toFixed(2);
  const e = p(n).replace(/[^\d.]/g, "");
  if (!e) return;
  const t = Number(e);
  if (!(!Number.isFinite(t) || t <= 0))
    return Number.isInteger(t) ? String(t) : t.toFixed(2);
}
function G(n, e) {
  const t = v(n), a = p(t.title || t.name);
  if (!a) return;
  const r = w[e % w.length];
  return {
    id: p(t.id) || `bundle-item-${e + 1}`,
    title: a,
    subtitle: p(t.subtitle) || void 0,
    description: p(t.description) || void 0,
    image: y(t.image),
    formatBadge: p(t.formatBadge || t.badge) || void 0,
    spineColor: N(t.spineColor) ?? r,
    category: p(t.category) || void 0,
    price: k(t.price),
    regularPrice: k(t.regularPrice),
    url: y(t.url),
    productId: S(t.productId ?? t.product)[0]
  };
}
function P(n) {
  const e = v(n), t = Array.isArray(e.items) ? e.items : [], a = A(e.limit, 1, T, 10), r = t.slice(0, T).flatMap((c, u) => {
    const f = G(c, u);
    return f ? [f] : [];
  }), i = v(e.bundle), l = p(e.heading) || "محتويات البكج المتكامل";
  return {
    heading: l,
    subtitle: p(e.subtitle) || void 0,
    displayStyle: m(e.displayStyle, ["bookshelf", "folder-deck"], "bookshelf"),
    bundleMode: m(e.bundleMode, ["single-bundle", "multi-bundles", "multi-items"], "single-bundle"),
    themePreset: m(e.themePreset, ["inherit", "warm-paper", "dark-studio"], "inherit"),
    backgroundImage: y(e.backgroundImage),
    overlayStrength: m(e.overlayStrength, ["light", "medium", "strong"], "medium"),
    dataSource: m(e.dataSource, ["manual", "salla"], "manual"),
    sallaSource: m(
      e.sallaSource,
      ["latest", "offers", "categories", "selected"],
      "latest"
    ),
    categoryIds: S(e.categoryId ?? e.categories),
    limit: a,
    autoPlay: z(e.autoPlay, !0),
    autoPlaySeconds: A(e.autoPlaySeconds, 1, 12, 3),
    showContentsStrip: z(e.showContentsStrip, !0),
    bundle: {
      title: p(e.bundleTitle ?? i.title) || l,
      subtitle: p(e.bundleSubtitle ?? i.subtitle) || void 0,
      price: k(e.bundlePrice ?? i.price),
      regularPrice: k(e.bundleRegularPrice ?? i.regularPrice),
      url: y(e.bundleUrl ?? i.url),
      productId: S(e.bundleProductId ?? i.productId)[0],
      ctaLabel: p(e.bundleCtaLabel ?? i.ctaLabel) || "احصل على البكج كاملًا",
      includedBadge: p(e.bundleIncludedBadge ?? i.includedBadge) || "جزء من البكج"
    },
    items: r,
    overrides: O(e)
  };
}
function J(n, e, t) {
  if (n <= 0)
    return { startIndices: [], activeIndex: -1, endIndices: [] };
  const a = (e % n + n) % n, r = Math.max(0, Math.floor(t)), i = Math.min(n - 1, 2 * r), l = Math.floor(i / 2), c = (u) => (a + u + n) % n;
  return {
    startIndices: Array.from({ length: l }, (u, f) => c(f - l)),
    activeIndex: a,
    endIndices: Array.from({ length: i - l }, (u, f) => c(f + 1))
  };
}
function Q(n, e) {
  const t = j(n), a = j(e);
  if (t === void 0 || a === void 0 || a <= t)
    return;
  const r = Math.round((a - t) / a * 100);
  return r > 0 && r < 100 ? r : void 0;
}
function j(n) {
  if (!n) return;
  const e = n.replace(/[^\d.]/g, "");
  if (!e) return;
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : void 0;
}
function L(n) {
  const e = /* @__PURE__ */ new Map();
  return n.querySelectorAll("[data-file]").forEach((t) => {
    const a = t.getBoundingClientRect();
    e.set(t.dataset.file, a.left + a.width / 2);
  }), e;
}
function ee(n, e) {
  const t = n.querySelector(".active-cover-wrap");
  if (!t || !e.size || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  t.getAnimations().forEach((c) => c.cancel());
  const a = L(n), r = a.get(t.dataset.file), i = (e.get(t.dataset.file) ?? r) - r, l = Math.sign(i) || 1;
  t.animate([
    { opacity: 0.48, transform: `translate3d(${i * 0.72}px, 12px,-60px) rotateY(${l * 32}deg) rotate(${l * 7}deg) scale(.78)` },
    { opacity: 1, transform: `translate3d(${i * 0.36}px, -8px, 24px) rotateY(${l * 12}deg) rotate(${l * 4}deg) scale(.96)`, offset: 0.42 },
    { transform: "translate(0,0) rotate(0deg) scale(1)" }
  ], { duration: 440, easing: "cubic-bezier(.32,0,.2,1)" }), n.querySelectorAll(".file-preview-btn").forEach((c) => {
    const u = c.dataset.file, f = a.get(u), o = (e.get(u) ?? f) - f;
    Math.abs(o) > t.offsetWidth * 2 || o && c.animate([
      { translate: `${o}px` },
      { translate: "0px" }
    ], { duration: 360, easing: "cubic-bezier(.16,1,.3,1)" });
  });
}
const te = x`
  .folder-gallery {
    --paper: white;
    --paper-ink: color-mix(in srgb, black 72%, var(--_accent));
    --shade: color-mix(in srgb, black 18%, transparent);
    --file-edge: color-mix(in srgb, var(--paper) 64%, transparent);
    --file-shadow: 0 16px 32px -12px var(--shade), 0 4px 8px var(--shade);
    --file-width: clamp(184px, 25cqi, 220px);
    --marker: var(--_accent);
    padding-block: 16px;
  }
  .folder-gallery:is([data-preset="dark-studio"], [data-has-bg="true"]) { --marker: var(--paper); }
  .folder-gallery .bundle-inner { max-width: 840px; gap: 12px; }
  .folder-gallery .bundle-cta-bar { padding: 12px 16px; gap: 8px; }
  .folder-gallery .bundle-cta-actions { gap: 8px; }
  .folder-gallery .shelf-wrapper {
    grid-template-columns: 36% minmax(0, 1fr);
    gap: 24px;
  }
  .folder-gallery .shelf-stage { padding-block: 8px; }
  .folder-gallery .shelf-stage::before { width: var(--file-width); }
  .folder-gallery .active-caption {
    grid-template-columns: minmax(0, 1fr);
    align-items: center;
    gap: 4px;
  }
  .folder-gallery .active-caption h3 {
    font-size: clamp(1.125rem, 2.5cqi, 1.5rem);
    line-height: 1.4;
    text-wrap: balance;
  }
  .folder-gallery .stage-controls { gap: 4px; }
  .folder-gallery .counter-pill { background: transparent; border: 0; color: inherit; }
  .folder-gallery[data-has-bg="true"] .counter-pill { color: var(--paper); }
  .folder-thumbs {
    display: flex;
    gap: 8px;
    width: 100%;
    padding: 8px 4px;
    overflow-x: auto;
    scroll-snap-type: x proximity;
    scrollbar-width: none;
  }
  .folder-thumbs::-webkit-scrollbar { display: none; }
  .folder-thumb {
    flex: 0 0 clamp(48px, 7cqi, 60px);
    aspect-ratio: 3/4;
    padding: 2px;
    border: 0;
    border-radius: 8px;
    background: var(--_surface);
    color: var(--_ink);
    cursor: pointer;
    scroll-snap-align: center;
    transition: transform 200ms var(--_ease-out);
  }
  .folder-thumb img { display: block; width: 100%; height: 100%; object-fit: contain; border-radius: 6px; }
  .folder-thumb[aria-current="true"] { box-shadow: 0 0 0 2px var(--marker), 0 4px 8px var(--shade); }
  @media (hover:hover) and (prefers-reduced-motion:no-preference) {
    .folder-thumb:hover { transform: translateY(-4px); }
  }
  @container (max-width: 600px) {
    .folder-gallery { --file-width: min(47cqi, 176px); }
    .folder-gallery .shelf-wrapper { grid-template-columns: 100%; gap: 4px; }
    .folder-gallery .active-caption { gap: 4px; text-align: center; justify-items: center; }
    .folder-thumbs { justify-content: safe center; }
  }
`, ae = x`
  .bookshelf {
    --paper: white;
    --paper-ink: color-mix(in srgb, black 64%, var(--_accent));
    --shade: color-mix(in srgb, black 16%, transparent);
    --file-width: min(21cqi, 204px);
    --file-shadow: 0 12px 24px -8px var(--shade), 0 2px 6px var(--shade);
    --file-edge: color-mix(in srgb, var(--paper) 86%, transparent);
    padding: 16px;
  }
  .bookshelf .bundle-inner { max-width: 1040px; gap: 12px; }
  .file-heading { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .shelf-wrapper {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(280px, 36%);
    align-items: center;
    gap: 24px;
  }
  .shelf-stage {
    position: relative;
    display: grid;
    place-items: center;
    padding-block: 16px;
    touch-action: pan-y;
    user-select: none;
    isolation: isolate;
  }
  .shelf-stage::before {
    content: '';
    position: absolute;
    bottom: 8px;
    width: calc(var(--file-width) * 1.92);
    height: 16px;
    background: radial-gradient(ellipse, var(--shade), transparent 70%);
    filter: blur(6px);
  }
  .shelf-rail { display: contents; }
  .rail-start, .shelf-stage:dir(ltr) .rail-end { --side: 1; }
  .rail-end, .shelf-stage:dir(ltr) .rail-start { --side: -1; }
  .file-preview-btn {
    --spread: .99;
    --tilt: 13deg;
    --size: .72;
    position: absolute;
    /* Keep the button center inside the exposed portion of the sheet. */
    width: calc(var(--file-width) * .32);
    height: calc(var(--file-width) * var(--size) * 4 / 3);
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;
    transform: translate(calc(var(--file-width) * var(--spread) * var(--side)), 2%)
      rotate(calc(var(--tilt) * var(--side)));
    transition: transform 220ms var(--_ease-out);
  }
  .file-preview-btn:last-child {
    --spread: .69;
    --tilt: 6deg;
    --size: .83;
  }
  .file-paper {
    display: grid;
    place-content: center;
    position: absolute;
    inset-block: 0;
    width: calc(var(--file-width) * var(--size));
    color: var(--_spine-color);
    background: var(--paper);
    border-radius: 8px;
    box-shadow: var(--file-shadow);
    overflow: hidden;
  }
  .rail-start .file-paper { inset-inline-start: 0; }
  .rail-end .file-paper { inset-inline-end: 0; }
  .file-paper > * { pointer-events: none; }
  .file-thumb { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .file-paper::after {
    content: '';
    position: absolute;
    inset: 0;
    border: 2px solid var(--file-edge);
    border-radius: inherit;
    background: linear-gradient(calc(90deg - var(--side) * 90deg), transparent, var(--shade));
  }
  .file-paper svg { width: 24px; height: 24px; }
  .file-format {
    color: var(--_muted);
    font-size: .75rem;
    font-weight: 700;
    letter-spacing: .06em;
  }
  .bookshelf[data-has-bg='true'] .file-format { color: var(--paper); }
  @media (hover:hover) and (prefers-reduced-motion:no-preference) {
    .file-preview-btn:hover {
      transform: translate(calc(var(--file-width) * var(--spread) * var(--side) + 8px * var(--side)), -2%)
        rotate(calc(var(--tilt) * var(--side)));
    }
  }
  .active-cover-wrap {
    position: relative;
    z-index: 10;
    width: var(--file-width);
    aspect-ratio: 3/4;
    flex: none;
  }
  .active-cover {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
  }
  .open-cover {
    width: 100%;
    height: 100%;
    padding: 0;
    border: 0;
    display: grid;
    place-items: center;
    background: transparent;
    cursor: zoom-in;
  }
  .bookshelf .open-cover, .bookshelf .cover-fallback-art {
    position: absolute;
    inset: 0;
    height: 100%;
    overflow: hidden;
    background: var(--paper);
  }
  .bookshelf .open-cover img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    pointer-events: none;
  }
  .bookshelf .open-cover .cover-bleed {
    object-fit: cover;
    filter: blur(12px);
    transform: scale(1.24);
  }
  .bookshelf .open-cover, .folder-gallery .open-cover img, .cover-fallback-art {
    width: 100%;
    max-height: calc(var(--file-width) * 4 / 3);
    object-fit: contain;
    border-radius: 8px;
    outline: 2px solid var(--file-edge);
    box-shadow: var(--file-shadow);
  }
  .file-preview {
    padding: 0;
    border: 0;
    background: transparent;
    cursor: zoom-out;
    max-width: 96vw;
    max-height: 96dvh;
  }
  .file-preview::backdrop { background: color-mix(in srgb, black 80%, transparent); }
  .file-preview img { display: block; width: 92vw; height: 80dvh; object-fit: contain; }
  .file-preview button {
    margin: 12px auto 0;
    display: block;
    padding: 8px 24px;
    border-radius: 24px;
    border: 0;
    font: inherit;
    background: var(--paper);
    color: var(--paper-ink);
    cursor: pointer;
  }
  .cover-fallback-art { display: grid; align-content: center; background: var(--paper); padding: 16px; }
  .cover-fallback-art { text-align: center; color: var(--paper-ink); font-weight: bold; }
  .cover-fallback-art svg { display: block; margin: 0 auto 12px; width: 36px; height: 36px; }
  .active-caption {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 4px;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .active-caption .file-format, .file-price-slot {
    line-height: 20px;
    height: 20px;
    max-width: 100%;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }
  .file-price-slot { display: flex; align-items: center; }
  .active-caption :is(h3, p) {
    display: grid;
    align-items: center;
    height: 2lh;
    width: 100%;
    margin: 0;
    line-height: 1.5;
  }
  .active-caption :is(h3, p) > span {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    min-width: 0;
  }
  .active-caption h3 { font-size: 1.125rem; }
  .active-caption p { color: var(--_muted); font-size: .875rem; }
  .active-caption .counter-pill {
    width: 72px;
    text-align: center;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .bookshelf .bundle-cta-bar { width: 100%; padding: 12px 16px; gap: 8px; }
  @container (max-width: 751px) {
    .bookshelf { padding: 12px 8px; --file-width: min(37cqi, 192px); }
    .shelf-wrapper { grid-template-columns: 100%; gap: 4px; }
    .shelf-stage { padding-block: 12px; }
    .active-caption { text-align: center; justify-items: center; gap: 4px; }
    .active-caption h3 { font-size: 1rem; }
    .bookshelf .bundle-inner { gap: 8px; }
    .bookshelf .bundle-cta-actions { flex-wrap: wrap; gap: 8px; }
    .bookshelf .bundle-cta-icon { display: none; }
  }
`;
function E(n) {
  const e = P(n);
  if (e.bundleMode !== "multi-bundles") return [e];
  const t = v(n), a = Array.isArray(t.bundles) ? t.bundles.slice(0, 8) : [], r = Array.isArray(t.items) ? t.items : [], i = /* @__PURE__ */ new Set();
  return a.flatMap((l) => {
    const c = v(l), u = p(c.bundleKey);
    if (!u || !p(c.title) || i.has(u)) return [];
    i.add(u);
    const f = r.filter(($) => p(v($).bundleKey) === u), o = P({ bundle: c, items: f, limit: t.limit ?? 16 });
    return o.items.length ? [{
      ...e,
      bundleMode: "single-bundle",
      bundle: { ...o.bundle, ctaLabel: e.bundle.ctaLabel },
      dataSource: "manual",
      limit: o.limit,
      items: o.items.slice(0, o.limit)
    }] : [];
  });
}
function re(n, e, t, a, r = 1, i = a) {
  return r < 0 ? e > 0 ? { pack: n, file: e - 1 } : { pack: (n - 1 + t) % Math.max(1, t), file: Math.max(0, i - 1) } : e + 1 < a ? { pack: n, file: e + 1 } : { pack: (n + 1) % Math.max(1, t), file: 0 };
}
function ie(n, e, t) {
  return n.length < 2 ? d : s`
    <nav class="pack-picker" aria-label="اختيار البكج">
      ${n.map(({ bundle: a }, r) => s`
        <button type="button" aria-pressed=${r === e} @click=${() => t(r)}>
          ${a.title}
        </button>
      `)}
    </nav>
  `;
}
const ne = x`
  .stage-btn[hidden] { display: none; }
  .pack-picker {
    display: flex;
    justify-content: safe center;
    gap: 4px;
    padding: 4px;
    overflow-x: auto;
    scrollbar-width: thin;
    width: fit-content;
    max-width: 100%;
    margin-inline: auto;
    border: 1px solid var(--_border);
    border-radius: 16px;
    background: var(--_surface);
  }
  .pack-picker button {
    flex: none;
    padding: 8px 16px;
    min-height: 40px;
    border: 0;
    border-radius: 12px;
    font: inherit;
    font-size: .875rem;
    font-weight: 700;
    background: transparent;
    color: var(--_ink);
    cursor: pointer;
  }
  .pack-picker [aria-pressed="true"] {
    background: var(--_accent);
    color: var(--_accent-fg);
  }
  .pack-picker button:focus-visible { outline: 2px solid currentColor; outline-offset: -4px; }
`, se = x`
  .shelf-stage {
    perspective: 960px;
    perspective-origin: 50% 40%;
  }
  .active-cover-wrap, .active-cover { transform-style: preserve-3d; }
  .active-cover {
    --turn: -10deg;
    transform: rotateX(4deg) rotateY(var(--turn));
    transition: transform 240ms var(--_ease-out);
  }
  .bookshelf .active-cover { --turn: -5deg; }
  .active-cover::before, .active-cover::after {
    content: '';
    pointer-events: none;
    position: absolute;
    inset: 0;
    border-radius: 8px;
    border: 1px solid var(--file-edge);
    background: linear-gradient(130deg, var(--paper), color-mix(in srgb, var(--_spine-color) 24%, var(--paper)));
    box-shadow: 0 4px 8px var(--shade), 0 12px 24px -8px var(--shade);
    transform: translate3d(3px, 3px, -5px);
  }
  .active-cover::before {
    background: color-mix(in srgb, var(--_spine-color) 72%, var(--paper));
    transform: translate3d(6px, 5px, -10px);
  }
  .folder-gallery .active-cover::before { transform: translate3d(14px, 5px, -22px) rotateZ(5deg); }
  .folder-gallery .active-cover::after { transform: translate3d(7px, 3px, -10px) rotateZ(2deg); }
  .folder-gallery .open-cover {
    position: absolute;
    inset: 0;
    border-radius: 8px;
    background: var(--paper);
    box-shadow: var(--file-shadow);
    overflow: hidden;
  }
  .folder-gallery .open-cover img { height: 100%; object-fit: contain; box-shadow: none; outline: none; }
  .open-cover::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    box-shadow: inset 1px 1px 1px var(--file-edge), inset -1px -2px 2px var(--shade);
    background: linear-gradient(125deg, color-mix(in srgb, var(--paper) 14%, transparent), transparent 38%);
  }
  .folder-thumbs { perspective: 800px; }
  .folder-thumb {
    transform: rotateY(-12deg) scale(.94);
    box-shadow: 2px 2px 0 var(--_border), 0 4px 8px var(--shade);
  }
  .folder-thumb[aria-current='true'] { transform: translate3d(0,-2px,12px); }
  .pack-picker button[aria-pressed='true'] {
    box-shadow: inset 0 -3px 0 var(--shade), 0 2px 4px var(--shade);
  }
  @media (hover:hover) and (prefers-reduced-motion:no-preference) {
    .active-cover:hover { transform: translateZ(16px) rotateY(-3deg); }
  }
  @media (prefers-reduced-motion:reduce) {
    .active-cover, .folder-thumb { transition: none; }
  }
`;
function oe(n, e, t) {
  const a = n.querySelector(".active-cover-wrap");
  if (!a || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = getComputedStyle(a).direction === "rtl" ? -t : t;
  a.getAnimations().forEach((i) => i.cancel()), a.animate([
    { opacity: 0.3, transform: `translate3d(${r * (e ? 28 : 12)}%,4%,-88px) rotateY(${r * (e ? 48 : 28)}deg)` },
    { opacity: 1, transform: `translate3d(0,-4px,20px) rotateY(${-r * 4}deg)`, offset: 0.72 },
    { transform: "translate3d(0,0,0) rotateY(0deg)" }
  ], { duration: e ? 520 : 380, easing: "cubic-bezier(.22,.72,.24,1)" });
}
const le = x`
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
var de = Object.defineProperty, g = (n, e, t, a) => {
  for (var r = void 0, i = n.length - 1, l; i >= 0; i--)
    (l = n[i]) && (r = l(e, t, r) || r);
  return r && de(e, t, r), r;
};
const C = class C extends D {
  constructor() {
    super(...arguments), this.activeIndex = 0, this.userPaused = !1, this.dynamicItems = [], this.failedImages = /* @__PURE__ */ new Set(), this.bgFailed = !1, this.packIndex = 0, this.deck = E(void 0), this.turnDirection = 1, this.itemCartStates = /* @__PURE__ */ new Map(), this.pointerHover = !1, this.didSwipe = !1, this.fetchSeq = 0, this.cartTimers = [], this.headingId = "bundle-showcase-heading", this.handleVisibilityChange = () => {
      this.syncAutoPlay();
    };
  }
  get currentPack() {
    return this.deck[this.packIndex] ?? P(this.config);
  }
  selectPack(e) {
    this.turnDirection = e < this.packIndex ? -1 : 1, this.packIndex = e, this.activeIndex = 0, this.syncAutoPlay();
  }
  connectedCallback() {
    super.connectedCallback(), document.addEventListener("visibilitychange", this.handleVisibilityChange);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), document.removeEventListener("visibilitychange", this.handleVisibilityChange), this.clearAutoPlay();
    for (const e of this.cartTimers)
      window.clearTimeout(e);
    this.cartTimers = [];
  }
  willUpdate(e) {
    if ((e.has("activeIndex") || e.has("packIndex")) && !e.has("config") && (this.previousFiles = L(this.renderRoot)), e.has("config")) {
      this.failedImages = /* @__PURE__ */ new Set(), this.bgFailed = !1, this.activeIndex = 0, this.deck = E(this.config), this.packIndex = 0, this.userPaused = !1, this.pointerHover = !1;
      const t = this.currentPack;
      this.syncDynamicItems(t);
    }
  }
  revealSelection(e) {
    const t = this.renderRoot.querySelector(e), a = t == null ? void 0 : t.parentElement;
    if (!t || !a) return;
    const r = t.getBoundingClientRect(), i = a.getBoundingClientRect();
    (r.left < i.left || r.right > i.right) && a.scrollBy({ left: r.left - i.left + (r.width - i.width) / 2 });
  }
  updated(e) {
    if ((e.has("packIndex") || e.has("config")) && this.revealSelection('.pack-picker [aria-pressed="true"]'), this.previousFiles) {
      this.revealSelection('.folder-thumb[aria-current="true"]');
      const t = e.has("packIndex");
      t || this.currentPack.displayStyle === "folder-deck" ? oe(this.renderRoot, t, this.turnDirection) : ee(this.renderRoot, this.previousFiles), this.previousFiles = void 0;
    }
    this.syncAutoPlay();
  }
  async syncDynamicItems(e) {
    const t = ++this.fetchSeq;
    if (e.bundleMode !== "multi-items" || e.dataSource !== "salla") {
      this.dynamicItems = [];
      return;
    }
    const a = await Z({
      source: e.sallaSource,
      categoryIds: e.categoryIds,
      productIds: [],
      limit: e.limit
    });
    t === this.fetchSeq && (this.dynamicItems = a.items.map((r, i) => ({
      id: r.id,
      title: r.title,
      image: r.image,
      formatBadge: r.badge,
      spineColor: w[i % w.length],
      price: r.price,
      regularPrice: r.regularPrice,
      url: r.url,
      productId: r.id
    })));
  }
  resolveAllItems(e) {
    return e.bundleMode === "multi-bundles" ? [] : e.bundleMode === "multi-items" && e.dataSource === "salla" ? this.dynamicItems.length > 0 ? this.dynamicItems : e.items : e.items.slice(0, e.limit);
  }
  clearAutoPlay() {
    this.autoPlayTimer !== void 0 && (window.clearTimeout(this.autoPlayTimer), this.autoPlayTimer = void 0);
  }
  syncAutoPlay() {
    var r;
    this.clearAutoPlay();
    const e = this.currentPack, t = this.resolveAllItems(e), a = (r = window.matchMedia) == null ? void 0 : r.call(window, "(prefers-reduced-motion: reduce)").matches;
    !e.autoPlay || t.length <= 1 && this.deck.length <= 1 || !this.isConnected || this.userPaused || this.pointerHover || this.renderRoot.querySelector(".cta-btn:focus, .folder-thumb:focus-visible, .file-preview-btn:focus-visible") || this.renderRoot.querySelector("dialog[open]") || this.itemCartStates.get(e.bundle.productId ?? "") === "loading" || a || document.visibilityState !== "visible" || (this.autoPlayTimer = window.setTimeout(() => {
      this.stepSlide(1, t.length);
    }, e.autoPlaySeconds * 1e3));
  }
  stepSlide(e, t) {
    if (!t || !this.deck.length) return;
    const a = this.deck.length, r = this.deck[(this.packIndex + a - 1) % a], i = a === 1 ? t : r.items.length, l = re(this.packIndex, this.activeIndex, a, t, e, i);
    this.turnDirection = e, this.packIndex = l.pack, this.activeIndex = l.file;
  }
  togglePause() {
    this.userPaused = !this.userPaused;
  }
  handleStageKeydown(e, t) {
    if (t <= 1 && this.deck.length <= 1) return;
    const a = getComputedStyle(this).direction === "ltr";
    e.key === "ArrowRight" ? (e.preventDefault(), this.stepSlide(a ? 1 : -1, t)) : e.key === "ArrowLeft" && (e.preventDefault(), this.stepSlide(a ? -1 : 1, t));
  }
  handlePointerDown(e) {
    this.didSwipe = !1, this.dragStartX = e.clientX;
  }
  handlePointerUp(e, t) {
    if (this.dragStartX === void 0 || !t) return;
    const a = e.clientX - this.dragStartX;
    if (this.dragStartX = void 0, Math.abs(a) < 42) return;
    this.didSwipe = !0;
    const i = getComputedStyle(this).direction === "ltr" ? a < 0 ? 1 : -1 : a > 0 ? 1 : -1;
    this.stepSlide(i, t);
  }
  handleImageError(e) {
    if (!e || this.failedImages.has(e)) return;
    const t = new Set(this.failedImages);
    t.add(e), this.failedImages = t;
  }
  async addProduct(e) {
    const t = this.itemCartStates.get(e) ?? "idle";
    if (!e || t === "loading") return;
    const a = new Map(this.itemCartStates);
    a.set(e, "loading"), this.itemCartStates = a;
    const r = await W(e), i = new Map(this.itemCartStates);
    if (i.set(e, r ? "added" : "idle"), this.itemCartStates = i, r) {
      const l = window.setTimeout(() => {
        const c = new Map(this.itemCartStates);
        c.set(e, "idle"), this.itemCartStates = c;
      }, 2200);
      this.cartTimers.push(l);
    }
  }
  renderControlsBar(e, t) {
    return e <= 1 && this.deck.length <= 1 ? d : s`
      <div class="stage-controls">
        <button
          type="button"
          class="stage-btn"
          aria-label="السابق"
          @click=${() => this.stepSlide(-1, e)}
        >
          ${U()}
        </button>
        <span class="counter-pill" dir="ltr">${t} / ${e}</span>
        <button
          type="button"
          class="stage-btn play-toggle"
          ?hidden=${!this.currentPack.autoPlay}
          aria-label=${this.userPaused ? "تشغيل العرض التلقائي" : "إيقاف العرض التلقائي"}
          @click=${() => this.togglePause()}
        >
          ${this.userPaused ? Y() : X()}
        </button>
        <button
          type="button"
          class="stage-btn"
          aria-label="التالي"
          @click=${() => this.stepSlide(1, e)}
        >
          ${K()}
        </button>
      </div>
    `;
  }
  renderPriceBlock(e, t) {
    if (!e) return d;
    const a = Q(e, t);
    return s`
      <div class="price-group">
        <span class="price-now">${e} ${I()}</span>
        ${t && a ? s`<span class="price-old">${t} ${I()}</span>` : d}
        ${a ? s`<span class="save-pill">وفّر ${a}%</span>` : d}
      </div>
    `;
  }
  renderStandalonePrice(e) {
    return e ? s`
      <small class="standalone-price">
        سعر الملف خارج البكج
        <strong aria-label=${`${e} ريال سعودي`}>${e} ${I()}</strong>
      </small>
    ` : d;
  }
  renderMultiItemCta(e) {
    const t = e.productId || e.id, a = this.itemCartStates.get(t) ?? "idle";
    return s`
      <div class="item-multi-action">
        ${this.renderPriceBlock(e.price, e.regularPrice)}
        ${e.productId ? s`
              <button
                type="button"
                class="cta-btn"
                data-state=${a}
                @click=${() => void this.addProduct(t)}
              >
                ${a === "added" ? s`${M()}<span>تمت الإضافة</span>` : a === "loading" ? s`<span>جاري الإضافة...</span>` : s`${B()}<span>أضف للسلة</span>`}
              </button>
            ` : e.url ? s`
                <a class="cta-btn" href=${e.url}>
                  <span>عرض المنتج</span>
                  ${F()}
                </a>
              ` : d}
      </div>
    `;
  }
  renderFilePreview(e, t) {
    const a = e.image;
    return s`
      <button
        type="button"
        class="file-preview-btn" title=${e.title} data-file=${t}
        style=${`--_spine-color:${e.spineColor}`}
        aria-label=${e.title}
        @click=${() => {
      this.turnDirection = t < this.activeIndex ? -1 : 1, this.activeIndex = t;
    }}
      >
        <span class="file-paper" aria-hidden="true">
          ${a && !this.failedImages.has(a) ? s`<img class="file-thumb" src=${a} alt="" loading="lazy" decoding="async"
                @error=${() => this.handleImageError(a)} />` : s`
                ${_()}
                <span class="file-number">${String(t + 1).padStart(2, "0")}</span>
              `}
        </span>
      </button>
    `;
  }
  renderFileStage(e, t, a) {
    const r = J(t.length, this.activeIndex, a ? 0 : 2), i = t[r.activeIndex];
    if (!i) return d;
    const l = i.subtitle || i.description || "", u = e.bundleMode === "single-bundle" && this.deck.some((o) => o.items.some(($) => $.price)), f = !!(i.image && !this.failedImages.has(i.image));
    return s`
      <div class="shelf-wrapper">
        <div class="shelf-display">
          <div
            class="shelf-stage"
            @click=${{ capture: !0, handleEvent: (o) => {
      this.didSwipe && o.detail && o.stopPropagation(), this.didSwipe = !1;
    } }}
            tabindex="0"
            @keydown=${(o) => this.handleStageKeydown(o, t.length)}
            @pointerdown=${(o) => this.handlePointerDown(o)}
            @pointerup=${(o) => this.handlePointerUp(o, t.length)}
          >
            ${r.startIndices.length > 0 ? s`
                  <div class="shelf-rail rail-start">
                    ${r.startIndices.map((o) => this.renderFilePreview(t[o], o))}
                  </div>
                ` : d}

            <div
              class="active-cover-wrap" data-file=${r.activeIndex}
            >
              <div class="active-cover" style=${`--_spine-color:${i.spineColor}`}>
                ${f ? s`
                      <button type="button" class="open-cover"
                        aria-label=${`تكبير صورة ${i.title}`}
                        @click=${() => {
      var o;
      (o = this.renderRoot.querySelector("dialog")) == null || o.showModal(), this.syncAutoPlay();
    }}>
                        ${a ? d : s`
                          <img class="cover-bleed" src=${i.image} alt="" aria-hidden="true" loading="lazy" />
                        `}
                        <img
                          src=${i.image}
                          draggable="false"
                          alt=${i.title}
                          loading="lazy"
                          @error=${() => this.handleImageError(i.image)}
                        />
                      </button>
                      <dialog class="file-preview" @close=${() => this.syncAutoPlay()} @keydown=${(o) => o.stopPropagation()} aria-label=${i.title}
                        @click=${(o) => o.currentTarget.close()}>
                        <img src=${i.image} alt=${i.title} loading="lazy" />
                        <button type="button">إغلاق</button>
                      </dialog>
                    ` : s`<div class="cover-fallback-art">${_()}${i.title}</div>`}
              </div>
            </div>

            ${r.endIndices.length > 0 ? s`
                  <div class="shelf-rail rail-end">
                    ${r.endIndices.slice().reverse().map((o) => this.renderFilePreview(t[o], o))}
                  </div>
                ` : d}
          </div>

        </div>
        <div class="active-caption">
          <span class="file-format" dir="ltr">${i.formatBadge ?? ""}</span>
          <h3 title=${i.title}><span>${i.title}</span></h3>
          ${u ? s`<div class="file-price-slot">${this.renderStandalonePrice(i.price)}</div>` : d}
          <p title=${l}><span>${l}</span></p>
          ${e.bundleMode === "multi-items" ? this.renderMultiItemCta(i) : d}
          ${this.renderControlsBar(t.length, r.activeIndex + 1)}
          ${a && e.showContentsStrip ? this.renderThumbnails(t, r.activeIndex) : d}
        </div>
      </div>
    `;
  }
  renderThumbnails(e, t) {
    return e.length < 2 ? d : s`
      <nav class="folder-thumbs" aria-label="ملفات البكج"
        @keydown=${(a) => {
      this.handleStageKeydown(a, e.length), a.defaultPrevented && this.updateComplete.then(() => {
        var r;
        return (r = this.renderRoot.querySelector('.folder-thumb[aria-current="true"]')) == null ? void 0 : r.focus({ preventScroll: !0 });
      });
    }}>
        ${e.map((a, r) => s`
          <button type="button" class="folder-thumb" aria-label=${a.title}
            title=${a.title} aria-current=${r === t ? "true" : "false"}
            @click=${() => {
      this.turnDirection = r < this.activeIndex ? -1 : 1, this.activeIndex = r;
    }}>
            ${a.image && !this.failedImages.has(a.image) ? s`<img src=${a.image} alt="" loading="lazy"
                  @error=${() => this.handleImageError(a.image)} />` : _()}
          </button>
        `)}
      </nav>
    `;
  }
  renderUnifiedBundleBar(e, t) {
    if (e.bundleMode !== "single-bundle") return d;
    const { bundle: a } = e, r = this.itemCartStates.get(a.productId ?? "") ?? "idle";
    return !(a.productId || a.url || a.price || this.deck.length > 1) ? d : s`
      <div class="bundle-cta-bar"
        @pointerenter=${() => {
      this.pointerHover = !0, this.syncAutoPlay();
    }}
        @pointerleave=${() => {
      this.pointerHover = !1, this.syncAutoPlay();
    }}>
        <div class="bundle-cta-info">
          <div class="bundle-cta-icon">${H()}</div>
          <div class="bundle-cta-text">
            <h4>${a.title}</h4>
            <p>${a.subtitle || `يشمل جميع الملفات (${t}) في باقة واحدة`}</p>
          </div>
        </div>

        <div class="bundle-cta-actions">
          ${this.renderPriceBlock(a.price, a.regularPrice)}
          ${a.productId ? s`
                <button
                  type="button"
                  class="cta-btn"
                  data-state=${r}
                  @click=${() => void this.addProduct(a.productId)}
                >
                  ${r === "added" ? s`${M()}<span>تمت إضافة البكج</span>` : r === "loading" ? s`<span>جاري الإضافة...</span>` : s`${B()}<span>${a.ctaLabel}</span>`}
                </button>
              ` : a.url ? s`
                  <a class="cta-btn" href=${a.url}>
                    <span>${a.ctaLabel}</span>
                    ${F()}
                  </a>
                ` : d}
        </div>
      </div>
    `;
  }
  render() {
    const e = this.currentPack, t = this.resolveAllItems(e), a = e.displayStyle === "folder-deck", r = !!(e.backgroundImage && !this.bgFailed);
    return s`
      <section
        class=${a ? "bundle-shell folder-gallery" : "bundle-shell bookshelf"}
        aria-labelledby=${this.headingId}
        style=${V(e.overrides)}
        data-preset=${e.themePreset}
        data-has-bg=${r ? "true" : "false"}
        data-overlay=${e.overlayStrength}
        @focusin=${() => this.syncAutoPlay()}
        @focusout=${() => this.syncAutoPlay()}
      >
        ${r ? s`
              <img
                class="backdrop-media"
                src=${e.backgroundImage}
                alt=""
                aria-hidden="true"
                @error=${() => {
      this.bgFailed = !0;
    }}
              />
              <div class="backdrop-overlay" aria-hidden="true"></div>
            ` : d}

        <div class="bundle-inner">
          <h2 class="file-heading" id=${this.headingId}>${e.heading}</h2>

          ${ie(this.deck, this.packIndex, (i) => this.selectPack(i))}

          ${t.length === 0 ? s`
                <div class="empty-state">
                  ${this.deck.length ? "أضف ملفات أو منتجات البكج من إعدادات المكون ليظهر العرض التفاعلي هنا." : "أضف البكجات واكتب رمز كل بكج في ملفاته."}
                </div>
              ` : this.renderFileStage(e, t, a)}

          ${this.renderUnifiedBundleBar(e, t.length)}
        </div>
      </section>
    `;
  }
};
C.styles = [le, ae, te, ne, se];
let h = C;
g([
  R({ type: Object })
], h.prototype, "config");
g([
  b()
], h.prototype, "activeIndex");
g([
  b()
], h.prototype, "userPaused");
g([
  b()
], h.prototype, "dynamicItems");
g([
  b()
], h.prototype, "failedImages");
g([
  b()
], h.prototype, "bgFailed");
g([
  b()
], h.prototype, "packIndex");
g([
  b()
], h.prototype, "itemCartStates");
const q = h;
typeof q.registerSallaComponent == "function" ? q.registerSallaComponent("salla-bundle-showcase") : typeof customElements < "u" && !customElements.get("salla-bundle-showcase") && customElements.define("salla-bundle-showcase", h);
typeof h < "u" && h.registerSallaComponent("salla-bundle-showcase");
export {
  h as default
};
