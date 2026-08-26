"use client";

import React, { useState, type FormEvent } from "react";
import HeroSection from "./HeroSection";
import SolutionsGrid from "./SolutionsGrid";
import ServicesSection from "./ServicesSection";
import ConsultationForm from "./ConsultationForm";

type FormState = {
  name: string;
  agency: string;
  interest: string;
  message: string;
};

type ServiceContent = {
  title: string;
  description: string;
  items: string[];
};

type ServicesContent = Record<string, ServiceContent>;

const servicesContent: ServicesContent = {
  Cybersecurity: {
    title: "Cybersecurity Excellence",
    description:
      "Our Security Management as a Service (SMaaS) is a customized program that optimally integrates decades of our cybersecurity expertise and strategic processes into your team. We regularly meet with stakeholders to identify risks to people, processes, and technology, averaging our Security Management Automation Platform (SMAP) to help generate Plan of Actions and Milestones (POA&M) as an ongoing basis.",
    items: [
      "Network Visibility Operations",
      "SIEM-as-a-Service",
      "GRC Framework",
    ],
  },
  Cloud: {
    title: "Cloud Infrastructure",
    description:
      "Modernize your agency's operations with scalable, secure cloud solutions. We provide end-to-end cloud migration, architecture design, and management, ensuring your infrastructure is built for high availability, compliance, and performance within secure government environments.",
    items: [
      "Hybrid Cloud Strategy",
      "Cloud Security Posture",
      "Automated Scaling",
    ],
  },
  "AI & Automation": {
    title: "AI & Automation",
    description:
      "Leverage the power of artificial intelligence to streamline repetitive tasks and enhance decision-making. Our automation frameworks reduce operational overhead, minimize manual error, and provide actionable insights from your massive datasets.",
    items: [
      "Predictive Analytics",
      "Process Automation (RPA)",
      "Machine Learning Models",
    ],
  },
  Collaboration: {
    title: "Secure Collaboration",
    description:
      "Break down departmental silos with secure, unified communication tools designed for the public sector. Facilitate seamless teamwork across remote and office environments while maintaining the highest levels of data security and compliance.",
    items: [
      "Unified Communications",
      "Document Management",
      "Virtual Meeting Security",
    ],
  },
};

export default function GovernmentHero() {
  const [activeTab, setActiveTab] = useState("Cybersecurity");
  const [formState, setFormState] = useState<FormState>({
    name: "",
    agency: "",
    interest: "Cybersecurity",
    message: "",
  });

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form Submitted:", formState);
    alert("Message sent successfully!");
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <HeroSection />
      <SolutionsGrid />
      <ServicesSection
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        servicesContent={servicesContent}
      />
      <ConsultationForm
        formState={formState}
        setFormState={setFormState}
        handleFormSubmit={handleFormSubmit}
      />
    </div>
  );
}
