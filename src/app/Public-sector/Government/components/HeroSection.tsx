"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Car,
  ShieldCheck,
  Video,
  X,
} from "lucide-react";

type SolutionTabId =
  | "access-control"
  | "body-worn-camera"
  | "intelligent-parking";

type SolutionTab = {
  id: SolutionTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  diagramAlt: string;
  overview: string;
  benefits: string[];
};

const solutionTabs: SolutionTab[] = [
  {
    id: "access-control",
    label: "Access Control",
    icon: ShieldCheck,
    title: "Access Control",
    diagramAlt:
      "Access control solution diagram showing readers, intercoms, cameras and door controllers",
    overview:
      "Keys are a symbol of safety and security, but they can easily end up in the wrong hands or be copied. This solution creates a safe, secure environment that lets authorized people in and keeps uninvited people out. Two-way audio at the entry point lets your team verify visitors before granting access, and every authorized entry method routes through a single, centralized platform for managing and monitoring your site.",
    benefits: [
      "Efficient, scalable way to manage access across every entry point",
      "Nonproprietary — connects easily to your existing IP network",
      "Simple installation with PoE-powered devices",
      "Remotely monitor and manage access to your site from anywhere",
    ],
  },
  {
    id: "body-worn-camera",
    label: "Body Worn Camera Solution",
    icon: Video,
    title: "Body Worn Camera Solution",
    diagramAlt:
      "Body worn camera solution diagram showing camera, docking station and evidence management system",
    overview:
      "Built on an open system architecture, this body worn camera solution is designed for law enforcement and private security teams who need flexibility. It integrates with third-party video management and evidence systems as easily as it works with its own, and pairs with a mobile app for on-the-go review and tagging in the field.",
    benefits: [
      "12–17 hours of battery life with fast, easy remote charging",
      "Built-in GPS/GNSS receiver for location tracking",
      "1080p video at 30fps with dynamic range for low-light footage",
      "Video is encrypted at rest and in transit",
      "Cost-effective components that scale easily as your team grows",
    ],
  },
  {
    id: "intelligent-parking",
    label: "Intelligent Parking",
    icon: Car,
    title: "Intelligent Parking",
    diagramAlt:
      "Intelligent parking solution diagram showing sensors, cameras and a central monitoring dashboard",
    overview:
      "Replace guesswork with real-time visibility. Sensor-driven occupancy detection and license plate recognition give your facility a live picture of every space, so staff and visitors spend less time circling and more time where they need to be. Everything reports back to a single dashboard your team already knows how to use.",
    benefits: [
      "Real-time space availability across every lot and level",
      "Automated license plate recognition for permitted access",
      "Reduced congestion and improved traffic flow on site",
      "Detailed usage analytics to help plan for future capacity",
    ],
  },
];

export default function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTabId, setActiveTabId] =
    useState<SolutionTabId>("access-control");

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
          src="/governmenthero.png"
          alt="Government Hero"
          fill
          className="object-cover opacity-50"
          priority
        />
        <div className="relative mt-20 z-10 container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <span className="inline-block py-1 px-3 bg-[#7494ec6e] border-3 border-blue-500 rounded-full text-sm font-semibold mb-4">
                PUBLIC SECTOR
              </span>
              <h1 className="text-6xl font-bold leading-tight mb-6">
                Government Solutions for a{" "}
                <span className="text-blue-400">Resilient Future</span>
              </h1>
              <p className="text-xl text-slate-200">
                Empowering public sector agencies with secure, automated, and
                citizen-centric technology solutions that drive institutional
                trust.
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
                    onClick={() => openModal("access-control")}
                    className="group flex items-center justify-between rounded-2xl border-l-[6px] border-[#7494ec] bg-white py-3.5 pl-6 pr-3 text-left shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
                  >
                    <span className="font-semibold text-slate-800">
                      Access Control
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors group-hover:bg-[#7494ec] group-hover:text-white">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>

                  <button
                    onClick={() => openModal("body-worn-camera")}
                    className="group flex items-center justify-between rounded-2xl border-l-[6px] border-[#7494ec] bg-white py-3.5 pl-6 pr-3 text-left shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
                  >
                    <span className="font-semibold text-slate-800">
                      Body Worn Camera Solution
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors group-hover:bg-[#7494ec] group-hover:text-white">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>

                  <button
                    onClick={() => openModal("access-control")}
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
            <aside className="shrink-0 border-b border-slate-100 bg-slate-50/80 sm:w-72 sm:border-b-0 sm:border-r">
              <div className="px-6 pt-6 pb-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#7494ec]">
                  Government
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
                      {tab.label}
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
                    src="/Modalimage1.jpg"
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
