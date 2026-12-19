import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { arrowIcon, chevronLeftIcon, chevronRightIcon, pauseIcon, playIcon } from '../../lib/icons';
import { renderProductCard, type CartButtonState } from '../../lib/product-card-template';
import type { ProductCardData } from '../../lib/product-normalize';
import { addSallaProductToCart, fetchSallaProducts } from '../../lib/salla-products';
import { themeStyleAttr } from '../../lib/theme-vars';
import { readProductSlider, type ProductSliderConfig } from './config';
import { styles } from './styles';

export default class ProductSlider extends LitElement {
  static override styles = styles;

  @property({ type: Object })
  config?: unknown;

  @state()
  private dynamicItems: ProductCardData[] = [];

  @state()
  private loadingDynamic = false;

  @state()
  private failedImages: Set<string> = new Set();

  @state()
  private cartStates: Map<string, CartButtonState> = new Map();

  @state()
  private userPaused = false;

  private fetchSequence = 0;
  private autoPlayTimer?: number;
  private pointerHover = false;
  private focusInside = false;
  private cartTimers: Map<string, number> = new Map();
  private readonly headingId = 'product-slider-heading';

  private readonly handleVisibilityChange = () => {
    this.syncAutoPlay();
  };

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    this.clearAutoPlay();
    for (const timerId of this.cartTimers.values()) {
      window.clearTimeout(timerId);
    }
    this.cartTimers.clear();
  }

  protected override updated(): void {
    this.syncAutoPlay();
  }

  private clearAutoPlay(): void {
    if (this.autoPlayTimer !== undefined) {
      window.clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = undefined;
    }
  }

  private syncAutoPlay(): void {
    this.clearAutoPlay();
    const parsed = readProductSlider(this.config);
    const items = this.resolveItems(parsed);
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (
      !parsed.autoPlay ||
      items.length <= 1 ||
      this.userPaused ||
      this.pointerHover ||
      this.focusInside ||
      reducedMotion ||
      document.visibilityState !== 'visible'
    ) {
      return;
    }

    this.autoPlayTimer = window.setInterval(() => {
      this.scrollTrack('next', true);
    }, parsed.autoPlaySeconds * 1000);
  }

  protected override willUpdate(changedProperties: PropertyValues<this>): void {
    if (changedProperties.has('config')) {
      this.failedImages = new Set();
      const parsed = readProductSlider(this.config);
      void this.syncProducts(parsed);
    }
  }

  private async syncProducts(parsed: ProductSliderConfig): Promise<void> {
    const seq = ++this.fetchSequence;

    if (parsed.dataSource === 'manual') {
      this.loadingDynamic = false;
      this.dynamicItems = [];
      return;
    }

    this.loadingDynamic = true;
    const result = await fetchSallaProducts({
      source: parsed.sallaSource,
      categoryIds: parsed.categoryIds,
      productIds: parsed.productIds,
      limit: parsed.limit,
      defaultBadge: parsed.showDigitalBadge ? parsed.defaultDigitalBadge : undefined,
    });

    if (seq !== this.fetchSequence) return;
    this.dynamicItems = result.items;
    this.loadingDynamic = false;
  }

  private handleImageError(imageUrl: string): void {
    if (this.failedImages.has(imageUrl)) return;
    const next = new Set(this.failedImages);
    next.add(imageUrl);
    this.failedImages = next;
  }

  private async handleAddToCart(item: ProductCardData): Promise<void> {
    if (!item.sallaProductId || !item.inStock) return;
    if (this.cartStates.get(item.id) === 'loading') return;

    const next = new Map(this.cartStates);
    next.set(item.id, 'loading');
    this.cartStates = next;

    const added = await addSallaProductToCart(item.sallaProductId);
    const after = new Map(this.cartStates);
    after.set(item.id, added ? 'added' : 'idle');
    this.cartStates = after;

    if (added) {
      const prevTimer = this.cartTimers.get(item.id);
      if (prevTimer !== undefined) window.clearTimeout(prevTimer);
      const timerId = window.setTimeout(() => {
        const reset = new Map(this.cartStates);
        reset.set(item.id, 'idle');
        this.cartStates = reset;
        this.cartTimers.delete(item.id);
      }, 2200);
      this.cartTimers.set(item.id, timerId);
    }
  }

  private scrollTrack(direction: 'prev' | 'next', wrapAtEdge = false): void {
    const track = this.renderRoot.querySelector<HTMLElement>('.slider-track');
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 4) return;

    const isRtl = getComputedStyle(this).direction === 'rtl';
    const firstSlide = track.querySelector<HTMLElement>('.slider-slide');
    const gap = parseFloat(getComputedStyle(track).columnGap || '12') || 12;
    const step = firstSlide
      ? Math.round(firstSlide.getBoundingClientRect().width + gap)
      : Math.max(210, track.clientWidth * 0.72);
    const sign = direction === 'next' ? (isRtl ? -1 : 1) : isRtl ? 1 : -1;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (wrapAtEdge && direction === 'next' && Math.abs(track.scrollLeft) >= maxScroll - 12) {
      track.scrollTo({ left: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      return;
    }

    track.scrollBy({
      left: step * sign,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }

  private resolveItems(parsed: ProductSliderConfig): ProductCardData[] {
    if (parsed.dataSource === 'manual') return parsed.manualItems.slice(0, parsed.limit);
    if (parsed.dataSource === 'dynamic') return this.dynamicItems.slice(0, parsed.limit);
    return (this.dynamicItems.length > 0 ? this.dynamicItems : parsed.manualItems).slice(
      0,
      parsed.limit,
    );
  }

  private renderSkeletons() {
    return html`
      <div class="slider-track" aria-busy="true">
        ${[0, 1, 2, 3].map(
          () => html`
            <div class="slider-slide">
              <div class="skeleton-card" aria-hidden="true">
                <div class="skeleton-box"></div>
                <div class="skeleton-line"></div>
                <div class="skeleton-line skeleton-line--short"></div>
              </div>
            </div>
          `,
        )}
      </div>
    `;
  }

  protected override render() {
    const parsed = readProductSlider(this.config);
    const items = this.resolveItems(parsed);

    if (!this.loadingDynamic && items.length === 0) {
      return nothing;
    }

    const styleAttr = themeStyleAttr(parsed.theme);

    return html`
      <section
        class="slider-shell"
        style=${styleAttr || nothing}
        aria-labelledby=${parsed.heading ? this.headingId : nothing}
      >
        <div class="slider-inner">
          <header class="slider-header">
            <div class="header-copy">
              ${parsed.heading
                ? html`<h2 id=${this.headingId} class="slider-heading">${parsed.heading}</h2>`
                : nothing}
              ${parsed.subtitle
                ? html`<p class="slider-subtitle">${parsed.subtitle}</p>`
                : nothing}
            </div>
            <div class="header-actions">
              ${parsed.viewAll
                ? html`
                    <a class="view-all-link" href=${parsed.viewAll.url}>
                      <span>${parsed.viewAll.label}</span>
                      ${arrowIcon()}
                    </a>
                  `
                : nothing}
              ${parsed.autoPlay && items.length > 1
                ? html`
                    <button
                      type="button"
                      class="nav-btn"
                      aria-label=${this.userPaused ? 'تشغيل التمرير التلقائي' : 'إيقاف التمرير التلقائي'}
                      aria-pressed=${this.userPaused ? 'true' : 'false'}
                      @click=${() => {
                        this.userPaused = !this.userPaused;
                        this.syncAutoPlay();
                      }}
                    >
                      ${this.userPaused ? playIcon() : pauseIcon()}
                    </button>
                  `
                : nothing}
              <button
                type="button"
                class="nav-btn"
                aria-label="السابق"
                @click=${() => this.scrollTrack('prev')}
              >
                ${chevronLeftIcon()}
              </button>
              <button
                type="button"
                class="nav-btn"
                aria-label="التالي"
                @click=${() => this.scrollTrack('next')}
              >
                ${chevronRightIcon()}
              </button>
            </div>
          </header>

          ${this.loadingDynamic && items.length === 0
            ? this.renderSkeletons()
            : html`
                <div
                  class="slider-track"
                  @mouseenter=${() => {
                    this.pointerHover = true;
                    this.syncAutoPlay();
                  }}
                  @mouseleave=${() => {
                    this.pointerHover = false;
                    this.syncAutoPlay();
                  }}
                  @focusin=${() => {
                    this.focusInside = true;
                    this.syncAutoPlay();
                  }}
                  @focusout=${(e: FocusEvent) => {
                    const related = e.relatedTarget as Node | null;
                    if (!related || !this.renderRoot.contains(related)) {
                      this.focusInside = false;
                      this.syncAutoPlay();
                    }
                  }}
                >
                  ${items.map(
                    (item) => html`
                      <div class="slider-slide">
                        ${renderProductCard({
                          item,
                          cardStyle: parsed.cardStyle,
                          showDigitalBadge: parsed.showDigitalBadge,
                          showRating: parsed.showRating,
                          showAddToCart: parsed.showAddToCart,
                          imageFailed: Boolean(item.image && this.failedImages.has(item.image)),
                          cartState: this.cartStates.get(item.id) ?? 'idle',
                          onImageError: (url) => this.handleImageError(url),
                          onAddToCart: (target) => void this.handleAddToCart(target),
                        })}
                      </div>
                    `,
                  )}
                </div>
              `}
        </div>
      </section>
    `;
  }
}
