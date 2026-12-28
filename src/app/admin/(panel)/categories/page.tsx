"use client";

import { toast, showError, confirmAction } from "@/lib/alert";

import { useCallback, useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminApi";

interface Category { id: number; name: string; slug: string; showOnHome: boolean; sortOrder: number }
const empty = { id: 0, name: "", slug: "", showOnHome: true, sortOrder: 0 };

export default function CategoriesPage() {
  const [list, setList] = useState<Category[]>([]);
  const [form, setForm] = useState<Category>(empty);

  const load = useCallback(async () => {
    setList((await (await adminFetch("/categories")).json()).data);
  }, []);
  useEffect(() => { load().catch((e) => showError(e.message)); }, [load]);

  async function run(path: string, method: string, body?: object) {
    try {
      await adminFetch(path, { method, body: body && JSON.stringify(body) });
      toast(method === "DELETE" ? "Delete হয়েছে" : "Save হয়েছে");
      setForm(empty);
      await load();
    } catch (e) {
      showError((e as Error).message);
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const { id, ...body } = form;
    run(id ? `/categories/${id}` : "/categories", id ? "PUT" : "POST", body);
  }

  return (
    <div className="space-y-3">
      <form onSubmit={submit} className="flex flex-wrap items-center gap-2 rounded-lg bg-white p-4">
        <input required placeholder="Category name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded border p-2" />
        <input placeholder="Slug (English, optional)" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="rounded border p-2" />
        <label>Serial <input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} className="w-20 rounded border p-2" /></label>
        <label><input type="checkbox" checked={form.showOnHome} onChange={(e) => setForm({ ...form, showOnHome: e.target.checked })} /> Home page e dekhao</label>
        <button className="rounded bg-brand px-4 py-2 text-white">{form.id ? "Update" : "Add"}</button>
        {form.id > 0 && <button type="button" onClick={() => setForm(empty)}>Cancel</button>}
      </form>

      <div className="rounded-lg bg-white p-4">
        {list.map((c) => (
          <div key={c.id} className="flex justify-between border-b py-2">
            <span>{c.sortOrder}. {c.name} {c.showOnHome && "(Home)"}</span>
            <span className="space-x-3">
              <button onClick={() => setForm(c)}>Edit</button>
              <button onClick={async () => (await confirmAction("ডিলিট করবেন?")) && run(`/categories/${c.id}`, "DELETE")} className="text-red-600">Delete</button>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}