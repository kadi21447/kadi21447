"use client";

import { useEffect, useState } from "react";
import SpyPortrait from "./SpyPortrait";
import Link from "next/link";

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen bg-black flex flex-col items-center justify-center overflow-hidden px-6">
      {/* Subtle radial gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.02)_0%,_transparent_70%)]" />

      {/* Content */}
      <div
        className={`relative z-10 flex flex-col items-center transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Headline */}
        <div className="text-center mb-4">
          <p
            className="text-[11px] tracking-[0.4em] uppercase text-white/30 mb-6"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Limited Edition
          </p>
          <h1
            className="text-5xl md:text-7xl lg:text-8xl tracking-[0.15em] uppercase font-light text-white"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Osan <span className="text-white/40">&times;</span> Totally Spies
          </h1>
        </div>

        <p
          className="text-white/40 text-sm md:text-base tracking-[0.15em] uppercase mt-2 mb-16 md:mb-20"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Limited Edition Eyewear Collection
        </p>

        {/* Three Spy Portraits */}
        <div
          className={`flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 lg:gap-20 transition-all duration-1000 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <SpyPortrait color="red" name="Clover" />
          <SpyPortrait color="yellow" name="Alex" />
          <SpyPortrait color="green" name="Sam" />
        </div>

        {/* CTA Button */}
        <div
          className={`mt-16 md:mt-20 transition-all duration-1000 delay-500 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Link
            href="#collection"
            className="group relative inline-block text-[12px] tracking-[0.25em] uppercase px-10 py-4 border border-white/15 text-white/70 hover:text-white transition-all duration-500 hover:border-white/40"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            <span className="relative z-10">Explore the Collection</span>
            <span className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-all duration-500" />
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-700 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
