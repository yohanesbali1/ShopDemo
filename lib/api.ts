import type { Category, Product, ProductsResponse } from "@/types/product";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ;
export const PAGE_SIZE = 12;

const LIST_FIELDS = "title,category,price,discountPercentage,rating,thumbnail";

async function request<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json() as Promise<T>;
}

export interface ProductQuery {
  page: number;
  category?: string;
  q?: string;
}

function productsPath({ page, category, q }: ProductQuery) {
  const params = new URLSearchParams({
    limit: String(PAGE_SIZE),
    skip: String((page - 1) * PAGE_SIZE),
    select: LIST_FIELDS,
  });
  if (q) {
    params.set("q", q);
    return `/products/search?${params}`;
  }
  if (category) {
    return `/products/category/${encodeURIComponent(category)}?${params}`;
  }
  return `/products?${params}`;
}
export function getProducts(query: ProductQuery) {
  return request<ProductsResponse>(productsPath(query));
}
export async function getProductsClient(
  query: ProductQuery,
  signal?: AbortSignal,
): Promise<ProductsResponse> {
  const res = await fetch(`${BASE_URL}${productsPath(query)}`, {
    cache: "no-store",
    signal,
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json() as Promise<ProductsResponse>;
}

export function getCategories() {
  return request<Category[]>("/products/categories");
}

export async function getProduct(id: string): Promise<Product | null> {
  if (!/^\d+$/.test(id)) return null;
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    next: { revalidate: 60 },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json() as Promise<Product>;
}
