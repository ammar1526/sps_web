"use client";

import React, { useState, useCallback, useMemo } from "react";

type TabKey = "cybersecurity" | "cloud" | "ai" | "collaboration";

interface ServiceItem {
  title: string;
  items: string[];
  href: string;
}

interface TabData {
  key: TabKey;
  label: string;
  description: string;
  tagline: string;
  services: ServiceItem[];
}

const tabs: TabData[] = [
  {
    key: "cybersecurity",
    label: "Cybersecurity",
    description:
      "SPS Cybersecurity team has the following practices: Digital Trust, Threat Management, and Keysight Professional Services. Our certified experts help you build a resilient security posture.",
    tagline: "Protecting your digital assets end-to-end",
    services: [
      {
        title: "Network Security",
        items: [
          "Network Visibility Operations Services",
          "Network Visibility Design & Implementation",
          "Keysight IxNetwork Training",
        ],
        href: "/Cybersecurity/Network",
      },
      {
        title: "SMaaS",
        items: [
          "Sec Policy Mgmt as a Service",
          "Security Management Jump Start (SMJS)",
          "Security Management as a Service",
        ],
        href: "/Cybersecurity/SMaaS",
      },
      {
        title: "GRC",
        items: ["ISO 27001 Gap Assessment", "SOC 2 Compliance Consultancy"],
        href: "/Cybersecurity/GRC",
      },
      {
        title: "Identity & Access",
        items: ["Privileged Access Management", "Identity & Access Management"],
        href: "#",
      },
      {
        title: "Threat Management",
        items: [
          "Vulnerability Assessment & Penetration Testing",
          "SOC as a Service",
        ],
        href: "#",
      },
      {
        title: "Data Security",
        items: [
          "Architecture Review",
          "Design & Deployment",
          "Remote Monitoring & Support",
        ],
        href: "#",
      },
    ],
  },
  {
    key: "cloud",
    label: "Cloud",
    description:
      "From building a holistic strategy through implementing and managing robust cloud technologies, SPS specialists are dedicated to making sure you get the most out of the cloud.",
    tagline: "Architect, develop, deploy and manage your cloud workload",
    services: [
      {
        title: "DevOps",
        items: ["Cloud Application Development", "IT Ops and Support"],
        href: "/Cloud/Devops",
      },
      {
        title: "Migration Services",
        items: [
          "Migrate VMware Workload to Cloud",
          "Migrate MS Exchange to Office 365",
          "Migrate IBM Power to Cloud",
        ],
        href: "/Cloud/migration",
      },
      {
        title: "Cloud Architecture",
        items: [
          "Serverless & Microservices Design",
          "High Availability Architecture Design",
          "Infrastructure as Code (IaC) Setup",
        ],
        href: "#",
      },
      {
        title: "FinOps & Optimization",
        items: [
          "Cloud Cost & Resource Assessment",
          "Automated Resource Right-Sizing",
          "Cloud Infrastructure Performance Tuning",
        ],
        href: "#",
      },
    ],
  },
  {
    key: "ai",
    label: "AI & Automation",
    description:
      "We develop AI-based solutions for corporates & startups. From strategy to execution, we guide our clients through their next digital transformation leveraging technologies like Data Analytics, NLP, Computer Vision, ML, Deep Learning & IoT.",
    tagline: "Innovation enthusiasts: Think, design, implement better ways",
    services: [
      {
        title: "Data Science",
        items: ["Generative AI", "Internet of Things", "Data Analytics"],
        href: "#",
      },
      {
        title: "Automation",
        items: [
          "Business Process Modeling Using ARIS",
          "Business Process Automation Using webMethods",
          "Low-Code App Development Using Appian",
        ],
        href: "#",
      },
      {
        title: "Natural Language Processing",
        items: [
          "Custom LLM Fine-Tuning & Prompting",
          "Intelligent Chatbots & Conversational AI",
          "Semantic Search & Document Extraction",
        ],
        href: "#",
      },
      {
        title: "Computer Vision",
        items: [
          "Object Detection & Real-Time Tracking",
          "Automated OCR & Document Processing",
          "Visual Quality Inspection Systems",
        ],
        href: "#",
      },
    ],
  },
  {
    key: "collaboration",
    label: "Collaboration",
    description:
      "We strive to make our services essential to the success of our customers' virtual workshops and learning and development programs. Over 18 years of delivering top-notch event and learning services.",
    tagline: "Stress less with SPS — superior event & learning services",
    services: [
      {
        title: "Learning",
        items: [
          "Virtual Workshops",
          "Learning & Development Programs",
          "E-Learning Solutions",
        ],
        href: "#",
      },
      {
        title: "Events",
        items: [
          "Events Services",
          "Virtual Platform Training",
          "Recording & Editing",
        ],
        href: "#",
      },
      {
        title: "Digital Workplace",
        items: [
          "Microsoft 365 Implementation",
          "Teams & SharePoint Governance",
          "Hybrid Work Strategy Consulting",
        ],
        href: "#",
      },
      {
        title: "Learning Management (LMS)",
        items: [
          "LMS Platform Setup & Customization",
          "Interactive SCORM Course Development",
          "User Adoption & Engagement Analytics",
        ],
        href: "#",
      },
    ],
  },
];

const IllustrationCybersecurityHero = () => (
  <svg
    viewBox="0 0 280 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <path
      d="M140 18L92 36V76C92 103 113 127 140 134C167 127 188 103 188 76V36L140 18Z"
      className="fill-blue-50 stroke-blue-900 group-hover:fill-blue-800 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="2"
    />
    <rect
      x="127"
      y="72"
      width="26"
      height="20"
      rx="3"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <path
      d="M133 72V66C133 62.7 136 60 140 60C144 60 147 62.7 147 66V72"
      className="stroke-blue-900 group-hover:stroke-white transition-colors duration-300"
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
    />
    <circle
      cx="140"
      cy="80"
      r="3"
      className="fill-white group-hover:fill-blue-900 transition-colors duration-300"
    />
    <rect
      x="139"
      y="81"
      width="2"
      height="5"
      className="fill-white group-hover:fill-blue-900 transition-colors duration-300"
    />
    <circle
      cx="60"
      cy="60"
      r="8"
      className="fill-blue-100 stroke-blue-400 group-hover:fill-blue-700 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <circle
      cx="220"
      cy="55"
      r="8"
      className="fill-blue-100 stroke-blue-400 group-hover:fill-blue-700 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <circle
      cx="50"
      cy="100"
      r="6"
      className="fill-blue-100 stroke-blue-400 group-hover:fill-blue-700 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <circle
      cx="230"
      cy="95"
      r="6"
      className="fill-blue-100 stroke-blue-400 group-hover:fill-blue-700 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <line
      x1="68"
      y1="62"
      x2="92"
      y2="55"
      className="stroke-blue-300 group-hover:stroke-blue-500 transition-colors duration-300"
      strokeWidth="1"
      strokeDasharray="4 3"
    />
    <line
      x1="212"
      y1="57"
      x2="188"
      y2="50"
      className="stroke-blue-300 group-hover:stroke-blue-500 transition-colors duration-300"
      strokeWidth="1"
      strokeDasharray="4 3"
    />
    <line
      x1="56"
      y1="94"
      x2="92"
      y2="78"
      className="stroke-blue-300 group-hover:stroke-blue-500 transition-colors duration-300"
      strokeWidth="1"
      strokeDasharray="4 3"
    />
    <line
      x1="224"
      y1="90"
      x2="188"
      y2="78"
      className="stroke-blue-300 group-hover:stroke-blue-500 transition-colors duration-300"
      strokeWidth="1"
      strokeDasharray="4 3"
    />
    <circle
      cx="140"
      cy="76"
      r="54"
      className="stroke-blue-200 group-hover:stroke-blue-600 transition-colors duration-300"
      strokeWidth="1"
      strokeDasharray="6 4"
      fill="none"
    />
  </svg>
);

const IllustrationCloudHero = () => (
  <svg
    viewBox="0 0 280 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <path
      d="M90 98C72 98 58 84 58 67C58 51 70 38 86 37C90 25 101 16 115 16C130 16 143 26 146 40C148 39 151 39 153 39C168 39 180 51 180 66C180 81 168 93 153 93H90V98Z"
      className="fill-blue-100 stroke-blue-300 group-hover:fill-blue-700 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <path
      d="M90 95C72 95 58 81 58 64C58 48 70 35 86 34C90 22 101 13 115 13C130 13 143 23 146 37C148 36 151 36 153 36C168 36 180 48 180 63C180 78 168 90 153 90H90V95Z"
      className="fill-blue-50 stroke-blue-900 group-hover:fill-blue-800 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <line
      x1="122"
      y1="80"
      x2="122"
      y2="48"
      className="stroke-blue-900 group-hover:stroke-white transition-colors duration-300"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M113 58L122 47L131 58"
      className="stroke-blue-900 group-hover:stroke-white transition-colors duration-300"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <rect
      x="62"
      y="110"
      width="50"
      height="12"
      rx="3"
      className="fill-blue-100 stroke-blue-300 group-hover:fill-blue-700 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <rect
      x="62"
      y="124"
      width="50"
      height="12"
      rx="3"
      className="fill-blue-100 stroke-blue-300 group-hover:fill-blue-700 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <circle
      cx="104"
      cy="116"
      r="2.5"
      className="fill-blue-500 group-hover:fill-blue-300 transition-colors duration-300"
    />
    <circle
      cx="104"
      cy="130"
      r="2.5"
      className="fill-blue-500 group-hover:fill-blue-300 transition-colors duration-300"
    />
    <line
      x1="112"
      y1="100"
      x2="112"
      y2="110"
      className="stroke-blue-300 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
      strokeDasharray="3 2"
    />
    <rect
      x="170"
      y="108"
      width="50"
      height="12"
      rx="3"
      className="fill-blue-100 stroke-blue-300 group-hover:fill-blue-700 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <rect
      x="170"
      y="124"
      width="50"
      height="12"
      rx="3"
      className="fill-blue-100 stroke-blue-300 group-hover:fill-blue-700 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <circle
      cx="212"
      cy="116"
      r="2.5"
      className="fill-blue-500 group-hover:fill-blue-300 transition-colors duration-300"
    />
    <circle
      cx="212"
      cy="130"
      r="2.5"
      className="fill-blue-500 group-hover:fill-blue-300 transition-colors duration-300"
    />
    <line
      x1="158"
      y1="90"
      x2="170"
      y2="108"
      className="stroke-blue-300 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
      strokeDasharray="3 2"
    />
  </svg>
);

const IllustrationAIHero = () => (
  <svg
    viewBox="0 0 280 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <ellipse
      cx="140"
      cy="68"
      rx="30"
      ry="28"
      className="fill-blue-50 stroke-blue-900 group-hover:fill-blue-800 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <path
      d="M128 58C130 54 136 52 140 55"
      className="stroke-blue-400 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M140 55C144 52 150 54 152 58"
      className="stroke-blue-400 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M126 68C129 65 134 67 136 71"
      className="stroke-blue-400 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M144 71C146 67 151 65 154 68"
      className="stroke-blue-400 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M130 79C133 76 138 77 140 81"
      className="stroke-blue-400 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M140 81C142 77 147 76 150 79"
      className="stroke-blue-400 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    {[0, 40, 80, 120, 200, 240, 300, 320].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      const x1 = 140 + 30 * Math.cos(rad);
      const y1 = 68 + 28 * Math.sin(rad);
      const x2 = 140 + 58 * Math.cos(rad);
      const y2 = 68 + 52 * Math.sin(rad);
      return (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          className="stroke-blue-300 group-hover:stroke-blue-500 transition-colors duration-300"
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />
      );
    })}
    {[
      [72, 45],
      [95, 22],
      [140, 16],
      [185, 22],
      [208, 45],
      [220, 80],
      [205, 112],
      [140, 124],
      [75, 112],
      [60, 80],
    ].map(([cx, cy], i) => (
      <circle
        key={i}
        cx={cx}
        cy={cy}
        r="5"
        className="fill-blue-100 stroke-blue-500 group-hover:fill-blue-600 group-hover:stroke-blue-300 transition-colors duration-300"
        strokeWidth="1.5"
      />
    ))}
    <circle
      cx="140"
      cy="68"
      r="4"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
  </svg>
);

const IllustrationCollaborationHero = () => (
  <svg
    viewBox="0 0 280 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <circle
      cx="140"
      cy="70"
      r="18"
      className="fill-blue-50 stroke-blue-900 group-hover:fill-blue-800 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <circle
      cx="136"
      cy="63"
      r="4"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <path
      d="M128 76C128 72 132 69 136 69C140 69 144 72 144 76"
      className="stroke-blue-900 group-hover:stroke-white transition-colors duration-300"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    <circle
      cx="148"
      cy="64"
      r="3"
      className="fill-blue-500 group-hover:fill-blue-300 transition-colors duration-300"
    />
    <path
      d="M143 76C143 73 145 71 148 71C151 71 153 73 153 76"
      className="stroke-blue-500 group-hover:fill-blue-300 transition-colors duration-300"
      strokeWidth="1.2"
      strokeLinecap="round"
      fill="none"
    />
    {[
      [60, 40],
      [220, 40],
      [60, 100],
      [220, 100],
    ].map(([cx, cy], i) => (
      <g key={i}>
        <circle
          cx={cx}
          cy={cy}
          r="16"
          className="fill-blue-50 stroke-blue-300 group-hover:fill-blue-700 group-hover:stroke-blue-400 transition-colors duration-300"
          strokeWidth="1.5"
        />
        <circle
          cx={cx}
          cy={cy - 5}
          r="5"
          className="fill-blue-300 group-hover:fill-blue-200 transition-colors duration-300"
        />
        <path
          d={`M${cx - 7} ${cy + 9}C${cx - 7} ${cy + 4} ${cx - 3} ${cy + 2} ${cx} ${cy + 2}C${cx + 3} ${cy + 2} ${cx + 7} ${cy + 4} ${cx + 7} ${cy + 9}`}
          className="fill-blue-300 group-hover:fill-blue-200 transition-colors duration-300"
        />
      </g>
    ))}
    <line
      x1="76"
      y1="47"
      x2="124"
      y2="62"
      className="stroke-blue-200 group-hover:stroke-blue-500 transition-colors duration-300"
      strokeWidth="1.5"
      strokeDasharray="4 3"
    />
    <line
      x1="204"
      y1="47"
      x2="156"
      y2="62"
      className="stroke-blue-200 group-hover:stroke-blue-500 transition-colors duration-300"
      strokeWidth="1.5"
      strokeDasharray="4 3"
    />
    <line
      x1="76"
      y1="93"
      x2="124"
      y2="78"
      className="stroke-blue-200 group-hover:stroke-blue-500 transition-colors duration-300"
      strokeWidth="1.5"
      strokeDasharray="4 3"
    />
    <line
      x1="204"
      y1="93"
      x2="156"
      y2="78"
      className="stroke-blue-200 group-hover:stroke-blue-500 transition-colors duration-300"
      strokeWidth="1.5"
      strokeDasharray="4 3"
    />
    <rect
      x="95"
      y="108"
      width="38"
      height="18"
      rx="9"
      className="fill-blue-100 stroke-blue-300 group-hover:fill-blue-600 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.2"
    />
    <circle
      cx="103"
      cy="117"
      r="2"
      className="fill-blue-400 group-hover:fill-blue-200 transition-colors duration-300"
    />
    <circle
      cx="114"
      cy="117"
      r="2"
      className="fill-blue-400 group-hover:fill-blue-200 transition-colors duration-300"
    />
    <circle
      cx="125"
      cy="117"
      r="2"
      className="fill-blue-400 group-hover:fill-blue-200 transition-colors duration-300"
    />
    <rect
      x="147"
      y="108"
      width="38"
      height="18"
      rx="9"
      className="fill-blue-100 stroke-blue-300 group-hover:fill-blue-600 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.2"
    />
    <circle
      cx="155"
      cy="117"
      r="2"
      className="fill-blue-400 group-hover:fill-blue-200 transition-colors duration-300"
    />
    <circle
      cx="166"
      cy="117"
      r="2"
      className="fill-blue-400 group-hover:fill-blue-200 transition-colors duration-300"
    />
    <circle
      cx="177"
      cy="117"
      r="2"
      className="fill-blue-400 group-hover:fill-blue-200 transition-colors duration-300"
    />
  </svg>
);

const IllustrationNetworkSecurity = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    {[40, 100, 160].map((x) =>
      [30, 70].map((y) => (
        <g key={`${x}-${y}`}>
          <circle
            cx={x}
            cy={y}
            r="8"
            className="fill-blue-100 stroke-blue-400 group-hover:fill-blue-700 group-hover:stroke-blue-300 transition-colors duration-300"
            strokeWidth="1.5"
          />
          <circle
            cx={x}
            cy={y}
            r="3"
            className="fill-blue-600 group-hover:fill-blue-200 transition-colors duration-300"
          />
        </g>
      )),
    )}
    {[30, 70].map((y) => (
      <g key={y}>
        <line
          x1="48"
          y1={y}
          x2="92"
          y2={y}
          className="stroke-blue-200 group-hover:stroke-blue-500 transition-colors duration-300"
          strokeWidth="1.2"
        />
        <line
          x1="108"
          y1={y}
          x2="152"
          y2={y}
          className="stroke-blue-200 group-hover:stroke-blue-500 transition-colors duration-300"
          strokeWidth="1.2"
        />
      </g>
    ))}
    {[40, 100, 160].map((x) => (
      <line
        key={x}
        x1={x}
        y1="38"
        x2={x}
        y2="62"
        className="stroke-blue-200 group-hover:stroke-blue-500 transition-colors duration-300"
        strokeWidth="1.2"
      />
    ))}
    <path
      d="M100 44L88 49V58C88 66 93 73 100 76C107 73 112 66 112 58V49L100 44Z"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <path
      d="M96 59L99 62L105 54"
      className="stroke-white group-hover:stroke-blue-900 transition-colors duration-300"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

const IllustrationSMaaS = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <rect
      x="55"
      y="15"
      width="90"
      height="70"
      rx="5"
      className="fill-blue-50 stroke-blue-300 group-hover:fill-blue-800 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    {[30, 42, 54, 66].map((y) => (
      <rect
        key={y}
        x="68"
        y={y}
        width={y === 30 ? 54 : y === 54 ? 38 : 46}
        height="5"
        rx="2.5"
        className="fill-blue-200 group-hover:fill-blue-600 transition-colors duration-300"
      />
    ))}
    <circle
      cx="145"
      cy="25"
      r="14"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <path
      d="M138 25L143 30L152 20"
      className="stroke-white group-hover:stroke-blue-900 transition-colors duration-300"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <circle
      cx="63"
      cy="82"
      r="10"
      className="fill-blue-100 stroke-blue-300 group-hover:fill-blue-700 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <circle
      cx="63"
      cy="82"
      r="4"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
      const r = (a * Math.PI) / 180;
      return (
        <line
          key={a}
          x1={63 + 9 * Math.cos(r)}
          y1={82 + 9 * Math.sin(r)}
          x2={63 + 13 * Math.cos(r)}
          y2={82 + 13 * Math.sin(r)}
          className="stroke-blue-300 group-hover:stroke-blue-400 transition-colors duration-300"
          strokeWidth="2"
          strokeLinecap="round"
        />
      );
    })}
  </svg>
);

const IllustrationGRC = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <line
      x1="100"
      y1="20"
      x2="100"
      y2="75"
      className="stroke-blue-900 group-hover:stroke-white transition-colors duration-300"
      strokeWidth="2"
    />
    <line
      x1="50"
      y1="35"
      x2="150"
      y2="35"
      className="stroke-blue-900 group-hover:stroke-white transition-colors duration-300"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle
      cx="100"
      cy="20"
      r="4"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <line
      x1="60"
      y1="35"
      x2="55"
      y2="55"
      className="stroke-blue-400 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <line
      x1="80"
      y1="35"
      x2="75"
      y2="55"
      className="stroke-blue-400 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <path
      d="M50 55 Q65 62 80 55"
      className="stroke-blue-900 group-hover:stroke-white transition-colors duration-300"
      strokeWidth="2"
      fill="none"
    />
    <line
      x1="120"
      y1="35"
      x2="125"
      y2="55"
      className="stroke-blue-400 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <line
      x1="140"
      y1="35"
      x2="145"
      y2="55"
      className="stroke-blue-400 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <path
      d="M120 55 Q132 62 148 55"
      className="stroke-blue-900 group-hover:stroke-white transition-colors duration-300"
      strokeWidth="2"
      fill="none"
    />
    <rect
      x="40"
      y="58"
      width="34"
      height="20"
      rx="4"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <text
      x="47"
      y="72"
      fontSize="7"
      fontWeight="700"
      className="fill-white group-hover:fill-blue-900 transition-colors duration-300"
      fill="white"
    >
      ISO
    </text>
    <rect
      x="128"
      y="58"
      width="36"
      height="20"
      rx="4"
      className="fill-blue-100 stroke-blue-300 group-hover:fill-blue-700 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <text
      x="133"
      y="72"
      fontSize="7"
      fontWeight="700"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
      fill="#1e3a8a"
    >
      SOC2
    </text>
    <rect
      x="92"
      y="75"
      width="16"
      height="8"
      rx="2"
      className="fill-blue-200 group-hover:fill-blue-600 transition-colors duration-300"
    />
    <rect
      x="75"
      y="83"
      width="50"
      height="5"
      rx="2"
      className="fill-blue-300 group-hover:fill-blue-500 transition-colors duration-300"
    />
  </svg>
);

const IllustrationIdentity = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <rect
      x="40"
      y="22"
      width="120"
      height="56"
      rx="7"
      className="fill-blue-50 stroke-blue-300 group-hover:fill-blue-800 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <rect
      x="52"
      y="32"
      width="30"
      height="30"
      rx="4"
      className="fill-blue-200 group-hover:fill-blue-600 transition-colors duration-300"
    />
    <circle
      cx="67"
      cy="42"
      r="7"
      className="fill-blue-400 group-hover:fill-blue-300 transition-colors duration-300"
    />
    <path
      d="M54 62C54 56 60 52 67 52C74 52 80 56 80 62"
      className="fill-blue-400 group-hover:fill-blue-300 transition-colors duration-300"
    />
    <rect
      x="90"
      y="34"
      width="56"
      height="5"
      rx="2.5"
      className="fill-blue-300 group-hover:fill-blue-500 transition-colors duration-300"
    />
    <rect
      x="90"
      y="44"
      width="40"
      height="4"
      rx="2"
      className="fill-blue-200 group-hover:fill-blue-600 transition-colors duration-300"
    />
    <rect
      x="90"
      y="52"
      width="48"
      height="4"
      rx="2"
      className="fill-blue-200 group-hover:fill-blue-600 transition-colors duration-300"
    />
    <circle
      cx="152"
      cy="62"
      r="8"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <line
      x1="160"
      y1="62"
      x2="170"
      y2="62"
      className="stroke-blue-900 group-hover:stroke-white transition-colors duration-300"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <line
      x1="167"
      y1="62"
      x2="167"
      y2="67"
      className="stroke-blue-900 group-hover:stroke-white transition-colors duration-300"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <line
      x1="163"
      y1="62"
      x2="163"
      y2="65"
      className="stroke-blue-900 group-hover:stroke-white transition-colors duration-300"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const IllustrationThreatMgmt = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    {[40, 28, 16].map((r, i) => (
      <circle
        key={i}
        cx="100"
        cy="55"
        r={r}
        className="stroke-blue-300 group-hover:stroke-blue-500 transition-colors duration-300"
        strokeWidth="1"
        fill="none"
      />
    ))}
    <path
      d="M100 55 L100 15 A40 40 0 0 1 134 75 Z"
      className="fill-blue-100 group-hover:fill-blue-700 transition-colors duration-300"
    />
    <line
      x1="100"
      y1="15"
      x2="100"
      y2="95"
      className="stroke-blue-200 group-hover:stroke-blue-600 transition-colors duration-300"
      strokeWidth="1"
    />
    <line
      x1="60"
      y1="55"
      x2="140"
      y2="55"
      className="stroke-blue-200 group-hover:stroke-blue-600 transition-colors duration-300"
      strokeWidth="1"
    />
    <circle
      cx="120"
      cy="40"
      r="4"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <circle
      cx="120"
      cy="40"
      r="8"
      className="stroke-blue-500 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1"
      fill="none"
    />
    <circle
      cx="85"
      cy="48"
      r="3"
      className="fill-blue-500 group-hover:fill-blue-200 transition-colors duration-300"
    />
    <circle
      cx="100"
      cy="55"
      r="4"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <rect
      x="30"
      y="20"
      width="20"
      height="4"
      rx="2"
      className="fill-blue-100 group-hover:fill-blue-700 transition-colors duration-300"
    />
    <rect
      x="30"
      y="28"
      width="14"
      height="4"
      rx="2"
      className="fill-blue-100 group-hover:fill-blue-700 transition-colors duration-300"
    />
    <rect
      x="150"
      y="20"
      width="20"
      height="4"
      rx="2"
      className="fill-blue-100 group-hover:fill-blue-700 transition-colors duration-300"
    />
    <rect
      x="150"
      y="28"
      width="14"
      height="4"
      rx="2"
      className="fill-blue-100 group-hover:fill-blue-700 transition-colors duration-300"
    />
  </svg>
);

const IllustrationDataSecurity = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <ellipse
      cx="100"
      cy="30"
      rx="32"
      ry="10"
      className="fill-blue-100 stroke-blue-300 group-hover:fill-blue-700 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <rect
      x="68"
      y="30"
      width="64"
      height="36"
      className="fill-blue-50 group-hover:fill-blue-800 transition-colors duration-300"
    />
    <ellipse
      cx="100"
      cy="66"
      rx="32"
      ry="10"
      className="fill-blue-100 stroke-blue-300 group-hover:fill-blue-700 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <ellipse
      cx="100"
      cy="42"
      rx="32"
      ry="10"
      className="fill-blue-50 stroke-blue-200 group-hover:fill-blue-800 group-hover:stroke-blue-600 transition-colors duration-300"
      strokeWidth="1"
    />
    <ellipse
      cx="100"
      cy="54"
      rx="32"
      ry="10"
      className="fill-blue-50 stroke-blue-200 group-hover:fill-blue-800 group-hover:stroke-blue-600 transition-colors duration-300"
      strokeWidth="1"
    />
    <line
      x1="68"
      y1="30"
      x2="68"
      y2="66"
      className="stroke-blue-300 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <line
      x1="132"
      y1="30"
      x2="132"
      y2="66"
      className="stroke-blue-300 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <circle
      cx="100"
      cy="48"
      r="12"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <rect
      x="95"
      y="49"
      width="10"
      height="8"
      rx="2"
      className="fill-white group-hover:fill-blue-900 transition-colors duration-300"
    />
    <path
      d="M97 49V46C97 44.3 98.3 43 100 43C101.7 43 103 44.3 103 46V49"
      className="stroke-white group-hover:stroke-blue-900 transition-colors duration-300"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    <circle
      cx="40"
      cy="48"
      r="8"
      className="fill-blue-100 stroke-blue-300 group-hover:fill-blue-700 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <line
      x1="48"
      y1="48"
      x2="68"
      y2="48"
      className="stroke-blue-300 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.2"
      strokeDasharray="3 2"
    />
    <circle
      cx="160"
      cy="48"
      r="8"
      className="fill-blue-100 stroke-blue-300 group-hover:fill-blue-700 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <line
      x1="132"
      y1="48"
      x2="152"
      y2="48"
      className="stroke-blue-300 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.2"
      strokeDasharray="3 2"
    />
  </svg>
);

const IllustrationDevOps = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <path
      d="M60 50 C60 35 75 25 90 35 C100 42 100 58 110 65 C125 75 140 65 140 50 C140 35 125 25 110 35 C100 42 100 58 90 65 C75 75 60 65 60 50 Z"
      className="stroke-blue-400 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="3"
      fill="none"
    />
    <rect
      x="48"
      y="42"
      width="26"
      height="16"
      rx="3"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <text
      x="52"
      y="53"
      fontSize="7"
      fontWeight="700"
      fill="white"
      className="group-hover:fill-blue-900 transition-colors duration-300"
    >
      DEV
    </text>
    <rect
      x="128"
      y="42"
      width="26"
      height="16"
      rx="3"
      className="fill-blue-100 stroke-blue-300 group-hover:fill-blue-700 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1"
    />
    <text
      x="131"
      y="53"
      fontSize="7"
      fontWeight="700"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
      fill="#1e3a8a"
    >
      OPS
    </text>
    <polygon
      points="100,28 106,35 94,35"
      className="fill-blue-400 group-hover:fill-blue-300 transition-colors duration-300"
    />
    <polygon
      points="100,72 94,65 106,65"
      className="fill-blue-400 group-hover:fill-blue-300 transition-colors duration-300"
    />
    {[18, 26, 34].map((x, i) => (
      <circle
        key={i}
        cx={x}
        cy="50"
        r="3"
        className="fill-blue-200 group-hover:fill-blue-600 transition-colors duration-300"
      />
    ))}
    {[166, 174, 182].map((x, i) => (
      <circle
        key={i}
        cx={x}
        cy="50"
        r="3"
        className="fill-blue-200 group-hover:fill-blue-600 transition-colors duration-300"
      />
    ))}
  </svg>
);

const IllustrationMigration = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <rect
      x="18"
      y="25"
      width="56"
      height="50"
      rx="5"
      className="fill-blue-100 stroke-blue-300 group-hover:fill-blue-700 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    {[35, 48, 61].map((y) => (
      <rect
        key={y}
        x="26"
        y={y}
        width="36"
        height="6"
        rx="3"
        className="fill-blue-300 group-hover:fill-blue-500 transition-colors duration-300"
      />
    ))}
    <circle
      cx="59"
      cy="38"
      r="2.5"
      className="fill-blue-500 group-hover:fill-blue-300 transition-colors duration-300"
    />
    <line
      x1="82"
      y1="50"
      x2="118"
      y2="50"
      className="stroke-blue-400 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="2"
    />
    <polygon
      points="118,44 128,50 118,56"
      className="fill-blue-400 group-hover:fill-blue-300 transition-colors duration-300"
    />
    <path
      d="M136 52C128 52 122 46 122 38C122 30 128 24 136 24C139 16 146 12 154 14C162 10 170 16 172 24C178 24 184 30 184 38C184 46 178 52 172 52H136Z"
      className="fill-blue-50 stroke-blue-900 group-hover:fill-blue-800 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <path
      d="M147 60L152 65L161 55"
      className="stroke-blue-900 group-hover:stroke-white transition-colors duration-300"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <rect
      x="127"
      y="62"
      width="44"
      height="10"
      rx="3"
      className="fill-blue-100 stroke-blue-200 group-hover:fill-blue-700 group-hover:stroke-blue-500 transition-colors duration-300"
      strokeWidth="1"
    />
    <text
      x="132"
      y="70"
      fontSize="6.5"
      fontWeight="600"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
      fill="#1e3a8a"
    >
      MIGRATE
    </text>
  </svg>
);

const IllustrationCloudArch = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <path
      d="M50 45C50 38 56 32 64 32C66 24 74 18 84 18C94 18 102 24 104 32C106 31 108 31 110 31C120 31 128 39 128 49C128 59 120 67 110 67H64V45Z"
      className="fill-blue-50 stroke-blue-300 group-hover:fill-blue-800 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.2"
    />
    <g className="translate-x-12 translate-y-6">
      <rect
        x="20"
        y="30"
        width="30"
        height="12"
        rx="2"
        className="fill-blue-100 stroke-blue-400 group-hover:fill-blue-700 group-hover:stroke-blue-300 transition-colors duration-300"
        strokeWidth="1"
      />
      <rect
        x="60"
        y="30"
        width="30"
        height="12"
        rx="2"
        className="fill-blue-100 stroke-blue-400 group-hover:fill-blue-700 group-hover:stroke-blue-300 transition-colors duration-300"
        strokeWidth="1"
      />
      <rect
        x="40"
        y="10"
        width="30"
        height="12"
        rx="2"
        className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
      />

      <path
        d="M35 30V24H75V30M55 24V22"
        className="stroke-blue-400 group-hover:stroke-blue-200 transition-colors duration-300"
        strokeWidth="1"
        fill="none"
      />

      <circle
        cx="35"
        cy="36"
        r="1.5"
        className="fill-blue-600 group-hover:fill-white transition-colors duration-300"
      />
      <circle
        cx="75"
        cy="36"
        r="1.5"
        className="fill-blue-600 group-hover:fill-white transition-colors duration-300"
      />
      <circle
        cx="55"
        cy="16"
        r="1.5"
        className="fill-white group-hover:fill-blue-900 transition-colors duration-300"
      />
    </g>
  </svg>
);

const IllustrationFinOps = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <rect
      x="40"
      y="20"
      width="120"
      height="60"
      rx="6"
      className="fill-blue-50 stroke-blue-300 group-hover:fill-blue-800 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.2"
    />
    <path
      d="M55 65 L80 45 L105 52 L145 32"
      className="stroke-blue-900 group-hover:stroke-white transition-colors duration-300"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    {[
      [55, 65],
      [80, 45],
      [105, 52],
      [145, 32],
    ].map(([cx, cy], i) => (
      <circle
        key={i}
        cx={cx}
        cy={cy}
        r="4.5"
        className="fill-blue-100 stroke-blue-500 group-hover:fill-blue-600 group-hover:stroke-blue-200 transition-colors duration-300"
        strokeWidth="1.5"
      />
    ))}
    <text
      x="142"
      y="26"
      fontSize="8.5"
      fontWeight="900"
      className="fill-blue-900 group-hover:fill-blue-300 transition-colors duration-300"
    >
      $
    </text>
  </svg>
);

const IllustrationDataScience = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    {[
      [30, 70, 20],
      [55, 45, 20],
      [80, 55, 20],
      [105, 30, 20],
      [130, 40, 20],
    ].map(([x, y, w]) => (
      <rect
        key={x}
        x={x}
        y={y}
        width={w}
        height={90 - y}
        rx="3"
        className="fill-blue-200 group-hover:fill-blue-600 transition-colors duration-300"
      />
    ))}
    <polyline
      points="40,70 65,45 90,55 115,30 140,40 165,20"
      className="stroke-blue-900 group-hover:stroke-white transition-colors duration-300"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {[
      [40, 70],
      [65, 45],
      [90, 55],
      [115, 30],
      [140, 40],
      [165, 20],
    ].map(([cx, cy], i) => (
      <circle
        key={i}
        cx={cx}
        cy={cy}
        r="4"
        className="fill-blue-900 group-hover:fill-white stroke-white group-hover:stroke-blue-900 transition-colors duration-300"
        strokeWidth="1.5"
      />
    ))}
    <rect
      x="158"
      y="60"
      width="28"
      height="28"
      rx="4"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <rect
      x="163"
      y="65"
      width="18"
      height="18"
      rx="2"
      className="fill-white group-hover:fill-blue-900 transition-colors duration-300"
    />
    {[65, 70, 75].map((y) => (
      <line
        key={y}
        x1="163"
        y1={y}
        x2="181"
        y2={y}
        className="stroke-blue-200 group-hover:stroke-blue-600 transition-colors duration-300"
        strokeWidth="1"
      />
    ))}
  </svg>
);

const IllustrationAutomation = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    {[
      [20, 35, "IN"],
      [75, 35, "AI"],
      [130, 35, "OUT"],
    ].map(([x, y, label], i) => (
      <g key={i}>
        <rect
          x={x}
          y={y}
          width="45"
          height="30"
          rx="5"
          className={`${i === 1 ? "fill-blue-900 group-hover:fill-white" : "fill-blue-100 group-hover:fill-blue-700"} ${i === 1 ? "" : "stroke-blue-300 group-hover:stroke-blue-400"} transition-colors duration-300`}
          strokeWidth="1.5"
        />
        <text
          x={(x as number) + 10}
          y={(y as number) + 19}
          fontSize="9"
          fontWeight="700"
          fill={i === 1 ? "white" : "#1e3a8a"}
          className={
            i === 1 ? "group-hover:fill-blue-900" : "group-hover:fill-white"
          }
        >
          {label}
        </text>
      </g>
    ))}
    {[
      [65, 50],
      [120, 50],
    ].map(([x, y], i) => (
      <g key={i}>
        <line
          x1={x}
          y1={y}
          x2={(x as number) + 10}
          y2={y}
          className="stroke-blue-400 group-hover:stroke-blue-300 transition-colors duration-300"
          strokeWidth="2"
        />
        <polygon
          points={`${(x as number) + 10},${(y as number) - 4} ${(x as number) + 14},${y} ${(x as number) + 10},${(y as number) + 4}`}
          className="fill-blue-400 group-hover:fill-blue-300 transition-colors duration-300"
        />
      </g>
    ))}
    <circle
      cx="97"
      cy="50"
      r="8"
      className="fill-blue-700 group-hover:fill-blue-200 transition-colors duration-300"
    />
    <circle
      cx="97"
      cy="50"
      r="3"
      className="fill-white group-hover:fill-blue-900 transition-colors duration-300"
    />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
      const rad = (a * Math.PI) / 180;
      return (
        <line
          key={a}
          x1={97 + 8 * Math.cos(rad)}
          y1={50 + 8 * Math.sin(rad)}
          x2={97 + 11 * Math.cos(rad)}
          y2={50 + 11 * Math.sin(rad)}
          className="stroke-blue-200 group-hover:stroke-blue-600 transition-colors duration-300"
          strokeWidth="2"
          strokeLinecap="round"
        />
      );
    })}
    <rect
      x="20"
      y="80"
      width="155"
      height="8"
      rx="4"
      className="fill-blue-100 group-hover:fill-blue-700 transition-colors duration-300"
    />
    <rect
      x="20"
      y="80"
      width="90"
      height="8"
      rx="4"
      className="fill-blue-400 group-hover:fill-blue-400 transition-colors duration-300"
    />
    <text x="45" y="87" fontSize="6" fontWeight="700" fill="white">
      70% automated
    </text>
  </svg>
);

const IllustrationNLP = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <rect
      x="35"
      y="18"
      width="75"
      height="45"
      rx="6"
      className="fill-blue-50 stroke-blue-300 group-hover:fill-blue-800 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.2"
    />
    <polygon
      points="50,63 50,75 62,63"
      className="fill-blue-50 stroke-blue-300 group-hover:fill-blue-800 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.2"
    />
    <line
      x1="50.6"
      y1="62.5"
      x2="61.4"
      y2="62.5"
      className="stroke-blue-50 group-hover:stroke-blue-800 transition-colors duration-300"
      strokeWidth="1.5"
    />

    <circle
      cx="140"
      cy="45"
      r="16"
      className="fill-blue-100 stroke-blue-400 group-hover:fill-blue-700 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.2"
    />
    <path
      d="M132 45H148M140 37V53"
      className="stroke-blue-900 group-hover:stroke-white transition-colors duration-300"
      strokeWidth="1.5"
    />

    <path
      d="M110 40H124"
      className="stroke-blue-400 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1"
      strokeDasharray="3 2"
    />

    <line
      x1="48"
      y1="30"
      x2="90"
      y2="30"
      className="stroke-blue-900 group-hover:stroke-white transition-colors duration-300"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <line
      x1="48"
      y1="40"
      x2="98"
      y2="40"
      className="stroke-blue-900 group-hover:stroke-white transition-colors duration-300"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <line
      x1="48"
      y1="50"
      x2="78"
      y2="50"
      className="stroke-blue-300 group-hover:stroke-blue-500 transition-colors duration-300"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const IllustrationComputerVision = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <path
      d="M40 30V20H55"
      className="stroke-blue-400 group-hover:stroke-blue-200 transition-colors duration-300"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M160 30V20H145"
      className="stroke-blue-400 group-hover:stroke-blue-200 transition-colors duration-300"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M40 70V80H55"
      className="stroke-blue-400 group-hover:stroke-blue-200 transition-colors duration-300"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M160 70V80H145"
      className="stroke-blue-400 group-hover:stroke-blue-200 transition-colors duration-300"
      strokeWidth="2"
      strokeLinecap="round"
    />

    <circle
      cx="100"
      cy="50"
      r="22"
      className="fill-blue-50 stroke-blue-900 group-hover:fill-blue-800 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <circle
      cx="100"
      cy="50"
      r="12"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <circle
      cx="105"
      cy="45"
      r="3"
      className="fill-white group-hover:fill-blue-800 transition-colors duration-300"
    />

    {/* Scan bar tracker */}
    <line
      x1="30"
      y1="50"
      x2="170"
      y2="50"
      className="stroke-blue-500 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.2"
      strokeDasharray="4 2"
    />
  </svg>
);

const IllustrationLearning = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <rect
      x="50"
      y="15"
      width="100"
      height="65"
      rx="5"
      className="fill-blue-50 stroke-blue-300 group-hover:fill-blue-800 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <rect
      x="56"
      y="22"
      width="88"
      height="50"
      rx="3"
      className="fill-blue-100 group-hover:fill-blue-700 transition-colors duration-300"
    />
    <rect
      x="90"
      y="80"
      width="20"
      height="8"
      rx="2"
      className="fill-blue-200 group-hover:fill-blue-600 transition-colors duration-300"
    />
    <rect
      x="78"
      y="88"
      width="44"
      height="5"
      rx="2"
      className="fill-blue-200 group-hover:fill-blue-600 transition-colors duration-300"
    />
    <circle
      cx="100"
      cy="47"
      r="16"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <polygon
      points="95,40 95,54 110,47"
      className="fill-white group-hover:fill-blue-900 transition-colors duration-300"
    />
    <rect
      x="60"
      y="26"
      width="50"
      height="4"
      rx="2"
      className="fill-blue-200 group-hover:fill-blue-500 transition-colors duration-300"
    />
    <circle
      cx="30"
      cy="38"
      r="8"
      className="fill-blue-100 stroke-blue-300 group-hover:fill-blue-700 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.2"
    />
    <circle
      cx="30"
      cy="34"
      r="4"
      className="fill-blue-300 group-hover:fill-blue-300 transition-colors duration-300"
    />
    <circle
      cx="170"
      cy="38"
      r="8"
      className="fill-blue-100 stroke-blue-300 group-hover:fill-blue-700 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.2"
    />
    <circle
      cx="170"
      cy="34"
      r="4"
      className="fill-blue-300 group-hover:fill-blue-300 transition-colors duration-300"
    />
    <line
      x1="38"
      y1="38"
      x2="50"
      y2="38"
      className="stroke-blue-200 group-hover:stroke-blue-500 transition-colors duration-300"
      strokeWidth="1.2"
      strokeDasharray="3 2"
    />
    <line
      x1="150"
      y1="38"
      x2="162"
      y2="38"
      className="stroke-blue-200 group-hover:stroke-blue-500 transition-colors duration-300"
      strokeWidth="1.2"
      strokeDasharray="3 2"
    />
  </svg>
);

const IllustrationEvents = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <ellipse
      cx="100"
      cy="82"
      rx="70"
      ry="10"
      className="fill-blue-100 group-hover:fill-blue-700 transition-colors duration-300"
    />
    <path
      d="M60 10 L40 82 L80 82 Z"
      className="fill-blue-50 group-hover:fill-blue-800 transition-colors duration-300"
    />
    <path
      d="M140 10 L120 82 L160 82 Z"
      className="fill-blue-100 group-hover:fill-blue-700 transition-colors duration-300"
    />
    <path
      d="M100 8 L80 82 L120 82 Z"
      className="fill-blue-200 group-hover:fill-blue-600 transition-colors duration-300"
    />
    <circle
      cx="60"
      cy="10"
      r="5"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <circle
      cx="140"
      cy="10"
      r="5"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <circle
      cx="100"
      cy="8"
      r="6"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <circle
      cx="100"
      cy="60"
      r="8"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <path
      d="M88 80C88 72 93 68 100 68C107 68 112 72 112 80"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    {[
      [36, 90],
      [52, 90],
      [148, 90],
      [164, 90],
      [70, 92],
      [130, 92],
    ].map(([cx, cy], i) => (
      <circle
        key={i}
        cx={cx}
        cy={cy}
        r="4"
        className="fill-blue-400 group-hover:fill-blue-300 transition-colors duration-300"
      />
    ))}
  </svg>
);

const IllustrationDigitalWorkplace = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <rect
      x="30"
      y="15"
      width="140"
      height="70"
      rx="6"
      className="fill-blue-50 stroke-blue-300 group-hover:fill-blue-800 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.2"
    />

    <circle
      cx="42"
      cy="24"
      r="2.5"
      className="fill-blue-300 group-hover:fill-blue-100"
    />
    <circle
      cx="50"
      cy="24"
      r="2.5"
      className="fill-blue-300 group-hover:fill-blue-100"
    />
    <circle
      cx="58"
      cy="24"
      r="2.5"
      className="fill-blue-300 group-hover:fill-blue-100"
    />

    <g className="translate-x-2">
      <circle
        cx="75"
        cy="52"
        r="11"
        className="fill-blue-100 stroke-blue-400 group-hover:fill-blue-700 group-hover:stroke-blue-300 transition-colors duration-300"
        strokeWidth="1"
      />
      <circle
        cx="75"
        cy="48"
        r="3.5"
        className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
      />
      <path
        d="M68 59C68 55 71 53 75 53C79 53 82 55 82 59"
        className="stroke-blue-900 group-hover:stroke-white transition-colors duration-300"
        strokeWidth="1"
        fill="none"
      />
    </g>

    <g className="translate-x-14">
      <circle
        cx="95"
        cy="52"
        r="11"
        className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
      />
      <circle
        cx="95"
        cy="48"
        r="3.5"
        className="fill-white group-hover:fill-blue-900 transition-colors duration-300"
      />
      <path
        d="M88 59C88 55 91 53 95 53C99 53 102 55 102 59"
        className="stroke-white group-hover:stroke-blue-900 transition-colors duration-300"
        strokeWidth="1"
        fill="none"
      />
    </g>

    <rect
      x="42"
      y="70"
      width="30"
      height="4"
      rx="2"
      className="fill-blue-200 group-hover:fill-blue-600 transition-colors duration-300"
    />
    <rect
      x="78"
      y="70"
      width="45"
      height="4"
      rx="2"
      className="fill-blue-200 group-hover:fill-blue-600 transition-colors duration-300"
    />
    <rect
      x="130"
      y="70"
      width="28"
      height="4"
      rx="2"
      className="fill-blue-400 group-hover:fill-blue-500 transition-colors duration-300"
    />
  </svg>
);

const IllustrationLMS = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <path
      d="M100 22L150 36L100 50L50 36L100 22Z"
      className="fill-blue-900 stroke-blue-800 group-hover:fill-white group-hover:stroke-blue-200 transition-colors duration-300"
      strokeWidth="1"
    />
    <path
      d="M75 43V58C75 64 86 70 100 70C114 70 125 64 125 58V43"
      className="fill-blue-50 stroke-blue-900 group-hover:fill-blue-800 group-hover:stroke-blue-300 transition-colors duration-300"
      strokeWidth="1.5"
    />

    <path
      d="M150 36V62M150 62L146 58M150 62L154 58"
      className="stroke-blue-400 group-hover:stroke-blue-200 transition-colors duration-300"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />

    <rect
      x="50"
      y="78"
      width="100"
      height="6"
      rx="3"
      className="fill-blue-200 group-hover:fill-blue-600 transition-colors duration-300"
    />
  </svg>
);

const heroIllustrations: Record<TabKey, React.ReactNode> = {
  cybersecurity: <IllustrationCybersecurityHero />,
  cloud: <IllustrationCloudHero />,
  ai: <IllustrationAIHero />,
  collaboration: <IllustrationCollaborationHero />,
};

const serviceIllustrations: Record<string, React.ReactNode> = {
  "Network Security": <IllustrationNetworkSecurity />,
  SMaaS: <IllustrationSMaaS />,
  GRC: <IllustrationGRC />,
  "Identity & Access": <IllustrationIdentity />,
  "Threat Management": <IllustrationThreatMgmt />,
  "Data Security": <IllustrationDataSecurity />,

  DevOps: <IllustrationDevOps />,
  "Migration Services": <IllustrationMigration />,
  "Cloud Architecture": <IllustrationCloudArch />,
  "FinOps & Optimization": <IllustrationFinOps />,

  "Data Science": <IllustrationDataScience />,
  Automation: <IllustrationAutomation />,
  "Natural Language Processing": <IllustrationNLP />,
  "Computer Vision": <IllustrationComputerVision />,

  Learning: <IllustrationLearning />,
  Events: <IllustrationEvents />,
  "Digital Workplace": <IllustrationDigitalWorkplace />,
  "Learning Management (LMS)": <IllustrationLMS />,
};

const FallbackIllustration = () => (
  <svg
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <circle
      cx="100"
      cy="50"
      r="30"
      className="fill-blue-50 stroke-blue-300 group-hover:fill-blue-800 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <circle
      cx="100"
      cy="50"
      r="10"
      className="fill-blue-900 group-hover:fill-white transition-colors duration-300"
    />
    <line
      x1="70"
      y1="50"
      x2="50"
      y2="50"
      className="stroke-blue-300 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <line
      x1="130"
      y1="50"
      x2="150"
      y2="50"
      className="stroke-blue-300 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <line
      x1="100"
      y1="20"
      x2="100"
      y2="5"
      className="stroke-blue-300 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
    <line
      x1="100"
      y1="80"
      x2="100"
      y2="95"
      className="stroke-blue-300 group-hover:stroke-blue-400 transition-colors duration-300"
      strokeWidth="1.5"
    />
  </svg>
);

interface ServiceCardProps {
  service: ServiceItem;
}

function ServiceCard({ service }: ServiceCardProps) {
  const illustration = serviceIllustrations[service.title] ?? (
    <FallbackIllustration />
  );

  return (
    <div className="group relative flex flex-col bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 hover:bg-blue-900 hover:border-blue-900 hover:shadow-2xl hover:-translate-y-1">
      <div className="relative h-24 bg-linear-to-b from-blue-50 to-white group-hover:from-blue-900 group-hover:to-blue-900 transition-colors duration-300 flex items-center justify-center px-4 pt-3 pb-1">
        <div className="w-full h-full">{illustration}</div>
      </div>

      <div className="mx-5 h-px bg-gray-100 group-hover:bg-blue-700 transition-colors duration-300" />

      <div className="flex flex-col flex-1 px-5 pt-3 pb-5">
        <h4 className="text-[13.5px] font-bold text-gray-900 group-hover:text-white mb-2.5 transition-colors duration-300">
          {service.title}
        </h4>
        <ul className="space-y-1.5 flex-1">
          {service.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-[11.5px] text-gray-500 group-hover:text-gray-200 transition-colors duration-300 leading-snug"
            >
              <span className="mt-0.75 w-3.5 h-3.5 shrink-0 rounded-full flex items-center justify-center bg-blue-100 group-hover:bg-blue-700 transition-colors duration-300">
                <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
                  <path
                    d="M1 3L2.5 4.5L5 1.5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-blue-600 group-hover:text-blue-200 transition-colors duration-300"
                  />
                </svg>
              </span>
              {item}
            </li>
          ))}
        </ul>
        <a
          href={service.href}
          className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 group-hover:text-blue-200 transition-colors duration-300 hover:gap-2"
        >
          Explore
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path
              d="M2 5h6M5.5 2.5L8 5l-2.5 2.5"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>("cybersecurity");

  const handleTabClick = useCallback((e: React.MouseEvent, key: TabKey) => {
    e.preventDefault();
    setActiveTab(key);
  }, []);

  const activeData = useMemo(
    () => tabs.find((t) => t.key === activeTab)!,
    [activeTab],
  );

  return (
    <section className="py-16 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-block text-[10px] font-bold tracking-widest uppercase text-blue-700 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 mb-3">
            Our Solutions
          </span>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">
            Comprehensive IT Solutions
          </h2>
          <p className="text-base text-gray-500 max-w-xl mx-auto leading-relaxed">
            Tailored technology services to solve real business problems across
            every domain.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.key}
              onClick={(e) => handleTabClick(e, tab.key)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
                activeTab === tab.key
                  ? "bg-blue-900 text-white shadow-md shadow-blue-900/20"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 items-start">
          <div className="group lg:col-span-1 flex flex-col bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 hover:bg-blue-900 hover:border-blue-900 hover:shadow-2xl hover:-translate-y-1 h-full">
            <div className="relative h-40 bg-linear-to-b from-blue-50 to-white group-hover:from-blue-900 group-hover:to-blue-900 transition-colors duration-300 flex items-center justify-center p-4">
              <div className="w-full h-full">
                {heroIllustrations[activeData.key]}
              </div>
            </div>

            <div className="mx-5 h-px bg-gray-100 group-hover:bg-blue-700 transition-colors duration-300" />

            <div className="flex flex-col flex-1 px-5 pt-4 pb-5">
              <span className="inline-block self-start mb-2 text-[9.5px] font-bold tracking-widest uppercase text-blue-700 group-hover:text-blue-300 bg-blue-50 group-hover:bg-blue-800 rounded-full px-2.5 py-0.5 transition-colors duration-300">
                {activeData.label}
              </span>

              <h3 className="text-[15px] font-bold text-blue-900 group-hover:text-white mb-2 leading-snug transition-colors duration-300">
                {activeData.tagline}
              </h3>

              <p className="text-[12px] text-gray-500 group-hover:text-gray-300 leading-relaxed mb-4 transition-colors duration-300">
                {activeData.description}
              </p>

              <a
                href="#"
                className="mt-auto inline-flex items-center gap-1.5 text-[12px] font-semibold text-blue-800 group-hover:text-white transition-colors duration-300 hover:gap-3"
              >
                Learn More
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M2 6h8M6.5 3L9.5 6l-3 3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>

          <div
            className={`lg:col-span-3 grid gap-5 ${
              activeData.services.length <= 2
                ? "sm:grid-cols-2"
                : activeData.services.length <= 4
                  ? "sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2"
                  : "sm:grid-cols-2 xl:grid-cols-3"
            } auto-rows-[1fr]`}
          >
            {activeData.services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
