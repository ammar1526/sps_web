"use client";

export default function StoryHero() {
  return (
    <>
      <section className="relative w-full overflow-hidden bg-[#0a0f1e] pt-32 pb-16 mt-10">
        <div
          className="absolute inset-0 opacity-70"
          style={{
            background:
              "linear-gradient(135deg, #0a0f1e 0%, #0e1f42 45%, #1d4ed8 100%)",
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <p className="text-blue-300 text-xs font-semibold uppercase tracking-widest mb-3">
            <span className="text-blue-300">Home</span>
            <span className="text-slate-500 mx-2">/</span>
            <span className="text-white">About Us</span>
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Our Story
          </h1>
          <p className="text-slate-300 text-base md:text-lg max-w-2xl leading-relaxed">
            Over 25 years of delivering innovative technology solutions that
            transform businesses.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 ease-in-out">
              <div className="w-12 h-12 rounded-xl bg-linear-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center mb-5">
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
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">
                Our Mission
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                To empower organizations with innovative technology solutions
                that drive efficiency, security, and growth. We are committed to
                delivering excellence through our expertise in AI, cloud
                computing, cybersecurity, and digital transformation.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 ease-in-out">
              <div className="w-12 h-12 rounded-xl bg-linear-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center mb-5">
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
                    d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                  />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">
                Our Vision
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                To be the leading technology partner for organizations seeking
                digital transformation, recognized for our innovation,
                integrity, and commitment to client success. We envision a
                future where technology enables every business to reach its full
                potential.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
