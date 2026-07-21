"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import ButtonLink from "../ui/ButtonLink";

const points = [
  "U.S.-based corporate structure",
  "Practical operating knowledge in Iraq",
  "Local supplier and workforce coordination",
  "Support for international contractors and operators",
];

export default function AboutStory() {
  return (
    <section className="relative overflow-hidden bg-white py-24 lg:py-32">
      {/* Subtle background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#071426 1px, transparent 1px), linear-gradient(90deg, #071426 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <Container className="relative grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center xl:gap-20">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative min-h-[540px] overflow-hidden bg-slate-100 sm:min-h-[620px] lg:min-h-[680px]"
        >
          <Image
            src="/images/industrial.png"
            alt="Industrial operations supported by EVER LLC"
            fill
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#061d33]/75 via-transparent to-transparent" />

          <div className="absolute bottom-0 left-0 w-full max-w-md bg-[#061d33] p-7 text-white sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#d4a43c]">
              Our role
            </p>

            <p className="mt-4 text-2xl font-bold leading-tight sm:text-3xl">
              Bridging international capability with dependable local
              execution.
            </p>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <SectionHeading
            eyebrow="Who We Are"
            title="A U.S.-based company built to support complex work in Iraq."
            description="EVER LLC helps international companies establish, mobilize, and operate in Iraq with greater speed, control, and confidence. We combine international business discipline with local market knowledge, relationships, and execution support."
          />

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Our role is to reduce operational friction. We coordinate the local
            resources, suppliers, workforce, logistics, documentation, and
            stakeholder engagement required to help clients move from planning
            to execution.
          </p>

          <div className="mt-9 grid gap-x-6 sm:grid-cols-2">
            {points.map((point, index) => (
              <motion.div
                key={point}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: 0.15 + index * 0.08,
                }}
                className="flex items-start gap-3 border-t border-slate-200 py-5"
              >
                <CheckCircle2
                  aria-hidden="true"
                  size={20}
                  className="mt-0.5 shrink-0 text-[#c39028]"
                />

                <p className="text-sm font-semibold leading-6 text-slate-800">
                  {point}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-7">
            <ButtonLink href="/capabilities" variant="text">
              Explore our capabilities
            </ButtonLink>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}