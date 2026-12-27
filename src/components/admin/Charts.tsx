"use client";

import {
  Bar, BarChart, CartesianGrid, Legend, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

export interface Stats {
  totalOrders: number;
  totalRevenue: number;
  statusCounts: Record<string, number>;
  daily: { date: string; orders: number; revenue: number; cumulativeRevenue: number }[];
}

export const statuses = [
  { key: "pending", label: "Pending", color: "#b8860b" },
  { key: "on_hold", label: "On Hold", color: "#8b5cf6" },
  { key: "confirmed", label: "Confirmed", color: "#4a82b8" },
  { key: "shipped", label: "Shipped", color: "#0891b2" },
  { key: "delivered", label: "Delivered", color: "#15803d" },
  { key: "cancelled", label: "Cancelled", color: "#c0392b" },
];

function Box({ title, children }: { title: string; children: React.ReactElement }) {
  return (
    <div className="rounded-lg bg-white p-3">
      <h3 className="mb-2 font-bold">{title}</h3>
      <ResponsiveContainer width="100%" height={220}>{children}</ResponsiveContainer>
    </div>
  );
}

export default function Charts({ stats }: { stats: Stats }) {
  const pie = statuses
    .map((s) => ({ name: s.label, value: stats.statusCounts[s.key] ?? 0, fill: s.color }))
    .filter((s) => s.value > 0);

  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <div className="lg:col-span-2">
        <Box title="গত ৭ দিনের অর্ডার">
          <BarChart data={stats.daily}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="orders" fill="#d9552c" />
          </BarChart>
        </Box>
      </div>
      <Box title="স্ট্যাটাস অনুযায়ী অর্ডার">
        <PieChart>
          <Pie data={pie} dataKey="value" nameKey="name" outerRadius={70} label />
          <Tooltip />
          <Legend />
        </PieChart>
      </Box>
      <Box title="৭ দিনের ক্রমবর্ধমান আয়">
        <LineChart data={stats.daily}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="cumulativeRevenue" stroke="#d9552c" strokeWidth={2} />
        </LineChart>
      </Box>
    </div>
  );
}