"use client";
import Image from "next/image";
import { useParallax, useReveal } from "@/lib/hooks";

export default function About() {
  const big = useParallax(0.14);
  const small = useParallax(0.22);
  const { ref: textRef, visible } = useReveal();

  return (
    <section id="about" className="py-28 px-6 md:px-16 bg-[#111111]">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* photos */}
        <div className="relative h-[520px] hidden md:block">
          {/* large portrait */}
          <div className="absolute top-0 left-0 w-[70%] h-[460px] rounded-sm img-tilt">
            <div ref={big.ref} className="parallax-wrap w-full h-full rounded-sm">
              <div
                className="parallax-img absolute inset-0 w-full"
                style={{ transform: `translateY(${big.y}px)`, height: "115%" }}
              >
                <Image
                  src="/Me/me-2.jpeg"
                  alt="Arham Kachhara"
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="35vw"
                />
              </div>
            </div>
          </div>
          {/* small overlap */}
          <div className="absolute bottom-0 right-0 w-[46%] h-[220px] rounded-sm border-4 border-[#111111] z-10 img-tilt-r">
            <div ref={small.ref} className="parallax-wrap w-full h-full rounded-sm">
              <div
                className="parallax-img absolute inset-0 w-full"
                style={{ transform: `translateY(${small.y}px)`, height: "120%" }}
              >
                <Image
                  src="/Me/me-9.jpeg"
                  alt="Arham Kachhara"
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="23vw"
                />
              </div>
            </div>
          </div>
        </div>

        {/* text */}
        <div ref={textRef} className={`reveal ${visible ? "visible" : ""}`}>
          <span className="text-[0.7rem] uppercase tracking-[0.2em] text-[#c9a96e] block mb-4">
            about me
          </span>
          <h2 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] font-normal leading-tight mb-8">
            Curious by nature,
            <br />
            <em className="italic text-[#c9a96e]">chaotic by design.</em>
          </h2>
          <div className="space-y-4 text-[#b0aa9f] text-[0.95rem] leading-[1.85]">
            <p>
              I&apos;m Arham. I build things, write things, paint things — sometimes all in the
              same week. I&apos;m the kind of person who starts a project at midnight and
              genuinely thinks it&apos;ll be done by morning. (It never is. That&apos;s fine.)
            </p>
            <p>
              I like the edges — where tech meets emotion, where code meets creativity,
              where a poem says what a conversation can&apos;t. I make stuff that feels real
              because it <span className="squiggle">is</span> real.
            </p>
            <p>Still figuring it all out. Honestly, that&apos;s the best part.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
