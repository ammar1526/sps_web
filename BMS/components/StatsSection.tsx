const STATS = [
  { value: "500+", label: "Clients" },
  { value: "2k+", label: "Deployments" },
  { value: "15", label: "Global Locations" },
];

export default function StatsSection() {
  return (
    <section className="bg-[#0a1330] px-8 py-20 text-center md:px-16">
      <span className="inline-block rounded-full border border-slate-500/60 px-4 py-1 text-xs tracking-wider text-slate-300">
        EXCELLENCE SINCE 2006
      </span>

      <p className="mx-auto mt-6 max-w-xl text-lg text-white md:text-xl">
        20 years of building digital products and we are{" "}
        <span className="italic text-slate-400">just getting started!</span>
      </p>

      <div className="mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-8">
        {STATS.map(({ value, label }) => (
          <div key={label}>
            <div className="text-3xl font-semibold text-white md:text-4xl">
              {value}
            </div>
            <div className="mt-1 text-sm text-slate-400">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
