"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { Banner } from "@/types";

export default function BannerSlider({ banners }: { banners: Banner[] }) {
  const count = banners.length;
  const [pos, setPos] = useState(count);
  const [animate, setAnimate] = useState(true);

  const go = useCallback((step: number) => {
    setAnimate(true);
    setPos((p) => (p < count || p >= count * 2 ? count + (p % count) : p + step));
  }, [count]);

  useEffect(() => {
    if (count < 2) return;
    const timer = setTimeout(() => go(1), 4000);
    return () => clearTimeout(timer);
  }, [pos, count, go]);

  if (!count) return null;

  const many = count > 1;
  const slides = many ? [...banners, ...banners, ...banners] : banners;
  const arrow = "absolute top-1/2 -translate-y-1/2 rounded bg-white px-3 py-2 text-brand shadow";

  return (
    <div className="relative aspect-[2.1/1] min-w-0 overflow-hidden lg:aspect-auto lg:h-full">
      <div
        onTransitionEnd={(e) => {
          if (e.target !== e.currentTarget || (pos >= count && pos < count * 2)) return;
          setAnimate(false);
          setPos(count + (pos % count));
        }}
        style={{ "--pos": many ? pos : 0 } as React.CSSProperties}
        className={`flex h-full [transform:translateX(calc(var(--pos)*-100%))] ${animate ? "transition-transform duration-700" : ""} ${many ? "lg:[transform:translateX(calc(15%_-_var(--pos)*85%))]" : ""}`}
      >
        {slides.map((b, i) => (
          <div key={i} className={`h-full w-full shrink-0 px-1 ${many ? "lg:w-[85%]" : ""}`}>
            <Link href={b.link || "/products"} className="relative block h-full overflow-hidden rounded-lg">
              <Image src={b.image} alt="Banner" fill priority={i === pos} sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
            </Link>
          </div>
        ))}
      </div>

      {many && (
        <>
          <button onClick={() => go(-1)} aria-label="আগের" className={`${arrow} left-2`}>←</button>
          <button onClick={() => go(1)} aria-label="পরের" className={`${arrow} right-2`}>→</button>
          <div className="absolute bottom-3 left-6 flex gap-2">
            {banners.map((b, i) => (
              <button key={b.id} aria-label={`Banner ${i + 1}`} onClick={() => { setAnimate(true); setPos(count + i); }}
                className={`h-2 w-2 rounded-full ${i === pos % count ? "bg-brand" : "bg-white"}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}