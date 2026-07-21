import Navbar from "../components/Navbar";
import IndustriesShowcase from "../components/IndustriesShowcase";
import Footer from "../components/Footer";

export default function IndustriesPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="px-6 pb-10 pt-28">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
            Industries
          </p>

          <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
            Supporting complex industrial and infrastructure projects in Iraq.
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-600">
            EVER LLC supports international contractors, operators, and
            suppliers across oil and gas, power, pipelines, industrial
            facilities, and infrastructure projects.
          </p>
        </div>
      </section>

      <IndustriesShowcase />
      <Footer />
    </main>
  );
}