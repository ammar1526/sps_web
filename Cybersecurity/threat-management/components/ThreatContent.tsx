"use client";

import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { useState } from "react";

interface Service {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  description: string;
  href: string;
}

const ArrowRightIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="transition-transform duration-300 group-hover:translate-x-1"
  >
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

const services: Service[] = [
  {
    icon: (
      <Image
        src="/threatlogo1.png"
        alt="GRC"
        width={80}
        height={80}
        className="rounded-full h-14 w-14 object-contain"
      />
    ),
    title: "Vulnerability Assessment and Penetration Testing",
    description:
      "In this service, SPS cybersecurity assessment consultants conduct and document a formal Security Assessment, Vulnerability Assessment, Penetration Testing and Configuration Reviews for Information Security Assets (IT and OT) with a view of identifying, estimating and prioritizing risks to which your organization’s operations are exposed due to information security vulnerabilities",
    href: "/Cybersecurity/vulnerability-assessment-and-penetration-testing",
  },
  {
    icon: (
      <Image
        src="/threatlogo2.webp"
        alt="GRC"
        width={80}
        height={80}
        className="rounded-full h-14 w-14 object-contain"
      />
    ),
    title: "SOC as a Service",
    description:
      "Security Operations Center as a Service (SOCaaS) provides continuous threat monitoring, detection, and expert response without the need to build your own SOC. Our scalable solution gives you access to cybersecurity professionals, real-time insights, and actionable guidance to protect your business from evolving threats",
    href: "/Cybersecurity/soc-as-a-service",
  },
];

export default function NetworkSecurity() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="bg-[#f7f9fb] px-4 py-20 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className=" text-2xl max-w-6xl font-bold leading-8 tracking-[-0.01em] text-[#003a60] md:text-[45px] md:leading-10">
            Our Threat Management Services
          </h2>
          <p className="mt-4 font-['Inter'] text-base leading-6 text-[#43474f]">
            mpowering your organization with comprehensive threat management
            services to proactively detect, analyze, and neutralize evolving
            security risks. Our advanced framework delivers continuous
            protection and rapid response capabilities, ensuring your critical
            assets remain secure against sophisticated digital threats.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 justify-center mx-auto max-w-4xl">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative flex flex-col rounded-2xl border border-[#E2E8F0] border-t-4 border-t-[#003366] bg-white p-6 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-t-[#00d4ff] hover:shadow-xl"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#eef7ff] transition-colors duration-300 group-hover:bg-[#e0f0fe]">
                {service.icon}
              </div>

              <h3 className="mt-5 text-xl font-semibold leading-7 text-[#191c1e]">
                {service.title}
              </h3>

              <p className="mt-3 flex-1 font-['Inter'] text-base leading-6 text-[#43474f]">
                {expandedIndex === index
                  ? service.description
                  : service.description.slice(0, 120) + "..."}
                <button
                  onClick={() => toggleExpand(index)}
                  className="ml-1 text-[#1a73e8] hover:underline focus:outline-none"
                >
                  {expandedIndex === index ? " read less" : " read more"}
                </button>
              </p>

              <Link
                href={service.href}
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#d1d5db] bg-white px-5 py-2.5 font-['Geist'] text-sm font-medium text-[#191c1e] transition-all duration-300 hover:scale-105 hover:border-[#00d4ff] hover:bg-blue-950 hover:text-[#00d4ff]"
              >
                <span className="transition-colors duration-300 group-hover:text-[#00d4ff]">
                  Learn More
                </span>
                <ArrowRightIcon />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
