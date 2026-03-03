"use client";

import { useEffect, useRef, useState } from "react";
import { products } from "@/lib/products";
import ProductCard from "./ProductCard";

export default function Collection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="collection"
      ref={ref}
      className="relative bg-black py-24 md:py-32 px-6"
    >
      {/* Section Header */}
      <div
        className={`max-w-7xl mx-auto mb-16 md:mb-20 transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p
          className="text-[11px] tracking-[0.4em] uppercase text-white/25 mb-4"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          The Collection
        </p>
        <h2
          className="text-4xl md:text-5xl tracking-[0.1em] uppercase font-light text-white/90"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          Three Icons
        </h2>
        <div className="w-16 h-px bg-white/10 mt-6" />
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {products.map((product, i) => (
          <div
            key={product.id}
            className={`transition-all duration-1000 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
            style={{ transitionDelay: `${200 + i * 150}ms` }}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
