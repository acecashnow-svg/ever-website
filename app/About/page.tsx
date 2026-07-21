import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
            About EVER
          </p>

          <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
            U.S.-based project support with local execution capability in Iraq.
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-600">
            EVER LLC supports international companies entering and operating in
            Iraq through local coordination, supplier sourcing, logistics,
            workforce support, government liaison, site services, and project
            execution assistance.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}