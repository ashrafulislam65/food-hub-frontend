import Link from "next/link";
import { FaFacebookF, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { getData } from "@/lib/api";
import { site } from "@/lib/site";
import type { Category } from "@/types";
import Image from "next/image";

const socials = [
  { label: "Facebook", href: site.facebook, Icon: FaFacebookF, color: "bg-[#1877F2]" },
  { label: "WhatsApp", href: `https://wa.me/${site.whatsapp}`, Icon: FaWhatsapp, color: "bg-[#25D366]" },
  { label: "Call", href: `tel:${site.phone}`, Icon: FaPhoneAlt, color: "bg-brand" },
];
export default async function Footer() {
  const categories = await getData<Category[]>("/categories", []);

  return (
    <footer className="mt-12 bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src="/logo.jpeg" alt={site.name} width={110} height={110} className="mb-3 rounded-lg" />
          <h3 className="mb-3 text-xl font-bold text-brand">{site.name}</h3>
          <p>ঘরে বসে অর্ডার করুন, পণ্য হাতে পেয়ে টাকা পরিশোধ করুন।</p>
          <div className="mt-4 flex gap-3">
            {socials.map(({ label, href, Icon, color }) => (
              <a key={label} href={href} aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                className={`rounded-full p-3 text-white transition hover:scale-110 ${color}`}>
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-3 font-bold text-white">লিংক</h4>
          <ul className="space-y-2">
            <li><Link href="/">হোম</Link></li>
            <li><Link href="/products">সব পণ্য</Link></li>
            <li><Link href="/about">আমাদের সম্পর্কে</Link></li>
            <li><Link href="/contact">যোগাযোগ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-bold text-white">ক্যাটাগরি</h4>
          <ul className="space-y-2">
            {categories.slice(0, 6).map((c) => (
              <li key={c.id}><Link href={`/products?category=${encodeURIComponent(c.slug)}`}>{c.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-bold text-white">ঠিকানা</h4>
          <ul className="space-y-2">
            <li>{site.address}</li>
            <li><a href={`tel:${site.phone}`}>{site.phone}</a></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-gray-700 py-4 text-center text-sm">
        © {new Date().getFullYear()} {site.name}. সর্বস্বত্ব সংরক্ষিত।
      </p>
    </footer>
  );
}