"use client";

import React from "react";
import Image from "next/image";

interface Partner {
  id: string;
  name: string;
  logo: React.ReactNode;
}

export default function TechPartners() {
  const partners: Partner[] = [
    {
      id: "ibm",
      name: "IBM",
      logo: (
        <div className="relative w-24 h-10 flex items-center justify-center">
          <Image
            src="/IBM.png"
            alt="IBM"
            width={96}
            height={40}
            className="object-contain"
          />
        </div>
      ),
    },
    {
      id: "lenovo",
      name: "Lenovo",
      logo: (
        <div className="flex items-center justify-center bg-[#e22b26] px-4 py-1.5 rounded-sm">
          <span className="text-white font-semibold text-sm tracking-tight select-none">
            Lenovo
          </span>
        </div>
      ),
    },
    {
      id: "sap",
      name: "SAP",
      logo: (
        <svg viewBox="0 0 100 40" className="w-20 h-10" fill="currentColor">
          <path d="M5,5 h90 v24 c-25,12 -65,12 -90,0 z" fill="#008FD3" />
          <text
            x="50%"
            y="24"
            textAnchor="middle"
            fill="#FFFFFF"
            className="font-black text-xl italic"
            dy=".3em"
          >
            SAP
          </text>
        </svg>
      ),
    },
    {
      id: "redhat",
      name: "Red Hat",
      logo: (
        <div className="flex items-center gap-1.5">
          <svg
            viewBox="0 0 100 100"
            className="w-7 h-7"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M50,15 C25,15 15,35 15,48 C15,52 18,55 22,55 C24,45 35,32 50,32 C65,32 75,40 75,52 C75,65 62,85 45,85 C32,85 28,78 28,72 C28,65 35,58 45,58 C55,58 60,65 60,70"
              stroke="#ff0000"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M12,50 C30,45 70,45 88,50 C95,52 92,60 85,58 C70,55 30,55 15,58 C8,60 5,52 12,50 Z"
              fill="#ff0000"
            />
          </svg>
          <span className="text-[#151515] font-bold text-sm tracking-tight">
            Red Hat
          </span>
        </div>
      ),
    },
    {
      id: "microsoft",
      name: "Microsoft",
      logo: (
        <div className="flex items-center gap-2">
          <div className="grid grid-cols-2 gap-0.5 w-5 h-5 shrink-0">
            <div className="bg-[#f25022] w-2 h-2"></div>
            <div className="bg-[#7fba00] w-2 h-2"></div>
            <div className="bg-[#00a4ef] w-2 h-2"></div>
            <div className="bg-[#ffb900] w-2 h-2"></div>
          </div>
          <span className="text-[#737373] font-semibold text-sm tracking-tight">
            Microsoft
          </span>
        </div>
      ),
    },
    {
      id: "google",
      name: "Google",
      logo: (
        <div className="flex items-center gap-0.5 font-semibold text-base tracking-tight">
          <span className="text-[#4285F4]">G</span>
          <span className="text-[#EA4335]">o</span>
          <span className="text-[#FBBC05]">o</span>
          <span className="text-[#4285F4]">g</span>
          <span className="text-[#34A853]">l</span>
          <span className="text-[#EA4335]">e</span>
        </div>
      ),
    },
    {
      id: "juniper",
      name: "Juniper Networks",
      logo: (
        <div className="flex items-center gap-1.5">
          <svg viewBox="0 0 100 100" className="w-6 h-6" fill="currentColor">
            <path
              d="M10,25 L50,5 L90,25 L90,75 L50,95 L10,75 Z"
              fill="none"
              stroke="#2563eb"
              strokeWidth="10"
            />
            <path d="M50,30 L70,50 L50,70 L30,50 Z" fill="#2563eb" />
          </svg>
          <div className="flex flex-col leading-none text-left">
            <span className="text-slate-900 font-bold text-[11px] tracking-wider uppercase">
              Juniper
            </span>
            <span className="text-gray-400 text-[8px] tracking-widest uppercase font-medium">
              Networks
            </span>
          </div>
        </div>
      ),
    },
    {
      id: "nutanix",
      name: "Nutanix",
      logo: (
        <div className="flex items-center gap-1">
          <svg
            viewBox="0 0 100 100"
            className="w-6 h-6"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20,50 Q40,15 50,50 T80,50"
              stroke="#0072C6"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M20,50 Q40,85 50,50 T80,50"
              stroke="#00B5E2"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
          <span className="text-[#022A4C] font-black text-xs tracking-widest uppercase">
            Nutanix
          </span>
        </div>
      ),
    },
    {
      id: "sophos",
      name: "Sophos",
      logo: (
        <span className="text-[#002f6c] font-extrabold text-lg tracking-widest">
          SOPHOS
        </span>
      ),
    },
    {
      id: "keysight",
      name: "Keysight Technologies",
      logo: (
        <div className="flex items-center gap-1.5">
          <svg
            viewBox="0 0 100 60"
            className="w-8 h-6"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5,30 H25 L35,10 L45,50 L55,20 L65,40 L75,30 H95"
              stroke="#e31b23"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="flex flex-col leading-none text-left">
            <span className="text-slate-900 font-black text-[11px] tracking-tight uppercase">
              Keysight
            </span>
            <span className="text-gray-400 text-[7px] tracking-wider uppercase font-semibold">
              Technologies
            </span>
          </div>
        </div>
      ),
    },
    {
      id: "okta",
      name: "Okta",
      logo: (
        <div className="flex items-center gap-1">
          <div className="w-4 h-4 rounded-full border-4 border-[#007dc1] shrink-0" />
          <span className="text-[#1d1d1d] font-bold text-sm tracking-tight">
            okta
          </span>
        </div>
      ),
    },
    {
      id: "fortinet",
      name: "Fortinet",
      logo: (
        <div className="flex items-center gap-1.5">
          <div className="grid grid-cols-2 gap-0.5 bg-[#FF0000] p-1 rounded-sm">
            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
          </div>
          <span className="text-black font-black text-sm tracking-wider uppercase">
            Fortinet
          </span>
        </div>
      ),
    },
    {
      id: "schneider",
      name: "Schneider Electric",
      logo: (
        <div className="flex items-center gap-1">
          <svg viewBox="0 0 100 100" className="w-6 h-6" fill="currentColor">
            <path
              d="M20,20 C40,40 20,80 60,80 C80,80 80,60 60,60 C40,60 60,20 20,20 Z"
              fill="#3dcd58"
            />
          </svg>
          <div className="flex flex-col leading-none text-left">
            <span className="text-[#3dcd58] font-extrabold text-[10px] tracking-tight">
              Schneider
            </span>
            <span className="text-slate-900 font-semibold text-[8px] tracking-wider uppercase">
              Electric
            </span>
          </div>
        </div>
      ),
    },
    {
      id: "cybergrx",
      name: "CyberGRX",
      logo: (
        <div className="flex items-center gap-1">
          <svg
            viewBox="0 0 100 100"
            className="w-5 h-5"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <polygon
              points="50,10 85,30 85,70 50,90 15,70 15,30"
              stroke="#002b49"
              strokeWidth="10"
              fill="none"
              className="stroke-slate-900"
            />
            <circle cx="50" cy="50" r="15" fill="#e31b23" />
          </svg>
          <span className="text-[#002b49] font-bold text-xs tracking-tight">
            Cyber<span className="text-[#e31b23]">GRX</span>
          </span>
        </div>
      ),
    },
    {
      id: "timestream",
      name: "Timestream",
      logo: (
        <div className="flex items-center gap-1.5">
          <span className="text-[#00A19D] font-mono font-bold text-sm">
            &lt;/&gt;
          </span>
          <span className="text-slate-900 font-black text-xs tracking-wider uppercase">
            Timestream
          </span>
        </div>
      ),
    },
    {
      id: "knowbe4",
      name: "KnowBe4",
      logo: (
        <span className="text-slate-900 font-bold text-sm tracking-tight">
          Know<span className="text-[#FF6600]">Be4</span>
        </span>
      ),
    },
    {
      id: "tenable",
      name: "Tenable",
      logo: (
        <div className="flex items-center gap-1.5">
          <div className="relative w-4 h-4 shrink-0">
            <div className="absolute inset-0 rounded-full border-2 border-dotted border-[#0091ff]" />
            <div className="absolute inset-1 rounded-full bg-[#0091ff] opacity-60" />
          </div>
          <span className="text-slate-900 font-extrabold text-xs tracking-tight">
            tenable
          </span>
        </div>
      ),
    },
    {
      id: "fischer",
      name: "Fischer Identity",
      logo: (
        <div className="flex items-center gap-1">
          <div className="flex flex-col -space-y-1 shrink-0">
            <span className="text-[#009640] font-black text-xs">▼</span>
            <span className="text-[#006837] font-black text-xs">▲</span>
          </div>
          <div className="flex flex-col leading-none text-left">
            <span className="text-slate-900 font-black text-[9px] tracking-wider uppercase">
              Fischer
            </span>
            <span className="text-[#006837] font-bold text-[8px] tracking-tight">
              Identity
            </span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="relative w-full py-20 bg-[#f4f6f9] overflow-hidden">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-blue-50/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-slate-50/30 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Technology Partners
          </h2>
          <div className="w-16 h-1 bg-linear-to-r from-blue-500 to-blue-700 mx-auto rounded-full" />
          <p className="text-gray-500 text-sm md:text-base font-medium max-w-xl mx-auto">
            SPS collaborates with global technology leaders to architect,
            secure, and accelerate digital transformation.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5 md:gap-6">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="group relative flex items-center justify-center p-6 h-24 bg-white border border-slate-100 rounded-xl hover:bg-slate-50 transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_10px_30px_-10px_rgba(14,79,163,0.08)] cursor-pointer"
            >
              <div className="absolute inset-0 rounded-xl bg-linear-to-tr from-transparent via-white/5 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div className="filter grayscale group-hover:grayscale-0 opacity-60 group-hover:opacity-100 transition-all duration-300 ease-out transform group-hover:scale-105 flex items-center justify-center w-full h-full select-none">
                {partner.logo}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
