"use client";

interface Leader {
  initials: string;
  name: string;
  role: string;
}

const leaders: Leader[] = [
  { initials: "CJ", name: "Chris Johnson", role: "CEO & Founder" },
  { initials: "SJ", name: "Sarah Johnson", role: "CTO" },
  { initials: "MC", name: "Michael Chen", role: "VP of Operations" },
  { initials: "ED", name: "Emily Davis", role: "VP of Sales" },
];

interface Stat {
  value: string;
  label: string;
}

const stats: Stat[] = [
  { value: "25+", label: "Years of Experience" },
  { value: "500+", label: "Clients Served" },
  { value: "1000+", label: "Projects Completed" },
  { value: "150+", label: "Team Members" },
];

export default function LeadershipTeam() {
  return (
    <>
      <section className="bg-slate-50/50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Leadership Team
            </h2>
            <p className="text-slate-500 text-base">
              Meet the people driving our vision forward
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leaders.map((leader) => (
              <div
                key={leader.initials}
                className="bg-white border border-slate-100 rounded-2xl p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-in-out"
              >
                <div className="w-16 h-16 rounded-full bg-linear-to-br from-blue-900 to-blue-950 text-white text-base font-bold flex items-center justify-center mx-auto mb-4 shadow-md">
                  {leader.initials}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1">
                  {leader.name}
                </h3>
                <p className="text-sm text-blue-600 font-medium">
                  {leader.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative w-full overflow-hidden bg-linear-to-r from-blue-900 to-blue-950 border-b-2 border-blue-700">
        <div className="max-w-5xl mx-auto px-4 py-6 mt-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6 text-center mb-12">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-2">
                  {stat.value}
                </p>
                <p className="text-blue-100 text-sm font-medium uppercase tracking-widest">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
