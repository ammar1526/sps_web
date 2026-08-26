import Image from "next/image";

interface Client {
  name: string;
  logo: string;
}

const clients: Client[] = [
  { name: "Allied Bank", logo: "/logos/allied-bank.webp" },
  { name: "Askari Bank", logo: "/logos/askari-bank.webp" },
  { name: "BMO", logo: "/logos/BMO.png" },
  { name: "CIBC", logo: "/logos/cibc.png" },
  { name: "LEGG MASON", logo: "/logos/leggmason.png" },
  { name: "MBNA", logo: "/logos/mbna.png" },
  { name: "Physician Loan", logo: "/logos/physician-loan.png" },
  { name: "TransUnion", logo: "/logos/transunion.jpg" },
  { name: "Wells Fargo", logo: "/logos/wellsfargo.png" },
];

export default function Customers() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
        <h2 className="text-center text-2xl font-bold text-[#0a0f1e] sm:text-3xl">
          Customers we are proud to work with
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-slate-500 sm:text-base">
          Our mission is to deliver compelling narratives, remarkable
          experiences, and outstanding results for our clients.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-12">
          {clients.map((client) => (
            <div
              key={client.name}
              className="group flex h-32 w-32 cursor-pointer items-center justify-center rounded-full border-4 border-blue-900 bg-white p-2 transition-transform duration-300 hover:scale-110"
            >
              <div className="relative h-full w-full overflow-hidden rounded-full">
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
