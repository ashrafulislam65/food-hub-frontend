import Form from "next/form";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getData, getProductList } from "@/lib/api";
import type { Category, Product } from "@/types";

type Props = { searchParams: Promise<Record<string, string | undefined>> };

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const current = Math.max(1, Math.floor(Number(params.page)) || 1);

  const query = new URLSearchParams();
  for (const key of ["category", "search", "min", "max", "sort", "stock"]) {
    const value = params[key];
    if (value) query.set(key, value);
  }
  query.set("page", String(current));

  const [{ data, totalPages }, categories] = await Promise.all([
    getProductList(query.toString()),
    getData<Category[]>("/categories", []),
  ]);

  const link = (p: number) => {
    const q = new URLSearchParams(query);
    q.set("page", String(p));
    return `/products?${q}`;
  };

  const input = "rounded border p-2";

  return (
    <>
      {params.search && <h1 className="mb-3 text-xl font-bold">“{params.search}” এর ফলাফল</h1>}

      <Form key={query.toString()} action="/products" className="mb-4 flex flex-wrap items-center gap-2 rounded-lg bg-gray-50 p-3">
        {params.search && <input type="hidden" name="search" value={params.search} />}

        <select name="category" defaultValue={params.category ?? ""} className={input}>
          <option value="">সব ক্যাটাগরি</option>
          {categories.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
        </select>
        <input name="min" type="number" min={0} defaultValue={params.min} placeholder="সর্বনিম্ন দাম" className={`${input} w-32`} />
        <input name="max" type="number" min={0} defaultValue={params.max} placeholder="সর্বোচ্চ দাম" className={`${input} w-32`} />
        <select name="sort" defaultValue={params.sort ?? "newest"} className={input}>
          <option value="newest">নতুন আগে</option>
          <option value="price_asc">দাম: কম থেকে বেশি</option>
          <option value="price_desc">দাম: বেশি থেকে কম</option>
        </select>
        <label>
          <input type="checkbox" name="stock" value="1" defaultChecked={params.stock === "1"} /> স্টকে আছে
        </label>

        <button className="rounded bg-brand px-4 py-2 text-white">ফিল্টার</button>
        <Link href="/products" className="px-2 text-gray-500">রিসেট</Link>
      </Form>

      {data.length === 0 && <p>কোনো পণ্য পাওয়া যায়নি।</p>}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        {(data as Product[]).map((p) => <ProductCard key={p.id} product={p} />)}
      </div>

      <div className="mt-6 flex justify-center gap-4">
        {current > 1 && <Link href={link(current - 1)}>← আগের</Link>}
        {current < totalPages && <Link href={link(current + 1)}>পরের →</Link>}
      </div>
    </>
  );
}