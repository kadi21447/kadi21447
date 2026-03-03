"use client";

import Link from "next/link";
import type { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div className="relative bg-[#0A0A0A] border border-white/5 overflow-hidden transition-all duration-500 group-hover:border-white/10 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-black/50">
        {/* Product Image Area */}
        <div className="relative aspect-square flex items-center justify-center overflow-hidden bg-[#050505]">
          {/* Subtle color glow */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
            style={{
              background: `radial-gradient(circle at center, ${product.accentHex}08 0%, transparent 70%)`,
            }}
          />

          {/* Sunglasses SVG */}
          <svg
            viewBox="0 0 400 200"
            className="w-4/5 h-auto relative z-10 transition-transform duration-700 group-hover:scale-105"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient
                id={`cardLens-${product.id}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#0A0A0A" />
                <stop offset="35%" stopColor={product.accentHex} stopOpacity="0.7" />
                <stop offset="65%" stopColor={product.accentHex} stopOpacity="0.5" />
                <stop offset="100%" stopColor="#0A0A0A" />
              </linearGradient>
              <filter id={`cardShadow-${product.id}`}>
                <feDropShadow
                  dx="0"
                  dy="6"
                  stdDeviation="8"
                  floodColor={product.accentHex}
                  floodOpacity="0.15"
                />
              </filter>
            </defs>

            <g filter={`url(#cardShadow-${product.id})`}>
              {/* Left temple */}
              <path
                d="M30,95 Q50,88 95,90"
                fill="none"
                stroke="#1A1A1A"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Right temple */}
              <path
                d="M305,90 Q350,88 370,95"
                fill="none"
                stroke="#1A1A1A"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Bridge */}
              <path
                d="M175,95 Q200,85 225,95"
                fill="none"
                stroke="#1A1A1A"
                strokeWidth="4.5"
              />
              {/* Left lens */}
              <ellipse
                cx="140"
                cy="100"
                rx="52"
                ry="40"
                fill={`url(#cardLens-${product.id})`}
                stroke="#1A1A1A"
                strokeWidth="4"
              />
              {/* Right lens */}
              <ellipse
                cx="260"
                cy="100"
                rx="52"
                ry="40"
                fill={`url(#cardLens-${product.id})`}
                stroke="#1A1A1A"
                strokeWidth="4"
              />
              {/* Lens shine */}
              <ellipse
                cx="125"
                cy="88"
                rx="16"
                ry="8"
                fill="white"
                opacity="0.06"
              />
              <ellipse
                cx="245"
                cy="88"
                rx="16"
                ry="8"
                fill="white"
                opacity="0.06"
              />
            </g>
          </svg>
        </div>

        {/* Product Info */}
        <div className="p-6 md:p-8">
          {/* Color indicator */}
          <div className="flex items-center gap-3 mb-3">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: product.accentHex }}
            />
            <span
              className="text-[10px] tracking-[0.25em] uppercase text-white/30"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {product.color} Edition
            </span>
          </div>

          <h3
            className="text-2xl tracking-[0.1em] uppercase font-light text-white/90 mb-2"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            {product.name}
          </h3>

          <p
            className="text-white/40 text-sm mb-6"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {product.price} {product.currency}
          </p>

          <div
            className="flex items-center justify-between"
          >
            <span
              className="text-[11px] tracking-[0.2em] uppercase text-white/30 group-hover:text-white/60 transition-colors duration-500"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              View Details
            </span>
            <span className="w-8 h-px bg-white/10 group-hover:w-12 group-hover:bg-white/30 transition-all duration-500" />
          </div>
        </div>
      </div>
    </Link>
  );
}
