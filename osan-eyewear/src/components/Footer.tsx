import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" className="bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand */}
          <div>
            <h3
              className="text-2xl tracking-[0.3em] uppercase font-light mb-4"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Osan
            </h3>
            <p
              className="text-white/40 text-sm leading-relaxed max-w-xs"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Luxury eyewear crafted for those who see the world differently.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4
              className="text-[11px] tracking-[0.25em] uppercase text-white/30 mb-6"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Navigation
            </h4>
            <div className="flex flex-col gap-3">
              {["Home", "Collection", "About", "Contact"].map((item) => (
                <Link
                  key={item}
                  href={item === "Home" ? "/" : `/#${item.toLowerCase()}`}
                  className="text-sm text-white/50 hover:text-white transition-colors duration-300"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4
              className="text-[11px] tracking-[0.25em] uppercase text-white/30 mb-6"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Follow Us
            </h4>
            <div className="flex gap-6">
              {[
                { name: "Instagram", href: "#" },
                { name: "Twitter", href: "#" },
                { name: "TikTok", href: "#" },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-sm text-white/50 hover:text-white transition-colors duration-300"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-[11px] tracking-[0.15em] text-white/25"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            &copy; 2026 Osan. All rights reserved.
          </p>
          <p
            className="text-[11px] tracking-[0.15em] text-white/25"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Limited Edition &mdash; Osan x Totally Spies
          </p>
        </div>
      </div>
    </footer>
  );
}
