"use client";

import { toast, showError, confirmAction } from "@/lib/alert";

import { useCallback, useEffect, useState } from "react";
import ProductForm, { type AdminProduct } from "@/components/admin/ProductForm";
import { adminFetch } from "@/lib/adminApi";
import type { Category } from "@/types";

export default function AdminProductsPage() {
  const [list, setList] = useState<AdminProduct[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [editing, setEditing] = useState<AdminProduct | null | undefined>(undefined);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const load = useCallback(async () => {
    const [p, c] = await Promise.all([
      adminFetch(`/products/admin/all?page=${page}`).then((r) => r.json()),
      adminFetch("/categories").then((r) => r.json()),
    ]);
    setList(p.data);
    setTotalPages(p.totalPages || 1);
    setCategories(c.data);
  }, [page]);
  useEffect(() => { load().catch((e) => showError(e.message)); }, [load]);

  async function remove(id: number) {
    if (!(await confirmAction("ডিলিট করবেন?"))) return;
    try {
      await adminFetch(`/products/${id}`, { method: "DELETE" });
      toast("Delete হয়েছে");
      await load();
    } catch (e) {
      showError((e as Error).message);
    }
  }

  async function copyLink(slug: string) {
    await navigator.clipboard.writeText(`${window.location.origin}/products/${encodeURIComponent(slug)}?utm_source=facebook`);
    toast("Facebook link copy হয়েছে");
  }

  if (editing !== undefined) {
    return (
      <ProductForm
        product={editing}
        categories={categories}
        onDone={() => { setEditing(undefined); load().catch((e) => showError(e.message)); }}
      />
    );
  }

  return (
    <div className="rounded-lg bg-white p-4">
      <button onClick={() => setEditing(null)} className="mb-3 rounded bg-brand px-4 py-2 text-white">+ Add Product</button>
      {list.map((p) => (
        <div key={p.id} className="flex flex-wrap items-center justify-between gap-2 border-b py-2">
          <div className="flex items-center gap-3">
            {p.images[0] && <img src={p.images[0]} alt="" className="h-12 w-12 rounded object-cover" />}
            <span>{p.name} {!p.isActive && "(Hidden)"}</span>
          </div>
          <span className="space-x-3">
            <button onClick={() => copyLink(p.slug)}>Copy FB Link</button>
            <button onClick={() => setEditing(p)}>Edit</button>
            <button onClick={() => remove(p.id)} className="text-red-600">Delete</button>
          </span>
        </div>
      ))}
      <div className="mt-3 flex justify-center gap-4">
        <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="disabled:opacity-40">← আগের</button>
        <span>{page} / {totalPages}</span>
        <button disabled={page >= totalPages} onClick={() => setPage(page + 1)} className="disabled:opacity-40">পরের →</button>
      </div>
    </div>
  );
}