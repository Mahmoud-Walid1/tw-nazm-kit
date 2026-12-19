import { normalizeTestimonialItem, type TestimonialItem } from './config';

interface SallaReviewsRuntime {
  reviews?: {
    fetch?: (query?: Record<string, unknown>) => Promise<{ data?: unknown[] } | undefined>;
  };
  rating?: {
    fetch?: (query?: Record<string, unknown>) => Promise<{ data?: unknown[] } | undefined>;
  };
  api?: {
    store?: {
      reviews?: (query?: Record<string, unknown>) => Promise<{ data?: unknown[] } | undefined>;
    };
  };
}

function getReviewsFetcher(): ((query?: Record<string, unknown>) => Promise<{ data?: unknown[] } | undefined>) | undefined {
  if (typeof window === 'undefined') return undefined;
  const win = window as unknown as { salla?: SallaReviewsRuntime; Salla?: SallaReviewsRuntime };
  const runtime = win.salla ?? win.Salla;
  if (!runtime) return undefined;

  if (typeof runtime.reviews?.fetch === 'function') return runtime.reviews.fetch;
  if (typeof runtime.api?.store?.reviews === 'function') return runtime.api.store.reviews;
  if (typeof runtime.rating?.fetch === 'function') return runtime.rating.fetch;
  return undefined;
}

export async function fetchSallaReviews(limit: number): Promise<TestimonialItem[]> {
  const fetcher = getReviewsFetcher();
  if (!fetcher) return [];

  try {
    const response = await fetcher({ limit, page: 1 });
    const list = Array.isArray(response?.data) ? response.data : [];
    return list
      .slice(0, limit)
      .flatMap((entry, idx) => {
        const item = normalizeTestimonialItem(entry, idx, 'salla');
        return item ? [item] : [];
      });
  } catch {
    return [];
  }
}
