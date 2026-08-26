import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";

interface Service {
  icon: ReactNode;
  title: string;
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
        src="/networklogo1.webp"
        alt="Network Visibility Operations"
        width={80}
        height={80}
        className="h-14 w-14 object-contain rounded-full"
      />
    ),
    title: "Network Visibility Operations Services",
    description:
      "The SPS Network Visibility Operations Service suite offers three levels of service to address specific client environments: 1) Basic Health Check; 2) Configuration Review & Testing; 3) Comprehensive Documentation and Training.",
    href: "/Cybersecurity/Network-Visibility",
  },
  {
    icon: (
      <Image
        src="/networklogo2.webp"
        alt="Network Visibility Design & Implementation"
        width={80}
        height={80}
        className="h-14 w-14 object-contain rounded-full"
      />
    ),
    title: "Network Visibility Design & Implementation Services",
    description:
      "SPS will design and implement your network visibility infrastructure and solutions during network infrastructure and security architecture refresh and upgrade projects.",
    href: "/Cybersecurity/Network-design",
  },
  {
    icon: (
      <Image
        src="/networklogo3.jpeg"
        alt="Keysight IxNetwork Training"
        width={80}
        height={80}
        className="h-14 w-14 object-contain rounded-full"
      />
    ),
    title: "Keysight IxNetwork Training",
    description:
      "Talk to SPS about Keysight Training on Keysight™'s IxNetwork Testing System. IxNetwork provides L2-3 network infrastructure performance testing that scales to business needs. ",
    href: "/Cybersecurity/keysight-ixnetwork-training",
  },
];

export default function NetworkSecurity() {
  return (
    <section className="bg-[#f7f9fb] px-4 py-20 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className=" text-2xl font-bold leading-8 tracking-[-0.01em] text-[#003a60] md:text-[45px] md:leading-10">
            Our Network Security Services
          </h2>
          <p className="mt-4 font-['Inter'] text-base leading-6 text-[#43474f]">
            Enterprise-grade network visibility and infrastructure solutions
            tailored for high-security environments.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((service) => (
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
                {service.description}
              </p>

              <Link
                href={service.href}
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#d1d5db] bg-white px-5 py-2.5 font-['Geist'] text-sm font-medium text-[#191c1e] transition-all duration-300 hover:scale-105 hover:border-[#0070f3] hover:text-[#0070f3]"
              >
                <span className="transition-colors duration-300 hover:border-[#0070f3] hover:text-[#0070f3]">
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
