import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductView from "@/components/ProductView";
import { getData, getProductList } from "@/lib/api";
import type { Product, Setting } from "@/types";

type Props = { params: Promise<{ slug: string }> };

async function getProduct(params: Props["params"]) {
  const slug = decodeURIComponent((await params).slug);
  return getData<Product | null>(`/products/${encodeURIComponent(slug)}`, null);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct(params);
  if (!product) return { title: "পণ্য পাওয়া যায়নি" };

  const description = product.description?.slice(0, 150) || `${product.name} অর্ডার করুন`;
  const image = product.images[0]?.replace("/upload/", "/upload/c_pad,w_1200,h_630,b_white,f_jpg/");

  return {
    title: product.name,
    alternates: { canonical: `/products/${encodeURIComponent(product.slug)}` },
    description,
    openGraph: {
      type: "website",
      locale: "bn_BD",
      siteName: process.env.NEXT_PUBLIC_SHOP_NAME,
      url: `/products/${encodeURIComponent(product.slug)}`,
      title: product.name,
      description,
      images: image ? [{ url: image, width: 1200, height: 630 }] : [],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct(params);
  if (!product) notFound();

  const [setting, list] = await Promise.all([
    getData<Setting | null>("/settings", null),
    getProductList(`category=${encodeURIComponent(product.category?.slug ?? "")}&limit=6`),
  ]);
  const related = (list.data as Product[]).filter((p) => p.id !== product.id).slice(0, 5);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            image: product.images,
            description: product.description ?? product.name,
            offers: product.variants.map((v) => ({
              "@type": "Offer",
              name: v.name,
              price: v.price,
              priceCurrency: "BDT",
              availability: `https://schema.org/${v.stock > 0 ? "InStock" : "OutOfStock"}`,
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <ProductView key={product.id} product={product} setting={setting} />

      {product.description && (
        <section className="mt-8">
          <h2 className="mb-2 text-xl font-bold">বিবরণ</h2>
          <p className="whitespace-pre-line">{product.description}</p>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-xl font-bold">আরও পণ্য</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </>
  );
}