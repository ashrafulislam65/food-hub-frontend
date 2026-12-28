"use client";

import { showError } from "@/lib/alert";

import { useState } from "react";
import { adminFetch } from "@/lib/adminApi";

export default function ImageUpload({ onUpload }: { onUpload: (url: string) => void }) {
  const [loading, setLoading] = useState(false);

  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    setLoading(true);
    try {
      const body = new FormData();
      body.append("image", file);
      const json = await (await adminFetch("/upload", { method: "POST", body })).json();
      onUpload(json.url);
    } catch (err) {
      showError((err as Error).message);
    } finally {
      setLoading(false);
      input.value = "";
    }
  }

  return (
    <label className="inline-block cursor-pointer rounded border px-4 py-2">
      {loading ? "Uploading..." : "+ ছবি যোগ করুন"}
      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} disabled={loading} hidden />
    </label>
  );
}