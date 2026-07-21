const industries = [
  {
    title: "Oil & Gas",
    description:
      "Supporting upstream, midstream, downstream, pipeline, refinery, export terminal, and field development projects across Iraq.",
    services: [
      "Local workforce",
      "Equipment sourcing",
      "Supplier coordination",
      "Logistics",
    ],
  },
  {
    title: "Power & Utilities",
    description:
      "Supporting power generation, transmission, substations, renewable energy, and utility infrastructure projects.",
    services: [
      "Technical manpower",
      "Material sourcing",
      "Site logistics",
      "Accommodation",
    ],
  },
  {
    title: "Infrastructure",
    description:
      "Supporting highways, bridges, railways, airports, ports, and large-scale public infrastructure developments.",
    services: [
      "Civil support",
      "Heavy equipment",
      "Transportation",
      "Local suppliers",
    ],
  },
  {
    title: "Industrial Facilities",
    description:
      "Supporting manufacturing plants, industrial complexes, warehouses, and processing facilities.",
    services: [
      "Industrial services",
      "Construction support",
      "Procurement",
      "Workforce",
    ],
  },
  {
    title: "Water & Environment",
    description:
      "Supporting desalination plants, wastewater treatment facilities, pumping stations, and environmental projects.",
    services: [
      "Mechanical support",
      "Logistics",
      "Equipment",
      "Field coordination",
    ],
  },
  {
    title: "Government Projects",
    description:
      "Supporting ministries, reconstruction programs, and strategic national development initiatives.",
    services: [
      "Local coordination",
      "Stakeholder engagement",
      "Administrative support",
      "Project mobilization",
    ],
  },
];

export default function Industries() {
  return (
    <section
      id="industries"
      className="bg-[#071019] border-y border-white/10 text-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-400">
              Industries We Serve
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
              Supporting Iraq's most important industries.
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-slate-400 lg:justify-self-end">
            EVER provides local execution support across multiple sectors,
            helping international organizations establish and operate projects
            efficiently throughout Iraq.
          </p>

        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {industries.map((industry) => (

            <div
              key={industry.title}
              className="group rounded-xl border border-white/10 bg-[#08131d] p-8 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/10"
            >
              <div className="mb-5 h-1 w-14 bg-cyan-400 transition-all duration-300 group-hover:w-24" />

              <h3 className="text-2xl font-semibold">
                {industry.title}
              </h3>

              <p className="mt-5 leading-7 text-slate-400">
                {industry.description}
              </p>

              <div className="mt-8 border-t border-white/10 pt-6 space-y-3">

                {industry.services.map((service) => (

                  <div
                    key={service}
                    className="flex items-center gap-3 text-sm text-slate-300"
                  >
                    <span className="h-2 w-2 rounded-full bg-cyan-400" />
                    {service}
                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}