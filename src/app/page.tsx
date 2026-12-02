import About from "@/components/About";
import Blog from "@/components/Certifications";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Work from "@/components/Work";
import Skills from "@/components/Skills";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import WorkExp from "@/components/WorkExp";
export default function Home() {
  return (
    <div>
      <main className="bg-[#fcfaf7] ">
        <Navbar />
        <Hero />
        <Work />
        <About />
        <Skills />
        <WorkExp/>
        <Contact/>
        <ScrollToTopButton/>
      </main>
    </div>
  );
}
