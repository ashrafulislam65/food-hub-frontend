import Image from "next/image";
import Link from "next/link";
import BannerSlider from "@/components/BannerSlider";
import Policy from "@/components/Policy";
import ProductCard from "@/components/ProductCard";
import ProductCarousel from "@/components/ProductCarousel";
import { getData } from "@/lib/api";
import type { Banner, HomeCategory } from "@/types";
export const metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [banners, categories] = await Promise.all([
    getData<Banner[]>("/banners", []),
    getData<HomeCategory[]>("/categories/home", []),
  ]);

  const slides = banners.filter((b) => b.position !== "side");
  // fixed banner na thakle shesh slider banner ta dane dekhabe
  const side = banners.find((b) => b.position === "side") ?? slides[slides.length - 1];

  return (
    <>
      <h1 className="sr-only">{process.env.NEXT_PUBLIC_SHOP_NAME} - যশোরের অর্গানিক পণ্য</h1>
      <div className="grid gap-3 lg:h-[clamp(240px,26vw,345px)] lg:grid-cols-[2.05fr_1fr]">
        <BannerSlider key={slides.length} banners={slides} />
        {side && (
          <Link href={side.link || "/products"} className="relative hidden overflow-hidden rounded-lg lg:block">
            <Image src={side.image} alt="Offer" fill priority sizes="420px" className="object-cover" />
          </Link>
        )}
      </div>

      {categories.filter((c) => c.products.length > 0).map((category) => (
        <section key={category.id} className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xl font-bold">{category.name}</h2>
            <Link href={`/products?category=${encodeURIComponent(category.slug)}`} className="text-brand">
              View More →
            </Link>
          </div>
          <ProductCarousel>
            {category.products.map((product) => <ProductCard key={product.id} product={product} />)}
          </ProductCarousel>
        </section>
      ))}

      <Policy />
    </>
  );
}