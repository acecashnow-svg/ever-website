import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import IndustriesShowcase from "./components/IndustriesShowcase";
import HowWeWork from "./components/HowWeWork";
import WhyEver from "./components/WhyEver";
import Stats from "./components/Stats";
import IraqCoverage from "./components/IraqCoverage";
import ContactCTA from "./components/ContactCTA";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      <Navbar />

      <Hero />

      <Reveal>
        <Services />
      </Reveal>

      <Reveal>
        <IndustriesShowcase />
      </Reveal>

      <Reveal>
        <HowWeWork />
      </Reveal>

      <Reveal>
        <WhyEver />
      </Reveal>

      <Reveal>
        <Stats />
      </Reveal>

      <Reveal>
        <IraqCoverage />
      </Reveal>

      <Reveal>
        <ContactCTA />
      </Reveal>

      <Footer />
    </main>
  );
}