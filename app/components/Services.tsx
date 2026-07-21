import {
  Globe,
  Landmark,
  Users,
  ShoppingCart,
  HardHat,
  Truck,
  Settings,
  ShieldCheck,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Market Entry",
    description:
      "Market intelligence, feasibility studies, market entry strategy and business setup.",
  },
  {
    icon: Landmark,
    title: "Government & Stakeholder Relations",
    description:
      "Liaison, permits, approvals and regulatory support.",
  },
  {
    icon: Users,
    title: "Local Partner & Vendor Support",
    description:
      "Supplier qualification, vendor sourcing and local partnerships.",
  },
  {
    icon: ShoppingCart,
    title: "Procurement Support",
    description:
      "Local sourcing, purchasing, expediting and logistics coordination.",
  },
  {
    icon: HardHat,
    title: "Workforce Solutions",
    description:
      "Recruitment, payroll, staffing and workforce mobilization.",
  },
  {
    icon: Truck,
    title: "Logistics & Site Support",
    description:
      "Transportation, accommodation, warehousing and site setup.",
  },
  {
    icon: Settings,
    title: "Operational Support",
    description:
      "Project administration, contract support and execution services.",
  },
  {
    icon: ShieldCheck,
    title: "HSE & Quality Support",
    description:
      "Health, Safety, Environment and Quality Management support.",
  },
];

export default function Services() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        <p className="text-center text-sm font-bold uppercase tracking-[0.25em] text-[#c89b3c]">
          OUR SERVICES
        </p>

        <h2 className="mt-4 text-center text-5xl font-bold text-[#08233d]">
          End-to-End Support For Your Projects
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-8 text-slate-600">
          EVER provides comprehensive project support services for
          international companies entering and operating in Iraq.
        </p>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {services.map((service) => (

            <div
              key={service.title}
              className="group rounded-md border border-gray-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#c89b3c] hover:shadow-2xl"
            >

              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f8f9fb] transition group-hover:bg-[#08233d]">

                <service.icon
                  size={32}
                  strokeWidth={1.8}
                  className="text-[#c89b3c]"
                />

              </div>

              <h3 className="mt-8 text-2xl font-bold text-[#08233d]">
                {service.title}
              </h3>

              <p className="mt-5 leading-8 text-slate-600">
                {service.description}
              </p>

              <div className="mt-8 h-[2px] w-10 bg-[#c89b3c] transition-all duration-300 group-hover:w-20" />

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}