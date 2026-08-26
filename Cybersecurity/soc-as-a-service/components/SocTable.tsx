"use client";

import React, { useState } from "react";
import {
  X,
  User,
  Mail,
  CheckCircle2,
  Circle,
  Shield,
  ChevronDown,
} from "lucide-react";

const FeatureComparisonTable = () => {
  const [, setSelectedPlan] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleRequestQuote = (plan: string) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPlan(null);
  };

  const features = [
    {
      category: "Monitoring & Investigation",
      items: [
        "24/7 SOC Operations",
        "SIEM Management",
        "Correlation & Investigation",
        "Ticketing",
        "Use Case Management",
        "EDR & XDR Integration",
        "MITRE ATT&CK Framework",
        "Custom Rules & Playbooks",
        "Threat Hunting",
        "Monthly & Quarterly SOC Review",
      ],
    },
    {
      category: "Coverage",
      items: [
        "Network Coverage",
        "Endpoint Coverage",
        "Logging & Visibility",
        "Cloud & Application Coverage",
        "OT & IoT Coverage",
      ],
    },
    {
      category: "Detection",
      items: [
        "Real-time Detection",
        "Advanced Threat Detection",
        "Behavioral & UEBA Detection",
        "Automated Alert Triage",
      ],
    },
    {
      category: "Response",
      items: ["Incident Response", "Remediation Support", "Forensic Analysis"],
    },
    {
      category: "Incident Response",
      items: [
        "Incident Response Plan",
        "Tabletop Exercises",
        "Breach & Attack Simulation",
      ],
    },
    {
      category: "Threat Intelligence",
      items: [
        "Actionable Threat Intel Feeds",
        "Advanced EDR & XDR Integration",
        "MITRE ATT&CK",
        "Threat Hunting",
      ],
    },
    {
      category: "Reporting",
      items: [
        "Executive Reports (Monthly)",
        "Technical Reports (Weekly)",
        "Compliance Reporting",
      ],
    },
    {
      category: "Threat Hunting",
      items: [
        "Proactive Threat Hunting",
        "Advanced Threat Detection",
        "MITRE ATT&CK Integration",
        "Automated Hunting Queries",
        "Custom Threat Feeds",
      ],
    },
  ];

  const plans = [
    {
      name: "Essential",
      sub: "SILVER",
      desc: "EPS Monitoring Service only",
      statuses: {
        "24/7 SOC Operations": "full",
        "SIEM Management": "full",
        "Correlation & Investigation": "full",
        Ticketing: "full",
        "Use Case Management": "partial",
        "EDR & XDR Integration": "none",
        "MITRE ATT&CK Framework": "partial",
        "Custom Rules & Playbooks": "partial",
        "Threat Hunting": "none",
        "Monthly & Quarterly SOC Review": "partial",
        "Network Coverage": "full",
        "Endpoint Coverage": "full",
        "Logging & Visibility": "partial",
        "Cloud & Application Coverage": "partial",
        "OT & IoT Coverage": "none",
        "Real-time Detection": "full",
        "Advanced Threat Detection": "partial",
        "Behavioral & UEBA Detection": "none",
        "Automated Alert Triage": "partial",
        "Incident Response": "none",
        "Remediation Support": "partial",
        "Forensic Analysis": "none",
        "Incident Response Plan": "partial",
        "Tabletop Exercises": "none",
        "Breach & Attack Simulation": "none",
        "Actionable Threat Intel Feeds": "none",
        "Advanced EDR & XDR Integration": "partial",
        "MITRE ATT&CK": "partial",
        "Threat Hunting Actionable": "none",
        "Executive Reports (Monthly)": "full",
        "Technical Reports (Weekly)": "none",
        "Compliance Reporting": "none",
        "Proactive Threat Hunting": "none",
        "Advanced Threat Detection Hunting": "none",
        "MITRE ATT&CK Integration Hunting": "none",
        "Automated Hunting Queries": "none",
        "Custom Threat Feeds": "none",
      },
    },
    {
      name: "Advanced",
      sub: "GOLD",
      desc: "EPS + EDR Monitoring and Response Service",
      statuses: {
        "24/7 SOC Operations": "full",
        "SIEM Management": "full",
        "Correlation & Investigation": "full",
        Ticketing: "full",
        "Use Case Management": "full",
        "EDR & XDR Integration": "full",
        "MITRE ATT&CK Framework": "full",
        "Custom Rules & Playbooks": "full",
        "Threat Hunting": "partial",
        "Monthly & Quarterly SOC Review": "full",
        "Network Coverage": "full",
        "Endpoint Coverage": "full",
        "Logging & Visibility": "full",
        "Cloud & Application Coverage": "full",
        "OT & IoT Coverage": "partial",
        "Real-time Detection": "full",
        "Advanced Threat Detection": "full",
        "Behavioral & UEBA Detection": "full",
        "Automated Alert Triage": "full",
        "Incident Response": "partial",
        "Remediation Support": "full",
        "Forensic Analysis": "partial",
        "Incident Response Plan": "full",
        "Tabletop Exercises": "partial",
        "Breach & Attack Simulation": "partial",
        "Actionable Threat Intel Feeds": "partial",
        "Advanced EDR & XDR Integration": "full",
        "MITRE ATT&CK": "full",
        "Threat Hunting Actionable": "partial",
        "Executive Reports (Monthly)": "full",
        "Technical Reports (Weekly)": "full",
        "Compliance Reporting": "partial",
        "Proactive Threat Hunting": "partial",
        "Advanced Threat Detection Hunting": "partial",
        "MITRE ATT&CK Integration Hunting": "partial",
        "Automated Hunting Queries": "partial",
        "Custom Threat Feeds": "partial",
      },
    },
    {
      name: "Premium",
      sub: "PLATINUM",
      desc: "EPS + EDR Monitoring and Response Service with Threat Hunting, IR and Threat Intel Services",
      statuses: {
        "24/7 SOC Operations": "full",
        "SIEM Management": "full",
        "Correlation & Investigation": "full",
        Ticketing: "full",
        "Use Case Management": "full",
        "EDR & XDR Integration": "full",
        "MITRE ATT&CK Framework": "full",
        "Custom Rules & Playbooks": "full",
        "Threat Hunting": "full",
        "Monthly & Quarterly SOC Review": "full",
        "Network Coverage": "full",
        "Endpoint Coverage": "full",
        "Logging & Visibility": "full",
        "Cloud & Application Coverage": "full",
        "OT & IoT Coverage": "full",
        "Real-time Detection": "full",
        "Advanced Threat Detection": "full",
        "Behavioral & UEBA Detection": "full",
        "Automated Alert Triage": "full",
        "Incident Response": "full",
        "Remediation Support": "full",
        "Forensic Analysis": "full",
        "Incident Response Plan": "full",
        "Tabletop Exercises": "full",
        "Breach & Attack Simulation": "full",
        "Actionable Threat Intel Feeds": "full",
        "Advanced EDR & XDR Integration": "full",
        "MITRE ATT&CK": "full",
        "Threat Hunting Actionable": "full",
        "Executive Reports (Monthly)": "full",
        "Technical Reports (Weekly)": "full",
        "Compliance Reporting": "full",
        "Proactive Threat Hunting": "full",
        "Advanced Threat Detection Hunting": "full",
        "MITRE ATT&CK Integration Hunting": "full",
        "Automated Hunting Queries": "full",
        "Custom Threat Feeds": "full",
      },
    },
  ];

  type StatusType = "full" | "partial" | "none";

  const getStatusIcon = (status: StatusType) => {
    if (status === "full")
      return (
        <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-100" />
      );
    if (status === "partial")
      return <Circle className="w-5 h-5 text-amber-500 fill-amber-100" />;
    return (
      <div className="w-5 h-5 rounded-full bg-red-100 border border-red-300"></div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-250 border-collapse">
            <thead>
              <tr className="bg-blue-900 text-white">
                <th className="p-6 text-left font-semibold text-sm uppercase tracking-wider w-64 border-r border-blue-500/30">
                  Features
                </th>
                {plans.map((plan) => (
                  <th
                    key={plan.name}
                    className="p-6 text-center border-r border-blue-500/30 last:border-r-0 align-top"
                  >
                    <div className="mb-2">
                      <div className="text-xl font-bold">{plan.name}</div>
                      <div className="text-xs bg-blue-500/40 px-2 py-0.5 rounded-full inline-block mt-1">
                        {plan.sub}
                      </div>
                    </div>
                    <div className="text-[10px] text-blue-300 mt-1 max-w-45 mx-auto leading-tight">
                      {plan.desc}
                    </div>
                    <div className="mt-4 mb-2">
                      <button
                        onClick={() => handleRequestQuote(plan.name)}
                        className="bg-white/20 hover:bg-white/30 text-white border border-white/40 font-semibold py-1.5 px-4 rounded-full transition-all duration-200 text-xs tracking-wide"
                      >
                        Request Quote
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {features.map((category, index) => (
                <React.Fragment key={index}>
                  <tr className="bg-blue-50/50">
                    <td
                      colSpan={4}
                      className="px-6 py-3 font-bold text-blue-800 text-sm uppercase tracking-wider"
                    >
                      {category.category}
                    </td>
                  </tr>
                  {category.items.map((feature, fIndex) => (
                    <tr
                      key={fIndex}
                      className="hover:bg-blue-50/30 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm text-slate-700 font-medium border-r border-slate-100">
                        {feature}
                      </td>
                      {plans.map((plan) => {
                        const statusKey = feature as keyof typeof plan.statuses;
                        const status =
                          (plan.statuses[statusKey] as StatusType) || "none";
                        return (
                          <td
                            key={plan.name}
                            className="px-4 py-4 text-center border-r border-slate-100 last:border-r-0"
                          >
                            <div className="flex justify-center">
                              {getStatusIcon(status)}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </React.Fragment>
              ))}
              <tr className="bg-slate-50 border-t-2 border-slate-200">
                <td className="p-6"></td>
                {plans.map((plan) => (
                  <td key={plan.name} className="p-6 text-center">
                    <button
                      onClick={() => handleRequestQuote(plan.name)}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-8 rounded-full shadow-md hover:shadow-lg transition-all duration-200 text-sm tracking-wide"
                    >
                      Request Quote
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-blue-600 px-6 py-4 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3 text-white">
                <Shield className="w-6 h-6" />
                <h2 className="text-lg font-semibold">
                  Request a Quote - SOC as a Service
                </h2>
              </div>
              <button
                onClick={closeModal}
                className="text-white/80 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      placeholder="your.email@example.com"
                      className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Additional Requirements{" "}
                  <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="Please describe your security requirements, current infrastructure, and any specific needs..."
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm resize-none"
                ></textarea>
                <p className="text-[10px] text-slate-400 mt-1">
                  Provide as much detail as possible to get the best
                  recommendation.
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Monitoring Scope <span className="text-red-500">*</span>
                </label>
                <div className="flex flex-wrap gap-3">
                  {["24x7", "16x7", "8x5"].map((scope) => (
                    <label
                      key={scope}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="scope"
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm font-medium text-slate-700">
                        {scope}
                      </span>
                    </label>
                  ))}
                </div>
                <div className="flex gap-6 text-[10px] text-slate-400 ml-1">
                  <span>24x7/365 - 24/7 coverage</span>
                  <span>16x7 - 16/7 coverage</span>
                  <span>8x5 - Business hours</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Service Plan <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    {
                      id: "standard",
                      label: "Standard (SILVER)",
                      desc: "Base SOC Monitoring",
                    },
                    {
                      id: "advance",
                      label: "Advance (GOLD)",
                      desc: "Monitoring + EDR",
                    },
                    {
                      id: "premium",
                      label: "Premium (PLATINUM)",
                      desc: "Full Suite Coverage",
                    },
                  ].map((plan) => (
                    <label
                      key={plan.id}
                      className={`relative flex items-start gap-3 p-3 border-2 rounded-lg cursor-pointer transition-all ${
                        plan.id === "standard"
                          ? "border-blue-500 bg-blue-50/50 ring-1 ring-blue-500"
                          : "border-slate-200 hover:border-blue-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="plan"
                        className="mt-1 w-4 h-4 text-blue-600 focus:ring-blue-500"
                        defaultChecked={plan.id === "standard"}
                      />
                      <div>
                        <div className="text-sm font-semibold text-slate-800">
                          {plan.label}
                        </div>
                        <div className="text-[10px] text-slate-500">
                          {plan.desc}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Events Per Second (EPS){" "}
                  <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select className="w-full appearance-none px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm bg-white">
                    <option>Select your EPS requirements</option>
                    <option>Up to 5,000 EPS</option>
                    <option>5,000 - 20,000 EPS</option>
                    <option>20,000+ EPS</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
                <p className="text-[10px] text-slate-400 mt-1">
                  Select based on your current data ingestion rate.
                </p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="terms"
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500 rounded border-slate-300"
                />
                <label htmlFor="terms" className="text-sm text-slate-600">
                  I agree to the{" "}
                  <a
                    href="#"
                    className="text-blue-600 hover:underline font-medium"
                  >
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    href="#"
                    className="text-blue-600 hover:underline font-medium"
                  >
                    Privacy Policy
                  </a>
                  .
                </label>
              </div>
            </div>

            <div className="bg-slate-50 px-6 py-4 flex justify-end gap-3 border-t border-slate-200 shrink-0">
              <button
                onClick={closeModal}
                className="px-6 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-200 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button className="px-8 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-md transition-all duration-200">
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeatureComparisonTable;
