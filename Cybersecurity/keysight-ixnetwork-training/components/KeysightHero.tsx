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
          Keysight IxNetwork Training
        </h1>

        <p className="mt-6 max-w-6xl text-sm leading-relaxed text-slate-200 md:text-base lg:text-sm">
          Talk to SPS about Keysight Training on Keysightâ€™s IxNetwork Testing
          System. IxNetwork provides L2-3 network infrastructure performance
          testing that scales to business needs. rnrnOrganizations have long
          tested their networks for scale and performance. But as networks
          become increasingly complex, so do the challenges of ensuring peak
          network performance and resiliency. Today, organizations can no longer
          simply test for sluggish response times - the right testing tool must
          now assess complex network topologies with thousands of network
          devices, emulate sophisticated traffic flows, and conduct stress tests
          under countless scenarios and network conditions.rnrnIxNetwork
          delivers performance testing under the most challenging conditions.
          Capable of generating multiple terabytes of data and analyzing up to 4
          million traffic flows simultaneously, IxNetwork scales to handle the
          most powerful devices and the largest networks.rnWith its enhanced
          real-time analysis and statistics, this powerful solution emulates
          everything from routing and switching, Data Center Ethernet and
          Software Defined Networking to Broadband Access and Industrial
          Ethernet for comprehensive testing. And graphical user interface (GUI)
          wizards make it easier for IT teams to meet a wide range of
          performance requirements with minimal resources.
        </p>

        <button className="mt-8 rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-500 cursor-pointer">
          Request a Quote
        </button>
      </div>
    </section>
  );
}
