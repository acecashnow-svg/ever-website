const capabilities = [
  {
    title: "Workforce Mobilization",
    description:
      "Recruitment, screening, onboarding, and deployment of qualified Iraqi personnel for energy, infrastructure, construction, and industrial projects.",
    items: [
      "Technical and skilled labor",
      "Local recruitment campaigns",
      "Mobilization coordination",
      "Workforce documentation",
    ],
  },
  {
    title: "Supplier & Procurement Support",
    description:
      "Identification and coordination of capable Iraqi suppliers that meet project, commercial, quality, and delivery requirements.",
    items: [
      "Vendor identification",
      "Supplier prequalification",
      "Local material sourcing",
      "Procurement coordination",
    ],
  },
  {
    title: "Logistics & Transportation",
    description:
      "End-to-end coordination of materials, equipment, personnel, and project cargo from ports and warehouses to operating sites.",
    items: [
      "Port-to-site delivery",
      "Heavy-haul coordination",
      "Warehousing and staging",
      "Last-mile transportation",
    ],
  },
  {
    title: "Equipment & Site Services",
    description:
      "Access to construction equipment, industrial assets, temporary facilities, and operational support resources across Iraq.",
    items: [
      "Heavy equipment sourcing",
      "Equipment rentals",
      "Temporary offices and utilities",
      "Site-support services",
    ],
  },
  {
    title: "Accommodation & Camp Support",
    description:
      "Coordination of secure and practical accommodation solutions for project teams, technical personnel, and rotating workforces.",
    items: [
      "Hotels and housing",
      "Workforce camps",
      "Catering coordination",
      "Personnel transportation",
    ],
  },
  {
    title: "Local Coordination",
    description:
      "On-the-ground support for project establishment, stakeholder engagement, administrative interfaces, and local operating requirements.",
    items: [
      "Stakeholder coordination",
      "Administrative support",
      "Local introductions",
      "Project establishment support",
    ],
  },
];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative overflow-hidden bg-[#071019] text-white"
    >
      <div className="absolute inset-0 opacity-30">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-400/10 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-400">
              Core Capabilities
            </p>

            <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
              Local resources organized around international project
              requirements.
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-slate-400 lg:justify-self-end">
            EVER helps international contractors reduce local execution risk by
            coordinating the workforce, suppliers, equipment, logistics, and
            operational resources required to deliver projects in Iraq.
          </p>
        </div>

        <div className="mt-14 grid border-l border-t border-white/10 md:grid-cols-2 xl:grid-cols-3">
          {capabilities.map((capability) => (
            <article
              key={capability.title}
              className="group relative min-h-[420px] overflow-hidden border-b border-r border-white/10 bg-[#08131d] p-8 transition duration-500 hover:bg-[#0b1824] lg:p-10"
            >
              <div className="relative flex h-full flex-col">
                <h3 className="max-w-xs text-2xl font-semibold leading-tight">
                  {capability.title}
                </h3>

                <p className="mt-5 leading-7 text-slate-400">
                  {capability.description}
                </p>

                <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
                  {capability.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 text-sm text-slate-300"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="mt-auto flex items-center gap-3 pt-8 text-sm font-semibold text-white transition group-hover:text-cyan-400"
                >
                  Discuss this capability
                  <span className="transition duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>

              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-cyan-400 transition-all duration-500 group-hover:w-full" />
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-6 border border-white/10 bg-[#08131d] px-7 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">
              Project-specific support
            </p>

            <h3 className="mt-3 text-2xl font-semibold">
              Need a customized Iraq execution plan?
            </h3>

            <p className="mt-2 max-w-2xl leading-7 text-slate-400">
              EVER can assemble a project-specific support package based on your
              location, schedule, workforce, logistics, procurement, and site
              requirements.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center justify-center bg-cyan-400 px-7 py-4 font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Discuss Your Project
          </a>
        </div>
      </div>
    </section>
  );
}