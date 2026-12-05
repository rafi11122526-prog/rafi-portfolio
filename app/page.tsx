import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import AISolutions from "@/components/AISolutions";
import Expertise from "@/components/Expertise";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#080B14] text-[#F8FAFC]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Projects />
        <AISolutions />
        <Expertise />
        <Services />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
