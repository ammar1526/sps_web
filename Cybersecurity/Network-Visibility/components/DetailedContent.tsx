import Image from "next/image";

const CONFIG_STEPS = [
  "Validate physical cabling against diagrams and documentation.",
  "Update aggregation, filtering, and load balancing configurations, adding any new networks and/or protocols requiring security inspection, and removing such criteria that no longer exist in your environment.",
  "Review your configuration with respect to your TLS/SSL decryption services.",
];

const TEST_TRAFFIC_ITEMS = [
  "Your security inspection and monitoring capability.",
  "Network connectivity.",
  "Application performance.",
];

const PRICING_ROWS = [
  {
    tier: "Level 1: Basic Health Check",
    description:
      "Documentation review, software and license updates, syslog and SNMP validation, authentication set-up",
    one: "$2k",
    mid: "$4k",
    high: "$6k",
  },
  {
    tier: "Level 2: Configuration Review & Testing",
    description:
      "Network packet broker (NPB) configuration validation and testing, post-testing recommendations, and best-practices summary",
    one: "$30k",
    mid: "$60k",
    high: "$90k",
  },
  {
    tier: "Level 3: Comprehensive Documentation & Training",
    description:
      "Re-document and re-diagram network visibility infrastructure, outline failure scenarios and remedies, and demonstrate benefits of bypass switches, HA, and advanced features; advanced end-user training for an additional charge",
    one: "$10k",
    mid: "$15k",
    high: "$20k",
  },
];

export default function ServiceContent() {
  return (
    <section className="bg-linear-to-b from-blue-50 to-white px-4 py-16 sm:px-6 md:px-8 lg:px-12 xl:px-20">
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="relative overflow-hidden rounded-xl bg-linear-to-r from-slate-900 via-blue-900 to-blue-700 px-6 py-5 shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20">
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/5 to-transparent"></div>
          <div className="relative">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              SPS Network Visibility Operations Services
            </h2>
          </div>
        </div>

        <div className="group rounded-xl border border-blue-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/60 md:p-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2">
                <div className="h-1 w-8 rounded-full bg-blue-600"></div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                  Basic Health Check
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                SPS will review your network visibility solutions support
                documentation (run book) and diagrams. This will enable a
                validation of your network packet broker and/or bypass switches
                solution with respect to your network environment and security
                infrastructure.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                This service includes assistance with license file and
                software/firmware updates. In addition, we will review the
                configuration of NTP, Syslog, SNMP, and authentication services.
              </p>
            </div>
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="relative h-48 w-48 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/health-check.png"
                  alt="Health check status illustration"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="group rounded-xl border border-blue-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/60 md:p-8">
          <div className="flex items-center gap-2">
            <div className="h-1 w-8 rounded-full bg-blue-600"></div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-blue-600">
              Configuration Review & Testing
            </h3>
          </div>

          <div className="mt-6 grid gap-8 md:grid-cols-3">
            <div className="md:col-span-2">
              <p className="text-sm leading-relaxed text-slate-600">
                With this second-tier service, SPS will help you optimize your
                existing configuration. We will:
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
                {CONFIG_STEPS.map((step, index) => (
                  <li key={step} className="flex items-start gap-2">
                    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[10px] font-semibold text-blue-600">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm leading-relaxed text-slate-600">
                Next, SPS will help you design and generate test traffic to
                validate the following:
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
                {TEST_TRAFFIC_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-center justify-center gap-6">
              <div className="relative h-40 w-40 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/config1.png"
                  alt="Security inspection illustration"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="relative h-40 w-40 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/config2.png"
                  alt="Laptop security illustration"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="group rounded-xl border border-blue-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/60 md:p-8">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100">
              <svg
                className="h-5 w-5 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm leading-relaxed text-slate-600">
                We will manage and direct maintenance change windows for
                configuration updates and testing.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                As the final step in this service, SPS will document
                post-testing recommendations, including: a basic end-user
                configuration guide; outlining best-practices for your security;
                and network operations teams.
              </p>
            </div>
          </div>
        </div>

        <div className="group rounded-xl border border-blue-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/60 md:p-8">
          <div className="flex items-center gap-2">
            <div className="h-1 w-8 rounded-full bg-blue-600"></div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-blue-600">
              Comprehensive Documentation and Training
            </h3>
          </div>
          <div className="mt-4 space-y-3">
            <p className="text-sm leading-relaxed text-slate-600">
              As a top-level service, SPS will re-document and re-diagram your
              network visibility infrastructure, consolidating and summarizing
              where possible to eliminate redundancies. This documentation
              includes failure scenarios and remedies, demonstrates the value of
              bypass switches and inline high availability (HA) configurations,
              as well as an overview of any network packet broker (NPB) advanced
              features.
            </p>
            <div className="rounded-lg bg-blue-50/50 p-4 border border-blue-100">
              <p className="text-sm leading-relaxed text-slate-600">
                <span className="font-semibold text-blue-600">💡 Note:</span>{" "}
                Advanced end-user training sessions are offered for an
                additional charge.
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-blue-200 bg-white shadow-md transition-all duration-300 hover:shadow-xl hover:shadow-blue-100/60">
          <div className="bg-linear-to-r from-blue-600 to-blue-800 px-6 py-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
              Pricing & Service Tiers
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-180 border-collapse text-left text-sm">
              <thead>
                <tr className="bg-linear-to-r from-blue-50 to-blue-100/50">
                  <th className="px-4 py-3 font-semibold text-slate-700">
                    Service Tier
                  </th>
                  <th className="px-4 py-3 font-semibold text-slate-700">
                    Description
                  </th>
                  <th className="px-4 py-3 font-semibold text-slate-700">
                    One Data Center
                  </th>
                  <th className="px-4 py-3 font-semibold text-slate-700">
                    Two to Ten Data Centers
                  </th>
                  <th className="px-4 py-3 font-semibold text-slate-700">
                    More than Ten Data Centers
                  </th>
                </tr>
              </thead>
              <tbody>
                {PRICING_ROWS.map((row, index) => (
                  <tr
                    key={row.tier}
                    className={`border-t border-blue-100 transition-all duration-200 hover:bg-blue-50/70 hover:shadow-inner ${
                      index % 2 === 0 ? "bg-white" : "bg-blue-50/20"
                    }`}
                  >
                    <td className="px-4 py-4 font-medium text-slate-800">
                      {row.tier}
                    </td>
                    <td className="px-4 py-4 text-slate-600">
                      {row.description}
                    </td>
                    <td className="px-4 py-4 font-semibold text-blue-600">
                      {row.one}
                    </td>
                    <td className="px-4 py-4 font-semibold text-blue-600">
                      {row.mid}
                    </td>
                    <td className="px-4 py-4 font-semibold text-blue-600">
                      {row.high}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="group rounded-xl border border-blue-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/60 md:p-8">
          <h3 className="text-sm font-semibold text-slate-800">
            Supported Platforms:
          </h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {["Keysight", "Gigamon"].map((platform) => (
              <span
                key={platform}
                className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition-all duration-200 hover:bg-blue-100 hover:scale-105"
              >
                {platform}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
