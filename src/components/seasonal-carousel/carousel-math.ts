export function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  const mod = index % length;
  return mod < 0 ? mod + length : mod;
}

export function relativeOffset(index: number, activeIndex: number, length: number): number {
  if (length <= 1) return 0;
  const normalizedActive = wrapIndex(activeIndex, length);
  const normalizedIndex = wrapIndex(index, length);

  let diff = normalizedIndex - normalizedActive;
  if (diff < 0) diff += length;
  if (diff > length / 2) diff -= length;

  return diff;
}
