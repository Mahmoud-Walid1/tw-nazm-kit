import { css, html, nothing } from 'lit';
import type { BundleShowcaseConfig } from './config';

export function packPicker(deck: BundleShowcaseConfig[], active: number, select: (idx: number) => void) {
  if (deck.length < 2) return nothing;
  return html`
    <nav class="pack-picker" aria-label="اختيار البكج">
      ${deck.map(({ bundle }, idx) => html`
        <button type="button" aria-pressed=${idx === active} @click=${() => select(idx)}>
          ${bundle.title}
        </button>
      `)}
    </nav>
  `;
}

export const pickerStyles = css`
  .stage-btn[hidden] { display: none; }
  .pack-picker {
    display: flex;
    justify-content: safe center;
    gap: 4px;
    padding: 4px;
    overflow-x: auto;
    scrollbar-width: thin;
    width: fit-content;
    max-width: 100%;
    margin-inline: auto;
    border: 1px solid var(--_border);
    border-radius: 16px;
    background: var(--_surface);
  }
  .pack-picker button {
    flex: none;
    padding: 8px 16px;
    min-height: 40px;
    border: 0;
    border-radius: 12px;
    font: inherit;
    font-size: .875rem;
    font-weight: 700;
    background: transparent;
    color: var(--_ink);
    cursor: pointer;
  }
  .pack-picker [aria-pressed="true"] {
    background: var(--_accent);
    color: var(--_accent-fg);
  }
  .pack-picker button:focus-visible { outline: 2px solid currentColor; outline-offset: -4px; }
`;
