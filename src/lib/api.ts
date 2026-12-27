const API = process.env.API_INTERNAL_URL || process.env.NEXT_PUBLIC_API_URL;

export async function getData<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API}${path}`, { next: { revalidate: 60 } });
    if (!res.ok) return fallback;
    return (await res.json()).data as T;
  } catch {
    return fallback;
  }
}
export async function getProductList(query: string) {
  const empty = { data: [], totalPages: 0 };
  try {
    const res = await fetch(`${API}/products?${query}`, { next: { revalidate: 60 } });
    return res.ok ? await res.json() : empty;
  } catch {
    return empty;
  }
}