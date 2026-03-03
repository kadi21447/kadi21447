"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/95 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="group">
            <span
              className="text-3xl tracking-[0.3em] uppercase font-light"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Osan
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            {["Home", "Collection", "About", "Contact"].map((item) => (
              <Link
                key={item}
                href={item === "Home" ? "/" : item === "Collection" ? "/#collection" : `/#${item.toLowerCase()}`}
                className="text-[13px] tracking-[0.2em] uppercase text-white/60 hover:text-white transition-colors duration-300"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {item}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <Link
              href="/#collection"
              className="text-[12px] tracking-[0.2em] uppercase px-7 py-3 border border-white/20 text-white/80 hover:bg-white hover:text-black transition-all duration-500"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Shop Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-px bg-white transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-[3.5px]" : ""
              }`}
            />
            <span
              className={`block w-6 h-px bg-white transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-px bg-white transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-black/95 backdrop-blur-md border-t border-white/5 px-6 py-8 flex flex-col gap-6">
          {["Home", "Collection", "About", "Contact"].map((item) => (
            <Link
              key={item}
              href={item === "Home" ? "/" : item === "Collection" ? "/#collection" : `/#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-[13px] tracking-[0.2em] uppercase text-white/60 hover:text-white transition-colors duration-300"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {item}
            </Link>
          ))}
          <Link
            href="/#collection"
            onClick={() => setMenuOpen(false)}
            className="text-[12px] tracking-[0.2em] uppercase px-7 py-3 border border-white/20 text-white/80 hover:bg-white hover:text-black transition-all duration-500 text-center mt-2"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Shop Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
