"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const links = ["about", "art", "poems", "projects", "instagram"] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-300 border-b border-white/[0.07] backdrop-blur-xl ${
        scrolled ? "py-3 px-6 md:px-10 bg-[#0a0a0a]/80" : "py-5 px-6 md:px-10 bg-transparent"
      }`}
    >
      <span className="font-serif text-xl text-[#c9a96e] tracking-wider select-none">AK ✦</span>
      <ul className="hidden md:flex gap-8 items-center">
        {links.map((l) => (
          <li key={l}>
            <a
              href={`#${l}`}
              className="text-[#7a7570] text-xs uppercase tracking-widest hover:text-[#e8e4dc] transition-colors duration-200"
            >
              {l}
            </a>
          </li>
        ))}
        <li>
          <Link
            href="/letters"
            className="text-xs uppercase tracking-widest px-3 py-1.5 rounded-full border border-[#c9a96e]/40 text-[#c9a96e] hover:bg-[#c9a96e]/10 transition-colors duration-200"
          >
            letters ✦
          </Link>
        </li>
      </ul>
      {/* mobile hamburger */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setMenuOpen(v => !v)}
        aria-label="Toggle menu"
      >
        <span className={`block w-5 h-0.5 bg-[#c9a96e] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
        <span className={`block w-5 h-0.5 bg-[#c9a96e] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
        <span className={`block w-5 h-0.5 bg-[#c9a96e] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
      </button>
    </nav>
    {/* mobile menu drawer */}
    {menuOpen && (
      <div className="fixed inset-0 z-40 md:hidden" onClick={() => setMenuOpen(false)}>
        <div
          className="absolute top-0 right-0 w-64 h-full bg-[#0a0a0a]/95 backdrop-blur-xl border-l border-white/[0.07] flex flex-col pt-20 px-8 gap-6"
          onClick={(e) => e.stopPropagation()}
        >
          {links.map((l) => (
            <a
              key={l}
              href={`#${l}`}
              onClick={() => setMenuOpen(false)}
              className="text-[#7a7570] text-sm uppercase tracking-widest hover:text-[#e8e4dc] transition-colors"
            >
              {l}
            </a>
          ))}
          <Link
            href="/letters"
            onClick={() => setMenuOpen(false)}
            className="text-sm uppercase tracking-widest px-4 py-2 rounded-full border border-[#c9a96e]/40 text-[#c9a96e] hover:bg-[#c9a96e]/10 transition-colors text-center mt-2"
          >
            letters ✦
          </Link>
        </div>
      </div>
    )}
    </>
  );
}
