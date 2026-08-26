"use client";

import { JSX } from "react";

interface Milestone {
  year: string;
  badge: string;
  title: string;
  description: string;
  side: "left" | "right";
}

const milestones: Milestone[] = [
  {
    year: "1998",
    badge: "98",
    title: "Founded",
    description: "SPS was established in Rockville, Maryland USA",
    side: "left",
  },
  {
    year: "2005",
    badge: "05",
    title: "Expansion",
    description: "Opened development center in South Asia, PK",
    side: "right",
  },
  {
    year: "2012",
    badge: "12",
    title: "Cloud Era",
    description: "Launched cloud services division",
    side: "left",
  },
  {
    year: "2018",
    badge: "18",
    title: "AI Initiative",
    description: "Introduced AI and automation solutions",
    side: "right",
  },
  {
    year: "2023",
    badge: "23",
    title: "Global Reach",
    description: "Expanded to serve clients worldwide",
    side: "left",
  },
];

interface CoreValue {
  title: string;
  description: string;
  icon: JSX.Element;
}

const coreValues: CoreValue[] = [
  {
    title: "Excellence",
    description: "We strive for excellence in every project we undertake",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Integrity",
    description: "We operate with transparency and ethical standards",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21s-7-4.35-9-8.5C1.5 8.5 3.5 5.5 7 5.5c2 0 3.5 1 5 3 1.5-2 3-3 5-3 3.5 0 5.5 3 4 7-2 4.15-9 8.5-9 8.5z"
        />
      </svg>
    ),
  },
  {
    title: "Collaboration",
    description: "We believe in the power of teamwork and partnership",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <circle cx="8" cy="9" r="3" />
        <circle cx="16" cy="9" r="3" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 20c0-3 2.5-5 5-5s5 2 5 5M11 20c0-3 2.5-5 5-5s5 2 5 5"
        />
      </svg>
    ),
  },
  {
    title: "Innovation",
    description: "We embrace new ideas and cutting-edge technologies",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 18h6M10 21h4M12 3a6 6 0 016 6c0 2.5-1.5 4-2.5 5-.6.6-1 1.4-1 2.25H9.5c0-.85-.4-1.65-1-2.25-1-1-2.5-2.5-2.5-5a6 6 0 016-6z"
        />
      </svg>
    ),
  },
];

export default function OurJourney() {
  return (
    <>
      <section className="bg-slate-50/50 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Our Journey
            </h2>
            <p className="text-slate-500 text-base">
              Key milestones in our growth and evolution
            </p>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-blue-200 -translate-x-1/2" />

            <div className="md:hidden absolute left-5 top-0 bottom-0 w-px bg-blue-200" />

            <div className="space-y-8 md:space-y-10">
              {milestones.map((m) => (
                <div
                  key={m.year}
                  className="relative grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4 md:gap-0"
                >
                  <div className="md:hidden absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-linear-to-br from-blue-500 to-blue-700 text-white text-xs font-bold flex items-center justify-center shadow-md z-10">
                    {m.badge}
                  </div>

                  <div
                    className={`pl-16 md:pl-0 ${m.side === "left" ? "md:flex md:justify-end md:pr-10" : "hidden md:block"}`}
                  >
                    {m.side === "left" && (
                      <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 ease-in-out w-full md:max-w-sm">
                        <p className="text-blue-600 font-bold text-sm mb-1">
                          {m.year}
                        </p>
                        <h3 className="text-lg font-bold text-slate-900 mb-1.5">
                          {m.title}
                        </h3>
                        <p className="text-sm text-slate-500 leading-relaxed">
                          {m.description}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="hidden md:flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-linear-to-br from-blue-500 to-blue-700 text-white text-sm font-bold flex items-center justify-center shadow-md ring-4 ring-slate-50/50 z-10">
                      {m.badge}
                    </div>
                  </div>

                  <div
                    className={`pl-16 md:pl-0 ${m.side === "right" ? "md:flex md:justify-start md:pl-10" : "hidden md:block"}`}
                  >
                    {m.side === "right" && (
                      <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 ease-in-out w-full md:max-w-sm">
                        <p className="text-blue-600 font-bold text-sm mb-1">
                          {m.year}
                        </p>
                        <h3 className="text-lg font-bold text-slate-900 mb-1.5">
                          {m.title}
                        </h3>
                        <p className="text-sm text-slate-500 leading-relaxed">
                          {m.description}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Our Core Values
            </h2>
            <p className="text-slate-500 text-base">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="bg-slate-50 border border-slate-100 rounded-2xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-in-out"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
