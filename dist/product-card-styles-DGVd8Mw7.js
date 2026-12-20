import { nothing as e, html as o, css as m } from "lit";
import { q as f, u as y, v as w, j as _, k as $, l as S, i as z, t as u, w as A, b, a as D, c as k, d as x, e as h, r as P } from "./theme-vars-BYL3ouGi.js";
import { n as C } from "./salla-products-CWWRisER.js";
function v(r, a) {
  return r ? r.isSar ? o`<span>${r.amount}</span>${z()}` : o`<span>${r.currency ? `${r.amount} ${r.currency}` : r.amount}</span>` : o`<span>${a ?? ""}</span>`;
}
function M(r) {
  var s, p;
  const { item: a } = r, c = r.cardStyle ?? "elevated", d = c === "poster", n = !!(a.image && !r.imageFailed), i = r.showDigitalBadge ? a.badge : void 0, g = r.showAddToCart && a.isDynamic && !!a.sallaProductId, l = r.showRating && a.rating ? o`
          <div class="product-rating" aria-label=${`التقييم ${a.rating} من 5`}>
            ${f()}
            <span>${a.rating}</span>
            ${a.ratingCount ? o`<span class="product-rating-count">(${a.ratingCount})</span>` : e}
          </div>
        ` : e;
  return o`
    <article
      class="product-card"
      data-card-style=${c}
      data-in-stock=${a.inStock ? "true" : "false"}
    >
      <a
        class="product-media-wrap"
        href=${a.url}
        tabindex=${r.disableNavigation ? "-1" : "0"}
        @click=${(t) => {
    r.disableNavigation && t.preventDefault();
  }}
      >
        ${n ? o`
              <img
                class="product-image"
                src=${a.image}
                alt=${a.title}
                loading="lazy"
                decoding="async"
                @error=${() => r.onImageError(a.image)}
              />
            ` : o`<div class="product-fallback" aria-hidden="true">${y()}</div>`}

        <div class="product-badges">
          ${i ? o`
                <span class="product-pill product-pill--digital">
                  ${w()}
                  <span>${i}</span>
                </span>
              ` : o`<span></span>`}
          ${a.inStock ? a.discountPercent ? o`<span class="product-pill product-pill--discount">-${a.discountPercent}%</span>` : e : o`<span class="product-pill product-pill--soldout">نفد المخزون</span>`}
        </div>
        ${d ? e : l}
      </a>

      <div class="product-body">
        ${d ? l : e}

        <a
          class="product-title-link"
          href=${a.url}
          tabindex=${r.disableNavigation ? "-1" : "0"}
          @click=${(t) => {
    r.disableNavigation && t.preventDefault();
  }}
        >
          ${a.title}
        </a>

        ${a.priceDisplay || a.price || r.showAddToCart ? o`
              <div class="product-footer">
                ${a.priceDisplay || a.price ? o`
                      <div class="product-pricing">
                        <span
                          class="product-price"
                          aria-label=${(s = a.priceDisplay) != null && s.isSar ? `${a.priceDisplay.amount} ريال سعودي` : a.price ?? ""}
                        >
                          ${v(a.priceDisplay, a.price)}
                        </span>
                        ${a.regularPriceDisplay || a.regularPrice ? o`
                              <span
                                class="product-regular-price"
                                aria-label=${(p = a.regularPriceDisplay) != null && p.isSar ? `السعر السابق ${a.regularPriceDisplay.amount} ريال سعودي` : a.regularPrice ?? ""}
                              >
                                ${v(a.regularPriceDisplay, a.regularPrice)}
                              </span>
                            ` : e}
                      </div>
                    ` : o`<span></span>`}
                ${r.showAddToCart ? o`
                      <div class="product-cta-row">
                        ${g ? o`
                              <button
                                type="button"
                                class="product-cta"
                                data-state=${r.cartState}
                                ?disabled=${!a.inStock || r.cartState === "loading"}
                                @click=${(t) => {
    t.stopPropagation(), r.onAddToCart(a);
  }}
                              >
                                ${r.cartState === "loading" ? o`<span class="cta-spinner" aria-hidden="true"></span><span>جاري</span>` : r.cartState === "added" ? o`${_()}<span>أُضيف</span>` : a.inStock ? o`${$()}<span>أضف للسلة</span>` : o`<span>غير متوفر</span>`}
                              </button>
                            ` : o`
                              <a
                                class="product-cta"
                                href=${a.url}
                                tabindex=${r.disableNavigation ? "-1" : "0"}
                                @click=${(t) => {
    r.disableNavigation && t.preventDefault();
  }}
                              >
                                <span>${a.inStock ? "عرض" : "نفد"}</span>
                                ${S()}
                              </a>
                            `}
                      </div>
                    ` : e}
              </div>
            ` : e}
      </div>
    </article>
  `;
}
const I = ["hybrid", "dynamic", "manual"], T = ["latest", "offers", "categories", "selected"], B = ["poster", "elevated", "bordered", "soft"];
function N(r) {
  const a = P(r), c = u(a.viewAllLabel).slice(0, 32), d = A(a.viewAllUrl), n = b(a.showDigitalBadge, !0), i = u(a.defaultDigitalBadge).slice(0, 28) || "ملف رقمي", l = (Array.isArray(a.manualItems) ? a.manualItems : []).flatMap((s, p) => {
    const t = C(
      s,
      p,
      n ? i : void 0
    );
    return t ? [t] : [];
  }).slice(0, 16);
  return {
    heading: u(a.heading).slice(0, 80),
    subtitle: u(a.subtitle).slice(0, 140),
    viewAll: c && d ? { label: c, url: d } : void 0,
    dataSource: x(a.dataSource, I, "hybrid"),
    sallaSource: x(a.sallaSource, T, "latest"),
    categoryIds: h(a.categoryIds),
    productIds: h(a.productIds),
    limit: k(a.limit, 2, 20, 8),
    manualItems: l,
    cardStyle: x(a.cardStyle, B, "elevated"),
    showDigitalBadge: n,
    defaultDigitalBadge: i,
    showRating: b(a.showRating, !0),
    showAddToCart: b(a.showAddToCart, !0),
    autoPlay: b(a.autoPlay, !0),
    autoPlaySeconds: k(a.autoPlaySeconds, 1, 12, 2),
    theme: D(a)
  };
}
const L = m`
  .product-card {
    position: relative;
    display: flex;
    flex-direction: column;
    block-size: 100%;
    padding: 0;
    background-color: var(--_surface);
    border: 1px solid color-mix(in oklch, var(--_ink) 7%, transparent);
    border-radius: 18px;
    box-shadow:
      0 2px 6px color-mix(in oklch, var(--_ink) 5%, transparent),
      0 14px 32px -12px color-mix(in oklch, var(--_ink) 14%, transparent);
    color: inherit;
    overflow: hidden;
    transition:
      border-color 220ms var(--_ease-out),
      box-shadow 260ms var(--_ease-out),
      transform 240ms var(--_ease-out);
  }

  /* Style: Elevated (default) — solid filled accent CTA */
  .product-card[data-card-style='elevated'] .product-cta:not(:disabled):not([data-state='added']) {
    background-color: var(--_accent);
    color: var(--_accent-ink);
    border-color: transparent;
    box-shadow: 0 6px 16px -6px color-mix(in oklch, var(--_accent) 45%, transparent);
  }

  /* Style: Bordered — architectural double-framed flat card + outline CTA */
  .product-card[data-card-style='bordered'] {
    box-shadow: none;
    border: 2px solid color-mix(in oklch, var(--_accent) 34%, var(--_border));
    border-radius: 14px;
    padding: 8px;
  }

  .product-card[data-card-style='bordered'] .product-media-wrap {
    border-radius: 8px;
    border: 1px solid var(--_border);
  }

  .product-card[data-card-style='bordered'] .product-body {
    padding: 10px 4px 4px;
  }

  .product-card[data-card-style='bordered'] .product-cta:not(:disabled):not([data-state='added']) {
    background-color: transparent;
    border: 1.5px solid var(--_accent);
    color: var(--_accent);
    border-radius: 8px;
  }

  /* Style: Soft — tinted surface container + pill CTA */
  .product-card[data-card-style='soft'] {
    --_soft-bg: var(
      --_user-surface-bg,
      color-mix(in oklch, var(--_accent) 8%, var(--_surface))
    );
    background-color: var(--_soft-bg);
    border: 1px solid color-mix(in oklch, var(--_ink) 8%, var(--_soft-bg));
    border-radius: 22px;
    box-shadow: none;
    padding: 10px;
  }

  .product-card[data-card-style='soft'] .product-media-wrap {
    border-radius: 14px;
  }

  .product-card[data-card-style='soft'] .product-body {
    padding: 10px 4px 4px;
  }

  .product-card[data-card-style='soft'] .product-cta:not(:disabled):not([data-state='added']) {
    border-radius: 999px;
    background-color: var(--bg-primary, oklch(1 0 0));
    color: var(--_accent);
    border-color: color-mix(in oklch, var(--_accent) 18%, transparent);
    box-shadow: 0 2px 8px color-mix(in oklch, var(--_ink) 8%, transparent);
  }

  .product-media-wrap {
    position: relative;
    display: block;
    inline-size: 100%;
    aspect-ratio: 1 / 1;
    background-color: var(--_media-bg);
    overflow: hidden;
    flex-shrink: 0;
  }

  .product-image {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
    transition: transform 420ms var(--_ease-out);
  }

  .product-fallback {
    display: flex;
    align-items: center;
    justify-content: center;
    inline-size: 100%;
    block-size: 100%;
    padding: var(--_space-4);
    background: linear-gradient(
      145deg,
      color-mix(in oklch, var(--_accent) 10%, var(--_media-bg)),
      var(--_media-bg)
    );
    color: var(--_ink-muted);
  }

  .product-fallback .fallback-glyph {
    inline-size: 40px;
    block-size: 40px;
    opacity: 0.48;
  }

  .product-badges {
    position: absolute;
    z-index: 3;
    inset-block-start: var(--_space-3);
    inset-inline: var(--_space-3);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--_space-1);
    pointer-events: none;
  }

  .product-pill {
    display: inline-flex;
    align-items: center;
    gap: var(--_space-1);
    padding-block: 5px;
    padding-inline: 10px;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 700;
    line-height: 1.2;
    backdrop-filter: blur(10px);
    box-shadow: 0 2px 8px oklch(0.08 0.02 250 / 0.18);
  }

  .product-pill--digital {
    background-color: color-mix(in oklch, var(--_accent) 88%, oklch(0.1 0.02 250));
    color: var(--_accent-ink);
    border: 1px solid oklch(1 0 0 / 0.16);
  }

  .product-pill--discount {
    background-color: oklch(0.55 0.21 25);
    color: oklch(0.99 0.005 25);
  }

  .product-pill--soldout {
    background-color: oklch(0.22 0.015 250 / 0.92);
    color: oklch(0.985 0.005 250);
  }

  .product-body {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    gap: 6px;
    padding: 12px 14px 14px;
    min-inline-size: 0;
  }

  .product-rating {
    display: inline-flex;
    align-items: center;
    gap: var(--_space-1);
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--_ink-muted);
  }

  .product-rating .icon-star {
    color: oklch(0.76 0.17 78);
  }

  .product-rating-count {
    font-weight: 400;
    opacity: 0.82;
  }

  .product-media-wrap .product-rating {
    position: absolute;
    z-index: 3;
    inset-block-end: 10px;
    inset-inline-start: 10px;
    padding: 4px 10px;
    border-radius: 999px;
    background-color: oklch(0.99 0.004 250 / 0.92);
    border: 1px solid oklch(0.14 0.02 250 / 0.1);
    color: oklch(0.18 0.02 250);
    backdrop-filter: blur(8px);
    box-shadow: 0 3px 10px oklch(0.08 0.02 250 / 0.18);
    pointer-events: none;
  }

  .product-media-wrap .product-rating-count {
    color: oklch(0.38 0.02 250);
    opacity: 1;
  }

  .product-title-link {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    min-block-size: 2.8em;
    color: var(--_ink);
    font-size: 0.875rem;
    font-weight: 700;
    line-height: 1.4;
    text-decoration: none;
    text-align: start;
    overflow-wrap: anywhere;
    transition: color 180ms var(--_ease-out);
  }

  .product-title-link:focus-visible {
    outline: 2px solid var(--_accent);
    outline-offset: 2px;
    border-radius: 4px;
  }

  .product-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--_space-2);
    margin-block-start: auto;
    padding-block-start: 10px;
    border-block-start: 1px solid color-mix(in oklch, var(--_border) 75%, transparent);
    min-inline-size: 0;
  }

  .product-pricing {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 6px;
    min-inline-size: 0;
    font-variant-numeric: tabular-nums;
  }

  .product-price {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    color: var(--_accent);
    font-size: 1rem;
    font-weight: 800;
    line-height: 1.2;
    white-space: nowrap;
  }

  .product-regular-price {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 2px;
    color: var(--_ink-muted);
    font-size: 0.78125rem;
    font-weight: 500;
    white-space: nowrap;
    opacity: 0.78;
  }

  .product-regular-price::after {
    content: '';
    position: absolute;
    inset-inline: -1px;
    inset-block-start: 52%;
    block-size: 1px;
    background-color: currentColor;
    pointer-events: none;
  }

  .icon-riyal {
    display: inline-block;
    inline-size: 0.9em;
    block-size: 0.95em;
    flex-shrink: 0;
  }

  .product-cta-row {
    flex-shrink: 0;
  }

  .product-cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    inline-size: auto;
    min-block-size: 40px;
    padding-block: 8px;
    padding-inline: 14px;
    background-color: color-mix(in oklch, var(--_accent) 11%, transparent);
    color: var(--_accent);
    border: 1px solid color-mix(in oklch, var(--_accent) 28%, transparent);
    border-radius: 10px;
    font-family: inherit;
    font-size: 0.8125rem;
    font-weight: 700;
    line-height: 1.2;
    white-space: nowrap;
    text-decoration: none;
    cursor: pointer;
    transition:
      background-color 180ms var(--_ease-out),
      color 180ms var(--_ease-out),
      border-color 180ms var(--_ease-out),
      box-shadow 180ms var(--_ease-out),
      transform 140ms var(--_ease-out);
  }

  .product-cta:focus-visible {
    outline: 2px solid var(--_accent);
    outline-offset: 2px;
  }

  .product-cta:active:not(:disabled) {
    transform: scale(0.98);
  }

  .product-cta[data-state='added'] {
    background-color: oklch(0.5 0.14 155);
    border-color: oklch(0.5 0.14 155);
    color: oklch(0.99 0.005 155);
  }

  .product-cta:disabled {
    cursor: not-allowed;
    opacity: 0.65;
  }

  /* Full-bleed Poster Card Style */
  .product-card[data-card-style='poster'] {
    aspect-ratio: 3 / 4;
    min-block-size: 272px;
    border-radius: 20px;
    border: 1px solid oklch(1 0 0 / 0.16);
    background-color: oklch(0.16 0.02 250);
    color: oklch(0.99 0.004 250);
  }

  .product-card[data-card-style='poster'] .product-media-wrap {
    position: absolute;
    inset: 0;
    inline-size: 100%;
    block-size: 100%;
    aspect-ratio: auto;
  }

  .product-card[data-card-style='poster'] .product-media-wrap::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: linear-gradient(
      to top,
      oklch(0.1 0.02 250 / 0.96) 0%,
      oklch(0.1 0.02 250 / 0.8) 38%,
      oklch(0.1 0.02 250 / 0.18) 66%,
      transparent 100%
    );
    pointer-events: none;
  }

  .product-card[data-card-style='poster'] .product-badges {
    inset-block-start: 12px;
    inset-inline: 12px;
  }

  .product-card[data-card-style='poster'] .product-body {
    flex: 0 0 auto;
    margin-block-start: auto;
    padding: 48px 14px 14px;
    background: transparent;
  }

  .product-card[data-card-style='poster'] .product-footer {
    border-block-start-color: oklch(1 0 0 / 0.16);
    padding-block-start: 10px;
    margin-block-start: 6px;
  }

  .product-card[data-card-style='poster'] .product-title-link {
    min-block-size: 0;
    color: oklch(0.99 0.004 250);
    text-shadow: 0 1px 6px oklch(0.08 0.02 250 / 0.5);
  }

  .product-card[data-card-style='poster'] .product-rating {
    align-self: flex-start;
    padding: 3px 9px;
    border-radius: 999px;
    background-color: oklch(0.12 0.02 250 / 0.58);
    border: 1px solid oklch(1 0 0 / 0.16);
    color: oklch(0.99 0.004 250);
    backdrop-filter: blur(6px);
  }

  .product-card[data-card-style='poster'] .product-price {
    color: oklch(0.99 0.004 250);
  }

  .product-card[data-card-style='poster'] .product-regular-price {
    color: oklch(0.84 0.01 250 / 0.86);
  }

  .product-card[data-card-style='poster'] .product-cta {
    background-color: oklch(0.99 0.004 250 / 0.94);
    color: oklch(0.16 0.03 250);
    border-color: transparent;
    font-weight: 800;
    box-shadow: 0 6px 18px -6px oklch(0.05 0.02 250 / 0.5);
  }

  .product-card[data-card-style='poster'] .product-cta[data-state='added'] {
    background-color: oklch(0.5 0.14 155);
    color: oklch(0.99 0.005 155);
  }

  .product-card[data-card-style='poster'] .product-cta:disabled {
    background-color: oklch(0.24 0.02 250 / 0.82);
    color: oklch(0.9 0.01 250);
    opacity: 0.9;
  }

  .cta-spinner {
    inline-size: 16px;
    block-size: 16px;
    border: 2px solid currentColor;
    border-inline-end-color: transparent;
    border-radius: 50%;
    animation: product-spin 0.7s linear infinite;
  }

  @keyframes product-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (hover: hover) and (pointer: fine) {
    .product-card:hover {
      border-color: color-mix(in oklch, var(--_accent) 40%, var(--_border));
      box-shadow: var(--_shadow-hover);
      transform: translateY(-4px);
    }

    .product-card[data-card-style='bordered']:hover {
      border-color: var(--_accent);
      box-shadow: 0 6px 0 -2px color-mix(in oklch, var(--_accent) 24%, transparent);
      transform: translateY(-2px);
    }

    .product-card[data-card-style='soft']:hover {
      background-color: color-mix(in oklch, var(--_ink) 4%, var(--_soft-bg));
      border-color: color-mix(in oklch, var(--_accent) 30%, var(--_soft-bg));
      box-shadow: none;
      transform: translateY(-3px);
    }

    .product-card:hover .product-image {
      transform: scale(1.05);
    }

    .product-card:not([data-card-style='poster']):hover .product-title-link {
      color: var(--_accent);
    }

    .product-card[data-card-style='elevated']
      .product-cta:hover:not(:disabled):not([data-state='added']) {
      background-color: color-mix(in oklch, var(--_accent) 86%, var(--_ink));
    }

    .product-card[data-card-style='bordered']
      .product-cta:hover:not(:disabled):not([data-state='added']),
    .product-card[data-card-style='soft']
      .product-cta:hover:not(:disabled):not([data-state='added']) {
      background-color: var(--_accent);
      border-color: var(--_accent);
      color: var(--_accent-ink);
      box-shadow: 0 6px 16px -6px color-mix(in oklch, var(--_accent) 50%, transparent);
    }

    .product-card[data-card-style='poster']:hover {
      border-color: oklch(1 0 0 / 0.34);
    }

    .product-card[data-card-style='poster']
      .product-cta:hover:not(:disabled):not([data-state='added']) {
      background-color: var(--_accent);
      color: var(--_accent-ink);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .product-card,
    .product-image,
    .product-title-link,
    .product-cta {
      transition: none;
    }

    .product-card:hover {
      transform: none;
    }

    .product-card:hover .product-image {
      transform: none;
    }
  }
`;
export {
  I as D,
  T as S,
  M as a,
  L as p,
  N as r
};
