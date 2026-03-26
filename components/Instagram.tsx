"use client";
import Image from "next/image";
import { useParallax, useReveal } from "@/lib/hooks";

export default function Instagram() {
  const img1 = useParallax(0.15);
  const { ref: sectionRef, visible } = useReveal(0.1);

  return (
    <section id="instagram" className="py-28 px-6 md:px-16 bg-[#0a0a0a]">
      <div
        ref={sectionRef}
        className={`reveal max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center ${visible ? "visible" : ""}`}
      >
        {/* text */}
        <div>
          <span className="text-[0.7rem] uppercase tracking-[0.2em] text-[#c9a96e] block mb-4">
            find me here
          </span>
          <h2 className="font-serif text-[clamp(1.8rem,3vw,2.8rem)] font-normal leading-[1.2] mb-6">
            Thoughts that got
            <br />
            <em className="italic text-[#c9a96e]">too loud to stay in.</em>
          </h2>
          <div className="space-y-4 text-[#b0aa9f] text-[0.95rem] leading-[1.85]">
            <p>
              Real stuff — love, confusion, growth, the occasional 2am spiral.
              Turned into words that hopefully make you feel a little less alone.
            </p>
            <p>No filters. Just vibes.</p>
          </div>
          <a
            href="https://www.instagram.com/arhamsperspectives"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 mt-8 px-6 py-3 border border-[#c9a96e] text-[#c9a96e] text-sm tracking-wide rounded-sm hover:bg-[#c9a96e] hover:text-[#0a0a0a] transition-all duration-300"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            @arhamsperspectives
          </a>
        </div>

        {/* photos */}
        <div className="flex flex-col gap-3">
          {/* me-11 square with parallax */}
          <div className="parallax-wrap rounded-sm img-tilt" style={{ height: 300 }}>
            <div
              ref={img1.ref}
              className="parallax-img absolute inset-0 w-full"
              style={{ transform: `translateY(${img1.y}px)`, height: "115%" }}
            >
              <Image
                src="/Me/me-11.jpeg"
                alt="Arham"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>
          </div>
          {/* me-6 landscape — static, no parallax needed on short image */}
          <div className="relative w-full overflow-hidden rounded-sm img-tilt-r" style={{ height: 180 }}>
            <Image
              src="/Me/me-6.jpeg"
              alt="Arham"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 45vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
