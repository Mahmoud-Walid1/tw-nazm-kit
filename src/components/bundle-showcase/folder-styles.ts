import { css } from 'lit';

export const folderStyles = css`
  .folder-gallery {
    --paper: white;
    --paper-ink: color-mix(in srgb, black 72%, var(--_accent));
    --shade: color-mix(in srgb, black 18%, transparent);
    --file-edge: color-mix(in srgb, var(--paper) 64%, transparent);
    --file-shadow: 0 16px 32px -12px var(--shade), 0 4px 8px var(--shade);
    --file-width: clamp(184px, 25cqi, 220px);
    --marker: var(--_accent);
    padding-block: 16px;
  }
  .folder-gallery:is([data-preset="dark-studio"], [data-has-bg="true"]) { --marker: var(--paper); }
  .folder-gallery .bundle-inner { max-width: 840px; gap: 12px; }
  .folder-gallery .bundle-cta-bar { padding: 12px 16px; gap: 8px; }
  .folder-gallery .bundle-cta-actions { gap: 8px; }
  .folder-gallery .shelf-wrapper {
    grid-template-columns: 36% minmax(0, 1fr);
    gap: 24px;
  }
  .folder-gallery .shelf-stage { padding-block: 8px; }
  .folder-gallery .shelf-stage::before { width: var(--file-width); }
  .folder-gallery .active-caption {
    grid-template-columns: minmax(0, 1fr);
    align-items: center;
    gap: 4px;
  }
  .folder-gallery .active-caption h3 {
    font-size: clamp(1.125rem, 2.5cqi, 1.5rem);
    line-height: 1.4;
    text-wrap: balance;
  }
  .folder-gallery .stage-controls { gap: 4px; }
  .folder-gallery .counter-pill { background: transparent; border: 0; color: inherit; }
  .folder-gallery[data-has-bg="true"] .counter-pill { color: var(--paper); }
  .folder-thumbs {
    display: flex;
    gap: 8px;
    width: 100%;
    padding: 8px 4px;
    overflow-x: auto;
    scroll-snap-type: x proximity;
    scrollbar-width: none;
  }
  .folder-thumbs::-webkit-scrollbar { display: none; }
  .folder-thumb {
    flex: 0 0 clamp(48px, 7cqi, 60px);
    aspect-ratio: 3/4;
    padding: 2px;
    border: 0;
    border-radius: 8px;
    background: var(--_surface);
    color: var(--_ink);
    cursor: pointer;
    scroll-snap-align: center;
    transition: transform 200ms var(--_ease-out);
  }
  .folder-thumb img { display: block; width: 100%; height: 100%; object-fit: contain; border-radius: 6px; }
  .folder-thumb[aria-current="true"] { box-shadow: 0 0 0 2px var(--marker), 0 4px 8px var(--shade); }
  @media (hover:hover) and (prefers-reduced-motion:no-preference) {
    .folder-thumb:hover { transform: translateY(-4px); }
  }
  @container (max-width: 600px) {
    .folder-gallery { --file-width: min(47cqi, 176px); }
    .folder-gallery .shelf-wrapper { grid-template-columns: 100%; gap: 4px; }
    .folder-gallery .active-caption { gap: 4px; text-align: center; justify-items: center; }
    .folder-thumbs { justify-content: safe center; }
  }
`;
