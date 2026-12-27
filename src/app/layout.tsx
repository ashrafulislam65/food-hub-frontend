import type { Metadata } from "next";
import { Hind_Siliguri } from "next/font/google";
import "./globals.css";

const font = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "500", "700"] });
const shop = process.env.NEXT_PUBLIC_SHOP_NAME!;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL!),
  title: { default: shop, template: `%s | ${shop}` },
  description: "খাঁটি পণ্য, সারাদেশে ক্যাশ অন ডেলিভারি",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <body className={font.className}>{children}</body>
    </html>
  );
}