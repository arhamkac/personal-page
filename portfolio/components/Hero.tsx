import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen grid grid-cols-1 md:grid-cols-[1fr_1.2fr] overflow-hidden"
    >
      {/* subtle grid bg */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
        }}
      />

      {/* LEFT — text, vertically centered */}
      <div className="relative z-10 flex flex-col justify-center px-6 md:px-16 pt-24 md:pt-0 pb-8 md:pb-0">
        <p className="text-xs uppercase tracking-[0.2em] text-[#7a7570] mb-4">
          hey, I&apos;m
        </p>
        <h1 className="font-serif text-[clamp(3.5rem,6vw,6rem)] leading-[1.05] font-semibold mb-6">
          Arham
          <br />
          <em className="text-[#c9a96e] font-serif italic">Kachhara</em>
        </h1>
        <p className="text-xs uppercase tracking-[0.22em] text-[#7a7570] mb-10">
          builder · poet · artist · explorer
        </p>
        <a
          href="#about"
          className="text-[#7a7570] text-xs tracking-widest hover:text-[#c9a96e] transition-colors"
        >
          scroll down ↓
        </a>
      </div>

      {/* RIGHT — 3 images centered vertically, cleared below nav */}
      <div className="relative z-10 flex items-center pt-20 pb-10 px-2">
        <div className="grid grid-cols-3 gap-3 w-full">
          {/* image 1 — no offset */}
          <div className="relative w-full rounded-sm overflow-hidden" style={{ height: 380 }}>
            <Image
              src="/Me/me-5.jpeg"
              alt="Arham"
              fill
              priority
              className="object-cover object-top"
              sizes="14vw"
            />
          </div>

          {/* image 2 — shifted down */}
          <div className="relative w-full rounded-sm overflow-hidden mt-10" style={{ height: 380 }}>
            <Image
              src="/Me/me-2.jpeg"
              alt="Arham"
              fill
              priority
              className="object-cover object-top"
              sizes="14vw"
            />
          </div>

          {/* image 3 — shifted down more, face crop */}
          <div className="relative w-full rounded-sm overflow-hidden mt-20" style={{ height: 380 }}>
            <Image
              src="/Me/me-9.jpeg"
              alt="Arham"
              fill
              priority
              className="object-cover object-[center_15%]"
              sizes="14vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
