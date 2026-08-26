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

        <h1 className="mt-6 text-2xl font-semibold text-blue-400 md:text-3xl lg:text-4xl">
          SOC as a Service
        </h1>

        <p className="mt-6 max-w-6xl text-sm leading-relaxed text-slate-200 md:text-base lg:text-sm">
          Security Operations Center as a Service (SOCaaS) provides continuous
          threat monitoring, detection, and expert response without the need to
          build your own SOC. Our scalable solution gives you access to
          cybersecurity professionals, real-time insights, and actionable
          guidance to protect your business from evolving threats.
        </p>
      </div>
    </section>
  );
}
