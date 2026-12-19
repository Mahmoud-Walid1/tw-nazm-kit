import { html } from 'lit';

export function arrowIcon(className = 'icon-arrow') {
  return html`
    <svg
      class=${className}
      viewBox="0 0 20 20"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4 10h12" />
      <path d="m11 5 5 5-5 5" />
    </svg>
  `;
}

export function chevronLeftIcon(className = 'icon-chevron') {
  return html`
    <svg
      class=${className}
      viewBox="0 0 20 20"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      stroke-width="1.85"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="m12.5 5-5 5 5 5" />
    </svg>
  `;
}

export function chevronRightIcon(className = 'icon-chevron') {
  return html`
    <svg
      class=${className}
      viewBox="0 0 20 20"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      stroke-width="1.85"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="m7.5 5 5 5-5 5" />
    </svg>
  `;
}

export function cartPlusIcon(className = 'icon-cart') {
  return html`
    <svg
      class=${className}
      viewBox="0 0 20 20"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.65"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="8" cy="16.5" r="1.25" />
      <circle cx="15" cy="16.5" r="1.25" />
      <path d="M2.5 3.5h2.2l1.8 9.2h9.5l1.5-6H6" />
    </svg>
  `;
}

export function checkIcon(className = 'icon-check') {
  return html`
    <svg
      class=${className}
      viewBox="0 0 20 20"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="m4.5 10.5 3.5 3.5 7.5-8" />
    </svg>
  `;
}

export function starIcon(className = 'icon-star') {
  return html`
    <svg
      class=${className}
      viewBox="0 0 20 20"
      width="14"
      height="14"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="m10 2.3 2.32 4.7 5.18.75-3.75 3.65.88 5.16L10 14.12l-4.63 2.44.88-5.16L2.5 7.75 7.68 7z" />
    </svg>
  `;
}

export function digitalBadgeIcon(className = 'icon-digital') {
  return html`
    <svg
      class=${className}
      viewBox="0 0 20 20"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M10 3v9" />
      <path d="m6.5 8.5 3.5 3.5 3.5-3.5" />
      <path d="M4 14.5v1.25A1.25 1.25 0 0 0 5.25 17h9.5A1.25 1.25 0 0 0 16 15.75V14.5" />
    </svg>
  `;
}

export function sparklesIcon(className = 'icon-sparkles') {
  return html`
    <svg
      class=${className}
      viewBox="0 0 20 20"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="m10 2.5 1.35 3.65L15 7.5l-3.65 1.35L10 12.5l-1.35-3.65L5 7.5l3.65-1.35z" />
      <path d="m15.5 12.5.65 1.85 1.85.65-1.85.65-.65 1.85-.65-1.85-1.85-.65 1.85-.65z" />
    </svg>
  `;
}

export function gridFallbackIcon(className = 'fallback-glyph') {
  return html`
    <svg
      class=${className}
      viewBox="0 0 48 48"
      width="40"
      height="40"
      fill="none"
      stroke="currentColor"
      stroke-width="1.35"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="8" y="8" width="13" height="13" rx="3" />
      <rect x="27" y="8" width="13" height="13" rx="3" />
      <rect x="8" y="27" width="13" height="13" rx="3" />
      <rect x="27" y="27" width="13" height="13" rx="3" stroke-dasharray="2.5 2.5" />
    </svg>
  `;
}

export function playIcon(className = 'icon-play') {
  return html`
    <svg
      class=${className}
      viewBox="0 0 20 20"
      width="16"
      height="16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6.5 4.5a.75.75 0 0 1 1.14-.64l8.5 5.5a.75.75 0 0 1 0 1.28l-8.5 5.5A.75.75 0 0 1 6.5 15.5z" />
    </svg>
  `;
}

export function pauseIcon(className = 'icon-pause') {
  return html`
    <svg
      class=${className}
      viewBox="0 0 20 20"
      width="16"
      height="16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="5" y="4.25" width="3.5" height="11.5" rx="1" />
      <rect x="11.5" y="4.25" width="3.5" height="11.5" rx="1" />
    </svg>
  `;
}

export function saudiRiyalIcon(className = 'icon-riyal') {
  return html`
    <svg
      class=${className}
      viewBox="0 0 1124.14 1256.39"
      width="14"
      height="15"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M699.62,1113.02h0c-20.06,44.48-33.32,92.75-38.4,143.37l424.51-90.24c20.06-44.47,33.31-92.75,38.4-143.37l-424.51,90.24Z"
      />
      <path
        d="M1085.73,895.8c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.33v-135.2l292.27-62.11c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.27V66.13c-50.67,28.45-95.67,66.32-132.25,110.99v403.35l-132.25,28.11V0c-50.67,28.44-95.67,66.32-132.25,110.99v525.69l-295.91,62.88c-20.06,44.47-33.33,92.75-38.42,143.37l334.33-71.05v170.26l-358.3,76.14c-20.06,44.47-33.32,92.75-38.4,143.37l375.04-79.7c30.53-6.35,56.77-24.4,73.83-49.24l68.78-101.97v-.02c7.14-10.55,11.3-23.27,11.3-36.97v-149.98l132.25-28.11v270.4l424.53-90.28Z"
      />
    </svg>
  `;
}

export function quoteMarkIcon(className = 'icon-quote') {
  return html`
    <svg
      class=${className}
      viewBox="0 0 32 24"
      width="28"
      height="21"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12.5 2.4C7.2 4.8 4.4 9.1 4.1 13.7h5.3a4.6 4.6 0 0 1 4.6 4.6v1.1A4.6 4.6 0 0 1 9.4 24H4.6A4.6 4.6 0 0 1 0 19.4v-3.5C0 8.2 4.2 2.9 10.9 0l1.6 2.4zm17.9 0C25.1 4.8 22.3 9.1 22 13.7h5.3a4.6 4.6 0 0 1 4.6 4.6v1.1a4.6 4.6 0 0 1-4.6 4.6h-4.8a4.6 4.6 0 0 1-4.6-4.6v-3.5C17.9 8.2 22.1 2.9 28.8 0l1.6 2.4z"
      />
    </svg>
  `;
}

export function verifiedIcon(className = 'icon-verified') {
  return html`
    <svg
      class=${className}
      viewBox="0 0 20 20"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="10" cy="10" r="7.75" />
      <path d="m6.75 10.25 2.2 2.2 4.3-4.6" />
    </svg>
  `;
}

export function starOutlineIcon(className = 'icon-star-empty') {
  return html`
    <svg
      class=${className}
      viewBox="0 0 20 20"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      stroke-width="1.4"
      aria-hidden="true"
      focusable="false"
    >
      <path d="m10 2.6 2.25 4.55 5.02.73-3.63 3.54.86 5L10 14.06l-4.5 2.36.86-5-3.63-3.54 5.02-.73z" />
    </svg>
  `;
}

export function folderIcon(className = 'icon-folder') {
  return html`
    <svg
      class=${className}
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      stroke-width="1.85"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4H9l2 2.5h7.5A2.5 2.5 0 0 1 21 9v8.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5Z" />
    </svg>
  `;
}

export function fileTextIcon(className = 'icon-file') {
  return html`
    <svg
      class=${className}
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      stroke-width="1.85"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h4" />
    </svg>
  `;
}

export function layersIcon(className = 'icon-layers') {
  return html`
    <svg
      class=${className}
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      stroke-width="1.85"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="m12 3 9 4.5-9 4.5-9-4.5Z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </svg>
  `;
}
