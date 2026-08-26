import Image from "next/image";
import { Sparkles, Wifi, RefreshCw } from "lucide-react";

export default function GenSection() {
  return (
    <section className="mx-4 my-8 sm:mx-8 sm:my-10 md:mx-12 md:my-12 lg:mx-20 lg:my-16 xl:mx-30 xl:my-20">
      <div className="rounded-2xl bg-[#0d1b3d] shadow-lg overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-10 text-white sm:px-8 sm:py-12 md:px-10 md:py-16 lg:px-12 lg:py-20">
            <div className="flex items-center gap-2 text-xs tracking-wider text-blue-300">
              <Sparkles size={14} />
              NEXT-GEN INTEGRATION
            </div>

            <h2 className="mt-4 text-xl font-semibold sm:text-2xl md:text-3xl">
              Integrated Content Management System
            </h2>

            <p className="mt-6 leading-relaxed text-slate-300 text-sm sm:text-base">
              With BMS now companies can manage their products and services
              right in BMS and create website content that will be published
              with just one click.
            </p>

            <p className="mt-4 leading-relaxed text-slate-300 text-sm sm:text-base">
              No more need for full-time technical resources to manage the
              website. Empower your marketing team to launch updates instantly.
            </p>

            <div className="mt-8 flex flex-col gap-3 text-sm">
              <div className="flex items-center gap-2 text-slate-200">
                <Wifi size={16} className="text-blue-300 shrink-0" />
                One-click Deployment
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <RefreshCw size={16} className="text-blue-300 shrink-0" />
                Real-time Sync
              </div>
            </div>
          </div>

          <div className="relative min-h-64 sm:min-h-80 md:min-h-100">
            <Image
              src="/bms-screen2.png"
              alt="Circuit board integration graphic"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
