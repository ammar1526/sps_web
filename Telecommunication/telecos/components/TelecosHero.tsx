"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Shield,
  Truck,
  Package,
  Camera,
  Trees,
  Cpu,
  X,
} from "lucide-react";

type SolutionTabId =
  | "copper-theft"
  | "fleet-tracking"
  | "inventory-management"
  | "outdoor-surveillance"
  | "utility-vegetation"
  | "predictive-maintenance";

type SolutionTab = {
  id: SolutionTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  imageSrc: string;
  diagramAlt: string;
  overview: string;
  benefits: string[];
};

const solutionTabs: SolutionTab[] = [
  {
    id: "copper-theft",
    label: "Copper Theft Security Monitoring",
    icon: Shield,
    title: "Copper Theft Security Monitoring",
    imageSrc: "/coppertheft.jpg",
    diagramAlt: "Copper theft security monitoring solution diagram",
    overview:
      "Allows police departments, municipalities, power, and water plants a mobile solution that can be pole mounted and set up under an hour by non-technical personnel. Universal IoT Gateway (UIG) is preloaded and configured to monitor video feeds and send alerts to a monitoring center or security personnel. When an alert is received, you have the ability to 'talk down' the intruder, allowing you to prevent the crime, instead of just recording the incident. The alerts can be sent to mobile devices or monitoring consoles ONLY when an intrusion is detected, conserving the use of the cellular bandwidth. The applications are numerous and help lower the barrier of entry for many surveillance opportunities with police departments, municipalities, power, and water plants.",
    benefits: [
      "Video Analytics detects when a person or vehicle is present/litering and send real-time alerts",
      "VOIP speaker helps prevent the incident by warning intruders",
      "4G/5G cellular for connectivity allows portability of unit",
      "Live remote monitoring center services for after hours and weekends",
      "Turn-key solution runs parallel with any Network Camera and Video Management System (VMS)",
      "Solar powered system available",
    ],
  },
  {
    id: "fleet-tracking",
    label: "Fleet Tracking and Asset Monitoring",
    icon: Truck,
    title: "Fleet Tracking and Asset Monitoring",
    imageSrc: "/fleet-tracking.jpg",
    diagramAlt: "Fleet tracking and asset monitoring solution diagram",
    overview:
      "With increasing demands on shipping, it is more important for transport companies to monitor and decrease costs in transit. Propel GPS® SaaS fleet tracking solutions allow trucking companies to track cargo and truck location to ensure accurate delivery dates. In addition, fleet tracking can monitor temperature sensitive cargo by sending real-time reports to ensure product integrity. A damaged or spoiled product often results in major expenses for freight companies. Another benefit of fleet tracking can be fuel cost savings. Idling trucks, unauthorized stops, and route diversions are all monitored and detected remotely. Video camera options can be used to identify driver alertness to avoid accidents and, in turn, liability risk. Electronic logbooks and hours of service logs can easily be recorded remotely by adding a mountable tablet in truck cabs. In addition, fleet tracking can monitor fuel consumption and emissions.",
    benefits: [
      "Increases fleet efficiency",
      "Saves fuel from excessive idling",
      "Reduces shrinkage and spoilage",
      "Curbs unsafe driving habits",
      "Meets and maintains new compliance requirements",
      "Reduces unauthorized vehicle use",
      "Speeds emergency response with real-time tracking",
    ],
  },
  {
    id: "inventory-management",
    label: "Inventory Management and Asset Tracking",
    icon: Package,
    title: "Inventory Management and Asset Tracking",
    imageSrc: "/inventory-management.jpg",
    diagramAlt: "Inventory management and asset tracking solution diagram",
    overview:
      "Cost-effective monitoring of valuable inventory and assets is essential in any manufacturing or warehouse environment. Molex Asset Tracking Solutions provide RFID and BLE tagging, real-time asset tracking architecture and software, and professional services such as installation and ongoing assistance to help businesses fulfill this mission. Practical need. With Molex Asset Tracking Solutions, manufacturers can keep count of inventory that has been produced and shipped. The solution can also be used to keep track of in-house tools and equipment to help reduce the cost of replacing missing tools. Additionally, real-time tracking and ROI analysis assistance ensures data is available for view when needed.",
    benefits: [
      "Reduces inventory and carrying costs",
      "Ensures hardware, software, and professional services are tailored to each customer's unique needs",
      "Provides a wide array of technology options including passive or active RFID, low energy Bluetooth (BLE), and cellular",
      "Saves time through batch reading",
    ],
  },
  {
    id: "outdoor-surveillance",
    label: "Outdoor Surveillance for Illegal Dumping",
    icon: Camera,
    title: "Outdoor Surveillance for Illegal Dumping",
    imageSrc: "/outdoor-surveillance.jpg",
    diagramAlt: "Outdoor surveillance for illegal dumping solution diagram",
    overview:
      "Allows police departments, municipalities, power, and water plants a mobile solution that can be pole mounted and set up under an hour by non-technical personnel. Universal IoT Gateway (UIG) is preloaded and configured to monitor video feeds and send alerts to a monitoring center or security personnel. When an alert is received, you have the ability to 'talk down' the intruder, allowing you to prevent the crime, instead of just recording the incident. The alerts can be sent to mobile devices or monitoring consoles ONLY when an intrusion is detected, conserving the use of the cellular bandwidth. The applications are numerous and help lower the barrier of entry for many surveillance opportunities with police departments, municipalities, power, and water plants.",
    benefits: [
      "Video Analytics detects when a person or vehicle is present/litering and send real-time alerts",
      "VOIP speaker helps prevent the incident by warning intruders",
      "4G/5G cellular for connectivity allows portability of unit",
      "Live remote monitoring center services for after hours and weekends",
      "Turn-key solution runs parallel with any Network Camera and Video Management System (VMS)",
      "Solar powered system available",
    ],
  },
  {
    id: "utility-vegetation",
    label: "Utility Vegetation Management",
    icon: Trees,
    title: "Utility Vegetation Management",
    imageSrc: "/utility-vegetation.jpg",
    diagramAlt: "Utility vegetation management solution diagram",
    overview:
      "Trees and other vegetation growing over electrical lines cause power outages, especially during storms. Vegetation is frequently a utility's single largest operating expense. Compliance with NERC and state regulations requires utilities to create and execute plans to reduce threats to service from vegetation. IBM® Vegetation Management combines the Weather Company Vegetation Management - Predict and IBM Maximo APM Vegetation Management into one end-to-end solution that leverages AI and advanced analytics to regularly assess and document the state of vegetation across a utility's entire service territory. It identifies high-risk circuits or corridors, calculates scores and KPIs to prioritize projects to help make better planning, bidding and contracting decisions.",
    benefits: [
      "Effective budget allocation and improved forestry planning and monitoring",
      "Smarter contracting efforts and a more competitive bidding process",
      "Enriched cycle trims with AI and condition-based capabilities",
      "Improved auditing and regulatory reporting, through remote inspections",
    ],
  },
  {
    id: "predictive-maintenance",
    label: "Predictive Maintenance and Optimization",
    icon: Cpu,
    title: "Predictive Maintenance and Optimization",
    imageSrc: "/predictive-maintenance.jpg",
    diagramAlt: "Predictive maintenance and optimization solution diagram",
    overview:
      "Predictive Maintenance and Optimization provides data ingestion, analytics, visualization, and reporting capabilities to manufacturers and operators of connected assets to provide insight into the health of their assets. It enables reliability, manufacturing, production, and maintenance personnel in asset-intensive industries to create customized predictive models that provide advanced warning of impending degradation or failure of critical equipment with the goals of improving asset availability, utilization, and performance.",
    benefits: [
      "Prevent production delays and improve production line performance",
      "Reduce equipment downtime and increase process efficiency",
      "Expedite equipment repairs through predictive and cognitive analytics",
      "Improve the reliability and performance of your equipment and assets through better visibility, predictability, and operations",
    ],
  },
];

export default function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTabId, setActiveTabId] = useState<SolutionTabId>("copper-theft");

  const openModal = (tabId: SolutionTabId) => {
    setActiveTabId(tabId);
    setIsModalOpen(true);
  };
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isModalOpen]);

  const activeTab =
    solutionTabs.find((tab) => tab.id === activeTabId) ?? solutionTabs[0];

  return (
    <>
      <section className="relative w-full h-150 flex items-center bg-slate-900 overflow-hidden">
        <Image
          src="/telecosHerobg.png"
          alt="Telecos Hero"
          fill
          className="object-cover opacity-30 mt-20"
          priority
        />
        <div className="relative mt-20 z-10 container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <span className="inline-block py-1 px-3 bg-[#7494ec6e] border-3 border-blue-500 rounded-full text-sm font-semibold mb-4">
                Telecommunication
              </span>
              <h1 className="text-6xl font-bold bg-linear-to-r from-blue-500 to-blue-200 bg-clip-text text-transparent leading-tight mb-6 drop-shadow-xl">
                Telecos
              </h1>
              <p className="text-sm text-slate-100 drop-shadow-xl">
                Telecommunications is experiencing a seismic shift and
                communications service providers are evolving to adapt. As
                connectivity services become more commoditized—limiting room for
                differentiation—the opportunity for reinvention is massive
                thanks to technological innovation. Operators today aim to
                capitalize with bold, value-adding enterprise services. SPS
                helps telcos unlock new revenue potential through business and
                delivery transformation by optimizing network operations,
                enabling differentiated enterprise experiences at the edge and
                beyond, and fortifying cybersecurity. At SPS, we are committed
                to helping our customers solve some of networking&apos;s biggest
                challenges.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center">
              <div className="w-full max-w-md">
                <h2 className="text-lg font-bold text-white text-center">
                  Our Solutions{" "}
                  <span className="font-semibold text-blue-400">
                    (Click to learn more)
                  </span>
                </h2>

                <div className="mt-4 flex flex-col gap-3">
                  <button
                    onClick={() => openModal("copper-theft")}
                    className="group flex items-center justify-between rounded-2xl border-l-[6px] border-[#7494ec] bg-white py-3.5 pl-6 pr-3 text-left shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
                  >
                    <span className="font-semibold text-slate-800 text-sm">
                      Copper Theft Security Monitoring
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors group-hover:bg-[#7494ec] group-hover:text-white">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>

                  <button
                    onClick={() => openModal("fleet-tracking")}
                    className="group flex items-center justify-between rounded-2xl border-l-[6px] border-[#7494ec] bg-white py-3.5 pl-6 pr-3 text-left shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
                  >
                    <span className="font-semibold text-slate-800 text-sm">
                      Fleet Tracking and Asset Monitoring
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors group-hover:bg-[#7494ec] group-hover:text-white">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>

                  <button
                    onClick={() => {
                      setIsModalOpen(true);
                      setActiveTabId("copper-theft");
                    }}
                    className="group flex items-center justify-between rounded-2xl bg-[#7494ec] py-3.5 pl-6 pr-3 text-left shadow-lg shadow-black/30 transition-all hover:-translate-y-0.5 hover:bg-[#6884d3] cursor-pointer"
                  >
                    <span className="font-semibold text-white">View More</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white transition-colors group-hover:bg-white group-hover:text-[#7494ec]">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="solutions-modal-title"
        >
          <div
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
            onClick={closeModal}
          />

          <div className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/5 sm:flex-row sm:h-150 max-h-[90vh]">
            <aside className="shrink-0 border-b border-slate-100 bg-slate-50/80 sm:w-72 sm:border-b-0 sm:border-r overflow-y-auto">
              <div className="px-6 pt-6 pb-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#7494ec]">
                  Telecommunication
                </p>
                <h2
                  id="solutions-modal-title"
                  className="mt-1 text-xl font-bold text-slate-900"
                >
                  Our Solutions
                </h2>
              </div>

              <nav className="flex gap-2 overflow-x-auto px-4 pb-4 sm:flex-col sm:overflow-visible sm:px-3 sm:pb-6">
                {solutionTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`flex shrink-0 items-center gap-3 whitespace-nowrap rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors sm:w-full cursor-pointer ${
                        isActive
                          ? "bg-[#7494ec] text-white shadow-md shadow-[#7494ec]/25"
                          : "text-slate-600 hover:bg-slate-100"
                      }`}
                      aria-current={isActive}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${isActive ? "text-white" : "text-[#7494ec]"}`}
                      />
                      <span className="truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            <div className="relative flex-1 overflow-y-auto">
              <button
                onClick={closeModal}
                aria-label="Close solutions dialog"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-500 shadow-md ring-1 ring-slate-100 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="px-6 py-6 sm:px-8 sm:py-8">
                <h3 className="text-2xl font-bold text-slate-900">
                  {activeTab.title}
                </h3>

                <div className="mt-5 flex items-center justify-center rounded-2xl border border-slate-100 bg-slate-50 p-6">
                  <Image
                    src={activeTab.imageSrc}
                    alt={activeTab.diagramAlt}
                    width={640}
                    height={320}
                    className="h-auto w-full max-w-xl object-contain"
                  />
                </div>

                <div className="mt-6 grid gap-8 sm:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                      Solution Overview
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {activeTab.overview}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                      Solution Benefits
                    </h4>
                    <ul className="mt-2 space-y-2.5">
                      {activeTab.benefits.map((benefit, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                        >
                          <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7494ec]" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
