import Image from "next/image";

const PRICING_ROWS = [
  {
    tier: "Architecture Review & Technology Assessment",
    description:
      "Review your current network packet broker and bypass switch visibility implementation and make recommendations to improve your ROI",
    one: "No charge (up to 1 day)",
    mid: "No charge (up to 1 day)",
    high: "No charge (up to 1 day)",
    cloud: "No charge (up to 1 day)",
  },
  {
    tier: "Installation, Design & Deployment Services",
    description:
      "Design, Deploy & Integrate Visibility solutions for your organization",
    one: "$50k",
    mid: "$150k",
    high: "$300k",
    cloud: "TBA",
  },
];

export default function ServiceContent() {
  return (
    <section className="bg-linear-to-b from-blue-50 to-white px-4 py-16 sm:px-6 md:px-8 lg:px-12 xl:px-20">
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="relative overflow-hidden rounded-xl bg-linear-to-r from-slate-900 via-blue-900 to-blue-700 px-6 py-5 shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20">
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
          <div className="relative flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Network Visibility Design & Implementation Services
            </h2>
            <span className="hidden rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blue-200 sm:inline-block">
              Expert Consultation
            </span>
          </div>
        </div>

        <div className="group rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/60 md:p-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2">
                <div className="h-1 w-8 rounded-full bg-linear-to-r from-blue-600 to-blue-400"></div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                  Modernizing Your Network Visibility
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                From enterprise data center infrastructure to cloud and hybrid
                cloud architectures, SPS are experts at design and deployment of
                network packet brokers, bypass switches, and network TAPs for
                more efficient packet inspection and monitoring.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                If you are refreshing or upgrading your network or security
                infrastructure, SPS can manage your network visibility
                architecture, from pre-sales through final deployment. SPS has
                specific expertise with inline and high availability (HA) packet
                inspection.
              </p>
            </div>
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="relative h-45 w-90 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/netdesign.png"
                  alt="Network visibility infrastructure diagram"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm transition-all duration-300 hover:shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full min-w-225 border-collapse text-left text-sm">
              <thead>
                <tr className="bg-linear-to-r from-blue-50 to-blue-100/50">
                  <th className="px-4 py-4 font-semibold text-slate-700 first:pl-6">
                    Service
                  </th>
                  <th className="px-4 py-4 font-semibold text-slate-700 min-w-50">
                    Description
                  </th>
                  <th className="px-4 py-4 font-semibold text-slate-700 whitespace-nowrap">
                    One Data Center
                  </th>
                  <th className="px-4 py-4 font-semibold text-slate-700 whitespace-nowrap">
                    Two to Ten Data Centers
                  </th>
                  <th className="px-4 py-4 font-semibold text-slate-700 whitespace-nowrap">
                    More than Ten Data Centers
                  </th>
                  <th className="px-4 py-4 font-semibold text-slate-700 whitespace-nowrap last:pr-6">
                    Cloud or Hybrid Cloud
                  </th>
                </tr>
              </thead>
              <tbody>
                {PRICING_ROWS.map((row, index) => (
                  <tr
                    key={row.tier}
                    className={`border-t border-blue-100 transition-all duration-200 hover:bg-blue-50/50 ${
                      index % 2 === 0 ? "bg-white" : "bg-blue-50/20"
                    }`}
                  >
                    <td className="px-4 py-5 font-medium text-slate-800 first:pl-6">
                      {row.tier}
                    </td>
                    <td className="px-4 py-5 text-slate-600 leading-relaxed">
                      {row.description}
                    </td>
                    <td className="px-4 py-5 font-semibold text-blue-600 whitespace-nowrap">
                      {row.one}
                    </td>
                    <td className="px-4 py-5 font-semibold text-blue-600 whitespace-nowrap">
                      {row.mid}
                    </td>
                    <td className="px-4 py-5 font-semibold text-blue-600 whitespace-nowrap">
                      {row.high}
                    </td>
                    <td className="px-4 py-5 font-semibold text-blue-600 whitespace-nowrap last:pr-6">
                      {row.cloud}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/60 md:p-8">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-sm font-semibold text-slate-800">
              Supported Platforms:
            </h3>
            <div className="flex flex-wrap gap-3">
              {["Keysight", "Gigamon"].map((platform) => (
                <span
                  key={platform}
                  className="rounded-full bg-linear-to-r from-blue-50 to-blue-100/50 px-5 py-2 text-sm font-medium text-blue-700 shadow-sm transition-all duration-200 hover:scale-105 hover:bg-blue-100 hover:shadow-md"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
