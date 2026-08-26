export default function Hero() {
  return (
    <section className="relative bg-linear-to-r from-slate-950 to-blue-950 px-4 mt-20 py-20 md:px-12 md:py-24 overflow-hidden">
      <div className="absolute right-0 top-0 h-full w-[60%] md:w-[50%] lg:w-[45%] pointer-events-none">
        <div
          className="h-full w-full opacity-30 bg-black mask-image-radial-gradient"
          style={{
            backgroundImage: `url('/network-bg.png')`,
            backgroundSize: "cover",
            backgroundPosition: "right center",
            backgroundRepeat: "no-repeat",
            maskImage: "linear-gradient(to left, black 60%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to left, black 60%, transparent 100%)",
            mixBlendMode: "screen",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <h1 className="text-4xl font-bold leading-[1.15] tracking-[-0.02em] text-slate-200 md:text-[48px] md:leading-14">
          SMaaS
        </h1>

        <p className="mt-1 font-['Inter'] text-sm font-medium tracking-wide text-slate-300 md:text-base">
          (Security Management as a Service)
        </p>

        <div className="mt-4 h-1 w-26 bg-[#41befd]" />

        <p className="mt-6 max-w-2xl font-['Inter'] text-base leading-6 text-white/70 md:text-lg md:leading-7">
          Securing the modern enterprise through managed visibility, expert
          architectural design, and industrial-grade security testing.
        </p>
      </div>
    </section>
  );
}
