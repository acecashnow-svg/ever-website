import Navbar from "../components/Navbar";
import AboutHero from "../components/about/AboutHero";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <AboutHero />
      <Footer />
    </main>
  );
}