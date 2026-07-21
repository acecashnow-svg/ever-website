import {
  Building2,
  Target,
  Headphones,
  MapPinned,
} from "lucide-react";

const stats = [
  {
    icon: Building2,
    value: "U.S.-Based",
    label: "Company",
    description:
      "Structured to support international companies with professional standards and clear accountability.",
  },
  {
    icon: Target,
    value: "100%",
    label: "Iraq Focus",
    description:
      "Dedicated to helping international companies enter, operate, and execute projects across Iraq.",
  },
  {
    icon: Headphones,
    value: "24/7",
    label: "Project Support",
    description:
      "Responsive coordination for logistics, operations, workforce, and local project requirements.",
  },
  {
    icon: MapPinned,
    value: "Nationwide",
    label: "Coverage",
    description:
      "Support capabilities across Iraq’s key energy, infrastructure, and industrial regions.",
  },
];

export default function Stats() {
  return (
    <section className="bg-[#f4f6f8] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#c89b3c]">
            EVER AT A GLANCE
          </p>

          <h2 className="mt-4 text-4xl font-bold text-[#08233d] md:text-5xl">
            Built for In-Country Execution
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            A focused operating model designed to reduce complexity and support
            international companies throughout the project lifecycle in Iraq.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <article
                key={stat.label}
                className="group border border-slate-200 bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center border border-[#c89b3c]/40 bg-[#c89b3c]/10">
                  <Icon
                    size={28}
                    strokeWidth={1.7}
                    className="text-[#c89b3c]"
                  />
                </div>

                <p className="mt-7 text-3xl font-bold text-[#08233d]">
                  {stat.value}
                </p>

                <h3 className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-[#c89b3c]">
                  {stat.label}
                </h3>

                <p className="mt-5 text-sm leading-7 text-slate-600">
                  {stat.description}
                </p>

                <div className="mx-auto mt-6 h-[2px] w-10 bg-[#c89b3c] transition-all duration-300 group-hover:w-20" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}