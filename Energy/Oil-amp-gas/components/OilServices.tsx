"use client";

import React, { useState } from "react";
import Image from "next/image";

type ServiceContent = {
  title: string;
  description: string;
  items: string[];
};

interface ServicesSectionProps {
  activeTab?: string;
  setActiveTab?: React.Dispatch<React.SetStateAction<string>>;
  servicesContent?: Record<string, ServiceContent>;
}

const defaultServicesContent: Record<string, ServiceContent> = {
  Cybersecurity: {
    title: "Cybersecurity Excellence",
    description:
      "A transformative advancement in the oil and gas sector is the modern solution providing unparalleled insights, seamless connectivity, and enhanced security, Network Visibility Operations Services contribute to streamlined operations, improved decision-making, and a robust defence against cyber threats, ultimately driving the industry towards greater efficiency and sustainability.",
    items: [
      "Network Visibility Operations Services",
      "Vulnerability Assessment and Penetration Testing",
      "Security Management as a Service - SMaaS",
      "Privileged Access Management",
      "Identity and Access Management",
    ],
  },
  Cloud: {
    title: "Cloud Infrastructure",
    description:
      "Cloud development services help clients develop and deploy applications hosted on the cloud leveraging node.js and php technologies. We professionally design, redesign and continuously support customer-facing and enterprise apps to achieve high conversion and adoption rates.",
    items: ["Cloud Application Development", "IT Ops and Support"],
  },
  "AI & Automation": {
    title: "AI & Automation",
    description:
      "See the world through a new lens with our Image Recognition services. Our cutting-edge technology enables machines to interpret and understand visual data, opening avenues for automation, security, and enhanced user experiences. From object detection to facial recognition, our solutions redefine how you perceive and interact with visual information in the digital age..",
    items: ["Image Recognition"],
  },
  Energy: {
    title: "Energy Solutions",
    description:
      "Propel GPSâ€™s SaaS Fleet Tracking Solutions â€“ now trucking companies can track cargo and truck locations to ensure accurate deliveries. It is: *Cost-effective *Real-time *Remotely manageable *It is smart! Monitor and decrease costs on transit today! Ensure Product Integrity: Temperature-sensitive cargo by sending real-time reports; a damaged or spoiled product often results in major expenses for freight companies. Fuel Cost Savings: Monitoring and detecting remotely the Idling trucks, unauthorized stops, and route aversions.",
    items: ["Fleet Tracking and Asset Monitoring"],
  },
  SPINNLAB: {
    title: "SPINNLAB",
    description:
      "Innovation and research-driven solutions to transform your business operations.",
    items: ["Startup Service"],
  },
};

export default function ServicesSection({
  activeTab: externalActiveTab,
  setActiveTab: externalSetActiveTab,
  servicesContent: externalServicesContent,
}: ServicesSectionProps) {
  const [internalActiveTab, setInternalActiveTab] = useState("Cybersecurity");
  const activeTab = externalActiveTab ?? internalActiveTab;
  const setActiveTab = externalSetActiveTab ?? setInternalActiveTab;
  const servicesContent = externalServicesContent ?? defaultServicesContent;

  return (
    <section className="relative">
      <div className="bg-white pt-16 pb-8 px-6">
        <div className="container mx-auto text-center">
          <span className="inline-block py-1.5 px-4 bg-blue-600/20 backdrop-blur-sm rounded-full text-xs font-semibold tracking-wider uppercase mb-4 border border-blue-400/20 text-blue-600">
            Our Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            Our Services for Textile
          </h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Explore Textile services we provide across our core practices
          </p>
        </div>
      </div>

      <div className="relative py-16 text-white overflow-hidden">
        <Image
          src="/governmentimage2.png"
          alt="Government Services"
          fill
          className="object-cover opacity-110"
          quality={100}
          priority
        />

        <div className="absolute inset-0 bg-linear-to-b from-slate-900/80 via-slate-900/90 to-slate-900/95" />

        <div className="relative z-10 container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {Object.keys(servicesContent).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ease-out cursor-pointer ${
                  activeTab === tab
                    ? "bg-linear-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-600/30 scale-105"
                    : "bg-slate-800/80 opacity-80 backdrop-blur-sm hover:bg-slate-700/80 hover:scale-105 hover:shadow-lg hover:shadow-blue-600/10 text-slate-300 border border-slate-700/50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="bg-linear-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-sm p-8 md:p-12 rounded-2xl border border-slate-700/50 shadow-2xl shadow-black/30">
            <div className="flex flex-col md:flex-row gap-12">
              <div className="md:w-1/3 border-r border-slate-700/50 pr-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-12 bg-linear-to-b from-blue-500 to-blue-400 rounded-full" />
                  <h4 className="text-sm font-semibold text-blue-400 uppercase tracking-wider">
                    Core Capabilities
                  </h4>
                </div>
                <ul className="space-y-4">
                  {servicesContent[activeTab].items.map(
                    (item: string, idx: number) => (
                      <li
                        key={idx}
                        onClick={() => {
                          const tab = Object.keys(servicesContent).find((key) =>
                            servicesContent[key].items.includes(item),
                          );
                          if (tab) setActiveTab(tab);
                        }}
                        className="font-medium text-slate-300 hover:text-white cursor-pointer transition-all duration-300 ease-out hover:translate-x-2 group flex items-center gap-3"
                      >
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full transition-all duration-300 group-hover:w-2 group-hover:h-2 group-hover:bg-blue-400" />
                        {item}
                      </li>
                    ),
                  )}
                </ul>
              </div>

              <div className="md:w-2/3">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-linear-to-br from-blue-600/20 to-blue-400/10 rounded-lg flex items-center justify-center border border-blue-500/20">
                    <span className="text-2xl">
                      {activeTab === "Cybersecurity" && "🛡️"}
                      {activeTab === "Cloud" && "☁️"}
                      {activeTab === "Collaboration" && "🤝"}
                      {activeTab === "Energy" && "⚡"}
                      {activeTab === "AI & Automation" && "🤖"}
                      {activeTab === "SPINNLAB" && "🧪"}
                    </span>
                  </div>
                  <h3 className="text-3xl font-bold bg-linear-to-r from-white to-blue-200 bg-clip-text text-transparent">
                    {servicesContent[activeTab].title}
                  </h3>
                </div>

                <p className="text-slate-400 mb-6 leading-relaxed text-lg">
                  {servicesContent[activeTab].description}
                </p>

                <button className="group bg-linear-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 px-8 py-3.5 rounded-lg font-bold transition-all duration-300 ease-out shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:scale-105 cursor-pointer inline-flex items-center gap-2">
                  Learn More
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
