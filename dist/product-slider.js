import { css as y, LitElement as k, html as n, nothing as l } from "lit";
import { property as x, state as d } from "lit/decorators.js";
import { o as _, l as w, p as I, g as S, h as P, f as $ } from "./theme-vars-BYL3ouGi.js";
import { p as T, r as p, a as z } from "./product-card-styles-DGVd8Mw7.js";
import { f as A, a as C } from "./salla-products-CWWRisER.js";
const M = [
  y`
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
  T
];
var D = Object.defineProperty, c = (m, e, a, t) => {
  for (var i = void 0, r = m.length - 1, o; r >= 0; r--)
    (o = m[r]) && (i = o(e, a, i) || i);
  return i && D(e, a, i), i;
};
const u = class u extends k {
  constructor() {
    super(...arguments), this.dynamicItems = [], this.loadingDynamic = !1, this.failedImages = /* @__PURE__ */ new Set(), this.cartStates = /* @__PURE__ */ new Map(), this.userPaused = !1, this.fetchSequence = 0, this.pointerHover = !1, this.focusInside = !1, this.cartTimers = /* @__PURE__ */ new Map(), this.headingId = "product-slider-heading", this.handleVisibilityChange = () => {
      this.syncAutoPlay();
    };
  }
  connectedCallback() {
    super.connectedCallback(), document.addEventListener("visibilitychange", this.handleVisibilityChange);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), document.removeEventListener("visibilitychange", this.handleVisibilityChange), this.clearAutoPlay();
    for (const e of this.cartTimers.values())
      window.clearTimeout(e);
    this.cartTimers.clear();
  }
  updated() {
    this.syncAutoPlay();
  }
  clearAutoPlay() {
    this.autoPlayTimer !== void 0 && (window.clearInterval(this.autoPlayTimer), this.autoPlayTimer = void 0);
  }
  syncAutoPlay() {
    var i;
    this.clearAutoPlay();
    const e = p(this.config), a = this.resolveItems(e), t = (i = window.matchMedia) == null ? void 0 : i.call(window, "(prefers-reduced-motion: reduce)").matches;
    !e.autoPlay || a.length <= 1 || this.userPaused || this.pointerHover || this.focusInside || t || document.visibilityState !== "visible" || (this.autoPlayTimer = window.setInterval(() => {
      this.scrollTrack("next", !0);
    }, e.autoPlaySeconds * 1e3));
  }
  willUpdate(e) {
    if (e.has("config")) {
      this.failedImages = /* @__PURE__ */ new Set();
      const a = p(this.config);
      this.syncProducts(a);
    }
  }
  async syncProducts(e) {
    const a = ++this.fetchSequence;
    if (e.dataSource === "manual") {
      this.loadingDynamic = !1, this.dynamicItems = [];
      return;
    }
    this.loadingDynamic = !0;
    const t = await A({
      source: e.sallaSource,
      categoryIds: e.categoryIds,
      productIds: e.productIds,
      limit: e.limit,
      defaultBadge: e.showDigitalBadge ? e.defaultDigitalBadge : void 0
    });
    a === this.fetchSequence && (this.dynamicItems = t.items, this.loadingDynamic = !1);
  }
  handleImageError(e) {
    if (this.failedImages.has(e)) return;
    const a = new Set(this.failedImages);
    a.add(e), this.failedImages = a;
  }
  async handleAddToCart(e) {
    if (!e.sallaProductId || !e.inStock || this.cartStates.get(e.id) === "loading") return;
    const a = new Map(this.cartStates);
    a.set(e.id, "loading"), this.cartStates = a;
    const t = await C(e.sallaProductId), i = new Map(this.cartStates);
    if (i.set(e.id, t ? "added" : "idle"), this.cartStates = i, t) {
      const r = this.cartTimers.get(e.id);
      r !== void 0 && window.clearTimeout(r);
      const o = window.setTimeout(() => {
        const h = new Map(this.cartStates);
        h.set(e.id, "idle"), this.cartStates = h, this.cartTimers.delete(e.id);
      }, 2200);
      this.cartTimers.set(e.id, o);
    }
  }
  scrollTrack(e, a = !1) {
    var g;
    const t = this.renderRoot.querySelector(".slider-track");
    if (!t) return;
    const i = t.scrollWidth - t.clientWidth;
    if (i <= 4) return;
    const r = getComputedStyle(this).direction === "rtl", o = t.querySelector(".slider-slide"), h = parseFloat(getComputedStyle(t).columnGap || "12") || 12, f = o ? Math.round(o.getBoundingClientRect().width + h) : Math.max(210, t.clientWidth * 0.72), b = e === "next" ? r ? -1 : 1 : r ? 1 : -1, v = (g = window.matchMedia) == null ? void 0 : g.call(window, "(prefers-reduced-motion: reduce)").matches;
    if (a && e === "next" && Math.abs(t.scrollLeft) >= i - 12) {
      t.scrollTo({ left: 0, behavior: v ? "auto" : "smooth" });
      return;
    }
    t.scrollBy({
      left: f * b,
      behavior: v ? "auto" : "smooth"
    });
  }
  resolveItems(e) {
    return e.dataSource === "manual" ? e.manualItems.slice(0, e.limit) : e.dataSource === "dynamic" ? this.dynamicItems.slice(0, e.limit) : (this.dynamicItems.length > 0 ? this.dynamicItems : e.manualItems).slice(
      0,
      e.limit
    );
  }
  renderSkeletons() {
    return n`
      <div class="slider-track" aria-busy="true">
        ${[0, 1, 2, 3].map(
      () => n`
            <div class="slider-slide">
              <div class="skeleton-card" aria-hidden="true">
                <div class="skeleton-box"></div>
                <div class="skeleton-line"></div>
                <div class="skeleton-line skeleton-line--short"></div>
              </div>
            </div>
          `
    )}
      </div>
    `;
  }
  render() {
    const e = p(this.config), a = this.resolveItems(e);
    if (!this.loadingDynamic && a.length === 0)
      return l;
    const t = _(e.theme);
    return n`
      <section
        class="slider-shell"
        style=${t || l}
        aria-labelledby=${e.heading ? this.headingId : l}
      >
        <div class="slider-inner">
          <header class="slider-header">
            <div class="header-copy">
              ${e.heading ? n`<h2 id=${this.headingId} class="slider-heading">${e.heading}</h2>` : l}
              ${e.subtitle ? n`<p class="slider-subtitle">${e.subtitle}</p>` : l}
            </div>
            <div class="header-actions">
              ${e.viewAll ? n`
                    <a class="view-all-link" href=${e.viewAll.url}>
                      <span>${e.viewAll.label}</span>
                      ${w()}
                    </a>
                  ` : l}
              ${e.autoPlay && a.length > 1 ? n`
                    <button
                      type="button"
                      class="nav-btn"
                      aria-label=${this.userPaused ? "تشغيل التمرير التلقائي" : "إيقاف التمرير التلقائي"}
                      aria-pressed=${this.userPaused ? "true" : "false"}
                      @click=${() => {
      this.userPaused = !this.userPaused, this.syncAutoPlay();
    }}
                    >
                      ${this.userPaused ? I() : S()}
                    </button>
                  ` : l}
              <button
                type="button"
                class="nav-btn"
                aria-label="السابق"
                @click=${() => this.scrollTrack("prev")}
              >
                ${P()}
              </button>
              <button
                type="button"
                class="nav-btn"
                aria-label="التالي"
                @click=${() => this.scrollTrack("next")}
              >
                ${$()}
              </button>
            </div>
          </header>

          ${this.loadingDynamic && a.length === 0 ? this.renderSkeletons() : n`
                <div
                  class="slider-track"
                  @mouseenter=${() => {
      this.pointerHover = !0, this.syncAutoPlay();
    }}
                  @mouseleave=${() => {
      this.pointerHover = !1, this.syncAutoPlay();
    }}
                  @focusin=${() => {
      this.focusInside = !0, this.syncAutoPlay();
    }}
                  @focusout=${(i) => {
      const r = i.relatedTarget;
      (!r || !this.renderRoot.contains(r)) && (this.focusInside = !1, this.syncAutoPlay());
    }}
                >
                  ${a.map(
      (i) => n`
                      <div class="slider-slide">
                        ${z({
        item: i,
        cardStyle: e.cardStyle,
        showDigitalBadge: e.showDigitalBadge,
        showRating: e.showRating,
        showAddToCart: e.showAddToCart,
        imageFailed: !!(i.image && this.failedImages.has(i.image)),
        cartState: this.cartStates.get(i.id) ?? "idle",
        onImageError: (r) => this.handleImageError(r),
        onAddToCart: (r) => void this.handleAddToCart(r)
      })}
                      </div>
                    `
    )}
                </div>
              `}
        </div>
      </section>
    `;
  }
};
u.styles = M;
let s = u;
c([
  x({ type: Object })
], s.prototype, "config");
c([
  d()
], s.prototype, "dynamicItems");
c([
  d()
], s.prototype, "loadingDynamic");
c([
  d()
], s.prototype, "failedImages");
c([
  d()
], s.prototype, "cartStates");
c([
  d()
], s.prototype, "userPaused");
typeof s < "u" && s.registerSallaComponent("salla-product-slider");
export {
  s as default
};
