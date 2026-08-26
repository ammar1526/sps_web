import Image from "next/image";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <div className="group flex flex-col rounded-2xl bg-white p-6 shadow-[0_20px_45px_-15px_rgba(10,15,30,0.35)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_30px_55px_-15px_rgba(10,15,30,0.45)]">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#0070f3]/10 shadow-[0_0_20px_rgba(0,112,243,0.15)] transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(0,112,243,0.25)]">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-[#0a0f1e]">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-500 line-clamp-3">
        {description}
      </p>
      <a
        href="#"
        className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#0a0f1e]/15 px-4 py-2 text-sm font-medium text-[#0a0f1e] transition-all duration-300 hover:border-[#0070f3] hover:text-[#0070f3] group-hover:gap-3"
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
              Migration Services
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Our Cloud Classic practice has over 25 years of experience in the
              planning, design, deployment and support of IT systems. We
              specialize in the compute, storage and networking offerings from
              the following technology providers
            </p>
          </div>
        </div>
      </section>

      <div className="relative max-w-full z-10 mx-auto flow-root bg-white px-6 pb-20 sm:px-8 lg:px-12">
        <div className="grid w-full max-w-6xl mx-auto -mt-32 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            icon={
              <div className="relative h-6 w-6">
                <Image
                  src="/cloudmigration1.jpeg"
                  alt="VMware Cloud Icon"
                  fill
                  className="object-contain"
                />
              </div>
            }
            title="Migrate VMware Workload to Cloud"
            description="SPS offers a seamless service for migrating VMware workloads to IBM Cloud, enhancing scalability, flexibility, and cost-efficiency. Our tailored approach includes comprehensive assessment, planning, and execution."
          />
          <ServiceCard
            icon={
              <div className="relative h-6 w-6">
                <Image
                  src="/cloudmigration2.jpeg"
                  alt="Exchange Migration Icon"
                  fill
                  className="object-contain"
                />
              </div>
            }
            title="Migrate MS Exchange to Office 365"
            description="Move to Office 365 effortlessly with SPS. Our migration service ensures secure, minimal-downtime transitions, so you can quickly unlock the collaboration and productivity benefits of Office 365."
          />
          <ServiceCard
            icon={
              <div className="relative h-6 w-6">
                <Image
                  src="/cloudmigration3.jpeg"
                  alt="IBM Power Migration Icon"
                  fill
                  className="object-contain"
                />
              </div>
            }
            title="Migrate IBM Power to Cloud"
            description="SPS Team can help our customers to Migrate IBM Power on-prem workload including applications, data, users, and network to cloud."
          />
        </div>
      </div>
    </>
  );
}
