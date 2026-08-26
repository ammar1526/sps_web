import React from "react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative w-full h-150 flex items-center bg-slate-900 overflow-hidden">
      <Image
        src="/CountyHerobg.png"
        alt="Government Hero"
        fill
        className="object-cover opacity-50"
        priority
      />
      <div className="relative mt-20 z-10 container mx-auto px-6">
        <div className="max-w-2xl text-white">
          <span className="inline-block py-1 px-3 bg-[#7494ec6e] border-3 border-blue-500 rounded-full text-sm font-semibold mb-4">
            PUBLIC SECTOR
          </span>
          <h1 className="text-6xl font-bold leading-tight mb-6 drop-shadow-xl">
            County
            <span className="text-blue-400 ml-1 drop-shadow-xl">
              {" "}
              Government
            </span>
          </h1>
          <p className="text-sm mb-8 text-slate-100 w-3xl drop-shadow-xl">
            Accelerate your county’s digital transformation with an
            executive-led strategy focused on cybersecurity, cloud, and AI. We
            start with a county-wide Cyber Range event to raise executive
            awareness, followed by department-specific Tabletop Exercises that
            reveal risks and modernization opportunities. From refactoring
            legacy systems to unlocking data for AI, we help you build a
            multi-year roadmap aligned with your mission to serve, protect, and
            innovate. Ready to lead the change? Let’s shape your county’s
            digital future together.
          </p>
          <div className="flex gap-4">
            <button className="bg-[#7494ec] text-slate-900 px-8 py-3 rounded-lg font-bold hover:bg-[#6884d3] transition cursor-pointer">
              Explore Our Solutions →
            </button>
            <button className="border border-white/30 text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition cursor-pointer">
              View Case Studies
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
