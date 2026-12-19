import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import {
  arrowIcon,
  cartPlusIcon,
  checkIcon,
  chevronLeftIcon,
  chevronRightIcon,
  fileTextIcon,
  folderIcon,
  pauseIcon,
  playIcon,
  saudiRiyalIcon,
} from '../../lib/icons';
import type { CartButtonState } from '../../lib/product-card-template';
import { addSallaProductToCart, fetchSallaProducts } from '../../lib/salla-products';
import { themeStyleAttr } from '../../lib/theme-vars';
import {
  DEFAULT_SPINE_COLORS,
  readBundleShowcase,
  type BundleItem,
  type BundleShowcaseConfig,
} from './config';
import { computeDiscountPercent, computeShelfLayout } from './math';
import { measureFiles, pullFile } from './shelf-motion';
import { folderStyles } from './folder-styles';
import { shelfStyles } from './shelf-styles';
import { nextFrame, readBundleDeck } from './bundle-deck';
import { packPicker, pickerStyles } from './pack-picker';
import { depthStyles, turnCover } from './cover-depth';
import { styles } from './styles';

export default class BundleShowcase extends LitElement {
  static override styles = [styles, shelfStyles, folderStyles, pickerStyles, depthStyles];
  private previousFiles?: Map<string, number>;

  @property({ type: Object })
  config?: unknown;

  @state()
  private activeIndex = 0;

  @state()
  private userPaused = false;

  @state()
  private dynamicItems: BundleItem[] = [];

  @state()
  private failedImages: Set<string> = new Set();

  @state()
  private bgFailed = false;

  @state()
  private packIndex = 0;

  private deck = readBundleDeck(undefined);

  private get currentPack() {
    return this.deck[this.packIndex] ?? readBundleShowcase(this.config);
  }

  private turnDirection = 1;

  private selectPack(index: number) {
    this.turnDirection = index < this.packIndex ? -1 : 1;
    this.packIndex = index;
    this.activeIndex = 0;
    this.syncAutoPlay();
  }

  @state()
  private itemCartStates: Map<string, CartButtonState> = new Map();

  private autoPlayTimer?: number;
  private pointerHover = false;

  private dragStartX?: number;
  private didSwipe = false;
  private fetchSeq = 0;
  private cartTimers: number[] = [];
  private readonly headingId = 'bundle-showcase-heading';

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
    for (const id of this.cartTimers) {
      window.clearTimeout(id);
    }
    this.cartTimers = [];
  }

  protected override willUpdate(changedProperties: PropertyValues): void {
    if ((changedProperties.has('activeIndex') || changedProperties.has('packIndex')) && !changedProperties.has('config')) {
      this.previousFiles = measureFiles(this.renderRoot);
    }
    if (changedProperties.has('config')) {
      this.failedImages = new Set();
      this.bgFailed = false;
      this.activeIndex = 0;
      this.deck = readBundleDeck(this.config);
      this.packIndex = 0;
      this.userPaused = false;
      this.pointerHover = false;
      const parsed = this.currentPack;
      void this.syncDynamicItems(parsed);
    }
  }

  private revealSelection(selector: string): void {
    const target = this.renderRoot.querySelector<HTMLElement>(selector);
    const row = target?.parentElement;
    if (!target || !row) return;
    const item = target.getBoundingClientRect();
    const bounds = row.getBoundingClientRect();
    if (item.left < bounds.left || item.right > bounds.right) {
      row.scrollBy({ left: item.left - bounds.left + (item.width - bounds.width) / 2 });
    }
  }

  protected override updated(changes: PropertyValues): void {
    if (changes.has('packIndex') || changes.has('config')) {
      this.revealSelection('.pack-picker [aria-pressed="true"]');
    }
    if (this.previousFiles) {
      this.revealSelection('.folder-thumb[aria-current="true"]');
      const changedPack = changes.has('packIndex');
      if (changedPack || this.currentPack.displayStyle === 'folder-deck') {
        turnCover(this.renderRoot, changedPack, this.turnDirection);
      } else {
        pullFile(this.renderRoot, this.previousFiles);
      }
      this.previousFiles = undefined;
    }
    this.syncAutoPlay();
  }

  private async syncDynamicItems(parsed: BundleShowcaseConfig): Promise<void> {
    const seq = ++this.fetchSeq;
    if (parsed.bundleMode !== 'multi-items' || parsed.dataSource !== 'salla') {
      this.dynamicItems = [];
      return;
    }

    const res = await fetchSallaProducts({
      source: parsed.sallaSource,
      categoryIds: parsed.categoryIds,
      productIds: [],
      limit: parsed.limit,
    });

    if (seq !== this.fetchSeq) return;

    this.dynamicItems = res.items.map((prod, idx) => ({
      id: prod.id,
      title: prod.title,
      image: prod.image,
      formatBadge: prod.badge,
      spineColor: DEFAULT_SPINE_COLORS[idx % DEFAULT_SPINE_COLORS.length],
      price: prod.price,
      regularPrice: prod.regularPrice,
      url: prod.url,
      productId: prod.id,
    }));
  }

  private resolveAllItems(parsed: BundleShowcaseConfig): BundleItem[] {
    if (parsed.bundleMode === 'multi-bundles') return [];
    if (parsed.bundleMode === 'multi-items' && parsed.dataSource === 'salla') {
      return this.dynamicItems.length > 0 ? this.dynamicItems : parsed.items;
    }
    return parsed.items.slice(0, parsed.limit);
  }

  private clearAutoPlay(): void {
    if (this.autoPlayTimer !== undefined) {
      window.clearTimeout(this.autoPlayTimer);
      this.autoPlayTimer = undefined;
    }
  }

  private syncAutoPlay(): void {
    this.clearAutoPlay();
    const parsed = this.currentPack;
    const items = this.resolveAllItems(parsed);
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (
      !parsed.autoPlay ||
      (items.length <= 1 && this.deck.length <= 1) ||
      !this.isConnected ||
      this.userPaused ||
      this.pointerHover ||
      this.renderRoot.querySelector('.cta-btn:focus, .folder-thumb:focus-visible, .file-preview-btn:focus-visible') ||
      this.renderRoot.querySelector('dialog[open]') ||
      this.itemCartStates.get(parsed.bundle.productId ?? '') === 'loading' ||
      reducedMotion ||
      document.visibilityState !== 'visible'
    ) {
      return;
    }

    this.autoPlayTimer = window.setTimeout(() => {
      this.stepSlide(1, items.length);
    }, parsed.autoPlaySeconds * 1000);
  }

  private stepSlide(delta: number, total: number): void {
    if (!total || !this.deck.length) return;
    const count = this.deck.length;
    const previous = this.deck[(this.packIndex + count - 1) % count];
    const previousFiles = count === 1 ? total : previous.items.length;
    const next = nextFrame(this.packIndex, this.activeIndex, count, total, delta, previousFiles);
    this.turnDirection = delta;
    this.packIndex = next.pack;
    this.activeIndex = next.file;
  }

  private togglePause(): void {
    this.userPaused = !this.userPaused;
  }

  private handleStageKeydown(event: KeyboardEvent, total: number): void {
    if (total <= 1 && this.deck.length <= 1) return;
    const isLtr = getComputedStyle(this).direction === 'ltr';
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.stepSlide(isLtr ? 1 : -1, total);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.stepSlide(isLtr ? -1 : 1, total);
    }
  }

  private handlePointerDown(event: PointerEvent): void {
    this.didSwipe = false;
    this.dragStartX = event.clientX;
  }

  private handlePointerUp(event: PointerEvent, total: number): void {
    if (this.dragStartX === undefined || !total) return;
    const delta = event.clientX - this.dragStartX;
    this.dragStartX = undefined;
    if (Math.abs(delta) < 42) return;
    this.didSwipe = true;
    const isLtr = getComputedStyle(this).direction === 'ltr';
    const nextDelta = isLtr ? (delta < 0 ? 1 : -1) : delta > 0 ? 1 : -1;
    this.stepSlide(nextDelta, total);
  }

  private handleImageError(url: string): void {
    if (!url || this.failedImages.has(url)) return;
    const next = new Set(this.failedImages);
    next.add(url);
    this.failedImages = next;
  }

  private async addProduct(id: string): Promise<void> {
    const current = this.itemCartStates.get(id) ?? 'idle';
    if (!id || current === 'loading') return;

    const next = new Map(this.itemCartStates);
    next.set(id, 'loading');
    this.itemCartStates = next;

    const ok = await addSallaProductToCart(id);
    const after = new Map(this.itemCartStates);
    after.set(id, ok ? 'added' : 'idle');
    this.itemCartStates = after;

    if (ok) {
      const timer = window.setTimeout(() => {
        const reset = new Map(this.itemCartStates);
        reset.set(id, 'idle');
        this.itemCartStates = reset;
      }, 2200);
      this.cartTimers.push(timer);
    }
  }

  private renderControlsBar(total: number, activeNum: number) {
    if (total <= 1 && this.deck.length <= 1) return nothing;
    return html`
      <div class="stage-controls">
        <button
          type="button"
          class="stage-btn"
          aria-label="السابق"
          @click=${() => this.stepSlide(-1, total)}
        >
          ${chevronRightIcon()}
        </button>
        <span class="counter-pill" dir="ltr">${activeNum} / ${total}</span>
        <button
          type="button"
          class="stage-btn play-toggle"
          ?hidden=${!this.currentPack.autoPlay}
          aria-label=${this.userPaused ? 'تشغيل العرض التلقائي' : 'إيقاف العرض التلقائي'}
          @click=${() => this.togglePause()}
        >
          ${this.userPaused ? playIcon() : pauseIcon()}
        </button>
        <button
          type="button"
          class="stage-btn"
          aria-label="التالي"
          @click=${() => this.stepSlide(1, total)}
        >
          ${chevronLeftIcon()}
        </button>
      </div>
    `;
  }

  private renderPriceBlock(price?: string, regularPrice?: string) {
    if (!price) return nothing;
    const discount = computeDiscountPercent(price, regularPrice);
    return html`
      <div class="price-group">
        <span class="price-now">${price} ${saudiRiyalIcon()}</span>
        ${regularPrice && discount
          ? html`<span class="price-old">${regularPrice} ${saudiRiyalIcon()}</span>`
          : nothing}
        ${discount ? html`<span class="save-pill">وفّر ${discount}%</span>` : nothing}
      </div>
    `;
  }

  private renderStandalonePrice(price?: string) {
    if (!price) return nothing;
    return html`
      <small class="standalone-price">
        سعر الملف خارج البكج
        <strong aria-label=${`${price} ريال سعودي`}>${price} ${saudiRiyalIcon()}</strong>
      </small>
    `;
  }

  private renderMultiItemCta(item: BundleItem) {
    const id = item.productId || item.id;
    const state = this.itemCartStates.get(id) ?? 'idle';

    return html`
      <div class="item-multi-action">
        ${this.renderPriceBlock(item.price, item.regularPrice)}
        ${item.productId
          ? html`
              <button
                type="button"
                class="cta-btn"
                data-state=${state}
                @click=${() => void this.addProduct(id)}
              >
                ${state === 'added'
                  ? html`${checkIcon()}<span>تمت الإضافة</span>`
                  : state === 'loading'
                    ? html`<span>جاري الإضافة...</span>`
                    : html`${cartPlusIcon()}<span>أضف للسلة</span>`}
              </button>
            `
          : item.url
            ? html`
                <a class="cta-btn" href=${item.url}>
                  <span>عرض المنتج</span>
                  ${arrowIcon()}
                </a>
              `
            : nothing}
      </div>
    `;
  }

  private renderFilePreview(item: BundleItem, index: number) {
    const image = item.image;
    return html`
      <button
        type="button"
        class="file-preview-btn" title=${item.title} data-file=${index}
        style=${`--_spine-color:${item.spineColor}`}
        aria-label=${item.title}
        @click=${() => {
          this.turnDirection = index < this.activeIndex ? -1 : 1;
          this.activeIndex = index;
        }}
      >
        <span class="file-paper" aria-hidden="true">
          ${image && !this.failedImages.has(image)
            ? html`<img class="file-thumb" src=${image} alt="" loading="lazy" decoding="async"
                @error=${() => this.handleImageError(image)} />`
            : html`
                ${fileTextIcon()}
                <span class="file-number">${String(index + 1).padStart(2, "0")}</span>
              `}
        </span>
      </button>
    `;
  }

  private renderFileStage(parsed: BundleShowcaseConfig, items: BundleItem[], folder: boolean) {
    const layout = computeShelfLayout(items.length, this.activeIndex, folder ? 0 : 2);
    const activeItem = items[layout.activeIndex];
    if (!activeItem) return nothing;

    const summary = activeItem.subtitle || activeItem.description || '';
    const isBundle = parsed.bundleMode === 'single-bundle';
    const hasPrice = isBundle && this.deck.some(pack => pack.items.some(item => item.price));
    const showImage = Boolean(activeItem.image && !this.failedImages.has(activeItem.image));

    return html`
      <div class="shelf-wrapper">
        <div class="shelf-display">
          <div
            class="shelf-stage"
            @click=${{ capture: true, handleEvent: (event: MouseEvent) => {
              if (this.didSwipe && event.detail) event.stopPropagation();
              this.didSwipe = false;
            } }}
            tabindex="0"
            @keydown=${(e: KeyboardEvent) => this.handleStageKeydown(e, items.length)}
            @pointerdown=${(e: PointerEvent) => this.handlePointerDown(e)}
            @pointerup=${(e: PointerEvent) => this.handlePointerUp(e, items.length)}
          >
            ${layout.startIndices.length > 0
              ? html`
                  <div class="shelf-rail rail-start">
                    ${layout.startIndices.map((idx) => this.renderFilePreview(items[idx], idx))}
                  </div>
                `
              : nothing}

            <div
              class="active-cover-wrap" data-file=${layout.activeIndex}
            >
              <div class="active-cover" style=${`--_spine-color:${activeItem.spineColor}`}>
                ${showImage
                  ? html`
                      <button type="button" class="open-cover"
                        aria-label=${`تكبير صورة ${activeItem.title}`}
                        @click=${() => { this.renderRoot.querySelector('dialog')?.showModal(); this.syncAutoPlay(); }}>
                        ${folder ? nothing : html`
                          <img class="cover-bleed" src=${activeItem.image!} alt="" aria-hidden="true" loading="lazy" />
                        `}
                        <img
                          src=${activeItem.image!}
                          draggable="false"
                          alt=${activeItem.title}
                          loading="lazy"
                          @error=${() => this.handleImageError(activeItem.image!)}
                        />
                      </button>
                      <dialog class="file-preview" @close=${() => this.syncAutoPlay()} @keydown=${(event: KeyboardEvent) => event.stopPropagation()} aria-label=${activeItem.title}
                        @click=${(event: MouseEvent) => (event.currentTarget as HTMLDialogElement).close()}>
                        <img src=${activeItem.image!} alt=${activeItem.title} loading="lazy" />
                        <button type="button">إغلاق</button>
                      </dialog>
                    `
                  : html`<div class="cover-fallback-art">${fileTextIcon()}${activeItem.title}</div>`}
              </div>
            </div>

            ${layout.endIndices.length > 0
              ? html`
                  <div class="shelf-rail rail-end">
                    ${layout.endIndices.slice().reverse().map((idx) => this.renderFilePreview(items[idx], idx))}
                  </div>
                `
              : nothing}
          </div>

        </div>
        <div class="active-caption">
          <span class="file-format" dir="ltr">${activeItem.formatBadge ?? ''}</span>
          <h3 title=${activeItem.title}><span>${activeItem.title}</span></h3>
          ${hasPrice ? html`<div class="file-price-slot">${this.renderStandalonePrice(activeItem.price)}</div>` : nothing}
          <p title=${summary}><span>${summary}</span></p>
          ${parsed.bundleMode === 'multi-items'
            ? this.renderMultiItemCta(activeItem)
            : nothing}
          ${this.renderControlsBar(items.length, layout.activeIndex + 1)}
          ${folder && parsed.showContentsStrip ? this.renderThumbnails(items, layout.activeIndex) : nothing}
        </div>
      </div>
    `;
  }

  private renderThumbnails(items: BundleItem[], current: number) {
    if (items.length < 2) return nothing;
    return html`
      <nav class="folder-thumbs" aria-label="ملفات البكج"
        @keydown=${(event: KeyboardEvent) => {
          this.handleStageKeydown(event, items.length);
          if (event.defaultPrevented) void this.updateComplete.then(() =>
            this.renderRoot.querySelector<HTMLButtonElement>('.folder-thumb[aria-current="true"]')?.focus({ preventScroll: true }));
        }}>
        ${items.map((item, index) => html`
          <button type="button" class="folder-thumb" aria-label=${item.title}
            title=${item.title} aria-current=${index === current ? 'true' : 'false'}
            @click=${() => { this.turnDirection = index < this.activeIndex ? -1 : 1; this.activeIndex = index; }}>
            ${item.image && !this.failedImages.has(item.image)
              ? html`<img src=${item.image} alt="" loading="lazy"
                  @error=${() => this.handleImageError(item.image!)} />`
              : fileTextIcon()}
          </button>
        `)}
      </nav>
    `;
  }

  private renderUnifiedBundleBar(parsed: BundleShowcaseConfig, totalFiles: number) {
    if (parsed.bundleMode !== 'single-bundle') return nothing;

    const { bundle } = parsed;
    const state = this.itemCartStates.get(bundle.productId ?? '') ?? 'idle';
    const hasAction = Boolean(bundle.productId || bundle.url || bundle.price || this.deck.length > 1);
    if (!hasAction) return nothing;

    return html`
      <div class="bundle-cta-bar"
        @pointerenter=${() => { this.pointerHover = true; this.syncAutoPlay(); }}
        @pointerleave=${() => { this.pointerHover = false; this.syncAutoPlay(); }}>
        <div class="bundle-cta-info">
          <div class="bundle-cta-icon">${folderIcon()}</div>
          <div class="bundle-cta-text">
            <h4>${bundle.title}</h4>
            <p>${bundle.subtitle || `يشمل جميع الملفات (${totalFiles}) في باقة واحدة`}</p>
          </div>
        </div>

        <div class="bundle-cta-actions">
          ${this.renderPriceBlock(bundle.price, bundle.regularPrice)}
          ${bundle.productId
            ? html`
                <button
                  type="button"
                  class="cta-btn"
                  data-state=${state}
                  @click=${() => void this.addProduct(bundle.productId!)}
                >
                  ${state === 'added'
                    ? html`${checkIcon()}<span>تمت إضافة البكج</span>`
                    : state === 'loading'
                      ? html`<span>جاري الإضافة...</span>`
                      : html`${cartPlusIcon()}<span>${bundle.ctaLabel}</span>`}
                </button>
              `
            : bundle.url
              ? html`
                  <a class="cta-btn" href=${bundle.url}>
                    <span>${bundle.ctaLabel}</span>
                    ${arrowIcon()}
                  </a>
                `
              : nothing}
        </div>
      </div>
    `;
  }

  override render() {
    const parsed = this.currentPack;
    const items = this.resolveAllItems(parsed);
    const folder = parsed.displayStyle === 'folder-deck';
    const hasBg = Boolean(parsed.backgroundImage && !this.bgFailed);

    return html`
      <section
        class=${folder ? 'bundle-shell folder-gallery' : 'bundle-shell bookshelf'}
        aria-labelledby=${this.headingId}
        style=${themeStyleAttr(parsed.overrides)}
        data-preset=${parsed.themePreset}
        data-has-bg=${hasBg ? 'true' : 'false'}
        data-overlay=${parsed.overlayStrength}
        @focusin=${() => this.syncAutoPlay()}
        @focusout=${() => this.syncAutoPlay()}
      >
        ${hasBg
          ? html`
              <img
                class="backdrop-media"
                src=${parsed.backgroundImage!}
                alt=""
                aria-hidden="true"
                @error=${() => {
                  this.bgFailed = true;
                }}
              />
              <div class="backdrop-overlay" aria-hidden="true"></div>
            `
          : nothing}

        <div class="bundle-inner">
          <h2 class="file-heading" id=${this.headingId}>${parsed.heading}</h2>

          ${packPicker(this.deck, this.packIndex, index => this.selectPack(index))}

          ${items.length === 0
            ? html`
                <div class="empty-state">
                  ${!this.deck.length ? 'أضف البكجات واكتب رمز كل بكج في ملفاته.' : 'أضف ملفات أو منتجات البكج من إعدادات المكون ليظهر العرض التفاعلي هنا.'}
                </div>
              `
            : this.renderFileStage(parsed, items, folder)}

          ${this.renderUnifiedBundleBar(parsed, items.length)}
        </div>
      </section>
    `;
  }
}

type SallaLitCtor = typeof LitElement & { registerSallaComponent?: (tag: string) => void };
const ctor = BundleShowcase as unknown as SallaLitCtor;
if (typeof ctor.registerSallaComponent === 'function') {
  ctor.registerSallaComponent('salla-bundle-showcase');
} else if (typeof customElements !== 'undefined' && !customElements.get('salla-bundle-showcase')) {
  customElements.define('salla-bundle-showcase', BundleShowcase);
}
