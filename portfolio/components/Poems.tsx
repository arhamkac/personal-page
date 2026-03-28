"use client";
import { useState } from "react";
import Image from "next/image";
import { poems } from "@/lib/data";
import { useParallax, useReveal } from "@/lib/hooks";

export default function Poems() {
  const [active, setActive] = useState(0);
  const banner = useParallax(0.2);
  const { ref: readerRef, visible } = useReveal(0.1);

  return (
    <section id="poems" className="bg-[#161616]">
      {/* parallax banner */}
      <div className="relative w-full h-[340px] overflow-hidden">
        <div
          ref={banner.ref}
          className="absolute inset-0 w-full"
          style={{ transform: `translateY(${banner.y}px)`, height: "130%" }}
        >
          <Image
            src="/Me/me-8.jpeg"
            alt="Arham"
            fill
            className="object-cover object-[center_15%]"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-b from-black/10 via-black/30 to-[#161616]" />
        <div className="absolute bottom-8 left-6 md:left-16">
          <span className="text-[0.7rem] uppercase tracking-[0.2em] text-[#c9a96e] block mb-2">
            words
          </span>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] font-normal text-white">
            Poems
          </h2>
          <p className="text-[#b0aa9f] text-xs mt-1 tracking-wide">
            written at odd hours, about real things ✦
          </p>
        </div>
      </div>

      {/* poem reader */}
      <div
        ref={readerRef}
        className={`reveal py-16 px-6 md:px-16 ${visible ? "visible" : ""}`}
      >
        <div className="flex flex-col md:flex-row gap-10 max-w-4xl">
          <ul className="flex flex-col gap-0 border-l border-white/[0.07] min-w-[200px]">
            {poems.map((p, i) => (
              <li key={i}>
                <button
                  onClick={() => setActive(i)}
                  className={`w-full text-left text-xs py-3 px-4 border-l-2 transition-all duration-200 leading-snug ${
                    active === i
                      ? "border-[#c9a96e] text-[#c9a96e] bg-[#c9a96e]/5"
                      : "border-transparent text-[#7a7570] hover:text-[#e8e4dc]"
                  }`}
                  style={{ marginLeft: "-1px" }}
                >
                  {p.title}
                </button>
              </li>
            ))}
          </ul>

          <div key={active} className="fade-up flex-1 min-h-[360px]">
            <h3 className="font-serif text-2xl italic text-[#c9a96e] mb-6 font-normal">
              {poems[active].title}
            </h3>
            <p className="text-[#b8b2a8] text-[0.93rem] leading-[2.1] whitespace-pre-line">
              {poems[active].body}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
