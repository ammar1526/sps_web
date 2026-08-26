import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-160 items-center overflow-hidden bg-[#0a1330]">
      <Image
        src="/bmshero-bg.png"
        alt=""
        fill
        priority
        className="object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-linear-to-r from-[#0a1330] via-[#0a1330]/85 to-[#0a1330]/50" />

      <div className="relative mt-12 z-10 mx-auto w-full max-w-6xl px-8 md:px-16">
        <div className="max-w-xl">
          <span className="inline-block rounded-full border border-blue-400/40 px-4 py-1 text-xs tracking-wider text-blue-300">
            ENTERPRISE SOLUTIONS
          </span>

          <h1 className="mt-6 text-4xl font-semibold leading-tight text-white md:text-5xl">
            <span className="font-light text-slate-200">
              Business Management
            </span>{" "}
            System
          </h1>

          <p className="mt-6 leading-relaxed text-slate-300">
            Get real-time insights into every aspect of your company&apos;s
            performance, optimize processes and streamline business with our
            Business Management System.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button className="flex items-center gap-2 rounded-md bg-blue-400 px-6 py-3 font-medium text-slate-900 transition hover:bg-blue-300">
              Request Consultation
              <ArrowRight size={16} />
            </button>
            <button className="rounded-md border border-slate-400/60 px-6 py-3 font-medium text-white transition hover:bg-white/10">
              Watch Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
