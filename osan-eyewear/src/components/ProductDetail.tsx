"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { products, type Product } from "@/lib/products";

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [selectedColor, setSelectedColor] = useState(product.id);
  const [added, setAdded] = useState(false);
  const [visible, setVisible] = useState(false);

  const current = products.find((p) => p.id === selectedColor) || product;

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <section className="min-h-screen bg-black pt-28 pb-20 px-6">
      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto mb-12">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-[11px] tracking-[0.2em] uppercase text-white/30 hover:text-white/60 transition-colors duration-300"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Home
          </Link>
          <span className="text-white/15">/</span>
          <Link
            href="/#collection"
            className="text-[11px] tracking-[0.2em] uppercase text-white/30 hover:text-white/60 transition-colors duration-300"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Collection
          </Link>
          <span className="text-white/15">/</span>
          <span
            className="text-[11px] tracking-[0.2em] uppercase text-white/60"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {current.name}
          </span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Product Image */}
        <div
          className={`relative transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="relative aspect-square bg-[#050505] border border-white/5 flex items-center justify-center overflow-hidden">
            {/* Background glow */}
            <div
              className="absolute inset-0 transition-all duration-700"
              style={{
                background: `radial-gradient(circle at center, ${current.accentHex}0A 0%, transparent 60%)`,
              }}
            />

            {/* Large sunglasses SVG */}
            <svg
              viewBox="0 0 400 200"
              className="w-[85%] h-auto relative z-10"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="detailLens"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#0A0A0A" />
                  <stop
                    offset="30%"
                    stopColor={current.accentHex}
                    stopOpacity="0.6"
                  />
                  <stop
                    offset="70%"
                    stopColor={current.accentHex}
                    stopOpacity="0.4"
                  />
                  <stop offset="100%" stopColor="#0A0A0A" />
                </linearGradient>
                <filter id="detailShadow">
                  <feDropShadow
                    dx="0"
                    dy="8"
                    stdDeviation="12"
                    floodColor={current.accentHex}
                    floodOpacity="0.2"
                  />
                </filter>
              </defs>

              <g filter="url(#detailShadow)">
                {/* Left temple */}
                <path
                  d="M15,92 Q40,82 90,88"
                  fill="none"
                  stroke="#1A1A1A"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                {/* Right temple */}
                <path
                  d="M310,88 Q360,82 385,92"
                  fill="none"
                  stroke="#1A1A1A"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                {/* Bridge */}
                <path
                  d="M175,93 Q200,82 225,93"
                  fill="none"
                  stroke="#1A1A1A"
                  strokeWidth="5"
                />
                {/* Left lens */}
                <ellipse
                  cx="138"
                  cy="100"
                  rx="55"
                  ry="42"
                  fill="url(#detailLens)"
                  stroke="#1A1A1A"
                  strokeWidth="4.5"
                />
                {/* Right lens */}
                <ellipse
                  cx="262"
                  cy="100"
                  rx="55"
                  ry="42"
                  fill="url(#detailLens)"
                  stroke="#1A1A1A"
                  strokeWidth="4.5"
                />
                {/* Lens shine */}
                <ellipse
                  cx="120"
                  cy="85"
                  rx="18"
                  ry="9"
                  fill="white"
                  opacity="0.06"
                />
                <ellipse
                  cx="244"
                  cy="85"
                  rx="18"
                  ry="9"
                  fill="white"
                  opacity="0.06"
                />
              </g>
            </svg>

            {/* Edition badge */}
            <div className="absolute bottom-6 right-6">
              <span
                className="text-[10px] tracking-[0.2em] uppercase text-white/20"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Limited Edition
              </span>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div
          className={`flex flex-col justify-center transition-all duration-1000 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Color tag */}
          <div className="flex items-center gap-3 mb-4">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: current.accentHex }}
            />
            <span
              className="text-[10px] tracking-[0.3em] uppercase text-white/30"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {current.color} Edition
            </span>
          </div>

          <h1
            className="text-4xl md:text-5xl tracking-[0.15em] uppercase font-light text-white/90 mb-3"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            {current.name}
          </h1>

          <p
            className="text-xl text-white/50 mb-8"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {current.price} {current.currency}
          </p>

          <p
            className="text-white/35 text-sm leading-[1.8] mb-10 max-w-md"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {current.description}
          </p>

          {/* Color Selector */}
          <div className="mb-10">
            <p
              className="text-[10px] tracking-[0.3em] uppercase text-white/25 mb-4"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Select Colorway
            </p>
            <div className="flex gap-4">
              {products.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedColor(p.id)}
                  className={`w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                    selectedColor === p.id
                      ? "border-white/40 scale-110"
                      : "border-white/10 hover:border-white/20"
                  }`}
                  style={{ backgroundColor: p.accentHex }}
                  aria-label={`Select ${p.color}`}
                />
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="mb-10">
            <p
              className="text-[10px] tracking-[0.3em] uppercase text-white/25 mb-4"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Features
            </p>
            <div className="flex flex-col gap-3">
              {current.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3"
                >
                  <span className="w-1 h-1 rounded-full bg-white/20" />
                  <span
                    className="text-sm text-white/40"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className={`w-full md:w-auto px-12 py-4 text-[12px] tracking-[0.25em] uppercase transition-all duration-500 ${
              added
                ? "bg-white/10 text-white/60 border border-white/10"
                : "bg-white text-black hover:bg-white/90 border border-white"
            }`}
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {added ? "Added to Cart" : "Add to Cart"}
          </button>

          {/* Shipping note */}
          <p
            className="mt-4 text-[11px] text-white/20 tracking-wide"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Complimentary shipping &middot; 14-day returns
          </p>
        </div>
      </div>

      {/* Back link */}
      <div className="max-w-6xl mx-auto mt-20">
        <Link
          href="/#collection"
          className="text-[11px] tracking-[0.2em] uppercase text-white/25 hover:text-white/50 transition-colors duration-300"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          &larr; Back to Collection
        </Link>
      </div>
    </section>
  );
}
