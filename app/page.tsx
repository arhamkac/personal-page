import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Paintings from "@/components/Paintings";
import Poems from "@/components/Poems";
import Projects from "@/components/Projects";
import Instagram from "@/components/Instagram";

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
