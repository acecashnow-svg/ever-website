"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Globe2, MapPin } from "lucide-react";

const highlights = [
  {
    icon: Building2,
    label: "U.S.-Based Company",
  },
  {
    icon: MapPin,
    label: "Local Iraq Execution",
  },
  {
    icon: Globe2,
    label: "International Standards",
  },
];

export default function AboutHero() {
  return (
    <section className="relative isolate min-h-[760px] overflow-hidden bg-[#061d33] pt-20">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/ever-hero-refinery.jpg')",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#041728]/95 via-[#061d33]/85 to-[#061d33]/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#061d33] via-transparent to-[#061d33]/30" />

      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      {/* Gold accent */}
      <div className="absolute left-0 top-40 h-40 w-1 bg-[#d4a43c]" />

      <div className="relative mx-auto flex min-h-[680px] max-w-[1500px] items-center px-6 py-24 lg:px-10">
        <div className="grid w-full gap-16 xl:grid-cols-[1.15fr_0.85fr] xl:items-end">
          {/* Main content */}
          <div className="max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-7 flex items-center gap-4"
            >
              <span className="h-px w-12 bg-[#d4a43c]" />

              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#d4a43c] sm:text-sm">
                About EVER LLC
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1 }}
              className="max-w-5xl text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl xl:text-[84px]"
            >
              Your trusted partner for successful operations in Iraq.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-8 max-w-3xl text-lg leading-8 text-white/75 sm:text-xl"
            >
              EVER LLC helps international companies enter, operate, and grow
              in Iraq through dependable local execution, logistics,
              procurement, workforce coordination, government liaison, and
              project support.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.4 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 bg-[#d4a43c] px-7 py-4 text-sm font-bold uppercase tracking-[0.08em] text-[#061d33] transition hover:bg-[#e4b64b]"
              >
                Contact EVER
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/capabilities"
                className="inline-flex items-center justify-center border border-white/50 px-7 py-4 text-sm font-bold uppercase tracking-[0.08em] text-white transition hover:border-white hover:bg-white hover:text-[#061d33]"
              >
                Explore Capabilities
              </Link>
            </motion.div>
          </div>

          {/* Trust panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="border border-white/15 bg-[#061d33]/70 p-7 shadow-2xl backdrop-blur-xl sm:p-9"
          >
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d4a43c]">
              Built for international execution
            </p>

            <h2 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
              Global expectations. Local capability. Reliable delivery.
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/65">
              We combine U.S. business discipline with practical Iraqi market
              knowledge to reduce risk, accelerate mobilization, and support
              successful project delivery.
            </p>

            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 py-5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#d4a43c]/40 bg-[#d4a43c]/10 text-[#d4a43c]">
                      <Icon size={20} />
                    </div>

                    <p className="text-sm font-semibold uppercase tracking-[0.08em] text-white">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="relative border-t border-white/10 bg-[#041728]/85 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1500px] divide-y divide-white/10 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-10">
          <div className="py-6 sm:px-7">
            <p className="text-xs uppercase tracking-[0.2em] text-white/45">
              Headquarters
            </p>
            <p className="mt-2 font-semibold text-white">Texas, United States</p>
          </div>

          <div className="py-6 sm:px-7">
            <p className="text-xs uppercase tracking-[0.2em] text-white/45">
              Operating Market
            </p>
            <p className="mt-2 font-semibold text-white">Republic of Iraq</p>
          </div>

          <div className="py-6 sm:px-7">
            <p className="text-xs uppercase tracking-[0.2em] text-white/45">
              Core Focus
            </p>
            <p className="mt-2 font-semibold text-white">
              Project and Market Support
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}