"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";

export default function ProductCarousel({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const move = useCallback((direction: 1 | -1) => {
    const box = ref.current;
    const card = box?.firstElementChild as HTMLElement | null;
    if (!box || !card) return;

    const end = box.scrollWidth - box.clientWidth - 5;
    if (direction === 1 && box.scrollLeft >= end) box.scrollTo({ left: 0, behavior: "smooth" });
    else box.scrollBy({ left: direction * (card.offsetWidth + 12), behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => move(1), 3000);
    return () => clearInterval(timer);
  }, [paused, move]);

  const arrow =
  "absolute top-1/3 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white text-3xl font-bold text-brand shadow-lg ring-1 ring-gray-200 hover:bg-brand hover:text-white";

  return (
    <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)} onTouchEnd={() => setPaused(false)}>
      <div ref={ref} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none]">
        {Children.map(children, (child) => (
          <div className="grid w-[calc(50%-0.375rem)] shrink-0 snap-start md:w-[calc((100%-1.5rem)/3)] lg:w-[calc((100%-3rem)/5)]">
            {child}
          </div>
        ))}
      </div>
      <button onClick={() => move(-1)} aria-label="আগের" className={`${arrow} left-0`}>←</button>
      <button onClick={() => move(1)} aria-label="পরের" className={`${arrow} right-0`}>→</button>
    </div>
  );
}