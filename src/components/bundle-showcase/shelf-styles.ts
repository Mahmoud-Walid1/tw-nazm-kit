import { css } from 'lit';

export const shelfStyles = css`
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
