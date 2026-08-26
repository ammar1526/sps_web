import Link from "next/link";

interface Product {
  name: string;
  tagline: string;
  description: string;
  href: string;
  badge?: string;
  icon: React.ReactNode;
}

const products: Product[] = [
  {
    name: "Azalio",
    tagline: "Workforce Operations Platform",
    description:
      "Keep your frontline employees happy. Reward employees, track engagement, and manage workforce operations seamlessly.",
    href: "https://www.azal.io/",
    badge: "Live",
    icon: (
      <svg
        className="w-6 h-6 text-blue-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
  },
  {
    name: "MYID Self Verify",
    tagline: "Corporate Identity Management",
    description:
      "Manage. Protect. Learn. MYID helps organizations allow their employees to manage their corporate identity through a secure, easy-to-use mobile application.",
    href: "https://www.myidselfverify.com/",
    badge: "Live",
    icon: (
      <svg
        className="w-6 h-6 text-blue-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"
        />
      </svg>
    ),
  },
  {
    name: "CSM",
    tagline: "Cybersecurity Management",
    description:
      "Augment security management by standardizing around NIST. Identify, Protect, Detect, Respond, and Recover across People, Processes & Technology.",
    href: "#",
    badge: "Live",
    icon: (
      <svg
        className="w-6 h-6 text-blue-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
        />
      </svg>
    ),
  },
  {
    name: "BMS",
    tagline: "Business Management System",
    description:
      "Get real-time insights into every aspect of your company's performance, optimize processes, and streamline business operations.",
    href: "/BMS",
    badge: "Live",
    icon: (
      <svg
        className="w-6 h-6 text-blue-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"
        />
      </svg>
    ),
  },
  {
    name: "GateKeyper",
    tagline: "Equipment Safety Verification",
    description:
      "Leveraging AI, Cloud, Cybersecurity and IoT to verify operator knowledge before granting equipment access. Integrates with any telematics system.",
    href: "#",
    badge: "Live",
    icon: (
      <svg
        className="w-6 h-6 text-blue-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
  {
    name: "CREyield",
    tagline: "Real Estate Intelligence",
    description:
      "Enable owners and investors in every concern regarding real estate. Gain insights on market fluctuations, valuate property, and manage tax appeals.",
    href: "#",
    badge: "Award-winning",
    icon: (
      <svg
        className="w-6 h-6 text-blue-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
  },
  {
    name: "MyHealthChart",
    tagline: "Patient Health Management",
    description:
      "Help patients manage and communicate their personal health data to Healthcare Professionals anytime and anywhere.",
    href: "#",
    badge: "Award-winning",
    icon: (
      <svg
        className="w-6 h-6 text-blue-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
  },
  {
    name: "AIMY",
    tagline: "AI Companion for Wellbeing",
    description:
      "IBM Watson Build Challenge 2018 recipient. An interactive device that holds conversations via voice to support those who suffer from depression and loneliness.",
    href: "#",
    icon: (
      <svg
        className="w-6 h-6 text-blue-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
      </svg>
    ),
  },
];

export default function StartupProducts() {
  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_20%_50%,rgba(14,79,163,0.04),transparent)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_30%_at_80%_30%,rgba(0,151,167,0.03),transparent)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="bg-blue-50 border border-blue-200 text-blue-600 text-[11px] font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full mb-4 inline-flex">
            Our Startups
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Digital Solutions We have Built
          </h2>
          <p className="max-w-2xl mx-auto text-gray-500 text-sm md:text-base font-medium">
            From strategy to execution — AI-powered products built for
            corporates & startups
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link
              key={product.name}
              href={product.href}
              target={product.href.startsWith("http") ? "_blank" : undefined}
              rel={
                product.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="group relative rounded-2xl p-6 bg-white border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(14,79,163,0.06)] flex flex-col h-full min-h-95"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shadow-xs group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors duration-300">
                  {product.icon}
                </div>
                {product.badge && (
                  <span
                    className={`text-[10px] font-bold px-3 py-1 rounded-full border ${
                      product.badge === "Live"
                        ? "bg-blue-50 border-blue-200 text-blue-600"
                        : "bg-blue-100 border-blue-300 text-blue-800"
                    }`}
                  >
                    {product.badge}
                  </span>
                )}
              </div>

              <div className="flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-900 transition-colors duration-200">
                  {product.name}
                </h3>
                <p className="text-xs font-semibold text-blue-600 mb-4 tracking-wide uppercase">
                  {product.tagline}
                </p>
                <p className="text-sm text-gray-500 leading-relaxed flex-1">
                  {product.description}
                </p>
              </div>

              <div className="relative mt-6 pt-4">
                <div className="absolute top-0 left-0 h-0.5 w-full bg-slate-200 group-hover:bg-linear-to-r group-hover:from-cyan-400 group-hover:via-blue-400 group-hover:to-cyan-300 transition-all duration-700">
                  <div className="absolute top-0 left-0 h-full w-full bg-linear-to-r from-transparent via-white/60 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                </div>
                <div className="flex items-center justify-between text-blue-900 font-bold text-xs pt-1">
                  <span className="group-hover:text-blue-600 transition-colors duration-200">
                    View App
                  </span>
                  <svg
                    className="w-4 h-4 text-blue-900 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-200"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
