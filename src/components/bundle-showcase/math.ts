export interface ShelfLayoutResult {
  startIndices: number[];
  activeIndex: number;
  endIndices: number[];
}

/**
 * Computes ordered indices flanking the active item on the shelf without duplicates.
 * Keeps side counts balanced while honoring each viewport's maxPerSide budget.
 */
export function computeShelfLayout(
  total: number,
  activeIndex: number,
  maxPerSide: number,
): ShelfLayoutResult {
  if (total <= 0) {
    return { startIndices: [], activeIndex: -1, endIndices: [] };
  }

  const safeActive = ((activeIndex % total) + total) % total;
  const safeMax = Math.max(0, Math.floor(maxPerSide));
  // Wrap at either end so selecting a book never shifts the cover slot.
  const visible = Math.min(total - 1, 2 * safeMax);
  const before = Math.floor(visible / 2);
  const around = (delta: number) => (safeActive + delta + total) % total;
  return {
    startIndices: Array.from({ length: before }, (_, i) => around(i - before)),
    activeIndex: safeActive,
    endIndices: Array.from({ length: visible - before }, (_, i) => around(i + 1)),
  };
}

/**
 * Computes rounded integer discount percentage when regularPrice > price.
 */
export function computeDiscountPercent(price?: string, regularPrice?: string): number | undefined {
  const current = parsePositiveNumber(price);
  const regular = parsePositiveNumber(regularPrice);
  if (current === undefined || regular === undefined || regular <= current) {
    return undefined;
  }
  const pct = Math.round(((regular - current) / regular) * 100);
  return pct > 0 && pct < 100 ? pct : undefined;
}

function parsePositiveNumber(raw?: string): number | undefined {
  if (!raw) return undefined;
  const cleaned = raw.replace(/[^\d.]/g, '');
  if (!cleaned) return undefined;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}
