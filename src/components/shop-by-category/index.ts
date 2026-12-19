import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import {
  arrowIcon,
  chevronLeftIcon,
  chevronRightIcon,
  gridFallbackIcon,
  pauseIcon,
  playIcon,
} from '../../lib/icons';
import { themeStyleAttr } from '../../lib/theme-vars';
import { readCategorySection, type CategoryCard } from './config';
import { styles } from './styles';

export default class ShopByCategory extends LitElement {
  static override styles = styles;

  @property({ type: Object })
  config?: unknown;

  @state()
  private failedImages: Set<string> = new Set();

  @state()
  private hasOverflow = false;

  @state()
  private userPaused = false;

  private autoPlayTimer?: number;
  private resizeObserver?: ResizeObserver;
  private pointerHover = false;
  private focusInside = false;
  private readonly headingId = 'shop-by-category-heading';

  private readonly handleResize = () => {
    this.measureOverflow();
  };

  private readonly handleVisibilityChange = () => {
    this.syncAutoPlay();
  };

  override connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener('resize', this.handleResize);
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener('resize', this.handleResize);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    this.resizeObserver?.disconnect();
    this.resizeObserver = undefined;
    this.clearAutoPlay();
  }

  protected override firstUpdated(): void {
    const shell = this.renderRoot.querySelector<HTMLElement>('.section-shell');
    if (shell && typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => {
        this.measureOverflow();
      });
      this.resizeObserver.observe(shell);
    }
    this.measureOverflow();
  }

  protected override willUpdate(changedProperties: PropertyValues<this>): void {
    if (changedProperties.has('config') && this.failedImages.size > 0) {
      this.failedImages = new Set();
    }
  }

  protected override updated(): void {
    this.measureOverflow();
    this.syncAutoPlay();
  }

  private measureOverflow(): void {
    const track = this.renderRoot.querySelector<HTMLElement>('.category-grid');
    if (!track) return;

    const nextOverflow = track.scrollWidth - track.clientWidth > 6;
    if (this.hasOverflow !== nextOverflow) {
      this.hasOverflow = nextOverflow;
    }
  }

  private clearAutoPlay(): void {
    if (this.autoPlayTimer !== undefined) {
      window.clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = undefined;
    }
  }

  private syncAutoPlay(): void {
    this.clearAutoPlay();
    const parsed = readCategorySection(this.config);
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (
      !parsed.autoPlay ||
      !this.hasOverflow ||
      parsed.items.length <= 1 ||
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

  private scrollTrack(direction: 'prev' | 'next', wrapAtEdge = false): void {
    const track = this.renderRoot.querySelector<HTMLElement>('.category-grid');
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 6) return;

    const isRtl = getComputedStyle(this).direction === 'rtl';
    const firstItem = track.querySelector<HTMLElement>('.category-item');
    const gap = parseFloat(getComputedStyle(track).columnGap || '12') || 12;
    const step = firstItem
      ? Math.round(firstItem.getBoundingClientRect().width + gap)
      : Math.max(220, track.clientWidth * 0.72);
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

  private handleImageError(imageUrl: string): void {
    if (this.failedImages.has(imageUrl)) return;
    const next = new Set(this.failedImages);
    next.add(imageUrl);
    this.failedImages = next;
  }

  private renderFallbackMedia() {
    return html`
      <div class="card-fallback" aria-hidden="true">
        <div class="fallback-frame">${gridFallbackIcon()}</div>
      </div>
    `;
  }

  private renderCardMedia(imageUrl: string | undefined, title: string) {
    if (!imageUrl || this.failedImages.has(imageUrl)) {
      return this.renderFallbackMedia();
    }

    return html`
      <img
        class="card-image"
        src=${imageUrl}
        alt=${title}
        loading="lazy"
        decoding="async"
        @error=${() => this.handleImageError(imageUrl)}
      />
    `;
  }

  private renderCard(item: CategoryCard) {
    return html`
      <li class="category-item">
        <a class="category-card" href=${item.url}>
          <div class="card-media">${this.renderCardMedia(item.image, item.title)}</div>
          <div class="card-body">
            <span class="card-title">${item.title}</span>
            <span class="card-cue" aria-hidden="true">${arrowIcon()}</span>
          </div>
        </a>
      </li>
    `;
  }

  protected override render() {
    const { heading, items, layoutStyle, displayMode, desktopColumns, autoPlay, theme } =
      readCategorySection(this.config);

    if (items.length === 0) {
      return nothing;
    }

    const styleAttr = themeStyleAttr(theme);

    return html`
      <section
        class="section-shell"
        data-style=${layoutStyle}
        data-display=${displayMode}
        data-many=${items.length >= 6 ? 'true' : 'false'}
        style=${styleAttr || nothing}
        aria-labelledby=${heading ? this.headingId : nothing}
      >
        <div class="section-inner">
          ${heading || this.hasOverflow
            ? html`
                <header class="section-header">
                  ${heading
                    ? html`<h2 id=${this.headingId} class="section-heading">${heading}</h2>`
                    : html`<span></span>`}
                  ${this.hasOverflow
                    ? html`
                        <div class="header-actions">
                          ${autoPlay
                            ? html`
                                <button
                                  type="button"
                                  class="nav-btn"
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
                      `
                    : nothing}
                </header>
              `
            : nothing}
          <ul
            class="category-grid"
            role="list"
            data-count=${items.length}
            data-cols=${desktopColumns}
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
            ${items.map((item) => this.renderCard(item))}
          </ul>
        </div>
      </section>
    `;
  }
}
