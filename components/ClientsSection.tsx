import React from "react";
import Image from "next/image";

interface ClientLogo {
  id: string;
  name: string;
  logoUrl: string;
}

const CLIENTS_DATA: ClientLogo[] = [
  {
    id: "maryland-judiciary",
    name: "Maryland Judiciary",
    logoUrl: "/logos/maryland-judiciary.jpg",
  },
  { id: "mychart", name: "MyChart", logoUrl: "/logos/mychart.png" },
  { id: "cibc", name: "CIBC", logoUrl: "/logos/cibc.png" },
  { id: "myeyeda", name: "MyEyeDr", logoUrl: "/logos/myeyedr.png" },
  {
    id: "metacoastal",
    name: "MetaCoastal",
    logoUrl: "/logos/metacoastal.webp",
  },
  {
    id: "anne-arundel",
    name: "Anne Arundel Community College",
    logoUrl: "/logos/anne-arundel.webp",
  },
  {
    id: "allied-bank",
    name: "Allied Bank",
    logoUrl: "/logos/allied-bank.webp",
  },
  {
    id: "askari-bank",
    name: "Askari Bank",
    logoUrl: "/logos/askari-bank.webp",
  },
  { id: "creyield", name: "CREyield", logoUrl: "/logos/creyield.jpg" },
  { id: "bakg", name: "bakg", logoUrl: "/logos/bakg.jpg" },
  { id: "brytemap", name: "Brytemap", logoUrl: "/logos/brytemap.webp" },
  {
    id: "comptroller-md",
    name: "Comptroller of Maryland",
    logoUrl: "/logos/comptroller-md.webp",
  },
  {
    id: "rockville-md",
    name: "Rockville Maryland",
    logoUrl: "/logos/rockville-md.webp",
  },
  { id: "dc-water", name: "DC Water", logoUrl: "/logos/dc-water.png" },
  {
    id: "md-human-services",
    name: "Maryland Department of Human Services",
    logoUrl: "/logos/md-human-services.webp",
  },
  { id: "doit", name: "DoIT Maryland", logoUrl: "/logos/doit.webp" },
  {
    id: "dept-justice",
    name: "Department of Justice",
    logoUrl: "/logos/dept-justice.webp",
  },
  {
    id: "md-state",
    name: "Maryland State Seal",
    logoUrl: "/logos/md-state.jpg",
  },
  { id: "flouracity", name: "Flouracity", logoUrl: "/logos/flouracity.webp" },
  {
    id: "first-midwest",
    name: "First Midwest Bank",
    logoUrl: "/logos/first-midwes.webp",
  },
  {
    id: "heart-health",
    name: "Heart Health Institute",
    logoUrl: "/logos/heart-health.jpg",
  },
  { id: "gatekeeper", name: "Gatekeeper", logoUrl: "/logos/gatekeeper.webp" },
  { id: "hamdard", name: "Hamdard", logoUrl: "/logos/hamdard.webp" },
  { id: "highmark", name: "Highmark Health", logoUrl: "/logos/highmark.webp" },
  { id: "m-electric", name: "M-Electric", logoUrl: "/logos/m-electric.webp" },
  {
    id: "hawaii-energy",
    name: "Hawaii Energy",
    logoUrl: "/logos/hawaii-energy.webp",
  },
  { id: "lasership", name: "LaserShip", logoUrl: "/logos/lasership.webp" },
  { id: "sbe", name: "SBE", logoUrl: "/logos/sbe.webp" },
  {
    id: "montgomery-schools",
    name: "Montgomery County Public Schools",
    logoUrl: "/logos/montgomery-schools.webp",
  },
  {
    id: "dgs",
    name: "DGS Department of General Services",
    logoUrl: "/logos/dgs.webp",
  },
  {
    id: "md-health",
    name: "Maryland Department of Health",
    logoUrl: "/logos/md-health.webp",
  },
  {
    id: "md-juvenile",
    name: "Maryland Department of Juvenile Services",
    logoUrl: "/logos/md-juvenile.webp",
  },
  { id: "mdot", name: "MDOT", logoUrl: "/logos/mdot.webp" },
  {
    id: "md-transportation",
    name: "Maryland Transportation Authority",
    logoUrl: "/logos/md-transportation.webp",
  },
  {
    id: "sha",
    name: "SHA State Highway Administration",
    logoUrl: "/logos/sha.webp",
  },
  { id: "srps", name: "SRPS", logoUrl: "/logos/srps.png" },
  { id: "ndc-tech", name: "NDC Tech", logoUrl: "/logos/ndc-tech.webp" },
  {
    id: "md-attorney",
    name: "Maryland Office of the Attorney General",
    logoUrl: "/logos/md-attorney.jpg",
  },
  {
    id: "physician-loan",
    name: "Physician Loan",
    logoUrl: "/logos/physician-loan.png",
  },
  {
    id: "spotsylvania",
    name: "Spotsylvania County",
    logoUrl: "/logos/spotsylvania.webp",
  },
  {
    id: "indiana-seal",
    name: "State of Indiana Seal",
    logoUrl: "/logos/indiana-seal.webp",
  },
  { id: "transunion", name: "TransUnion", logoUrl: "/logos/transunion.jpg" },
  {
    id: "total-vision",
    name: "Total Vision",
    logoUrl: "/logos/total-vision.jpg",
  },
  { id: "amplitude", name: "Amplitude", logoUrl: "/logos/amplitude.png" },
  { id: "vcu", name: "VCU", logoUrl: "/logos/vcu.png" },
  { id: "avnet", name: "Avnet", logoUrl: "/logos/avnet.webp" },
  {
    id: "keysight",
    name: "Keysight Technologies",
    logoUrl: "/logos/keysight.webp",
  },
  {
    id: "loudoun-county",
    name: "Loudoun County Virginia",
    logoUrl: "/logos/loudoun-county.webp",
  },
  { id: "univ", name: "UNIV", logoUrl: "/logos/univ.webp" },
  { id: "act-ps", name: "ACT PS", logoUrl: "/logos/act-ps.webp" },
  { id: "ibm", name: "IBM", logoUrl: "/logos/ibm.webp" },
  { id: "altria", name: "Altria", logoUrl: "/logos/altria.webp" },
  { id: "mandel", name: "Mandel", logoUrl: "/logos/mandel.webp" },
  { id: "telenor", name: "Telenor", logoUrl: "/logos/telenor.webp" },
  { id: "ufone", name: "Ufone", logoUrl: "/logos/ufone.webp" },
];

const LOOP_DATA = [...CLIENTS_DATA, ...CLIENTS_DATA, ...CLIENTS_DATA];

export default function CustomersPage() {
  return (
    <div className="bg-[#f8f9fa] flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-360 w-full text-center">
        <h1 className="text-3xl font-bold text-[#111827] tracking-tight sm:text-4xl">
          Customers we are proud to work with.
        </h1>
        <p className="mt-3 max-w-3xl mx-auto text-base text-[#4b5563] leading-relaxed">
          Our mission is to deliver compelling narratives, remarkable
          experiences, and outstanding results for our clients.
        </p>

        <div className="relative mt-10 overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-[#f8f9fa] via-[#f8f9fa]/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-[#f8f9fa] via-[#f8f9fa]/80 to-transparent z-10 pointer-events-none" />

          <div className="flex gap-4 animate-marquee">
            {LOOP_DATA.map((client, index) => (
              <div
                key={`${client.id}-${index}`}
                className="relative shrink-0 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 bg-white rounded-full border-4 border-blue-900 shadow-lg flex items-center justify-center p-3 transition-all duration-300 hover:scale-110 hover:shadow-2xl overflow-hidden"
              >
                <div className="relative w-full h-full">
                  <Image
                    src={client.logoUrl}
                    alt={`${client.name} logo`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 25vw, (max-width: 1024px) 16vw, 9vw"
                    className="object-contain"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.33%);
          }
        }

        .animate-marquee {
          display: flex;
          animation: marquee 60s linear infinite;
          width: max-content;
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
