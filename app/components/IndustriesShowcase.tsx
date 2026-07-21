import {
  Droplets,
  Workflow,
  Zap,
  Building2,
  Factory,
} from "lucide-react";

const industries = [
  {
    title: "Oil & Gas",
    subtitle: "Upstream, Midstream & Downstream",
    image: "/images/oil-gas.png",
    icon: Droplets,
  },
  {
    title: "Pipelines",
    subtitle: "Construction, Operations & Maintenance",
    image: "/images/pipelines.png",
    icon: Workflow,
  },
  {
    title: "Power",
    subtitle: "Generation, Transmission & Utilities",
    image: "/images/power.png",
    icon: Zap,
  },
  {
    title: "Infrastructure",
    subtitle: "Civil, Structural & Transportation",
    image: "/images/infrastructure.png",
    icon: Building2,
  },
  {
    title: "Industrial Projects",
    subtitle: "Facilities, Plants & Processing",
    image: "/images/industrial.png",
    icon: Factory,
  },
];

export default function IndustriesShowcase() {
  return (
    <section className="bg-[#f4f6f8] py-24">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#c89b3c]">
            Industries We Serve
          </p>

          <h2 className="mt-4 text-4xl font-bold text-[#08233d] sm:text-5xl">
            Supporting Iraq&apos;s Strategic Sectors
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            EVER supports international companies across Iraq&apos;s most
            important energy, infrastructure, and industrial markets.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <article
                key={industry.title}
                className="group relative min-h-[360px] overflow-hidden bg-[#08233d]"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `url("${industry.image}")`,
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#03182b] via-[#08233d]/55 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <div className="flex h-12 w-12 items-center justify-center border border-white/70">
                    <Icon size={27} strokeWidth={1.7} />
                  </div>

                  <h3 className="mt-5 text-2xl font-bold">
                    {industry.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-white/80">
                    {industry.subtitle}
                  </p>

                  <div className="mt-5 h-[2px] w-10 bg-[#c89b3c] transition-all duration-300 group-hover:w-20" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}