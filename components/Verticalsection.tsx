"use client";

import { useState } from "react";
import Image from "next/image";

type VerticalKey = "government" | "healthcare" | "financial" | "education";

interface ServiceCategory {
  title: string;
  items: string[];
  coverImage: string;
}

interface VerticalData {
  label: string;
  description: string;
  categories: ServiceCategory[];
}

const verticalsData: Record<VerticalKey, VerticalData> = {
  government: {
    label: "Government",
    description:
      "Secure, compliant, and mission-critical technology solutions for federal, state, and local government agencies.",
    categories: [
      {
        title: "Compliance & Governance",
        coverImage: "/verticalgov1.avif",
        items: [
          "FedRAMP Authorization Support",
          "FISMA Compliance Management",
          "NIST Framework Implementation",
          "Authority to Operate (ATO) Assistance",
        ],
      },
      {
        title: "Cybersecurity",
        coverImage: "/verticalgov2.avif",
        items: [
          "Threat Detection & Response",
          "Zero Trust Architecture",
          "Security Operations Center (SOC)",
          "Vulnerability Management",
        ],
      },
      {
        title: "Cloud & Infrastructure",
        coverImage: "/verticalgov3.avif",
        items: [
          "Cloud Migration & Modernization",
          "Secure Infrastructure Design",
          "Hybrid Cloud Environments",
          "Disaster Recovery Planning",
        ],
      },
      {
        title: "Digital Services",
        coverImage: "/verticalgov4.avif",
        items: [
          "Citizen-Facing Portal Development",
          "Legacy System Modernization",
          "Process Automation & AI",
          "Data Analytics & Reporting",
        ],
      },
    ],
  },
  healthcare: {
    label: "Healthcare",
    description:
      "Technology solutions that improve patient outcomes, streamline operations, and ensure HIPAA compliance across healthcare organizations.",
    categories: [
      {
        title: "Patient Data Management",
        coverImage: "/verticalhealth1.avif",
        items: [
          "EHR/EMR System Integration",
          "HL7 & FHIR Interoperability",
          "Patient Portal Development",
          "Clinical Data Analytics",
        ],
      },
      {
        title: "Compliance & Security",
        coverImage: "/verticalhealth1.avif",
        items: [
          "HIPAA Compliance Assessments",
          "PHI Data Protection",
          "Audit Logging & Monitoring",
          "Identity & Access Management",
        ],
      },
      {
        title: "AI & Automation",
        coverImage: "/verticalhealth2.avif",
        items: [
          "Clinical Decision Support",
          "Predictive Analytics",
          "Workflow Automation",
          "Medical Imaging AI",
        ],
      },
      {
        title: "Infrastructure",
        coverImage: "/verticalhealth3.avif",
        items: [
          "Secure Cloud Hosting",
          "Business Continuity Planning",
          "Network Visibility & Monitoring",
          "Remote Care Technology",
        ],
      },
    ],
  },
  financial: {
    label: "Financial",
    description:
      "Enterprise-grade security and technology solutions tailored for banks, insurance firms, and financial services organizations.",
    categories: [
      {
        title: "Risk & Compliance",
        coverImage: "/verticalfinanceimage1.avif",
        items: [
          "SOC 2 Type II Readiness",
          "PCI-DSS Compliance",
          "Regulatory Reporting Automation",
          "Internal Audit Support",
        ],
      },
      {
        title: "Security Operations",
        coverImage: "/verticalfinanceimage2.avif",
        items: [
          "Fraud Detection & Prevention",
          "Privileged Access Management",
          "Security Incident Response",
          "Penetration Testing",
        ],
      },
      {
        title: "Data & Analytics",
        coverImage: "/verticalfinanceimage3.avif",
        items: [
          "Real-Time Financial Dashboards",
          "Risk Modeling & Forecasting",
          "Data Warehouse Modernization",
          "Business Intelligence Platforms",
        ],
      },
      {
        title: "Cloud & Automation",
        coverImage: "/verticalfinanceimage1.avif",
        items: [
          "Core Banking Migration",
          "Process Automation (RPA)",
          "API Banking Integrations",
          "Scalable Cloud Architecture",
        ],
      },
    ],
  },
  education: {
    label: "Education",
    description:
      "Innovative digital infrastructure and learning technology solutions for K-12, higher education, and EdTech organizations.",
    categories: [
      {
        title: "Campus Infrastructure",
        coverImage: "/verticaledu1.avif",
        items: [
          "Network Design & Implementation",
          "Wi-Fi Optimization",
          "Unified Communications",
          "IT Help Desk Services",
        ],
      },
      {
        title: "Data & Compliance",
        coverImage: "/verticaledu2.avif",
        items: [
          "FERPA Compliance Management",
          "Student Data Protection",
          "Reporting & Analytics",
          "Identity Management (SSO)",
        ],
      },
      {
        title: "Learning Technology",
        coverImage: "/verticaledu3.avif",
        items: [
          "LMS Integration & Support",
          "Virtual Classroom Platforms",
          "AI-Powered Tutoring Systems",
          "Digital Content Management",
        ],
      },
      {
        title: "Security",
        coverImage: "/verticaledu4.avif",
        items: [
          "Endpoint Protection",
          "Phishing Awareness Training",
          "Incident Response Planning",
          "Cloud Security Posture",
        ],
      },
    ],
  },
};

const tabOrder: VerticalKey[] = [
  "government",
  "healthcare",
  "financial",
  "education",
];

const tabAccent: Record<VerticalKey, string> = {
  government: "#2563eb",
  healthcare: "#2563eb",
  financial: "#2563eb",
  education: "#2563eb",
};

const tabAccentLight: Record<VerticalKey, string> = {
  government: "#dbeafe",
  healthcare: "#dbeafe",
  financial: "#dbeafe",
  education: "#dbeafe",
};

const tabGradient: Record<VerticalKey, string> = {
  government: "from-blue-600 to-blue-800",
  healthcare: "from-blue-600 to-blue-800",
  financial: "from-blue-600 to-blue-800",
  education: "from-blue-600 to-blue-800",
};

const tabRing: Record<VerticalKey, string> = {
  government: "focus:ring-blue-500",
  healthcare: "focus:ring-blue-500",
  financial: "focus:ring-blue-500",
  education: "focus:ring-blue-500",
};

export default function VerticalsSection() {
  const [activeTab, setActiveTab] = useState<VerticalKey>("government");
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const active = verticalsData[activeTab];
  const accent = tabAccent[activeTab];
  const accentLight = tabAccentLight[activeTab];

  return (
    <section className="bg-linear-to-b from-slate-50 to-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-4 transition-colors duration-500"
            style={{
              color: accent,
              backgroundColor: accentLight,
            }}
          >
            Industry Verticals
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight leading-tight">
            SPS Verticals
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Industry-specific solutions tailored to meet unique business
            requirements.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabOrder.map((key) => {
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`
                  relative px-7 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ease-out
                  border-2 ${tabRing[key]} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white
                  ${
                    isActive
                      ? `bg-linear-to-r ${tabGradient[key]} text-white border-transparent shadow-lg shadow-black/20 scale-105`
                      : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900 hover:shadow-md hover:-translate-y-0.5"
                  }
                `}
              >
                {verticalsData[key].label}
                {isActive && (
                  <span className="absolute inset-0 rounded-full bg-white/10 animate-pulse" />
                )}
              </button>
            );
          })}
        </div>

        <p className="text-center text-slate-500 max-w-3xl mx-auto mb-14 text-base leading-relaxed transition-opacity duration-500 animate-fadeIn">
          {active.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-7">
          {active.categories.map((category, index) => (
            <div
              key={category.title}
              className="group relative bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-[0_2px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.14)] hover:-translate-y-2 transition-all duration-500 ease-out flex flex-col"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={category.coverImage}
                  alt={category.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  priority={index === 0 && activeTab === "government"}
                />
                <div
                  className={`absolute inset-0 bg-linear-to-t ${tabGradient[activeTab]} transition-opacity duration-500 ${
                    hoveredCard === index ? "opacity-0" : "opacity-50"
                  }`}
                />
                <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)]  bg-size-[16px_16px]" />
                <div className="absolute inset-0 flex items-end p-5">
                  <h4 className="text-white font-bold text-base leading-snug drop-shadow-lg tracking-tight">
                    {category.title}
                  </h4>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <ul className="space-y-3 flex-1">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed group/item hover:text-slate-900 transition-colors duration-200"
                    >
                      <span
                        className="mt-1.5 h-2 w-2 rounded-full shrink-0 transition-transform duration-200 group-hover/item:scale-125"
                        style={{ backgroundColor: accent }}
                      />
                      <span className="flex-1">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <button
                    className="w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest
                      transition-all duration-300 ease-out
                      border border-slate-200 text-slate-500
                      hover:border-transparent hover:text-white hover:shadow-lg group-hover:scale-[1.02]"
                    style={{ backgroundColor: "transparent" }}
                    onMouseEnter={(e) => {
                      (
                        e.currentTarget as HTMLButtonElement
                      ).style.backgroundColor = accent;
                      (e.currentTarget as HTMLButtonElement).style.borderColor =
                        accent;
                    }}
                    onMouseLeave={(e) => {
                      (
                        e.currentTarget as HTMLButtonElement
                      ).style.backgroundColor = "transparent";
                      (e.currentTarget as HTMLButtonElement).style.borderColor =
                        "#e2e8f0";
                    }}
                  >
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out both;
        }
      `}</style>
    </section>
  );
}
