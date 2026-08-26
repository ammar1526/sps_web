import Image from "next/image";

export default function ServiceContent() {
  return (
    <section className="bg-linear-to-b from-blue-50 to-white px-4 py-16 sm:px-6 md:px-8 lg:px-12 xl:px-20">
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="relative overflow-hidden rounded-xl bg-linear-to-r from-slate-900 via-blue-900 to-blue-700 px-6 py-5 shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20">
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
          <div className="relative flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Keysight IxNetwork Training Services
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
                  Highlights:
                </h3>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5  shrink-0 rounded-full bg-blue-500"></span>
                  Offers test coverage from 1G to 800G Ethernet
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5  shrink-0 rounded-full bg-blue-500"></span>
                  Generates traffic flows that mimic realistic user applications
                  and scenarios
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"></span>
                  Works smoothly in virtualized network environments, and runs
                  from any commercially available compute environment
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"></span>
                  Delivers end-to-end test system automation
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"></span>
                  Provides comprehensive protocol coverage for
                  routing/switching, multiprotocol label switching (MPLS),
                  broadband access, industrial Ethernet (IE), data center
                  networking, and software-defined networking (SDN)
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 -shrink-0 rounded-full bg-blue-500"></span>
                  Performs rapid isolation of service violations, including
                  thorough traffic-flow analysis
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"></span>
                  Emulates a blend of real-world application traffic used on
                  today&apos;s networks
                </li>
              </ul>
            </div>
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="relative h-45 w-140 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/keysightDetailed.png"
                  alt="Network visibility infrastructure diagram"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
