import React from "react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative w-full h-150 flex items-center bg-slate-900 overflow-hidden">
      <Image
        src="/Textileherobg.png"
        alt="Government Hero"
        fill
        className="object-cover opacity-20"
        priority
      />
      <div className="relative mt-20 z-10 container mx-auto px-6">
        <div className="max-w-2xl text-white">
          <span className="inline-block py-1 px-3 bg-[#7494ec6e] border-3 border-blue-500 rounded-full text-sm font-semibold mb-4">
            INDUSTRIALS
          </span>
          <h1 className="text-6xl font-bold bg-linear-to-r from-blue-500 to-blue-200 bg-clip-text text-transparent leading-tight mb-6 drop-shadow-xl">
            Textile
          </h1>
          <p className="text-sm mb-8 text-slate-100 w-3xl drop-shadow-xl">
            Transform your textile business for the digital age with our
            cutting-edge solutions. Embrace the future of the textile industry
            by integrating cybersecurity, Cloud computing, Artificial
            Intelligence (AI), and the Internet of Things (IoT) into your
            operations. Our comprehensive suite of services empowers you to
            enhance efficiency, optimize production, and protect your valuable
            data. Stay ahead of the competition and unlock new possibilities
            with digital transformation tailored to the unique needs of the
            textile sector. Elevate your business to new heights by embracing
            innovation today.
          </p>
          <div className="flex gap-4">
            <button className="bg-[#7494ec] text-slate-900 px-8 py-3 rounded-lg font-bold hover:bg-[#6884d3] transition cursor-pointer">
              Explore Our Solutions →
            </button>
            <button className="border border-white/30 text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition cursor-pointer">
              View Case Studies
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
