"use client";

import { toast, showError, confirmAction } from "@/lib/alert";

import { useCallback, useEffect, useState } from "react";
import Charts, { statuses, type Stats } from "@/components/admin/Charts";
import { adminFetch } from "@/lib/adminApi";

interface Order {
  id: number;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  note: string | null;
  total: number;
  source: string;
  status: string;
  items: { id: number; productName: string; variantName: string; quantity: number }[];
}

const empty = { status: "", from: "", to: "" };

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [draft, setDraft] = useState(empty);
  const [filter, setFilter] = useState(empty);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState("");

  const query = useCallback(() => {
    const q = new URLSearchParams({ page: String(page) });
    Object.entries(filter).forEach(([key, value]) => value && q.set(key, value));
    return q.toString();
  }, [filter, page]);

  const load = useCallback(async () => {
    try {
      const [s, o] = await Promise.all([
        adminFetch("/orders/stats").then((r) => r.json()),
        adminFetch(`/orders?${query()}`).then((r) => r.json()),
      ]);
      setStats(s.data);
      setOrders(o.data);
      setTotalPages(o.totalPages || 1);
      setError("");
    } catch (e) {
      setError((e as Error).message);
    }
  }, [query]);

  useEffect(() => {
    load();
    const timer = setInterval(load, 30000); // notun order nije theke ashbe
    return () => clearInterval(timer);
  }, [load]);

  async function changeStatus(id: number, status: string) {
    if (status === "cancelled" && !(await confirmAction("অর্ডার বাতিল করবেন?", "বাতিল করুন"))) return;
    try {
      await adminFetch(`/orders/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
      await load();
      toast("Status update হয়েছে");
    } catch (e) {
      showError((e as Error).message);
    }
  }

  async function exportExcel() {
    try {
      const blob = await (await adminFetch(`/orders/export?${query()}`)).blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "orders.xlsx";
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      showError((e as Error).message);
    }
  }

  const cards = stats
    ? [
        { label: "মোট অর্ডার", value: stats.totalOrders, color: "#111" },
        { label: "মোট আয়", value: `৳${stats.totalRevenue}`, color: "#111" },
        ...statuses.map((s) => ({ label: s.label, value: stats.statusCounts[s.key] ?? 0, color: s.color })),
      ]
    : [];

  return (
    <div className="space-y-3">
      {error && <p className="rounded bg-white p-2 text-red-600">{error}</p>}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-8">
        {cards.map((c) => (
          <div key={c.label} className="rounded-lg bg-white p-3">
            <p className="text-xs text-gray-500">{c.label}</p>
            <p className="text-xl font-bold" style={{ color: c.color }}>{c.value}</p>
          </div>
        ))}
      </div>

      {stats && <Charts stats={stats} />}

      <div className="rounded-lg bg-white p-3">
        <h2 className="mb-2 text-lg font-bold">Orders</h2>
        <div className="mb-3 flex flex-wrap gap-2">
          <select value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value })} className="rounded border p-2">
            <option value="">All statuses</option>
            {statuses.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
          </select>
          <input type="date" value={draft.from} onChange={(e) => setDraft({ ...draft, from: e.target.value })} className="rounded border p-2" />
          <input type="date" value={draft.to} onChange={(e) => setDraft({ ...draft, to: e.target.value })} className="rounded border p-2" />
          <button onClick={() => { setPage(1); setFilter(draft); }} className="rounded bg-brand px-4 text-white">Filter</button>
          <button onClick={exportExcel} className="rounded border px-4">Export to Excel</button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead>
              <tr className="border-b text-gray-500">
                {["Date", "Customer", "Phone", "Product", "Total", "Source", "Status"].map((h) => (
                  <th key={h} className="p-2">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b">
                  <td className="p-2">{new Date(o.createdAt).toLocaleString("en-US", { timeZone: "Asia/Dhaka" })}</td>
                  <td className="p-2">
                    {o.customerName}
                    <p className="max-w-60 whitespace-normal text-xs text-gray-500">{o.address}</p>
                    {o.note && <p className="text-xs text-orange-600">{o.note}</p>}
                  </td>
                  <td className="p-2">{o.phone}</td>
                  <td className="p-2">
                    {o.items.map((i) => <p key={i.id}>{i.productName} ({i.variantName}) × {i.quantity}</p>)}
                  </td>
                  <td className="p-2">৳{o.total}</td>
                  <td className="p-2">{o.source}</td>
                  <td className="p-2">
                    <select value={o.status} onChange={(e) => changeStatus(o.id, e.target.value)} className="rounded border p-1">
                      {statuses.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {orders.length === 0 && <p className="p-4 text-center text-gray-500">কোনো অর্ডার নেই</p>}
        </div>

        <div className="mt-3 flex items-center justify-center gap-4">
          <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="disabled:opacity-40">← আগের</button>
          <span>{page} / {totalPages}</span>
          <button disabled={page >= totalPages} onClick={() => setPage(page + 1)} className="disabled:opacity-40">পরের →</button>
        </div>
      </div>
    </div>
  );
}