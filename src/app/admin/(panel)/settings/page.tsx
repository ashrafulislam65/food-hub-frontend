"use client";

import { toast, showError } from "@/lib/alert";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminApi";
import type { Setting } from "@/types";

export default function SettingsPage() {
  const [data, setData] = useState<Setting | null>(null);

  useEffect(() => {
    adminFetch("/settings").then((r) => r.json()).then((j) => setData(j.data)).catch((e) => showError(e.message));
  }, []);

  if (!data) return null;

  async function save(e: React.FormEvent) {
    e.preventDefault();
    try {
      await adminFetch("/settings", { method: "PUT", body: JSON.stringify({ ...data, phone: data?.phone || null }) });
      toast("Save হয়েছে");
    } catch (err) {
      showError((err as Error).message);
    }
  }

  return (
    <form onSubmit={save} className="max-w-md space-y-3 rounded-lg bg-white p-4">
      <label className="block">ঢাকার ভিতরে ডেলিভারি চার্জ
        <input type="number" min={0} value={data.deliveryInsideDhaka} onChange={(e) => setData({ ...data, deliveryInsideDhaka: Number(e.target.value) })} className="w-full rounded border p-2" />
      </label>
      <label className="block">ঢাকার বাইরে ডেলিভারি চার্জ
        <input type="number" min={0} value={data.deliveryOutsideDhaka} onChange={(e) => setData({ ...data, deliveryOutsideDhaka: Number(e.target.value) })} className="w-full rounded border p-2" />
      </label>
      <label className="block">Phone
        <input value={data.phone ?? ""} onChange={(e) => setData({ ...data, phone: e.target.value })} className="w-full rounded border p-2" />
      </label>
      <button className="rounded bg-brand px-4 py-2 text-white">Save</button>
    </form>
  );
}