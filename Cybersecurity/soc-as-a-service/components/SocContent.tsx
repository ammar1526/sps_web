"use client";

import Image from "next/image";
import {
  Shield,
  Search,
  Activity,
  AlertTriangle,
  Zap,
  Server,
  ArrowRight,
} from "lucide-react";

const SocPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <section className="relative bg-linear-to-br from-blue-900 via-blue-800 to-indigo-900 text-white overflow-hidden">
        <div className="absolute bottom-0 right-0 w-1/2 h-full opacity-10 md:opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzR2LTJoLTR2Mmgyek0zMCAzNHYtMmgtNHYyaDJ6TTI0IDM0di0yaC00djJoMnoiLz48L2c+PC9nPjwvc3ZnPg==')] bg-repeat bg-size-[60px_60px]"></div>
        </div>
      </section>

      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase">
                <Activity className="w-3.5 h-3.5" /> Why Outsource?
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                Why organizations{" "}
                <span className="text-blue-600">fail the threat</span> in our
                class?
              </h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                <p>
                  Organizations today face an overwhelming number of threats.
                  From the latest zero-day vulnerabilities to sophisticated
                  ransomware attacks, the challenge is not just about having
                  security tools, but having the right expertise to utilize them
                  effectively.
                </p>
                <p>
                  Many businesses struggle to find and retain skilled
                  cybersecurity professionals, often leaving their systems
                  vulnerable to attacks that could have been prevented. The cost
                  of building an in-house SOC (Security Operations Center) is
                  prohibitively high, requiring significant investment in
                  infrastructure, tools, and continuous training.
                </p>
              </div>
            </div>
            <div className="flex-1 w-full h-64 lg:h-80 relative rounded-2xl overflow-hidden shadow-xl group">
              <Image
                src="/socimage1.jpg"
                alt="Security Operations Center Analyst"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-blue-900/0 transition-colors duration-300"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1 order-2 lg:order-1 w-full h-72 lg:h-80 relative rounded-2xl overflow-hidden shadow-xl group">
              <Image
                src="/socimage2.jpg"
                alt="Security Operations Center as a Service Abstract"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-indigo-900/20 group-hover:bg-indigo-900/0 transition-colors duration-300"></div>
            </div>
            <div className="flex-1 order-1 lg:order-2 space-y-6">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase">
                <Zap className="w-3.5 h-3.5" /> Always On
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                We&apos;ve Got You{" "}
                <span className="text-blue-600">Covered</span>
              </h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                <p>
                  Say goodbye to the constant stress of managing your security
                  infrastructure. With our SOC as a Service (SOCaaS), you get a
                  dedicated team of experts monitoring your network 24/7/365,
                  ensuring that threats are identified and neutralized before
                  they can impact your business.
                </p>
                <p>
                  Our proprietary platform integrates seamlessly with your
                  existing tools, providing unparalleled visibility and control,
                  while our team handles the heavy lifting of detection,
                  investigation, and response.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase">
                <AlertTriangle className="w-3.5 h-3.5" /> Challenge & Solution
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                What is <span className="text-blue-600">SOCaaS?</span>
              </h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                <p>
                  Most businesses, regardless of their size, cannot afford to
                  build an in-house Security Operations Center. The costs are
                  staggering—not just in hardware and software, but in the
                  immense difficulty of hiring and retaining top-tier security
                  talent.
                </p>
                <p>
                  Filling these roles is a major challenge. SOCaaS changes the
                  game by providing enterprise-grade security capabilities on a
                  subscription basis. Our expert team uses cutting-edge
                  technologies to deliver continuous protection, allowing you to
                  focus on what matters most: your business growth.
                </p>
              </div>
            </div>
            <div className="flex-1 w-full h-64 lg:h-80 relative rounded-2xl overflow-hidden shadow-xl group mt-4 lg:mt-8">
              <Image
                src="/socimage3.jpg"
                alt="Cyber Security Hands"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-blue-800/20 group-hover:bg-blue-800/0 transition-colors duration-300"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-600/10 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-4">
              <Server className="w-3.5 h-3.5" /> Key Features
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              <span className="text-blue-600">SOCaaS</span> Salient Features
            </h2>
            <p className="text-slate-600 text-lg">
              Our comprehensive service transforms your security posture with
              the following key capabilities designed to keep your business
              resilient.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Search className="w-6 h-6" />,
                title: "24/7 Real-Time Monitoring",
                desc: "Uninterrupted, proactive surveillance of your entire infrastructure by our dedicated security analysts.",
              },
              {
                icon: <Activity className="w-6 h-6" />,
                title: "Expert-Led Detection",
                desc: "Advanced threat detection powered by a team of experienced cybersecurity professionals and AI.",
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: "Comprehensive Coverage",
                desc: "Full-spectrum monitoring across network, endpoints, cloud, and OT environments.",
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: "Rapid Incident Response",
                desc: "Immediate action to contain, investigate, and eradicate threats, minimizing potential damage.",
              },
              {
                icon: <AlertTriangle className="w-6 h-6" />,
                title: "Proactive Threat Hunting",
                desc: "We actively search for hidden and emerging threats rather than waiting for alerts to trigger.",
              },
              {
                icon: <Server className="w-6 h-6" />,
                title: "Seamless Integration",
                desc: "Our platform integrates effortlessly with your current SIEM, EDR, and other security tools.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-linear-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-2 group-hover:text-blue-700 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center mb-16">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase">
                <Zap className="w-3.5 h-3.5" /> Unique Value
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                <span className="text-blue-600">SOCaaS</span> Distinctive
                Features
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Why settle for basic monitoring when you can have an elite
                security partner? Our unique methodology turns your security
                posture from reactive to resilient, providing you with a true
                competitive advantage.
              </p>
            </div>
            <div className="flex-1 w-full h-56 lg:h-72 relative rounded-2xl overflow-hidden shadow-xl group">
              <Image
                src="/socimage4.jpeg"
                alt="Cyber Security Abstract Network"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-blue-600/10 group-hover:bg-blue-600/0 transition-colors duration-300"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Tailored Security",
                desc: "We tailor our services to fit your unique business needs. We customize our service for clients, ensuring your security strategy is as unique as your business.",
              },
              {
                title: "Comprehensive Coverage",
                desc: "We provide in-depth monitoring across your network, endpoints, and cloud infrastructure, ensuring no blind spots in your defense.",
              },
              {
                title: "Detailed Transparency",
                desc: "Our advanced metrics and reporting provide you with complete visibility into your security posture, with regular updates and actionable insights.",
              },
              {
                title: "Cost-Effective Excellence",
                desc: "Enjoy top-tier security capabilities for a fraction of the cost of building an in-house team, with flexible subscription models to suit your growth.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group relative bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:border-blue-400 hover:bg-white hover:shadow-lg transition-all duration-300 flex gap-5 items-start"
              >
                <div className="shrink-0 w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  {index + 1}
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-slate-800 mb-1 group-hover:text-blue-700 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1 order-2 lg:order-1 w-full h-60 lg:h-72 relative rounded-2xl overflow-hidden shadow-xl group">
              <Image
                src="/socimage5.webp"
                alt="Abstract Technology Connection"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-blue-900/30 group-hover:bg-blue-900/0 transition-colors duration-300"></div>
            </div>
            <div className="flex-1 order-1 lg:order-2 space-y-6">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase">
                <ArrowRight className="w-3.5 h-3.5" /> Get Started
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                Ready to take the{" "}
                <span className="text-blue-600">Next Step?</span>
              </h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                <p>
                  Are you ready to elevate your security posture? The landscape
                  of cyber threats is evolving rapidly, and your defenses need
                  to evolve with it. Whether you are looking to augment your
                  existing team or fully outsource your security operations, our
                  SOCaaS solution is designed to meet you where you are.
                </p>
                <p>
                  Don&apos;t let the burden of security management distract you
                  from your core business goals. Contact us today to schedule a
                  consultation and discover how our team can help you build a
                  resilient security foundation for the future.
                </p>
              </div>
              <div className="pt-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-10 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2">
                  Schedule a Consultation <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SocPage;
