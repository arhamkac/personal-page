"use client";
import { useEffect, useState } from "react";

const links = ["about", "art", "poems", "projects", "instagram"] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-300 border-b border-white/[0.07] backdrop-blur-xl ${
        scrolled ? "py-3 px-10 bg-[#0a0a0a]/80" : "py-5 px-10 bg-transparent"
      }`}
    >
      <span className="font-serif text-xl text-[#c9a96e] tracking-wider select-none">AK ✦</span>
      <ul className="hidden md:flex gap-8">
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
      </ul>
    </nav>
  );
}
