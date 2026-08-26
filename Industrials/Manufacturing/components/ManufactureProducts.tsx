import Image from "next/image";
import { Manrope, Inter } from "next/font/google";

const display = Manrope({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

export default function ManufacturingCybersecurity() {
  return (
    <>
      <div className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1
            style={{ fontFamily: "var(--font-display)" }}
            className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Our Product for Manufacturing
          </h1>
          <p
            style={{ fontFamily: "var(--font-body)" }}
            className="mt-3 text-sm text-slate-600 sm:text-base"
          >
            Explore Manufacturing products we provide across our core practices
          </p>
        </div>
      </div>

      <section
        className={`${display.variable} ${body.variable} relative w-full overflow-hidden bg-blue-950 px-4 py-12 sm:px-6 lg:px-8`}
      >
        <div className="absolute inset-0">
          <Image
            src="/ManufactureProduct.png"
            alt="Manufacturing background"
            fill
            className="object-cover opacity-50"
            quality={100}
            priority
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-105 w-180 -translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-80 w-[320px] translate-x-1/3 translate-y-1/3 rounded-full bg-blue-500/10 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.25] bg-[linear-gradient(to_right,#1e3a8a_1px,transparent_1px),linear-gradient(to_bottom,#1e3a8a_1px,transparent_1px)] [bg-size:64px_64px] mask-[radial-gradient(ellipse_at_center,black,transparent_80%)]"
        />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
          <button
            type="button"
            style={{ fontFamily: "var(--font-body)" }}
            className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-blue-600 to-blue-500 px-8 py-3 text-sm font-bold text-white shadow-[0_0_35px_-6px_rgba(59,130,246,0.65)] outline-none transition-transform duration-300 hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950 sm:text-base"
          >
            Cybersecurity
          </button>

          <div className="mt-10 w-full max-w-sm rounded-3xl border-2 border-blue-700/60 bg-linear-to-b from-blue-900/70 to-blue-950/80 p-8 shadow-[0_25px_70px_-20px_rgba(0,15,60,0.7)] backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-blue-500/80 hover:shadow-[0_30px_80px_-20px_rgba(59,130,246,0.5)]">
            <div className="relative mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-blue-500/10 ring-2 ring-blue-400/40 overflow-hidden">
              <Image
                src="/Verifyicon.png"
                alt="Verify icon"
                fill
                className="object-cover scale-110"
              />
            </div>

            <h3
              style={{ fontFamily: "var(--font-display)" }}
              className="mt-6 text-center text-xl font-bold text-white"
            >
              Verify
            </h3>
            <p
              style={{ fontFamily: "var(--font-body)" }}
              className="mt-1 text-center text-sm text-blue-200"
            >
              IBM Security Verify
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
