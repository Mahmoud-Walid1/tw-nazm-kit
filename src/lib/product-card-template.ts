import { html, nothing } from 'lit';
import {
  arrowIcon,
  cartPlusIcon,
  checkIcon,
  digitalBadgeIcon,
  gridFallbackIcon,
  saudiRiyalIcon,
  starIcon,
} from './icons';
import type { DisplayPrice, ProductCardData } from './product-normalize';

function renderPriceValue(display: DisplayPrice | undefined, fallbackText: string | undefined) {
  if (display) {
    if (display.isSar) {
      return html`<span>${display.amount}</span>${saudiRiyalIcon()}`;
    }
    return html`<span>${display.currency ? `${display.amount} ${display.currency}` : display.amount}</span>`;
  }
  return html`<span>${fallbackText ?? ''}</span>`;
}

export type CartButtonState = 'idle' | 'loading' | 'added';

export interface RenderProductCardOptions {
  item: ProductCardData;
  cardStyle?: string;
  showDigitalBadge: boolean;
  showRating: boolean;
  showAddToCart: boolean;
  imageFailed: boolean;
  cartState: CartButtonState;
  disableNavigation?: boolean;
  onImageError: (imageUrl: string) => void;
  onAddToCart: (item: ProductCardData) => void;
}

export function renderProductCard(opts: RenderProductCardOptions) {
  const { item } = opts;
  const cardStyle = opts.cardStyle ?? 'elevated';
  const isPoster = cardStyle === 'poster';
  const hasImage = Boolean(item.image && !opts.imageFailed);
  const badgeText = opts.showDigitalBadge ? item.badge : undefined;
  const canQuickAdd = opts.showAddToCart && item.isDynamic && Boolean(item.sallaProductId);
  const ratingMarkup =
    opts.showRating && item.rating
      ? html`
          <div class="product-rating" aria-label=${`التقييم ${item.rating} من 5`}>
            ${starIcon()}
            <span>${item.rating}</span>
            ${item.ratingCount
              ? html`<span class="product-rating-count">(${item.ratingCount})</span>`
              : nothing}
          </div>
        `
      : nothing;

  return html`
    <article
      class="product-card"
      data-card-style=${cardStyle}
      data-in-stock=${item.inStock ? 'true' : 'false'}
    >
      <a
        class="product-media-wrap"
        href=${item.url}
        tabindex=${opts.disableNavigation ? '-1' : '0'}
        @click=${(e: Event) => {
          if (opts.disableNavigation) e.preventDefault();
        }}
      >
        ${hasImage
          ? html`
              <img
                class="product-image"
                src=${item.image!}
                alt=${item.title}
                loading="lazy"
                decoding="async"
                @error=${() => opts.onImageError(item.image!)}
              />
            `
          : html`<div class="product-fallback" aria-hidden="true">${gridFallbackIcon()}</div>`}

        <div class="product-badges">
          ${badgeText
            ? html`
                <span class="product-pill product-pill--digital">
                  ${digitalBadgeIcon()}
                  <span>${badgeText}</span>
                </span>
              `
            : html`<span></span>`}
          ${!item.inStock
            ? html`<span class="product-pill product-pill--soldout">نفد المخزون</span>`
            : item.discountPercent
              ? html`<span class="product-pill product-pill--discount">-${item.discountPercent}%</span>`
              : nothing}
        </div>
        ${!isPoster ? ratingMarkup : nothing}
      </a>

      <div class="product-body">
        ${isPoster ? ratingMarkup : nothing}

        <a
          class="product-title-link"
          href=${item.url}
          tabindex=${opts.disableNavigation ? '-1' : '0'}
          @click=${(e: Event) => {
            if (opts.disableNavigation) e.preventDefault();
          }}
        >
          ${item.title}
        </a>

        ${item.priceDisplay || item.price || opts.showAddToCart
          ? html`
              <div class="product-footer">
                ${item.priceDisplay || item.price
                  ? html`
                      <div class="product-pricing">
                        <span
                          class="product-price"
                          aria-label=${item.priceDisplay?.isSar
                            ? `${item.priceDisplay.amount} ريال سعودي`
                            : item.price ?? ''}
                        >
                          ${renderPriceValue(item.priceDisplay, item.price)}
                        </span>
                        ${item.regularPriceDisplay || item.regularPrice
                          ? html`
                              <span
                                class="product-regular-price"
                                aria-label=${item.regularPriceDisplay?.isSar
                                  ? `السعر السابق ${item.regularPriceDisplay.amount} ريال سعودي`
                                  : item.regularPrice ?? ''}
                              >
                                ${renderPriceValue(item.regularPriceDisplay, item.regularPrice)}
                              </span>
                            `
                          : nothing}
                      </div>
                    `
                  : html`<span></span>`}
                ${opts.showAddToCart
                  ? html`
                      <div class="product-cta-row">
                        ${canQuickAdd
                          ? html`
                              <button
                                type="button"
                                class="product-cta"
                                data-state=${opts.cartState}
                                ?disabled=${!item.inStock || opts.cartState === 'loading'}
                                @click=${(e: Event) => {
                                  e.stopPropagation();
                                  opts.onAddToCart(item);
                                }}
                              >
                                ${opts.cartState === 'loading'
                                  ? html`<span class="cta-spinner" aria-hidden="true"></span><span>جاري</span>`
                                  : opts.cartState === 'added'
                                    ? html`${checkIcon()}<span>أُضيف</span>`
                                    : !item.inStock
                                      ? html`<span>غير متوفر</span>`
                                      : html`${cartPlusIcon()}<span>أضف للسلة</span>`}
                              </button>
                            `
                          : html`
                              <a
                                class="product-cta"
                                href=${item.url}
                                tabindex=${opts.disableNavigation ? '-1' : '0'}
                                @click=${(e: Event) => {
                                  if (opts.disableNavigation) e.preventDefault();
                                }}
                              >
                                <span>${item.inStock ? 'عرض' : 'نفد'}</span>
                                ${arrowIcon()}
                              </a>
                            `}
                      </div>
                    `
                  : nothing}
              </div>
            `
          : nothing}
      </div>
    </article>
  `;
}
