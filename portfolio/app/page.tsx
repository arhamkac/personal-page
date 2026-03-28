import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Paintings from "@/components/Paintings";
import Poems from "@/components/Poems";
import Projects from "@/components/Projects";
import Instagram from "@/components/Instagram";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Paintings />
        <Poems />
        <Projects />
        <Instagram />
        <section className="py-28 px-6 flex flex-col items-center text-center bg-[#0a0a0a] border-t border-white/[0.07]">
          <p className="text-xs uppercase tracking-[0.2em] text-[#7a7570] mb-4">something softer</p>
          <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-tight font-semibold mb-4">
            write a letter<br />
            <em className="text-[#c9a96e] italic">or read one</em>
          </h2>
          <p className="text-[#7a7570] text-sm max-w-sm mb-10 leading-relaxed">
            anonymous letters, floating in the open — write what you can&apos;t say, read what others couldn&apos;t.
          </p>
          <Link
            href="/letters"
            className="px-8 py-3 rounded-full text-sm uppercase tracking-widest border border-[#c9a96e]/50 text-[#c9a96e] hover:bg-[#c9a96e]/10 transition-colors duration-200"
          >
            open letters ✦
          </Link>
        </section>
      </main>
      <footer className="bg-[#0a0a0a] border-t border-white/[0.07] py-10 text-center">
        <p className="text-[#7a7570] text-sm">
          Arham Kachhara &nbsp;·&nbsp; builder, poet, artist, overthinker
        </p>
        <p className="text-[#7a7570]/40 text-xs mt-1">
          made with curiosity, caffeine &amp; a lot of late nights ✦
        </p>
      </footer>
    </>
  );
}
