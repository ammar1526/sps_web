import React from "react";

export default function SolutionsGrid() {
  const solutions = [
    {
      title: "Access Control",
      desc: "Robust multi-factor identity management and physical access control systems.",
    },
    {
      title: "Body Worn Camera Solution",
      desc: "End-to-end evidence management for public safety agencies.",
    },
    {
      title: "Critical Infrastructure",
      desc: "Securing SCADA systems with real-time network monitoring.",
    },
  ];

  return (
    <section className="py-20 container mx-auto px-6">
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-4xl font-bold">Our Strategic Solutions</h2>
        <a href="#" className="text-blue-600 font-semibold hover:underline">
          View all Solutions →
        </a>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {solutions.map((sol, i) => (
          <div
            key={i}
            className="p-8 bg-white border border-slate-200 rounded-xl transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-200/50 cursor-pointer group"
          >
            <div className="w-12 h-12 bg-blue-50 text-blue-600 flex items-center justify-center rounded-lg mb-6 transition-colors duration-300 group-hover:bg-blue-100">
              {i + 1}
            </div>
            <h3 className="text-xl font-bold mb-3">{sol.title}</h3>
            <p className="text-slate-600 mb-4">{sol.desc}</p>
            <button className="text-blue-950 font-semibold text-sm transition-all duration-300 ease-out group-hover:text-blue-600 inline-flex items-center gap-1">
              Details
              <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
