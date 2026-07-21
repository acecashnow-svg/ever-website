import Navbar from "../components/Navbar";
import HowWeWork from "../components/HowWeWork";
import Footer from "../components/Footer";

export default function ProcessPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="px-6 pb-12 pt-28">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
            Our Process
          </p>

          <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
            A clear path from market entry to project execution.
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-600">
            EVER LLC reduces uncertainty, accelerates mobilization, and gives
            international clients reliable operational support throughout Iraq.
          </p>
        </div>
      </section>

      <HowWeWork />
      <Footer />
    </main>
  );
}