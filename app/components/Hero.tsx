"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  MapPinned,
  ShieldCheck,
} from "lucide-react";

const sectors = [
  "Oil & Gas",
  "Pipelines",
  "Power Generation",
  "Infrastructure",
  "Industrial Projects",
  "Logistics",
  "Procurement",
  "Workforce Solutions",
];

const trustItems = [
  {
    icon: Building2,
    title: "U.S.-Based Company",
    description:
      "Operating with professional standards and responsible corporate governance.",
  },
  {
    icon: ShieldCheck,
    title: "Experienced Leadership",
    description:
      "Experience supporting complex projects and international operations in Iraq.",
  },
  {
    icon: MapPinned,
    title: "Local Execution",
    description:
      "Strong local relationships and in-country execution capabilities.",
  },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#061b2d]">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/ever-hero-refinery.jpg')",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#041522]/95 via-[#061b2d]/85 to-[#061b2d]/55" />

      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-[15%] top-32 h-72 w-72 rounded-full border border-[#c89b3c]/20" />
        <div className="absolute left-[18%] top-40 h-56 w-56 rounded-full border border-[#c89b3c]/10" />
        <div className="absolute right-[8%] top-40 h-96 w-96 rounded-full bg-[#c89b3c]/5 blur-3xl" />
      </div>

      {/* Main hero content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 pb-48 pt-36 lg:pb-44 lg:pt-40">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="inline-flex items-center gap-3 border border-[#c89b3c]/40 bg-[#08233d]/70 px-4 py-2 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#c89b3c]" />

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
                Your trusted partner for
              </p>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-7 text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            Market Entry
            <span className="block text-[#c89b3c]">
              &amp; In-Country Execution
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-7 max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl"
          >
            EVER LLC is a U.S.-based company delivering market entry,
            operational support, and execution services for international
            companies operating across Iraq and the wider region.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.36,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="/services"
              className="group inline-flex items-center justify-center gap-3 bg-[#c89b3c] px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#b4862f] hover:shadow-2xl"
            >
              Our Services

              <ArrowRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 border border-white/70 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#08233d]"
            >
              Book a Meeting

              <ArrowRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Trust panel */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute bottom-[54px] left-0 right-0 z-20"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid overflow-hidden border border-white/10 bg-[#071d30]/90 shadow-2xl backdrop-blur-xl md:grid-cols-3">
            {trustItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className={`flex gap-4 p-6 lg:p-7 ${
                    index !== trustItems.length - 1
                      ? "border-b border-white/10 md:border-b-0 md:border-r"
                      : ""
                  }`}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#c89b3c]/40 bg-[#c89b3c]/10">
                    <Icon
                      size={24}
                      strokeWidth={1.7}
                      className="text-[#c89b3c]"
                    />
                  </div>

                  <div>
                    <h2 className="font-bold text-white">
                      {item.title}
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Moving sectors ribbon */}
      <div className="absolute bottom-0 left-0 right-0 z-30 overflow-hidden border-t border-[#c89b3c]/30 bg-[#c89b3c]">
        <motion.div
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex w-max whitespace-nowrap"
        >
          {[...sectors, ...sectors].map((sector, index) => (
            <div
              key={`${sector}-${index}`}
              className="flex items-center py-4"
            >
              <span className="px-7 text-sm font-bold uppercase tracking-[0.18em] text-white">
                {sector}
              </span>

              <span className="h-1.5 w-1.5 rounded-full bg-[#08233d]" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}