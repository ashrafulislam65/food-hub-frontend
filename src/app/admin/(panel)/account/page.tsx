"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminApi";
import { showError, toast } from "@/lib/alert";

export default function AccountPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", currentPassword: "", newPassword: "", confirm: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminFetch("/auth/me")
      .then((r) => r.json())
      .then((j) => setForm((f) => ({ ...f, email: j.admin.email })))
      .catch((e) => showError(e.message));
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (form.newPassword !== form.confirm) return showError("নতুন password দুইটি মিলছে না");

    setSaving(true);
    try {
      await adminFetch("/auth/account", {
        method: "PUT",
        body: JSON.stringify({
          email: form.email,
          currentPassword: form.currentPassword,
          newPassword: form.newPassword || undefined,
        }),
      });
      await toast("Save হয়েছে, আবার login করুন");
      localStorage.removeItem("token");
      router.replace("/admin/login");
    } catch (err) {
      showError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  const fields = [
    { key: "email", label: "Email", type: "email", required: true },
    { key: "currentPassword", label: "বর্তমান Password", type: "password", required: true },
    { key: "newPassword", label: "নতুন Password (না বদলালে ফাঁকা রাখুন)", type: "password", required: false },
    { key: "confirm", label: "নতুন Password আবার লিখুন", type: "password", required: false },
  ] as const;

  return (
    <form onSubmit={save} className="max-w-md space-y-3 rounded-lg bg-white p-4">
      <h2 className="text-lg font-bold">Account</h2>
      {fields.map(({ key, label, type, required }) => (
        <label key={key} className="block">
          {label}
          <input
            type={type}
            required={required}
            minLength={key === "newPassword" ? 8 : undefined}
            value={form[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            className="w-full rounded border p-2"
          />
        </label>
      ))}
      <button disabled={saving} className="rounded bg-brand px-4 py-2 text-white disabled:opacity-60">
        {saving ? "Saving..." : "Save"}
      </button>
    </form>
  );
}