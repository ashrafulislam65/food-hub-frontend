import type { MetadataRoute } from "next";
import { getProductList } from "@/lib/api";
import type { Product } from "@/types";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.NEXT_PUBLIC_SITE_URL!;
  const pages = ["", "/products", "/about", "/contact"].map((p) => ({ url: `${site}${p}` }));

  const products: Product[] = [];
  let page = 1;
  let total = 1;
  do {
    const list = await getProductList(`limit=50&page=${page}`);
    products.push(...list.data);
    total = list.totalPages;
    page++;
  } while (page <= total);

  return [...pages, ...products.map((p) => ({ url: `${site}/products/${encodeURIComponent(p.slug)}` }))];
}