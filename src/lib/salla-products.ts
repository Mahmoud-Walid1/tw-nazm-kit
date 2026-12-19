import { normalizeSallaProduct, type ProductCardData } from './product-normalize';

export type SallaProductSource = 'latest' | 'offers' | 'categories' | 'selected';

export interface FetchSallaProductsParams {
  source: SallaProductSource;
  categoryIds: string[];
  productIds: string[];
  limit: number;
  defaultBadge?: string;
}

export interface FetchSallaProductsResult {
  items: ProductCardData[];
  available: boolean;
}

interface SallaRuntime {
  product?: {
    fetch?: (query: Record<string, unknown>) => Promise<{ data?: unknown[] } | undefined>;
  };
  cart?: {
    addItem?: (payload: Record<string, unknown>) => Promise<unknown>;
  };
}

function getSallaRuntime(): SallaRuntime | undefined {
  if (typeof window === 'undefined') return undefined;
  const win = window as unknown as { salla?: SallaRuntime; Salla?: SallaRuntime };
  return win.salla ?? win.Salla;
}

export async function fetchSallaProducts(
  params: FetchSallaProductsParams,
): Promise<FetchSallaProductsResult> {
  const runtime = getSallaRuntime();
  const fetcher = runtime?.product?.fetch;
  if (typeof fetcher !== 'function') {
    return { items: [], available: false };
  }

  const query: Record<string, unknown> = {
    source: params.source,
    limit: params.limit,
    page: 1,
  };

  if (params.source === 'categories') {
    if (params.categoryIds.length === 0) return { items: [], available: true };
    query.source_value = params.categoryIds;
  } else if (params.source === 'selected') {
    if (params.productIds.length === 0) return { items: [], available: true };
    query.source_value = params.productIds;
  }

  try {
    const response = await fetcher(query);
    const rawList = Array.isArray(response?.data) ? response.data : [];
    const items = rawList
      .slice(0, params.limit)
      .flatMap((entry) => {
        const normalized = normalizeSallaProduct(entry, params.defaultBadge);
        return normalized ? [normalized] : [];
      });

    return { items, available: true };
  } catch {
    return { items: [], available: true };
  }
}

export async function addSallaProductToCart(productId: string): Promise<boolean> {
  const runtime = getSallaRuntime();
  const addItem = runtime?.cart?.addItem;
  if (typeof addItem !== 'function' || !productId) return false;

  try {
    await addItem({ id: productId, quantity: 1 });
    return true;
  } catch {
    return false;
  }
}
