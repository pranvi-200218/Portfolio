import { useEffect } from "react";
import LetterPortalIntro from "./components/LetterPortalIntro";
import AmbientEffects from "./components/AmbientEffects";
import DisintegrationCanvas from "./components/DisintegrationCanvas";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Resume from "./components/Resume";
import Services from "./components/Services";
import Work from "./components/Work";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollTop from "./components/ScrollTop";

export default function App() {
  useEffect(() => {
    document.body.classList.add("light-theme");
    localStorage.removeItem("portfolio-theme");

    const titleObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("title-animated");
        });
      },
      { threshold: 0.25 }
    );
    document.querySelectorAll(".section__title").forEach((t) => titleObs.observe(t));

    const secObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("section--visible");
            secObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll(".section").forEach((s) => secObs.observe(s));

    return () => {
      titleObs.disconnect();
      secObs.disconnect();
    };
  }, []);

  return (
    <>
      <LetterPortalIntro />
      <AmbientEffects />
      <DisintegrationCanvas />

      <Header />

      <main className="main">
        <Hero />
        <About />
        <Skills />
        <Resume />
        <Services />
        <Work />
        <Contact />
      </main>

      <Footer />
      <ScrollTop />
    </>
  );
}
