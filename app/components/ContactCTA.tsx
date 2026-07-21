export default function ContactCTA() {
  return (
    <section className="bg-[#08233d] py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#0b2f4d] to-[#123f66] shadow-2xl">

          <div className="grid lg:grid-cols-2 gap-10 items-center p-12">

            <div>

              <p className="uppercase tracking-[0.25em] text-[#c89b3c] text-sm font-semibold">
                LET'S DISCUSS YOUR PROJECT
              </p>

              <h2 className="mt-4 text-4xl font-bold text-white">
                Planning a Project in Iraq?
              </h2>

              <p className="mt-6 text-slate-300 text-lg leading-8">
                Whether you're exploring opportunities, looking for qualified
                local partners, or preparing for project execution, EVER is
                ready to support your team from day one.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">

                <button className="bg-[#c89b3c] hover:bg-[#b4862f] transition px-8 py-4 rounded font-semibold text-white">
                  Book a 30-Minute Meeting
                </button>

                <button className="border border-white text-white hover:bg-white hover:text-[#08233d] transition px-8 py-4 rounded font-semibold">
                  Contact Us
                </button>

              </div>

            </div>

            <div className="bg-white rounded-xl p-8">

              <h3 className="text-2xl font-bold text-[#08233d]">
                Contact Information
              </h3>

              <div className="mt-8 space-y-6">

                <div>
                  <p className="text-sm text-slate-500 uppercase">
                    Email
                  </p>

                  <p className="font-semibold text-lg">
                    info@ever-llc.com
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500 uppercase">
                    Phone
                  </p>

                  <p className="font-semibold text-lg">
                    +1 (202) 555-0187
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500 uppercase">
                    Operating Regions
                  </p>

                  <p className="font-semibold text-lg">
                    United States • Iraq
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500 uppercase">
                    Headquarters
                  </p>

                  <p className="font-semibold text-lg">
                    Texas, USA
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