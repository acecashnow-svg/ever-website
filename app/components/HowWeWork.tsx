import {
  MessageSquare,
  ClipboardCheck,
  Search,
  FileText,
  Users,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "Initial Consultation",
    description:
      "We understand your objectives, project scope, and operational requirements in Iraq.",
  },
  {
    icon: ClipboardCheck,
    title: "Needs Assessment",
    description:
      "We evaluate technical, commercial, logistics, workforce, and compliance requirements.",
  },
  {
    icon: Search,
    title: "Local Strategy",
    description:
      "Our team identifies qualified partners, suppliers, permits, and execution pathways.",
  },
  {
    icon: FileText,
    title: "Proposal & Planning",
    description:
      "A detailed execution plan with timelines, local resources, and commercial support.",
  },
  {
    icon: Users,
    title: "Mobilization",
    description:
      "We coordinate local teams, logistics, procurement, and site preparation.",
  },
  {
    icon: TrendingUp,
    title: "Execution Support",
    description:
      "Continuous project support, reporting, coordination, and operational assistance.",
  },
];

export default function HowWeWork() {
  return (
    <section className="bg-[#08233d] py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <p className="uppercase tracking-[0.25em] text-[#c89b3c] text-sm font-semibold">
            HOW WE WORK
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            A Clear Process. Delivering Results.
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-slate-300 text-lg">
            EVER provides structured support from the first discussion
            through successful execution in Iraq.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-8">

          {steps.map((step, index) => {

            const Icon = step.icon;

            return (

              <div
                key={step.title}
                className="relative text-center"
              >

                <div className="mx-auto w-20 h-20 rounded-full border border-white/25 flex items-center justify-center bg-white/5">
                  <Icon
                    className="text-white"
                    size={34}
                  />
                </div>

                {index < steps.length - 1 && (
                  <ArrowRight
                    size={22}
                    className="hidden xl:block absolute top-10 -right-7 text-white/40"
                  />
                )}

                <h3 className="mt-8 text-white font-semibold text-xl">
                  {index + 1}. {step.title}
                </h3>

                <p className="mt-4 text-slate-300 text-sm leading-7">
                  {step.description}
                </p>

              </div>

            );
          })}
        </div>

      </div>
    </section>
  );
}