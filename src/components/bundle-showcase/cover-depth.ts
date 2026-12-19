import { css } from 'lit';

export const depthStyles = css`
  .shelf-stage {
    perspective: 960px;
    perspective-origin: 50% 40%;
  }
  .active-cover-wrap, .active-cover { transform-style: preserve-3d; }
  .active-cover {
    --turn: -10deg;
    transform: rotateX(4deg) rotateY(var(--turn));
    transition: transform 240ms var(--_ease-out);
  }
  .bookshelf .active-cover { --turn: -5deg; }
  .active-cover::before, .active-cover::after {
    content: '';
    pointer-events: none;
    position: absolute;
    inset: 0;
    border-radius: 8px;
    border: 1px solid var(--file-edge);
    background: linear-gradient(130deg, var(--paper), color-mix(in srgb, var(--_spine-color) 24%, var(--paper)));
    box-shadow: 0 4px 8px var(--shade), 0 12px 24px -8px var(--shade);
    transform: translate3d(3px, 3px, -5px);
  }
  .active-cover::before {
    background: color-mix(in srgb, var(--_spine-color) 72%, var(--paper));
    transform: translate3d(6px, 5px, -10px);
  }
  .folder-gallery .active-cover::before { transform: translate3d(14px, 5px, -22px) rotateZ(5deg); }
  .folder-gallery .active-cover::after { transform: translate3d(7px, 3px, -10px) rotateZ(2deg); }
  .folder-gallery .open-cover {
    position: absolute;
    inset: 0;
    border-radius: 8px;
    background: var(--paper);
    box-shadow: var(--file-shadow);
    overflow: hidden;
  }
  .folder-gallery .open-cover img { height: 100%; object-fit: contain; box-shadow: none; outline: none; }
  .open-cover::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    box-shadow: inset 1px 1px 1px var(--file-edge), inset -1px -2px 2px var(--shade);
    background: linear-gradient(125deg, color-mix(in srgb, var(--paper) 14%, transparent), transparent 38%);
  }
  .folder-thumbs { perspective: 800px; }
  .folder-thumb {
    transform: rotateY(-12deg) scale(.94);
    box-shadow: 2px 2px 0 var(--_border), 0 4px 8px var(--shade);
  }
  .folder-thumb[aria-current='true'] { transform: translate3d(0,-2px,12px); }
  .pack-picker button[aria-pressed='true'] {
    box-shadow: inset 0 -3px 0 var(--shade), 0 2px 4px var(--shade);
  }
  @media (hover:hover) and (prefers-reduced-motion:no-preference) {
    .active-cover:hover { transform: translateZ(16px) rotateY(-3deg); }
  }
  @media (prefers-reduced-motion:reduce) {
    .active-cover, .folder-thumb { transition: none; }
  }
`;

export function turnCover(root: ParentNode, changedPack: boolean, direction: number) {
  const cover = root.querySelector<HTMLElement>('.active-cover-wrap');
  if (!cover || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const side = getComputedStyle(cover).direction === 'rtl' ? -direction : direction;
  cover.getAnimations().forEach(animation => animation.cancel());
  cover.animate([
    { opacity: .3, transform: `translate3d(${side * (changedPack ? 28 : 12)}%,4%,-88px) rotateY(${side * (changedPack ? 48 : 28)}deg)` },
    { opacity: 1, transform: `translate3d(0,-4px,20px) rotateY(${-side * 4}deg)`, offset: .72 },
    { transform: 'translate3d(0,0,0) rotateY(0deg)' },
  ], { duration: changedPack ? 520 : 380, easing: 'cubic-bezier(.22,.72,.24,1)' });
}
