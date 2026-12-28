"use client";

import { toast, showError, confirmAction } from "@/lib/alert";

import { useCallback, useEffect, useState } from "react";
import ImageUpload from "@/components/admin/ImageUpload";
import { adminFetch } from "@/lib/adminApi";

interface Banner { id: number; image: string; link: string | null; sortOrder: number; isActive: boolean;position: string; }

export default function BannersPage() {
  const [list, setList] = useState<Banner[]>([]);

  const load = useCallback(async () => {
    setList((await (await adminFetch("/banners/all")).json()).data);
  }, []);
  useEffect(() => { load().catch((e) => showError(e.message)); }, [load]);

  async function run(path: string, method: string, body?: object) {
    try {
      await adminFetch(path, { method, body: body && JSON.stringify(body) });
      toast(method === "DELETE" ? "Delete হয়েছে" : "Save হয়েছে");
      await load();
    } catch (e) {
      showError((e as Error).message);
    }
  }

  return (
    <div className="space-y-3 rounded-lg bg-white p-4">
      <div className="flex flex-wrap items-center gap-3">
        <span>Slider banner (1200×570):</span>
        <ImageUpload onUpload={(image) => run("/banners", "POST", { image, sortOrder: list.length, position: "main" })} />
        <span>Fixed banner (680×570):</span>
        <ImageUpload onUpload={(image) => run("/banners", "POST", { image, sortOrder: list.length, position: "side" })} />
      </div>
      {list.map(({ id, ...b }) => (
        <div key={id} className="flex flex-wrap items-center gap-3 border-b py-2">
          <img src={b.image} alt="" className="h-20 rounded" />
          <input
            defaultValue={b.link ?? ""}
            placeholder="Click link, e.g. /products"
            onBlur={(e) => run(`/banners/${id}`, "PUT", { ...b, link: e.target.value || null })}
            className="rounded border p-2"
          />
          <button onClick={() => run(`/banners/${id}`, "PUT", { ...b, isActive: !b.isActive })}>{b.isActive ? "Hide" : "Show"}</button>
          <button onClick={async () => (await confirmAction("ডিলিট করবেন?")) && run(`/banners/${id}`, "DELETE")} className="text-red-600">Delete</button>
        </div>
      ))}
    </div>
  );
}