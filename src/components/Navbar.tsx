import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { getData } from "@/lib/api";
import { site } from "@/lib/site";
import type { Category } from "@/types";

export default async function Navbar() {
  const categories = await getData<Category[]>("/categories", []);

  return (
    <header className="sticky top-0 z-20 bg-white shadow">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.jpeg" alt={site.name} width={64} height={64} priority />
          <span className="hidden font-bold text-brand lg:block">{site.name}</span>
        </Link>

        <Form action="/products" className="order-last flex w-full md:order-none md:w-96">
          <input name="search" required placeholder="পণ্য খুঁজুন..." className="min-w-0 flex-1 rounded-l border border-brand px-3 py-2 outline-none" />
          <button className="rounded-r bg-brand px-4 text-white">সার্চ</button>
        </Form>

        <div className="flex gap-3 text-sm font-medium md:text-base">
          <Link href="/products">সব পণ্য</Link>
          <Link href="/about">আমাদের সম্পর্কে</Link>
          <Link href="/contact">যোগাযোগ</Link>
        </div>
      </div>

      <nav className="bg-brand text-white">
        <div className="mx-auto flex max-w-7xl gap-6 overflow-x-auto whitespace-nowrap px-4 py-2">
          {categories.map((c) => (
            <Link key={c.id} href={`/products?category=${encodeURIComponent(c.slug)}`}>{c.name}</Link>
          ))}
        </div>
      </nav>
    </header>
  );
}