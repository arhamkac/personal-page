"use client";
import { useState } from "react";
import Image from "next/image";
import { paintings } from "@/lib/data";

function PaintCard({ src, index }: { src: string; index: number }) {
  const [revealed, setRevealed] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  return (
    <>
      <div
        className="relative aspect-3/4 overflow-hidden rounded-sm cursor-pointer group"
        onClick={() => {
          if (!revealed) setRevealed(true);
          else setFullscreen(true);
        }}
      >
        {/* actual painting */}
        <Image
          src={src}
          alt={`Painting ${index + 1}`}
          fill
          className={`object-cover transition-all duration-700 ${
            revealed ? "scale-100 blur-0" : "scale-110 blur-md brightness-50"
          }`}
          sizes="(max-width: 768px) 50vw, 25vw"
        />

        {/* veil overlay */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500 ${
            revealed ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          style={{ background: "rgba(10,10,10,0.7)" }}
        >
          <div className="w-8 h-8 rounded-full border border-[#c9a96e]/60 flex items-center justify-center mb-3">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>
          <span className="text-[0.65rem] uppercase tracking-[0.2em] text-[#c9a96e]/70">
            tap to reveal
          </span>
        </div>

        {/* hover hint after reveal */}
        {revealed && (
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-end justify-start p-3 opacity-0 group-hover:opacity-100">
            <span className="text-[0.65rem] uppercase tracking-widest text-white/60">
              view full ↗
            </span>
          </div>
        )}
      </div>

      {/* fullscreen lightbox */}
      {fullscreen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setFullscreen(false)}
        >
          <button
            className="absolute top-6 right-8 text-[#7a7570] hover:text-white text-2xl transition-colors"
            onClick={() => setFullscreen(false)}
            aria-label="Close"
          >
            ✕
          </button>
          <div className="relative max-w-3xl max-h-[90vh] w-full h-full">
            <Image
              src={src}
              alt={`Painting ${index + 1}`}
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>
        </div>
      )}
    </>
  );
}

export default function Paintings() {
  return (
    <section id="art" className="py-28 px-6 md:px-16 bg-[#0a0a0a]">
      <div className="mb-14">
        <span className="text-[0.7rem] uppercase tracking-[0.2em] text-[#c9a96e] block mb-3">
          artwork
        </span>
        <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] font-normal">
          Paintings
        </h2>
        <p className="text-[#7a7570] text-sm mt-3 tracking-wide">
          each piece is hidden — tap to reveal it.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {paintings.map((src, i) => (
          <PaintCard key={i} src={src} index={i} />
        ))}
      </div>
    </section>
  );
}
