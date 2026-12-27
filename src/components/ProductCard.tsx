import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  const variant = [...product.variants].sort((a, b) => a.price - b.price)[0];

  return (
    <Link
      href={`/products/${encodeURIComponent(product.slug)}`}
      className="flex flex-col rounded-lg border p-2 hover:shadow-lg"
    >
      <div className="relative aspect-square">
        {product.images[0] && (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="rounded object-cover"
          />
        )}
      </div>
      <h3 className="mt-2 line-clamp-2 flex-1 font-medium">{product.name}</h3>
      {variant && (
        <p className="my-1">
          <span className="font-bold text-brand">৳{variant.price}</span>
          {variant.oldPrice && <del className="ml-2 text-sm text-gray-400">৳{variant.oldPrice}</del>}
        </p>
      )}
      <span className="rounded bg-brand py-2 text-center text-white">অর্ডার করুন</span>
    </Link>
  );
}