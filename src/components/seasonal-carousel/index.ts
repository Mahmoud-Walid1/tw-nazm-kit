import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import {
  arrowIcon,
  chevronLeftIcon,
  chevronRightIcon,
  pauseIcon,
  playIcon,
} from '../../lib/icons';
import { renderProductCard, type CartButtonState } from '../../lib/product-card-template';
import type { ProductCardData } from '../../lib/product-normalize';
import { addSallaProductToCart, fetchSallaProducts } from '../../lib/salla-products';
import { themeStyleAttr } from '../../lib/theme-vars';
import { relativeOffset, wrapIndex } from './carousel-math';
import { readSeasonalCarousel, type SeasonalCarouselConfig } from './config';
import { styles } from './styles';

export default class SeasonalCarousel extends LitElement {
  static override styles = styles;

  @property({ type: Object })
  config?: unknown;

  @state()
  private dynamicItems: ProductCardData[] = [];

  @state()
  private loadingDynamic = false;

  @state()
  private activeIndex = 0;

  @state()
  private userPaused = false;

  @state()
  private pointerHover = false;

  @state()
  private focusInside = false;

  @state()
  private bgFailed = false;

  @state()
  private failedImages: Set<string> = new Set();

  @state()
  private cartStates: Map<string, CartButtonState> = new Map();

  private fetchSequence = 0;
  private autoPlayTimer?: number;
  private dragStartX?: number;
  private cartTimers: Map<string, number> = new Map();
  private readonly headingId = 'seasonal-carousel-heading';

  private readonly handleVisibilityChange = () => {
    this.syncAutoPlay();
  };

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
    this.syncAutoPlay();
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

  protected override willUpdate(changedProperties: PropertyValues<this>): void {
    if (changedProperties.has('config')) {
      this.failedImages = new Set();
      this.bgFailed = false;
      this.activeIndex = 0;
      const parsed = readSeasonalCarousel(this.config);
      void this.syncProducts(parsed);
    }
  }

  protected override updated(): void {
    this.syncAutoPlay();
  }

  private async syncProducts(parsed: SeasonalCarouselConfig): Promise<void> {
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

  private resolveItems(parsed: SeasonalCarouselConfig): ProductCardData[] {
    if (parsed.dataSource === 'manual') return parsed.manualItems.slice(0, parsed.limit);
    if (parsed.dataSource === 'dynamic') return this.dynamicItems.slice(0, parsed.limit);
    return (this.dynamicItems.length > 0 ? this.dynamicItems : parsed.manualItems).slice(
      0,
      parsed.limit,
    );
  }

  private clearAutoPlay(): void {
    if (this.autoPlayTimer !== undefined) {
      window.clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = undefined;
    }
  }

  private syncAutoPlay(): void {
    this.clearAutoPlay();
    const parsed = readSeasonalCarousel(this.config);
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
      this.activeIndex = wrapIndex(this.activeIndex + 1, items.length);
    }, parsed.autoPlaySeconds * 1000);
  }

  private stepSlide(delta: number, count: number): void {
    if (count <= 1) return;
    this.activeIndex = wrapIndex(this.activeIndex + delta, count);
  }

  private handleStageKeydown(e: KeyboardEvent, count: number): void {
    if (count <= 1) return;
    const isRtl = getComputedStyle(this).direction === 'rtl';
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      this.stepSlide(isRtl ? -1 : 1, count);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      this.stepSlide(isRtl ? 1 : -1, count);
    }
  }

  private handlePointerDown(e: PointerEvent): void {
    this.dragStartX = e.clientX;
  }

  private handlePointerUp(e: PointerEvent, count: number): void {
    if (this.dragStartX === undefined || count <= 1) return;
    const dx = e.clientX - this.dragStartX;
    this.dragStartX = undefined;
    this.applySwipeDelta(dx, count);
  }

  private handleTouchStart(e: TouchEvent): void {
    if (e.touches.length === 1) {
      this.dragStartX = e.touches[0].clientX;
    }
  }

  private handleTouchEnd(e: TouchEvent, count: number): void {
    if (this.dragStartX === undefined || count <= 1 || e.changedTouches.length === 0) return;
    const dx = e.changedTouches[0].clientX - this.dragStartX;
    this.dragStartX = undefined;
    this.applySwipeDelta(dx, count);
  }

  private applySwipeDelta(dx: number, count: number): void {
    if (Math.abs(dx) < 38) return;
    const isRtl = getComputedStyle(this).direction === 'rtl';
    const nextDelta = dx < 0 ? (isRtl ? -1 : 1) : isRtl ? 1 : -1;
    this.stepSlide(nextDelta, count);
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

  private slotAttribute(offset: number): string {
    if (offset >= -2 && offset <= 2) return String(offset);
    return 'hidden';
  }

  protected override render() {
    const parsed = readSeasonalCarousel(this.config);
    const items = this.resolveItems(parsed);

    if (!this.loadingDynamic && items.length === 0) {
      return nothing;
    }

    if (this.loadingDynamic && items.length === 0) {
      return html`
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
    }

    const active = wrapIndex(this.activeIndex, Math.max(1, items.length));
    const styleAttr = themeStyleAttr(parsed.theme);
    const activeBg = parsed.backgroundImage && !this.bgFailed ? parsed.backgroundImage : undefined;

    return html`
      <section
        class="seasonal-shell"
        data-stage=${parsed.stageStyle}
        data-card-style=${parsed.cardStyle}
        data-has-bg=${activeBg ? 'true' : 'false'}
        data-overlay=${parsed.overlayStrength}
        style=${styleAttr || nothing}
        aria-labelledby=${parsed.heading ? this.headingId : nothing}
      >
        ${activeBg
          ? html`
              <div class="seasonal-bg-layer" aria-hidden="true">
                <img
                  class="seasonal-bg-image"
                  src=${activeBg}
                  alt=""
                  decoding="async"
                  @error=${() => {
                    this.bgFailed = true;
                  }}
                />
                <div class="seasonal-bg-scrim"></div>
              </div>
            `
          : nothing}

        <div class="seasonal-inner">
          ${parsed.heading || parsed.subtitle
            ? html`
                <header class="seasonal-header">
                  ${parsed.heading
                    ? html`<h2 id=${this.headingId} class="seasonal-heading">${parsed.heading}</h2>`
                    : nothing}
                  ${parsed.subtitle
                    ? html`<p class="seasonal-subtitle">${parsed.subtitle}</p>`
                    : nothing}
                </header>
              `
            : nothing}

          <div
            class="seasonal-stage"
            role="region"
            aria-roledescription="carousel"
            aria-label=${parsed.heading || 'العرض الموسمي'}
            tabindex="0"
            @keydown=${(e: KeyboardEvent) => this.handleStageKeydown(e, items.length)}
            @focusin=${() => {
              this.focusInside = true;
            }}
            @focusout=${(e: FocusEvent) => {
              const related = e.relatedTarget as Node | null;
              if (!related || !this.renderRoot.contains(related)) {
                this.focusInside = false;
              }
            }}
          >
            <div
              class="stage-viewport"
              @mouseleave=${() => {
                this.pointerHover = false;
              }}
              @pointerdown=${(e: PointerEvent) => this.handlePointerDown(e)}
              @pointerup=${(e: PointerEvent) => this.handlePointerUp(e, items.length)}
              @touchstart=${(e: TouchEvent) => this.handleTouchStart(e)}
              @touchend=${(e: TouchEvent) => this.handleTouchEnd(e, items.length)}
            >
              ${items.map((item, idx) => {
                const offset = relativeOffset(idx, active, items.length);
                const slot = this.slotAttribute(offset);
                const isCenter = offset === 0;

                return html`
                  <div
                    class="stage-slot"
                    data-slot=${slot}
                    aria-hidden=${isCenter ? 'false' : 'true'}
                    @mouseenter=${() => {
                      if (isCenter) this.pointerHover = true;
                    }}
                    @mouseleave=${() => {
                      if (isCenter) this.pointerHover = false;
                    }}
                    @click=${() => {
                      if (!isCenter && slot !== 'hidden') {
                        this.activeIndex = idx;
                      }
                    }}
                  >
                    ${renderProductCard({
                      item,
                      cardStyle: parsed.cardStyle,
                      showDigitalBadge: parsed.showDigitalBadge,
                      showRating: parsed.showRating,
                      showAddToCart: parsed.showAddToCart,
                      imageFailed: Boolean(item.image && this.failedImages.has(item.image)),
                      cartState: this.cartStates.get(item.id) ?? 'idle',
                      disableNavigation: !isCenter,
                      onImageError: (url) => this.handleImageError(url),
                      onAddToCart: (target) => void this.handleAddToCart(target),
                    })}
                  </div>
                `;
              })}
            </div>

            ${items.length > 1 && parsed.controlsMode !== 'none'
              ? html`
                  <div class="stage-controls">
                    <button
                      type="button"
                      class="stage-btn"
                      aria-label="السابق"
                      @click=${() => this.stepSlide(-1, items.length)}
                    >
                      ${chevronLeftIcon()}
                    </button>

                    ${parsed.controlsMode === 'full'
                      ? items.length <= 5
                        ? html`
                            <div class="stage-dots">
                              ${items.map(
                                (item, idx) => html`
                                  <button
                                    type="button"
                                    class="stage-dot-btn"
                                    aria-label=${`عرض ${item.title}`}
                                    aria-current=${idx === active ? 'true' : 'false'}
                                    @click=${() => {
                                      this.activeIndex = idx;
                                    }}
                                  >
                                    <span class="stage-dot" aria-hidden="true"></span>
                                  </button>
                                `,
                              )}
                            </div>
                          `
                        : html`
                            <div
                              class="stage-progress"
                              aria-label=${`المنتج ${active + 1} من ${items.length}`}
                            >
                              <span class="stage-progress-count" dir="ltr">
                                ${active + 1} / ${items.length}
                              </span>
                              <span class="stage-progress-track" aria-hidden="true">
                                <span
                                  class="stage-progress-fill"
                                  style=${`width:${((active + 1) / items.length) * 100}%`}
                                ></span>
                              </span>
                            </div>
                          `
                      : nothing}

                    ${parsed.autoPlay
                      ? html`
                          <button
                            type="button"
                            class="stage-btn"
                            aria-label=${this.userPaused ? 'تشغيل التمرير التلقائي' : 'إيقاف التمرير التلقائي'}
                            aria-pressed=${this.userPaused ? 'true' : 'false'}
                            @click=${() => {
                              this.userPaused = !this.userPaused;
                            }}
                          >
                            ${this.userPaused ? playIcon() : pauseIcon()}
                          </button>
                        `
                      : nothing}

                    <button
                      type="button"
                      class="stage-btn"
                      aria-label="التالي"
                      @click=${() => this.stepSlide(1, items.length)}
                    >
                      ${chevronRightIcon()}
                    </button>
                  </div>
                `
              : nothing}
          </div>

          ${parsed.viewAll
            ? html`
                <div class="stage-footer-action">
                  <a class="view-all-link" href=${parsed.viewAll.url}>
                    <span>${parsed.viewAll.label}</span>
                    ${arrowIcon()}
                  </a>
                </div>
              `
            : nothing}
        </div>
      </section>
    `;
  }
}
