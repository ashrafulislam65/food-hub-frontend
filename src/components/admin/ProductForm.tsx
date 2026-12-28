"use client";

import { toast, showError } from "@/lib/alert";

import { useState } from "react";
import ImageUpload from "./ImageUpload";
import { adminFetch } from "@/lib/adminApi";
import type { Category, Product } from "@/types";

export type AdminProduct = Product & { isActive: boolean };

interface Props {
  product: AdminProduct | null;
  categories: Category[];
  onDone: () => void;
}

const newVariant = () => ({ id: undefined as number | undefined, name: "", price: "", oldPrice: "", stock: "0" });

export default function ProductForm({ product, categories, onDone }: Props) {
  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [categoryId, setCategoryId] = useState(String(product?.category?.id ?? ""));
  const [isActive, setIsActive] = useState(product?.isActive ?? true);
  const [images, setImages] = useState<string[]>(product?.images ?? []);
  const [variants, setVariants] = useState(
    product?.variants.map((v) => ({
      id: v.id as number | undefined,
      name: v.name,
      price: String(v.price),
      oldPrice: String(v.oldPrice ?? ""),
      stock: String(v.stock),
    })) ?? [newVariant()],
  );
  const [saving, setSaving] = useState(false);

  const change = (i: number, key: string, value: string) =>
    setVariants((list) => list.map((v, n) => (n === i ? { ...v, [key]: value } : v)));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await adminFetch(product ? `/products/${product.id}` : "/products", {
        method: product ? "PUT" : "POST",
        body: JSON.stringify({
          name, slug, images, isActive,
          description: description || null,
          categoryId: Number(categoryId),
          variants: variants.map((v) => ({
            id: v.id,
            name: v.name,
            price: Number(v.price),
            oldPrice: v.oldPrice ? Number(v.oldPrice) : null,
            stock: Number(v.stock),
          })),
        }),
      });
      toast("Product save হয়েছে");
      onDone();
    } catch (err) {
      showError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  const input = "w-full rounded border p-2";

  return (
    <form onSubmit={submit} className="space-y-3 rounded-lg bg-white p-4">
      <input required placeholder="Product name" value={name} onChange={(e) => setName(e.target.value)} className={input} />
      <input placeholder="Slug (English, e.g. sundarban-honey)" value={slug} onChange={(e) => setSlug(e.target.value)} className={input} />
      <select required value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className={input}>
        <option value="">Category select korun</option>
        {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
      <textarea rows={4} placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className={input} />

      <div className="flex flex-wrap items-center gap-2">
        {images.map((src) => (
          <button type="button" key={src} onClick={() => setImages(images.filter((x) => x !== src))} title="Remove">
            <img src={src} alt="" className="h-16 w-16 rounded border object-cover" />
            <span className="text-xs text-red-600">Remove</span>
          </button>
        ))}
        <ImageUpload onUpload={(url) => setImages((list) => [...list, url])} />
      </div>

      <p className="font-bold">Variant (weight / dam / stock)</p>
      {variants.map((v, i) => (
        <div key={i} className="grid grid-cols-2 gap-2 md:grid-cols-5">
          <input required placeholder="500g" value={v.name} onChange={(e) => change(i, "name", e.target.value)} className={input} />
          <input required type="number" min={1} placeholder="Dam" value={v.price} onChange={(e) => change(i, "price", e.target.value)} className={input} />
          <input type="number" min={1} placeholder="Ager dam" value={v.oldPrice} onChange={(e) => change(i, "oldPrice", e.target.value)} className={input} />
          <input required type="number" min={0} placeholder="Stock" value={v.stock} onChange={(e) => change(i, "stock", e.target.value)} className={input} />
          {variants.length > 1 && (
            <button type="button" onClick={() => setVariants(variants.filter((_, n) => n !== i))} className="text-red-600">Remove</button>
          )}
        </div>
      ))}
      <button type="button" onClick={() => setVariants([...variants, newVariant()])} className="rounded border px-3 py-1">+ Variant</button>

      <label className="block"><input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} /> Website e dekhao</label>

      <div className="flex gap-3">
        <button disabled={saving} className="rounded bg-brand px-4 py-2 text-white disabled:opacity-60">{saving ? "Saving..." : "Save"}</button>
        <button type="button" onClick={onDone}>Cancel</button>
      </div>
    </form>
  );
}