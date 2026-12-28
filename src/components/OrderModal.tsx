"use client";

import { showError, successBox } from "@/lib/alert";

import { useState } from "react";
import type { Product, Setting, Variant } from "@/types";

interface Props {
  product: Product;
  variant: Variant;
  quantity: number;
  setting: Setting | null;
  onClose: () => void;
}

export default function OrderModal({ product, variant, quantity, setting, onClose }: Props) {
  const [area, setArea] = useState("inside_dhaka");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ orderId: number; total: number } | null>(null);

  const subtotal = variant.price * quantity;
  const charge = setting
    ? area === "inside_dhaka" ? setting.deliveryInsideDhaka : setting.deliveryOutsideDhaka
    : null;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = Object.fromEntries(new FormData(e.currentTarget));

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          deliveryArea: area,
          source: sessionStorage.getItem("source") || "website",
          items: [{ variantId: variant.id, quantity }],
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.errors?.[0]?.message || json.message);
      setDone(json);
      successBox("অর্ডার সফল হয়েছে!", `অর্ডার নম্বর: #${json.orderId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Order hoy nai, abar cheshta korun");
      showError(err instanceof Error ? err.message : "অর্ডার হয়নি, আবার চেষ্টা করুন");
    } finally {
      setLoading(false);
    }
  }

  const input = "w-full rounded border p-2";

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/50 p-3">
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-lg bg-white p-4">
        <div className="mb-3 flex justify-between">
          <h2 className="text-lg font-bold">অর্ডার ফর্ম</h2>
          <button type="button" onClick={onClose} aria-label="বন্ধ করুন">✕</button>
        </div>

        {done ? (
          <div className="py-6 text-center">
            <p className="text-lg font-bold text-green-600">অর্ডার সফল হয়েছে!</p>
            <p>অর্ডার নম্বর: #{done.orderId}</p>
            <p>মোট: ৳{done.total}</p>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3">
            <p>{product.name} ({variant.name}) × {quantity}</p>
            <input name="customerName" required minLength={2} placeholder="আপনার নাম" className={input} />
            <input
              name="phone" required type="tel" pattern="01[3-9][0-9]{8}"
              placeholder="মোবাইল নম্বর (01XXXXXXXXX)" className={input}
            />
            <textarea name="address" required minLength={5} placeholder="সম্পূর্ণ ঠিকানা" className={input} />
            <input name="note" placeholder="নোট (ঐচ্ছিক)" className={input} />
            <select value={area} onChange={(e) => setArea(e.target.value)} className={input}>
              <option value="inside_dhaka">ঢাকার ভিতরে</option>
              <option value="outside_dhaka">ঢাকার বাইরে</option>
            </select>

            <div className="rounded bg-gray-50 p-3 text-sm">
              <p>পণ্যের দাম: ৳{subtotal}</p>
              <p>ডেলিভারি চার্জ: {charge === null ? "পরে যোগ হবে" : `৳${charge}`}</p>
              <p className="font-bold">মোট: ৳{subtotal + (charge ?? 0)}</p>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}
            <button disabled={loading} className="w-full rounded bg-brand py-3 font-bold text-white disabled:opacity-60">
              {loading ? "অপেক্ষা করুন..." : "অর্ডার কনফার্ম করুন"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}