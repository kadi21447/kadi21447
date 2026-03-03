"use client";

import { useEffect, useRef, useState } from "react";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="relative bg-black py-24 md:py-32 px-6 border-t border-white/5"
    >
      <div className="max-w-4xl mx-auto">
        <div
          className={`transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p
            className="text-[11px] tracking-[0.4em] uppercase text-white/25 mb-4"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            About the Collection
          </p>
          <h2
            className="text-4xl md:text-5xl tracking-[0.1em] uppercase font-light text-white/90 mb-8"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Where Fashion Meets Legacy
          </h2>
          <div className="w-16 h-px bg-white/10 mb-10" />
        </div>

        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-12 transition-all duration-1000 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <p
              className="text-white/40 text-sm leading-[1.8] mb-6"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              The Osan x Totally Spies collection reimagines iconic characters
              through the lens of luxury craftsmanship. Each frame is
              meticulously designed to capture the essence of its muse — bold,
              sophisticated, and unapologetically distinctive.
            </p>
            <p
              className="text-white/40 text-sm leading-[1.8]"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Limited to just 500 pieces per colorway, every pair features a
              unique serial number, hand-polished acetate, and precision-cut
              polarized lenses. This is not just eyewear — it is a statement.
            </p>
          </div>

          <div className="flex flex-col gap-8">
            {[
              { label: "Pieces Per Colorway", value: "500" },
              { label: "Frame Material", value: "Italian Acetate" },
              { label: "Lens Technology", value: "UV400 Polarized" },
              { label: "Origin", value: "Handcrafted in Japan" },
            ].map((detail) => (
              <div key={detail.label} className="flex items-baseline justify-between border-b border-white/5 pb-4">
                <span
                  className="text-[11px] tracking-[0.2em] uppercase text-white/30"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {detail.label}
                </span>
                <span
                  className="text-sm text-white/60"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {detail.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
