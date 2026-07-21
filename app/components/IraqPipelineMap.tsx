"use client";

import dynamic from "next/dynamic";

const IraqMapClient = dynamic(() => import("./IraqMapClient"), {
  ssr: false,
  loading: () => (
    <section className="border-y border-white/10 bg-[#050c13] px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm text-slate-400">
          Loading Iraq operations map...
        </p>
      </div>
    </section>
  ),
});

export default function IraqPipelineMap() {
  return <IraqMapClient />;
}