const HEX_COLOR_PATTERN = /^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

export function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export function webUrl(value: unknown): string | undefined {
  const raw = text(value);

  if (!raw || /[\u0000-\u001f\u007f\\]/.test(raw)) return undefined;
  if (/^\/(?!\/)/.test(raw)) return raw;

  try {
    const url = new URL(raw);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
  } catch {
    return undefined;
  }
}

export function record(value: unknown): Record<string, unknown> {
  if (typeof value === 'object' && value !== null) return value as Record<string, unknown>;
  return {};
}

export function safeColor(value: unknown): string | undefined {
  const raw = text(value);
  return HEX_COLOR_PATTERN.test(raw) ? raw : undefined;
}

export function enumOption<T extends string>(
  value: unknown,
  allowed: readonly T[],
  fallback: T,
): T {
  const candidate = Array.isArray(value)
    ? extractOptionScalar(value[0])
    : extractOptionScalar(value);

  return allowed.includes(candidate as T) ? (candidate as T) : fallback;
}

function extractOptionScalar(value: unknown): string {
  if (typeof value === 'string') return value.trim();
  const obj = record(value);
  return text(obj.value);
}

export function boolFlag(value: unknown, fallback: boolean): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') {
    if (value === 1) return true;
    if (value === 0) return false;
  }
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (normalized === 'true' || normalized === '1') return true;
    if (normalized === 'false' || normalized === '0') return false;
  }
  return fallback;
}

export function clampedInt(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value === 'string' && text(value) === '') return fallback;
  if (typeof value !== 'number' && typeof value !== 'string') return fallback;
  const numeric = typeof value === 'number' ? value : Number(text(value));
  if (!Number.isFinite(numeric)) return fallback;
  const rounded = Math.round(numeric);
  if (rounded < min) return min;
  if (rounded > max) return max;
  return rounded;
}

export function extractIds(value: unknown): string[] {
  const seen = new Set<string>();
  const rawItems = Array.isArray(value)
    ? value
    : typeof value === 'string'
      ? value.split(',')
      : [value];

  for (const entry of rawItems) {
    const id = extractSingleId(entry);
    if (id) seen.add(id);
  }
  return Array.from(seen);
}

function extractSingleId(entry: unknown): string {
  if (typeof entry === 'string') return entry.trim();
  if (typeof entry === 'number' && Number.isFinite(entry)) return String(entry);
  const obj = record(entry);
  if (typeof obj.id === 'number' && Number.isFinite(obj.id)) return String(obj.id);
  if (typeof obj.id === 'string' && obj.id.trim()) return obj.id.trim();
  if (typeof obj.value === 'number' && Number.isFinite(obj.value)) return String(obj.value);
  if (typeof obj.value === 'string' && obj.value.trim()) return obj.value.trim();
  return '';
}
