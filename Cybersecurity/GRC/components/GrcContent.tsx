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
        src="/grclogo1.webp"
        alt="GRC"
        width={80}
        height={80}
        className="rounded-full h-14 w-14 object-contain"
      />
    ),
    title: "ISO 27001",
    subtitle: "Gap Assessment & Compliance Consultancy",
    description:
      "Implementation and conducting an ISO 27001 (internal) audit enables you to assess your company’s security equipment, systems, protocols, policies and procedures to ensure that they are in compliance with industry standards.We provide a comprehensive ISO 27001 gap assessment and compliance consultancy service to help organizations identify gaps in their information security management system (ISMS) and ensure that they are meeting the requirements of the ISO 27001 standard.",
    href: "/services/grc",
  },
  {
    icon: (
      <Image
        src="/grclogo2.webp"
        alt="GRC"
        width={80}
        height={80}
        className="rounded-full h-14 w-14 object-contain"
      />
    ),
    title: "SMaaS",
    subtitle: "Security Management as a Service",
    description:
      "Our Security Management as a Service is a customized program that optimally integrates decades of our cybersecurity expertise and strategic processes into your team. It is designed to help you MANAGE security of your organization based on the NIST cybersecurity framework (CSF). We regularly meet your enterprise and information systems.",
    href: "/services/smaas",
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
          <h2 className=" text-2xl font-bold leading-8 tracking-[-0.01em] text-[#003a60] md:text-[45px] md:leading-10">
            Our GRC Services
          </h2>
          <p className="mt-4 font-['Inter'] text-base leading-6 text-[#43474f]">
            Empowering your organization with integrated Governance, Risk, and
            Compliance solutions to ensure unwavering security, regulatory
            adherence, and operational resilience. Our GRC framework provides
            the clarity and control needed to navigate complex landscapes while
            maintaining the highest standards of enterprise trust.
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

              {service.subtitle && (
                <p className="mt-1 text-xs font-medium text-[#8b959e]">
                  {service.subtitle}
                </p>
              )}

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
