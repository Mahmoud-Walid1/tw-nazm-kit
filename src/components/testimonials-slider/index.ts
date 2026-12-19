import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import {
  chevronLeftIcon,
  chevronRightIcon,
  pauseIcon,
  playIcon,
  quoteMarkIcon,
  starIcon,
  starOutlineIcon,
  verifiedIcon,
} from '../../lib/icons';
import { themeStyleAttr } from '../../lib/theme-vars';
import {
  readTestimonialsConfig,
  type TestimonialItem,
  type TestimonialsSliderConfig,
} from './config';
import { fetchSallaReviews } from './salla-reviews';
import { styles } from './styles';

export default class TestimonialsSlider extends LitElement {
  static override styles = styles;

  @property({ type: Object })
  config?: unknown;

  @state()
  private dynamicItems: TestimonialItem[] = [];

  @state()
  private loadingDynamic = false;

  @state()
  private failedAvatars: Set<string> = new Set();

  @state()
  private bgFailed = false;

  @state()
  private scrollRatio = 0;

  @state()
  private thumbPercent = 40;

  @state()
  private hasOverflow = false;

  @state()
  private userPaused = false;

  private fetchSeq = 0;
  private autoPlayTimer?: number;
  private pointerHover = false;
  private focusInside = false;
  private readonly headingId = 'testimonials-slider-heading';

  private readonly handleVisibility = () => {
    this.syncAutoPlay();
  };

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener('visibilitychange', this.handleVisibility);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('visibilitychange', this.handleVisibility);
    this.clearAutoPlay();
  }

  protected override willUpdate(changedProperties: PropertyValues<this>): void {
    if (changedProperties.has('config')) {
      this.failedAvatars = new Set();
      this.bgFailed = false;
      const parsed = readTestimonialsConfig(this.config);
      void this.syncReviews(parsed);
    }
  }

  protected override updated(): void {
    this.measureProgress();
    this.syncAutoPlay();
  }

  private async syncReviews(parsed: TestimonialsSliderConfig): Promise<void> {
    const seq = ++this.fetchSeq;
    if (parsed.dataSource === 'manual') {
      this.loadingDynamic = false;
      this.dynamicItems = [];
      return;
    }

    this.loadingDynamic = true;
    const fetched = await fetchSallaReviews(parsed.limit);
    if (seq !== this.fetchSeq) return;
    this.dynamicItems = fetched;
    this.loadingDynamic = false;
  }

  private resolveItems(parsed: TestimonialsSliderConfig): TestimonialItem[] {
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
    const parsed = readTestimonialsConfig(this.config);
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

  private measureProgress(): void {
    const track = this.renderRoot.querySelector<HTMLElement>('.reviews-track');
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 4) {
      if (this.hasOverflow) this.hasOverflow = false;
      return;
    }

    const nextOverflow = true;
    const nextThumb = Math.max(24, Math.min(72, (track.clientWidth / track.scrollWidth) * 100));
    const nextRatio = Math.min(1, Math.max(0, Math.abs(track.scrollLeft) / maxScroll));

    if (this.hasOverflow !== nextOverflow) this.hasOverflow = nextOverflow;
    if (Math.abs(this.thumbPercent - nextThumb) > 0.5) this.thumbPercent = nextThumb;
    if (Math.abs(this.scrollRatio - nextRatio) > 0.01) this.scrollRatio = nextRatio;
  }

  private scrollTrack(direction: 'prev' | 'next', wrapAtEdge = false): void {
    const track = this.renderRoot.querySelector<HTMLElement>('.reviews-track');
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 4) return;

    const isRtl = getComputedStyle(this).direction === 'rtl';
    const firstSlide = track.querySelector<HTMLElement>('.review-slide');
    const gap = parseFloat(getComputedStyle(track).columnGap || '16') || 16;
    const step = firstSlide
      ? Math.round(firstSlide.getBoundingClientRect().width + gap)
      : Math.max(260, track.clientWidth * 0.6);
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

  private handleAvatarError(url: string): void {
    if (this.failedAvatars.has(url)) return;
    const next = new Set(this.failedAvatars);
    next.add(url);
    this.failedAvatars = next;
  }

  private renderAvatar(item: TestimonialItem) {
    const hasAvatar = Boolean(item.avatar && !this.failedAvatars.has(item.avatar));
    return html`
      <div class="review-avatar" aria-hidden="true">
        ${hasAvatar
          ? html`
              <img
                src=${item.avatar!}
                alt=""
                loading="lazy"
                decoding="async"
                @error=${() => this.handleAvatarError(item.avatar!)}
              />
            `
          : html`<span>${item.initials}</span>`}
      </div>
    `;
  }

  private renderStars(rating: number) {
    return html`
      <div class="review-stars" aria-label=${`تقييم ${rating} من 5 نجوم`}>
        ${[1, 2, 3, 4, 5].map((n) => (n <= rating ? starIcon() : starOutlineIcon()))}
      </div>
    `;
  }

  private renderAuthorMeta(item: TestimonialItem, parsed: TestimonialsSliderConfig) {
    return html`
      <div class="review-author-block">
        <div class="review-author-row">
          <span class="review-author">${item.author}</span>
          ${parsed.showVerified && item.verified
            ? html`
                <span class="review-verified">
                  ${verifiedIcon()}
                  <span>عميل موثق</span>
                </span>
              `
            : nothing}
        </div>
        ${item.role ? html`<span class="review-role">${item.role}</span>` : nothing}
      </div>
    `;
  }

  private renderCard(item: TestimonialItem, parsed: TestimonialsSliderConfig) {
    const hasComment = item.comment ? 'true' : 'false';

    if (parsed.layoutStyle === 'stars-focus') {
      const ratingLabel =
        item.rating >= 5 ? 'تقييم ممتاز' : item.rating >= 4 ? 'تقييم رائع' : 'تقييم جيد';

      return html`
        <article class="review-card" data-has-comment=${hasComment}>
          <div class="review-star-head">
            <div class="review-identity">
              ${this.renderAvatar(item)}
              ${this.renderAuthorMeta(item, parsed)}
            </div>
          </div>
          ${item.comment ? html`<p class="review-comment">${item.comment}</p>` : nothing}
          ${parsed.showRating
            ? html`
                <div class="review-star-bar">
                  ${this.renderStars(item.rating)}
                  <span class="review-star-tag">
                    <strong dir="ltr">${item.rating}.0</strong>
                    <span>· ${ratingLabel}</span>
                  </span>
                </div>
              `
            : nothing}
        </article>
      `;
    }

    if (parsed.layoutStyle === 'floating-avatar') {
      return html`
        <article class="review-card" data-has-comment=${hasComment}>
          ${quoteMarkIcon('review-quote-mark')}
          ${this.renderAvatar(item)}
          ${this.renderAuthorMeta(item, parsed)}
          ${parsed.showRating ? this.renderStars(item.rating) : nothing}
          ${item.comment ? html`<p class="review-comment">${item.comment}</p>` : nothing}
        </article>
      `;
    }

    if (parsed.layoutStyle === 'editorial') {
      return html`
        <article class="review-card" data-has-comment=${hasComment}>
          <div class="review-top">
            <div class="review-identity">
              ${this.renderAvatar(item)}
              ${this.renderAuthorMeta(item, parsed)}
            </div>
            ${parsed.showRating ? this.renderStars(item.rating) : nothing}
          </div>
          ${item.comment ? html`<p class="review-comment">${item.comment}</p>` : nothing}
          ${quoteMarkIcon('review-quote-mark')}
        </article>
      `;
    }

    return html`
      <article class="review-card" data-has-comment=${hasComment}>
        ${parsed.layoutStyle === 'spotlight' ? quoteMarkIcon('review-quote-mark') : nothing}
        ${parsed.showRating ? this.renderStars(item.rating) : nothing}
        ${item.comment ? html`<p class="review-comment">${item.comment}</p>` : nothing}
        <div class="review-top">
          <div class="review-identity">
            ${this.renderAvatar(item)}
            ${this.renderAuthorMeta(item, parsed)}
          </div>
        </div>
      </article>
    `;
  }

  protected override render() {
    const parsed = readTestimonialsConfig(this.config);
    const items = this.resolveItems(parsed);

    if (!this.loadingDynamic && items.length === 0) {
      return nothing;
    }

    const styleAttr = themeStyleAttr(parsed.theme);
    const activeBg =
      parsed.backgroundImage && !this.bgFailed ? parsed.backgroundImage : undefined;
    const showSummary =
      parsed.layoutStyle === 'stars-focus' && parsed.showRating && items.length >= 2;
    const avg = showSummary
      ? (items.reduce((acc, item) => acc + item.rating, 0) / items.length).toFixed(1)
      : '';

    return html`
      <section
        class="reviews-shell"
        data-style=${parsed.layoutStyle}
        data-has-bg=${activeBg ? 'true' : 'false'}
        data-overlay=${parsed.overlayStrength}
        style=${styleAttr || nothing}
        aria-labelledby=${parsed.heading ? this.headingId : nothing}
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
        ${activeBg
          ? html`
              <div class="reviews-bg-layer" aria-hidden="true">
                <img
                  class="reviews-bg-image"
                  src=${activeBg}
                  alt=""
                  decoding="async"
                  @error=${() => {
                    this.bgFailed = true;
                  }}
                />
                <div class="reviews-bg-scrim"></div>
              </div>
            `
          : nothing}

        <div class="reviews-inner">
          <header class="reviews-header">
            <div class="header-copy">
              ${parsed.heading || showSummary
                ? html`
                    <div class="reviews-heading-row">
                      ${parsed.heading
                        ? html`<h2 id=${this.headingId} class="reviews-heading">${parsed.heading}</h2>`
                        : nothing}
                      ${showSummary
                        ? html`
                            <span class="reviews-summary-pill">
                              ${starIcon()}
                              <strong dir="ltr">${avg} / 5</strong>
                              <span class="reviews-summary-count">(${items.length} تقييم)</span>
                            </span>
                          `
                        : nothing}
                    </div>
                  `
                : nothing}
              ${parsed.subtitle
                ? html`<p class="reviews-subtitle">${parsed.subtitle}</p>`
                : nothing}
            </div>
            <div class="header-actions">
              ${parsed.viewAll
                ? html`
                    <a class="view-all-link" href=${parsed.viewAll.url}>
                      <span>${parsed.viewAll.label}</span>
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

          <div
            class="reviews-track"
            @scroll=${() => this.measureProgress()}
          >
            ${items.map(
              (item) => html`
                <div class="review-slide">${this.renderCard(item, parsed)}</div>
              `,
            )}
          </div>

          ${parsed.showProgress && this.hasOverflow
            ? html`
                <div class="reviews-progress-wrap" aria-hidden="true">
                  <div class="reviews-progress-track">
                    <div
                      class="reviews-progress-thumb"
                      style=${`width:${this.thumbPercent}%;inset-inline-start:calc(${this.scrollRatio} * (100% - ${this.thumbPercent}%));`}
                    ></div>
                  </div>
                </div>
              `
            : nothing}
        </div>
      </section>
    `;
  }
}
