import Image from "next/image";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <div className="group flex flex-col rounded-2xl bg-white p-7 shadow-[0_20px_45px_-15px_rgba(10,15,30,0.35)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_30px_55px_-15px_rgba(10,15,30,0.45)]">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#0070f3]/10 shadow-[0_0_20px_rgba(0,112,243,0.15)] transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(0,112,243,0.25)]">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-[#0a0f1e]">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-500">
        {description}
      </p>
      <a
        href="#"
        className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#0a0f1e]/15 px-5 py-2.5 text-sm font-medium text-[#0a0f1e] transition-all duration-300 hover:border-[#0070f3] hover:text-[#0070f3] group-hover:gap-3"
      >
        Learn More
        <svg
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          />
        </svg>
      </a>
    </div>
  );
}

export default function Hero() {
  return (
    <>
      <section className="relative h-[70vh] overflow-hidden bg-[#0a0f1e] bg-[url('/DevOps-Herobg.png')] bg-cover bg-center bg-no-repeat">
        <div className="absolute inset-0 bg-linear-to-r from-[#0a0f1e] via-[#0a0f1e]/85 to-[#0a0f1e]/40" />

        <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-6 sm:px-8 lg:px-12">
          <div className="w-full max-w-4xl text-center">
            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              DevOps
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              DevOps services engineered to accelerate delivery through
              continuous integration, automation, and modern development
              practices.
            </p>
          </div>
        </div>
      </section>

      <div className="relative max-w-full z-10 mx-auto flow-root bg-white px-6 pb-20 sm:px-8 lg:px-12">
        <div className="grid w-full max-w-5xl mx-auto -mt-32 gap-6 sm:grid-cols-2">
          <ServiceCard
            icon={
              <div className="relative h-7 w-7">
                <Image
                  src="/cloudlogo1.jpeg"
                  alt="Cloud Icon"
                  fill
                  className="object-contain"
                />
              </div>
            }
            title="Cloud Application Development"
            description="Cloud application development with modern, scalable practices for products, resources, and core infrastructure."
          />
          <ServiceCard
            icon={
              <div className="relative h-7 w-7">
                <Image
                  src="/cloudlogo2.jpeg"
                  alt="Shield Icon"
                  fill
                  className="object-contain"
                />
              </div>
            }
            title="IT Ops and Support"
            description="IT Ops and Support for operational systems and support, solutions with customer onboarding, and change management."
          />
        </div>
      </div>
    </>
  );
}
