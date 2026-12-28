"use client";

import { confirmAction } from "@/lib/alert";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/admin/dashboard", label: "Orders" },
  { href: "/admin/products", label: "Product" },
  { href: "/admin/categories", label: "Category" },
  { href: "/admin/banners", label: "Banner" },
  { href: "/admin/settings", label: "Settings" },
  { href: "/admin/account", label: "Account" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("token")) setReady(true);
    else router.replace("/admin/login");
  }, [router]);

  if (!ready) return null;

  return (
    <div className="min-h-screen md:flex">
      <aside className="flex shrink-0 gap-2 overflow-x-auto border-r bg-white p-3 md:w-48 md:flex-col">
        <h2 className="hidden text-lg font-bold md:block">Admin Panel</h2>
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`rounded px-3 py-2 ${path === l.href ? "bg-brand text-white" : ""}`}
          >
            {l.label}
          </Link>
        ))}
        <button
          onClick={async () => {
            if (!(await confirmAction("Logout করবেন?", "Logout"))) return;
            localStorage.removeItem("token");
            router.replace("/admin/login");
          }}
          className="rounded border px-3 py-2 md:mt-auto"
        >
          Logout
        </button>
      </aside>
      <main className="min-w-0 flex-1 bg-brand p-4">{children}</main>
    </div>
  );
}