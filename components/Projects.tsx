"use client";
import { projects } from "@/lib/data";
import { useReveal } from "@/lib/hooks";

export default function Projects() {
  const { ref, visible } = useReveal(0.1);

  return (
    <section id="projects" className="py-28 px-6 md:px-16 bg-[#111111]">
      <div className="mb-14">
        <span className="text-[0.7rem] uppercase tracking-[0.2em] text-[#c9a96e] block mb-3">
          work
        </span>
        <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] font-normal">
          Projects
        </h2>
        <p className="text-[#7a7570] text-xs mt-2 tracking-wide">
          things I built instead of sleeping
        </p>
      </div>

      <div ref={ref} className={`reveal max-w-3xl flex flex-col ${visible ? "visible" : ""}`}>
        {projects.map((p, i) => (
          <a
            key={p.num}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid grid-cols-[48px_1fr_32px] items-center gap-6 py-8 border-b border-white/[0.07] px-2 rounded-sm transition-all duration-300 hover:bg-white/3 hover:px-4"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <span className="font-serif italic text-[#7a7570] text-lg group-hover:text-[#c9a96e] transition-colors duration-300">
              {p.num}
            </span>
            <div>
              <h3 className="font-serif text-xl font-normal mb-1 group-hover:text-[#c9a96e] transition-colors duration-300">
                {p.title}
              </h3>
              <p className="text-[#7a7570] text-sm leading-relaxed">{p.desc}</p>
            </div>
            <span className="text-[#7a7570] text-lg justify-self-end group-hover:text-[#c9a96e] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
              ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
