"use client";

import Image from "next/image";
import { useState } from "react";
import OrderModal from "./OrderModal";
import type { Product, Setting } from "@/types";
function totalSize(name: string, quantity: number) {
  const match = name.trim().match(/^(\d+(?:\.\d+)?)\s*(g|gm|kg|ml|l)$/i);
  if (!match) return `${quantity} × ${name}`;

  let unit = match[2].toLowerCase();
  let amount = Number(match[1]) * quantity;
  if ((unit === "g" || unit === "gm") && amount >= 1000) [amount, unit] = [amount / 1000, "kg"];
  if (unit === "ml" && amount >= 1000) [amount, unit] = [amount / 1000, "L"];
  return `${amount} ${unit}`;
}

export default function ProductView({ product, setting }: { product: Product; setting: Setting | null }) {
  const variants = [...product.variants].sort((a, b) => a.price - b.price);
  const [image, setImage] = useState(product.images[0]);
  const [variant, setVariant] = useState(variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [open, setOpen] = useState(false);

  if (!variant) return <p>এই পণ্যটি এখন পাওয়া যাচ্ছে না।</p>;
  const max = Math.min(variant.stock, 20);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <div className="relative aspect-square rounded-lg border">
          {image && (
            <Image src={image} alt={product.name} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" />
          )}
        </div>
        <div className="mt-2 flex gap-2 overflow-x-auto">
          {product.images.map((src) => (
            <button key={src} onClick={() => setImage(src)} className={`relative h-16 w-16 shrink-0 rounded border ${src === image ? "border-brand" : ""}`}>
              <Image src={src} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="text-2xl font-bold text-brand">
          ৳{variant.price}
          {variant.oldPrice && <del className="ml-3 text-base text-gray-400">৳{variant.oldPrice}</del>}
        </p>

        <div className="flex flex-wrap gap-2">
          {variants.map((v) => (
            <button
              key={v.id}
              onClick={() => { setVariant(v); setQuantity(1); }}
              className={`rounded border px-4 py-2 ${v.id === variant.id ? "border-brand bg-orange-50 text-brand" : ""}`}
            >
              {v.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="h-10 w-10 rounded border">−</button>
          <span>{quantity}</span>
          <button onClick={() => setQuantity(Math.max(1, Math.min(max, quantity + 1)))} className="h-10 w-10 rounded border">+</button>
        </div>
        <p className="rounded bg-gray-50 p-3">
          মোট পরিমাণ: <b>{totalSize(variant.name, quantity)}</b>, দাম: <b>৳{variant.price * quantity}</b>
        </p>

        <button disabled={max < 1} onClick={() => setOpen(true)} className="w-full rounded bg-brand py-3 font-bold text-white disabled:bg-gray-400">
          {max < 1 ? "স্টক শেষ" : "অর্ডার করুন"}
        </button>

        {setting?.phone && (
          <a href={`tel:${setting.phone}`} className="block rounded border border-brand py-3 text-center text-brand">
            কল করুন: {setting.phone}
          </a>
        )}
      </div>

      {open && (
        <OrderModal product={product} variant={variant} quantity={quantity} setting={setting} onClose={() => setOpen(false)} />
      )}
    </div>
  );
}