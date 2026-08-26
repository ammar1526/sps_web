export default function ContactHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0a0f1e] pt-36 pb-20">
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background:
            "linear-gradient(135deg, #0a0f1e 0%, #0e1f42 50%, #1d4ed8 100%)",
        }}
      />
      <div className="relative z-10 mt-6 max-w-7xl mx-auto px-6 lg:px-8">
        <p className="text-blue-400 text-xs font-semibold uppercase tracking-widest mb-3">
          Home / Contact Us
        </p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          Contact Us
        </h1>
      </div>
    </section>
  );
}
