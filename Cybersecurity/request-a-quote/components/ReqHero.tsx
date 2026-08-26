"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";

export default function ServiceHero() {
  const router = useRouter();

  return (
    <section className="relative overflow-hidden bg-linear-to-r from-slate-900 to-blue-900 px-6 py-12 sm:px-8 sm:py-16 md:px-10 md:py-20 lg:px-12 xl:px-20">
      <div className="absolute inset-0 z-0">
        <Image
          src="/detailedhero-bg.png"
          alt=""
          fill
          className="object-cover opacity-10"
          priority
        />
      </div>
      <div className="relative mt-6 z-10 mx-auto max-w-7xl text-left">
        <button
          onClick={() => router.back()}
          className="inline-flex mt-14 items-center gap-1 text-sm text-slate-300 transition hover:text-slate-100"
        >
          <ChevronLeft size={16} />
          Cybersecurity
        </button>

        <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
          Request a{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-indigo-300">
            Quote
          </span>
        </h1>

        <p className="mt-4 max-w-3xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-slate-300">
          Risk & Vulnerability Assessment
        </p>
      </div>
    </section>
  );
}
