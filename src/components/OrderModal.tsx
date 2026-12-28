"use client";

import { useState } from "react";
import { showError, successBox } from "@/lib/alert";
import type { Product, Setting, Variant } from "@/types";

interface Props {
  product: Product;
  variant: Variant;
  quantity: number;
  setting: Setting | null;
  onClose: () => void;
}

type Field = "customerName" | "phone" | "address" | "note";

// বাংলা সংখ্যা, space, dash ar +88 thik kore
const cleanPhone = (value: string) =>
  value
    .replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)))
    .replace(/[\s-]/g, "")
    .replace(/^\+?88(?=01)/, "");

function validate(field: Field, value: string) {
  const v = value.trim();
  if (field === "customerName") {
    if (!v) return "আপনার নাম লিখুন";
    if (v.length < 2) return "নাম কমপক্ষে ২ অক্ষরের হতে হবে";
  }
  if (field === "phone") {
    if (!v) return "মোবাইল নম্বর লিখুন";
    if (!/^01[3-9]\d{8}$/.test(cleanPhone(v))) return "সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন";
  }
  if (field === "address") {
    if (!v) return "সম্পূর্ণ ঠিকানা লিখুন";
    if (v.length < 10) return "গ্রাম/রোড, থানা ও জেলা সহ বিস্তারিত লিখুন";
  }
  return "";
}

const fields: { name: Field; label: string; placeholder: string; max: number }[] = [
  { name: "customerName", label: "আপনার নাম *", placeholder: "পুরো নাম", max: 100 },
  { name: "phone", label: "মোবাইল নম্বর *", placeholder: "01XXXXXXXXX", max: 18 },
  { name: "address", label: "সম্পূর্ণ ঠিকানা *", placeholder: "গ্রাম/রোড, থানা, জেলা", max: 500 },
  { name: "note", label: "নোট (ঐচ্ছিক)", placeholder: "কিছু জানাতে চাইলে", max: 500 },
];

export default function OrderModal({ product, variant, quantity, setting, onClose }: Props) {
  const [values, setValues] = useState<Record<Field, string>>({ customerName: "", phone: "", address: "", note: "" });
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [area, setArea] = useState("inside_dhaka");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState<{ orderId: number; total: number } | null>(null);

  const subtotal = variant.price * quantity;
  const charge = setting
    ? area === "inside_dhaka" ? setting.deliveryInsideDhaka : setting.deliveryOutsideDhaka
    : null;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTouched({ customerName: true, phone: true, address: true });

    const invalid = fields.find((f) => validate(f.name, values[f.name]));
    if (invalid) {
      (e.currentTarget.elements.namedItem(invalid.name) as HTMLElement).focus();
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: values.customerName.trim(),
          phone: cleanPhone(values.phone),
          address: values.address.trim(),
          note: values.note.trim() || undefined,
          deliveryArea: area,
          source: sessionStorage.getItem("source") || "website",
          items: [{ variantId: variant.id, quantity }],
        }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json) throw new Error(json?.errors?.[0]?.message || json?.message || "অর্ডার হয়নি, আবার চেষ্টা করুন");
      setDone(json);
      successBox("অর্ডার সফল হয়েছে!", `অর্ডার নম্বর: #${json.orderId}`);
    } catch (err) {
      showError(err instanceof Error ? err.message : "অর্ডার হয়নি, আবার চেষ্টা করুন");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/50 p-3">
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-xl bg-white p-4">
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
          <form onSubmit={submit} noValidate className="space-y-3">
            <p>{product.name} ({variant.name}) × {quantity}</p>

            {fields.map(({ name, label, placeholder, max }) => {
              const error = touched[name] ? validate(name, values[name]) : "";
              const ok = touched[name] && !error && name !== "note";
              const props = {
                id: name,
                name,
                placeholder,
                maxLength: max,
                value: values[name],
                "aria-invalid": Boolean(error),
                onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                  setValues({ ...values, [name]: e.target.value }),
                onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
                className: `w-full rounded-lg border p-2.5 outline-none focus:ring-2 ${
                  error ? "border-red-500 bg-red-50 focus:ring-red-200"
                    : ok ? "border-green-500 focus:ring-green-200"
                    : "border-gray-300 focus:ring-orange-200"
                }`,
              };

              return (
                <div key={name}>
                  <label htmlFor={name} className="mb-1 block text-sm font-medium">{label}</label>
                  {name === "address" ? (
                    <textarea rows={2} {...props} />
                  ) : (
                    <input type={name === "phone" ? "tel" : "text"} {...props} />
                  )}
                  {error && <p className="mt-1 text-sm text-red-600">⚠ {error}</p>}
                </div>
              );
            })}

            <select value={area} onChange={(e) => setArea(e.target.value)} className="w-full rounded-lg border border-gray-300 p-2.5">
              <option value="inside_dhaka">ঢাকার ভিতরে</option>
              <option value="outside_dhaka">ঢাকার বাইরে</option>
            </select>

            <div className="rounded-lg bg-gray-50 p-3 text-sm">
              <p>পণ্যের দাম: ৳{subtotal}</p>
              <p>ডেলিভারি চার্জ: {charge === null ? "পরে যোগ হবে" : `৳${charge}`}</p>
              <p className="font-bold">মোট: ৳{subtotal + (charge ?? 0)}</p>
            </div>

            <button disabled={loading} className="w-full rounded-lg bg-brand py-3 font-bold text-white disabled:opacity-60">
              {loading ? "অপেক্ষা করুন..." : "অর্ডার কনফার্ম করুন"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}