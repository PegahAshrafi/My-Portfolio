import About from "@/components/About";
import Blog from "@/components/Certifications";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Work from "@/components/Work";
import Skills from "@/components/Skills";
export default function Home() {
  return (
    <div>
      <main className="bg-[#fcfaf7] ">
        <Navbar />
        <Hero />
        <Work />
        <About />
        <Skills/>
        <Blog />
        <Contact/>
      </main>
    </div>
  );
}
