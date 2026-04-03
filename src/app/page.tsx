import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen text-white">
      <ScrollyCanvas />
      
      {/* Rest of the content flows naturally below the 500vh sticky container */}
      <div className="relative z-20 bg-[#121212]">
        <Projects />
        <Skills />
        <Experience />
        <Education />
        
        {/* Contact Footer */}
        <footer className="w-full py-16 px-6 text-center border-t border-white/[0.05]">
          <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <a href="mailto:bavakurian135@gmail.com" className="px-6 py-3 rounded-full bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors font-medium">
              bavakurian135@gmail.com
            </a>
            <a href="https://linkedin.com/in/bava-kurian-varghese" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-full bg-white/5 text-white hover:bg-white/10 transition-colors font-medium">
              LinkedIn
            </a>
            <a href="https://github.com/bava-kurian" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-full bg-white/5 text-white hover:bg-white/10 transition-colors font-medium">
              GitHub
            </a>
          </div>
          <p className="text-neutral-500 text-sm">
            © {new Date().getFullYear()} Bava Kurian Varghese.
          </p>
        </footer>
      </div>
    </main>
  );
}
