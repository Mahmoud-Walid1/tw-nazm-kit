import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import {
  arrowIcon,
  chevronLeftIcon,
  chevronRightIcon,
  pauseIcon,
  playIcon,
} from '../../lib/icons';
import { themeStyleAttr } from '../../lib/theme-vars';
import { wrapIndex } from '../seasonal-carousel/carousel-math';
import { readOfferBanner } from './config';
import { styles } from './styles';

export default class OfferBanner extends LitElement {
  static override styles = styles;

  @property({ type: Object })
  config?: unknown;

  @state()
  private activeIndex = 0;

  @state()
  private userPaused = false;

  @state()
  private failedImages: Set<string> = new Set();

  @state()
  private failedBgImages: Set<string> = new Set();

  private autoPlayTimer?: number;
  private pointerHover = false;
  private focusInside = false;
  private dragStartX?: number;
  private readonly headingId = 'offer-banner-heading';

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
  }

  protected override willUpdate(changedProperties: PropertyValues<this>): void {
    if (changedProperties.has('config')) {
      this.failedImages = new Set();
      this.failedBgImages = new Set();
      this.activeIndex = 0;
    }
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
    const parsed = readOfferBanner(this.config);
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (
      !parsed.autoPlay ||
      parsed.offers.length <= 1 ||
      this.userPaused ||
      this.pointerHover ||
      this.focusInside ||
      reducedMotion ||
      document.visibilityState !== 'visible'
    ) {
      return;
    }

    this.autoPlayTimer = window.setInterval(() => {
      this.activeIndex = wrapIndex(this.activeIndex + 1, parsed.offers.length);
    }, parsed.autoPlaySeconds * 1000);
  }

  private stepSlide(delta: number, count: number): void {
    if (count <= 1) return;
    this.activeIndex = wrapIndex(this.activeIndex + delta, count);
  }

  private handleKeydown(e: KeyboardEvent, count: number): void {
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

  private applySwipeDelta(dx: number, count: number): void {
    if (count <= 1 || Math.abs(dx) < 36) return;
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

  private handleBgError(bgUrl: string): void {
    if (this.failedBgImages.has(bgUrl)) return;
    const next = new Set(this.failedBgImages);
    next.add(bgUrl);
    this.failedBgImages = next;
  }

  protected override render() {
    const parsed = readOfferBanner(this.config);
    if (parsed.offers.length === 0) {
      return nothing;
    }

    const active = wrapIndex(this.activeIndex, parsed.offers.length);
    const slide = parsed.offers[active];
    const activeImage =
      slide.image && !this.failedImages.has(slide.image) ? slide.image : undefined;
    const activeBg =
      slide.backgroundImage && !this.failedBgImages.has(slide.backgroundImage)
        ? slide.backgroundImage
        : undefined;
    const variant = activeImage ? 'media' : 'editorial';
    const styleAttr = themeStyleAttr(parsed.theme);
    const hasMultiple = parsed.offers.length > 1;

    return html`
      <section
        class="banner-shell"
        style=${styleAttr || nothing}
        aria-labelledby=${this.headingId}
      >
        <div class="banner-inner">
          <div
            class="banner-card"
            data-style=${parsed.layoutStyle}
            data-variant=${variant}
            data-media-pos=${parsed.mediaPosition}
            data-has-bg=${activeBg ? 'true' : 'false'}
            data-overlay=${parsed.overlayStrength}
            data-has-action=${slide.action ? 'true' : 'false'}
            data-slide-index=${active}
            tabindex=${hasMultiple ? '0' : nothing}
            @keydown=${(e: KeyboardEvent) => this.handleKeydown(e, parsed.offers.length)}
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
            @pointerdown=${(e: PointerEvent) => {
              if (e.pointerType !== 'touch') this.dragStartX = e.clientX;
            }}
            @pointerup=${(e: PointerEvent) => {
              if (e.pointerType !== 'touch' && this.dragStartX !== undefined) {
                this.applySwipeDelta(e.clientX - this.dragStartX, parsed.offers.length);
              }
              this.dragStartX = undefined;
            }}
            @touchstart=${(e: TouchEvent) => {
              if (e.touches.length === 1) this.dragStartX = e.touches[0].clientX;
            }}
            @touchend=${(e: TouchEvent) => {
              if (this.dragStartX !== undefined && e.changedTouches.length > 0) {
                this.applySwipeDelta(
                  e.changedTouches[0].clientX - this.dragStartX,
                  parsed.offers.length,
                );
              }
              this.dragStartX = undefined;
            }}
          >
            ${activeBg
              ? html`
                  <div class="banner-bg-layer" aria-hidden="true">
                    <img
                      class="banner-bg-image"
                      src=${activeBg}
                      alt=""
                      decoding="async"
                      @error=${() => this.handleBgError(activeBg)}
                    />
                    <div class="banner-bg-scrim"></div>
                  </div>
                `
              : nothing}

            <div class="banner-content">
              <div class="banner-copy">
                ${activeImage || activeBg || parsed.layoutStyle === 'spotlight'
                  ? html`<span class="banner-rule" aria-hidden="true"></span>`
                  : nothing}
                <h2 id=${this.headingId} class="banner-heading">${slide.heading}</h2>
                ${slide.description
                  ? html`<p class="banner-description">${slide.description}</p>`
                  : nothing}
              </div>
              ${slide.action
                ? html`
                    <div class="banner-action-wrap">
                      <a class="banner-action" href=${slide.action.url}>
                        <span class="banner-action-label">${slide.action.label}</span>
                        ${arrowIcon('action-icon')}
                      </a>
                    </div>
                  `
                : nothing}
            </div>
            ${activeImage
              ? html`
                  <div class="banner-media" aria-hidden="true">
                    <img
                      class="banner-image"
                      src=${activeImage}
                      alt=""
                      decoding="async"
                      @error=${() => this.handleImageError(activeImage)}
                    />
                  </div>
                `
              : nothing}
          </div>

          ${hasMultiple && parsed.controlsMode !== 'none'
            ? html`
                <div class="banner-controls">
                  <button
                    type="button"
                    class="banner-ctrl-btn"
                    aria-label="العرض السابق"
                    @click=${() => this.stepSlide(-1, parsed.offers.length)}
                  >
                    ${chevronLeftIcon()}
                  </button>

                  ${parsed.controlsMode === 'full'
                    ? html`
                        <div class="banner-dots">
                          ${parsed.offers.map(
                            (item, idx) => html`
                              <button
                                type="button"
                                class="banner-dot-btn"
                                aria-label=${`عرض ${item.heading}`}
                                aria-current=${idx === active ? 'true' : 'false'}
                                @click=${() => {
                                  this.activeIndex = idx;
                                }}
                              >
                                <span class="banner-dot" aria-hidden="true"></span>
                              </button>
                            `,
                          )}
                        </div>
                      `
                    : nothing}

                  ${parsed.autoPlay
                    ? html`
                        <button
                          type="button"
                          class="banner-ctrl-btn"
                          aria-label=${this.userPaused
                            ? 'تشغيل التمرير التلقائي'
                            : 'إيقاف التمرير التلقائي'}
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
                    class="banner-ctrl-btn"
                    aria-label="العرض التالي"
                    @click=${() => this.stepSlide(1, parsed.offers.length)}
                  >
                    ${chevronRightIcon()}
                  </button>
                </div>
              `
            : nothing}
        </div>
      </section>
    `;
  }
}
