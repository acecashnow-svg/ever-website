import Image from "next/image";

export default function IraqCoverage() {
  return (
    <section className="bg-[#061b2d] py-24">
      <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#c89b3c]">
            Iraq Coverage
          </p>

          <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
            Supporting Projects Across Iraq
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Strategic coverage across Iraq&apos;s principal energy,
            infrastructure, industrial, logistics, and commercial regions.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#08233d] shadow-2xl">
          <Image
            src="/images/iraq-map.png"
            alt="EVER LLC Iraq coverage map"
            width={1536}
            height={1024}
            priority
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}