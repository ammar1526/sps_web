import Image from "next/image";

export default function ScheduleMeeting() {
  return (
    <section className="bg-[#0a1330] m-10 rounded-xl mb-10 drop-shadow-blue-900 drop-shadow-xl">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-20">
        <div>
          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
            Schedule a meeting with our Textile Executive
          </h2>
          <p className="mt-4 max-w-7xl text-sm leading-relaxed text-slate-300 md:text-base">
            Hashim is leading SPS&apos;s business growth in Textile sector by
            leveraging Ai, Cloud and Cybersecurity capabilites of SPS teams. He
            has also laid the foundation of Fabrico, an AI Based Visual
            Inspection startup focused in surface defect detection in weaving
            and knitting segments.
          </p>

          <a
            href="#"
            className="mt-8 inline-flex items-center rounded-full border-2 border-blue-400 bg-transparent px-7 py-3 text-sm font-semibold text-blue-400 transition-all duration-300 hover:bg-blue-400 hover:text-white hover:shadow-lg hover:shadow-blue-400/30"
          >
            Schedule an Appointment
          </a>
        </div>

        <div className="relative mx-auto h-72 w-72 sm:h-80 sm:w-80 lg:ml-auto lg:mr-0">
          <div className="relative h-full w-full overflow-hidden rounded-2xl border-4 border-blue-400/60 shadow-2xl shadow-blue-400/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-400/50">
            <Image
              src="/textilemeetingman.png"
              alt="DevOps Executive"
              fill
              className="object-cover object-top transition-transform duration-500 hover:scale-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
