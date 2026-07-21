import {
  Building2,
  Globe2,
  Users,
  Truck,
  ShieldCheck,
  Briefcase,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: Building2,
    title: "U.S.-Based Company",
    description:
      "Operating under U.S. business standards with a strong commitment to transparency and professionalism.",
  },
  {
    icon: Globe2,
    title: "Deep Iraq Market Knowledge",
    description:
      "Understanding Iraq's business environment, procurement processes, and operational requirements.",
  },
  {
    icon: Users,
    title: "Trusted Local Network",
    description:
      "Access to qualified suppliers, subcontractors, workforce, and local partners throughout Iraq.",
  },
  {
    icon: Truck,
    title: "Execution Support",
    description:
      "From market entry to mobilization, logistics, procurement, and project coordination.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Compliance",
    description:
      "Supporting regulatory coordination, documentation, stakeholder engagement, and HSE expectations.",
  },
  {
    icon: Briefcase,
    title: "One Local Partner",
    description:
      "A single point of contact to simplify project execution and reduce operational complexity.",
  },
];

export default function WhyEver() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="text-sm uppercase tracking-[0.25em] font-semibold text-[#c89b3c]">
            WHY CHOOSE EVER
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-[#08233d]">
            Your Reliable Partner in Iraq
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-slate-600">
            EVER combines U.S. business practices with local execution
            capabilities to help international companies successfully
            operate across Iraq.
          </p>

        </div>

        <div className="mt-16 grid lg:grid-cols-2 gap-16 items-center">

          <div className="grid sm:grid-cols-2 gap-6">

            {features.map((item) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 p-6 hover:shadow-xl transition duration-300"
                >
                  <Icon
                    size={34}
                    className="text-[#c89b3c]"
                  />

                  <h3 className="mt-5 text-xl font-bold text-[#08233d]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-slate-600 leading-7">
                    {item.description}
                  </p>

                </div>

              );

            })}

          </div>

          <div className="rounded-2xl overflow-hidden shadow-2xl">

            <img
              src="/images/ever-hero-refinery.jpg"
              alt="EVER"
              className="h-full w-full object-cover"
            />

            <div className="bg-[#08233d] p-8">

              <div className="flex items-center gap-3 text-white">

                <CheckCircle2
                  size={28}
                  className="text-[#c89b3c]"
                />

                <div>

                  <h3 className="text-2xl font-bold">
                    Execution. Value. Reliability.
                  </h3>

                  <p className="mt-2 text-slate-300">
                    Supporting international companies from planning
                    through successful execution in Iraq.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}