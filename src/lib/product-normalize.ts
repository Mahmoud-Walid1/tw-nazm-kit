import { boolFlag, record, text, webUrl } from './merchant-fields';

export interface DisplayPrice {
  amount: string;
  currency: string;
  isSar: boolean;
}

export interface ProductCardData {
  id: string;
  title: string;
  url: string;
  image?: string;
  price?: string;
  regularPrice?: string;
  priceDisplay?: DisplayPrice;
  regularPriceDisplay?: DisplayPrice;
  discountPercent?: number;
  rating?: number;
  ratingCount?: number;
  inStock: boolean;
  badge?: string;
  isDynamic: boolean;
  sallaProductId?: string;
}

export function parseAmount(value: unknown): number | undefined {
  if (typeof value === 'number') {
    return Number.isFinite(value) && value >= 0 ? value : undefined;
  }
  if (typeof value === 'string') {
    const cleaned = value.replace(/[^\d.,-]/g, '').replace(/,/g, '');
    if (!cleaned) return undefined;
    const parsed = Number(cleaned);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
  }
  const obj = record(value);
  if (obj.amount !== undefined) return parseAmount(obj.amount);
  return undefined;
}

export function computeDiscountPercent(
  priceNum?: number,
  regularNum?: number,
): number | undefined {
  if (
    priceNum === undefined ||
    regularNum === undefined ||
    priceNum <= 0 ||
    regularNum <= priceNum
  ) {
    return undefined;
  }
  const pct = Math.round(((regularNum - priceNum) / regularNum) * 100);
  if (pct < 1) return 1;
  if (pct > 99) return 99;
  return pct;
}

function formatAmountNumber(amount: number): string {
  return Number.isInteger(amount)
    ? String(amount)
    : amount.toFixed(2).replace(/\.00$/, '');
}

function isSaudiCurrency(rawCurrency: string): boolean {
  const normalized = rawCurrency.trim().toUpperCase();
  return (
    normalized === 'SAR' ||
    rawCurrency.includes('ر.س') ||
    rawCurrency.includes('ريال')
  );
}

export function parseDisplayPrice(
  value: unknown,
  fallbackCurrency = 'SAR',
): DisplayPrice | undefined {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return undefined;
    const numeric = parseAmount(trimmed);
    const hasCustomText = /[^\d.,\s-]/.test(trimmed);
    if (numeric !== undefined) {
      const sar = !hasCustomText ? isSaudiCurrency(fallbackCurrency) : isSaudiCurrency(trimmed);
      if (sar) {
        return { amount: formatAmountNumber(numeric), currency: 'SAR', isSar: true };
      }
      const currencyUnit = trimmed.replace(/[\d.,\s-]+/g, '').trim() || fallbackCurrency;
      return { amount: formatAmountNumber(numeric), currency: currencyUnit, isSar: false };
    }
    return { amount: trimmed, currency: '', isSar: false };
  }

  const obj = record(value);
  const resolvedCurrency = text(obj.currency) || fallbackCurrency || 'SAR';
  const amount = parseAmount(value);
  if (amount === undefined) return undefined;

  return {
    amount: formatAmountNumber(amount),
    currency: resolvedCurrency,
    isSar: isSaudiCurrency(resolvedCurrency),
  };
}

export function formatPrice(value: unknown, currency = 'SAR'): string | undefined {
  const parsed = parseDisplayPrice(value, currency);
  if (!parsed) return undefined;
  if (parsed.isSar) return `${parsed.amount} ر.س`;
  return parsed.currency ? `${parsed.amount} ${parsed.currency}` : parsed.amount;
}

export function normalizeManualProduct(
  raw: unknown,
  index: number,
  defaultBadge: string | undefined,
): ProductCardData | undefined {
  const item = record(raw);
  const title = text(item.title).slice(0, 90);
  const url = webUrl(item.url);

  if (!title || !url) return undefined;

  const priceNum = parseAmount(item.price);
  const regularNum = parseAmount(item.regularPrice);
  const priceDisplay = parseDisplayPrice(item.price, 'SAR');
  const regularPriceDisplay =
    regularNum !== undefined && (priceNum === undefined || regularNum > priceNum)
      ? parseDisplayPrice(regularNum, 'SAR')
      : undefined;

  const price = formatPrice(item.price) ?? (text(item.price) || undefined);
  const regularPrice =
    regularNum !== undefined && (priceNum === undefined || regularNum > priceNum)
      ? formatPrice(regularNum)
      : undefined;

  const ratingRaw = Number(item.rating);
  const rating =
    Number.isFinite(ratingRaw) && ratingRaw > 0 && ratingRaw <= 5
      ? Math.round(ratingRaw * 10) / 10
      : undefined;

  const customBadge = text(item.badge).slice(0, 28);
  const isDigital = boolFlag(item.isDigital, true);
  const badge = customBadge || (isDigital ? defaultBadge : undefined);

  return {
    id: `manual-${index}-${title.slice(0, 16)}`,
    title,
    url,
    image: webUrl(item.image),
    price,
    regularPrice,
    priceDisplay,
    regularPriceDisplay,
    discountPercent: computeDiscountPercent(priceNum, regularNum),
    rating,
    inStock: boolFlag(item.inStock, true),
    badge,
    isDynamic: false,
  };
}

export function normalizeSallaProduct(
  raw: unknown,
  defaultBadge: string | undefined,
): ProductCardData | undefined {
  const item = record(raw);
  const idRaw = item.id;
  const sallaProductId =
    typeof idRaw === 'number' || typeof idRaw === 'string' ? String(idRaw).trim() : '';
  const title = text(item.name ?? item.title).slice(0, 90);
  const url = webUrl(item.url);

  if (!title || !url) return undefined;

  const imageObj = record(item.image);
  const image = webUrl(imageObj.url ?? item.thumbnail ?? item.image);

  const currency = text(item.currency) || 'SAR';
  const saleAmount = parseAmount(item.sale_price);
  const priceAmount = parseAmount(item.price);
  const regularAmount = parseAmount(item.regular_price);

  const effectiveAmount =
    saleAmount !== undefined && saleAmount > 0 && (priceAmount === undefined || saleAmount < priceAmount)
      ? saleAmount
      : priceAmount;
  const compareAmount =
    regularAmount !== undefined && effectiveAmount !== undefined && regularAmount > effectiveAmount
      ? regularAmount
      : priceAmount !== undefined && effectiveAmount !== undefined && priceAmount > effectiveAmount
        ? priceAmount
        : undefined;

  const priceDisplay = parseDisplayPrice(effectiveAmount ?? item.price, currency);
  const regularPriceDisplay =
    compareAmount !== undefined ? parseDisplayPrice(compareAmount, currency) : undefined;
  const price = formatPrice(effectiveAmount ?? item.price, currency);
  const regularPrice = compareAmount !== undefined ? formatPrice(compareAmount, currency) : undefined;

  const ratingObj = record(item.rating);
  const stars = Number(ratingObj.stars ?? item.rating);
  const count = Number(ratingObj.count);
  const rating =
    Number.isFinite(stars) && stars > 0 && stars <= 5
      ? Math.round(stars * 10) / 10
      : undefined;
  const ratingCount = Number.isFinite(count) && count > 0 ? Math.round(count) : undefined;

  const statusText = text(item.status).toLowerCase();
  const isAvailableFlag = item.is_available;
  const inStock =
    typeof isAvailableFlag === 'boolean'
      ? isAvailableFlag
      : statusText !== 'out' && statusText !== 'out-of-stock';

  const promoBadge = text(item.promotion_title).slice(0, 28);
  const productType = text(item.type).toLowerCase();
  const digitalMatch = productType === 'digital' || productType === 'codes' || productType === 'donating';
  const badge = promoBadge || (digitalMatch ? defaultBadge : defaultBadge);

  return {
    id: sallaProductId ? `salla-${sallaProductId}` : `salla-${title.slice(0, 16)}`,
    sallaProductId: sallaProductId || undefined,
    title,
    url,
    image,
    price,
    regularPrice,
    priceDisplay,
    regularPriceDisplay,
    discountPercent: computeDiscountPercent(effectiveAmount, compareAmount),
    rating,
    ratingCount,
    inStock,
    badge,
    isDynamic: true,
  };
}
