import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import ScrollNav from "@/components/layout/ScrollNav";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import TechStack from "@/components/sections/TechStack";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import SmoothScroll from "@/components/animations/SmoothScroll";
import CursorGlow from "@/components/animations/CursorGlow";
import { ActiveSectionProvider } from "@/context/ActiveSectionContext";

export default function Home() {
  return (
    <SmoothScroll>
      <ActiveSectionProvider>
        <CursorGlow />
        <Navbar />
        <ScrollNav />
        <main id="main-content">
          <Hero />
          <div className="section-divider" />
          <About />
          <div className="section-divider" />
          <Projects />
          <div className="section-divider" />
          <TechStack />
          <div className="section-divider" />
          <Experience />
          <div className="section-divider" />
          <Contact />
        </main>
        <Footer />
      </ActiveSectionProvider>
    </SmoothScroll>
  );
}
