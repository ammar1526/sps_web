import Image from "next/image";

const BENEFITS = [
  {
    icon: "/benefit1.png",
    title: "Real-time Information",
    description:
      "Access essential real-time information about your company instantly from any device, anywhere.",
  },
  {
    icon: "/benefit2.png",
    title: "One Platform",
    description:
      "Highlight areas for improvement and collaborate across departments—all from one centralized platform.",
  },
  {
    icon: "/benefit3.png",
    title: "Tailored Growth",
    description:
      "Systems specifically engineered for your unique business needs, ensuring streamlined operations.",
  },
];

export default function BenefitsSection() {
  return (
    <section className="bg-slate-50 px-4 py-12 sm:px-6 md:px-8 lg:px-12 xl:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl md:text-3xl">
            What are the benefits of BMS?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-500 sm:text-base md:text-lg">
            BMS offers more than traditional ERP solutions. Our system is
            tailored to your business needs so you can streamline operations and
            collaborate effectively.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon, title, description }) => (
            <div
              key={title}
              className="rounded-lg bg-white p-8 transition-shadow hover:shadow-md"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-white shadow-md">
                <Image
                  src={icon}
                  alt=""
                  width={56}
                  height={56}
                  className="object-contain hover:scale-110 transition-transform"
                />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900 sm:text-lg">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500 sm:text-base">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
