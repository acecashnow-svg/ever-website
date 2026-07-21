const process = [
  {
    title: "Initial Consultation",
    description:
      "We review your project scope, schedule, location, and operational requirements.",
  },
  {
    title: "Planning & Resource Assessment",
    description:
      "We identify workforce, suppliers, logistics, equipment, and site requirements.",
  },
  {
    title: "Mobilization",
    description:
      "EVER coordinates personnel, materials, transportation, and local resources.",
  },
  {
    title: "Execution Support",
    description:
      "Continuous operational support throughout project execution across Iraq.",
  },
  {
    title: "Long-Term Partnership",
    description:
      "We remain your trusted local partner as your project grows and evolves.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="bg-[#08131d] py-24 border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center max-w-3xl mx-auto">
          <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm font-semibold">
            HOW WE WORK
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            A Proven Project Delivery Process
          </h2>

          <p className="mt-6 text-slate-400 text-lg">
            Every project follows a structured workflow that allows international
            clients to execute safely, efficiently, and confidently inside Iraq.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-5">

          {process.map((item, index) => (
            <div
              key={item.title}
              className="rounded-xl border border-white/10 bg-[#0d1824] p-8 hover:border-cyan-400 transition"
            >
              <div className="text-5xl font-bold text-cyan-400">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3 className="mt-6 text-xl font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-4 text-slate-400 leading-7">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}