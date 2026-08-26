"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    shapes: [
      {
        w: 340,
        h: 340,
        top: "-80px",
        left: "-60px",
        opacity: 0.07,
        rotate: 12,
      },
      { w: 200, h: 200, top: "40%", left: "30%", opacity: 0.05, rotate: 45 },
      {
        w: 280,
        h: 280,
        bottom: "-60px",
        right: "10%",
        opacity: 0.06,
        rotate: -20,
      },
    ],
    lines: [
      { x1: "0%", y1: "30%", x2: "40%", y2: "0%", opacity: 0.09 },
      { x1: "60%", y1: "100%", x2: "100%", y2: "50%", opacity: 0.08 },
    ],
  },
  {
    shapes: [
      {
        w: 420,
        h: 420,
        top: "-120px",
        right: "-80px",
        opacity: 0.06,
        rotate: 30,
      },
      { w: 160, h: 160, top: "20%", left: "15%", opacity: 0.07, rotate: -10 },
      { w: 300, h: 300, bottom: "0px", left: "40%", opacity: 0.05, rotate: 60 },
    ],
    lines: [
      { x1: "0%", y1: "60%", x2: "50%", y2: "100%", opacity: 0.05 },
      { x1: "80%", y1: "0%", x2: "100%", y2: "40%", opacity: 0.06 },
    ],
  },
  {
    shapes: [
      { w: 260, h: 260, top: "10%", left: "20%", opacity: 0.06, rotate: -45 },
      {
        w: 380,
        h: 380,
        bottom: "-100px",
        right: "-60px",
        opacity: 0.05,
        rotate: 15,
      },
      { w: 180, h: 180, top: "-40px", right: "30%", opacity: 0.07, rotate: 70 },
    ],
    lines: [
      { x1: "20%", y1: "0%", x2: "0%", y2: "50%", opacity: 0.05 },
      { x1: "100%", y1: "80%", x2: "60%", y2: "100%", opacity: 0.06 },
    ],
  },
];

type ShapeStyle = {
  w: number;
  h: number;
  top?: string;
  left?: string;
  bottom?: string;
  right?: string;
  opacity: number;
  rotate: number;
};

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [fading, setFading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setActiveSlide((prev) => (prev + 1) % slides.length);
        setFading(false);
      }, 700);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const current = slides[activeSlide];

  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-[#0a0f1e] pt-40 pb-20 flex flex-col justify-center">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 z-0 w-full h-full object-cover "
      >
        <source src="/videobg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="absolute inset-0 z-0 bg-black/40 pointer-events-none" />

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateX(-8px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `,
        }}
      />

      <div
        className="absolute inset-0 z-5 pointer-events-none"
        style={{
          opacity: fading ? 0 : 1,
          transition: "opacity 0.7s ease-in-out",
        }}
      >
        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          {current.lines.map((line, i) => (
            <line
              key={i}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke="#3b82f6"
              strokeWidth="1"
              opacity={line.opacity}
            />
          ))}
          <defs>
            <pattern
              id="dotgrid"
              x="0"
              y="0"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r="1" fill="#3b82f6" opacity="0.08" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dotgrid)" />
        </svg>

        {current.shapes.map((shape: ShapeStyle, i: number) => {
          const style: React.CSSProperties = {
            width: shape.w,
            height: shape.h,
            opacity: shape.opacity,
            transform: `rotate(${shape.rotate}deg)`,
            position: "absolute",
            ...(shape.top !== undefined && { top: shape.top }),
            ...(shape.left !== undefined && { left: shape.left }),
            ...(shape.bottom !== undefined && { bottom: shape.bottom }),
            ...(shape.right !== undefined && { right: shape.right }),
            transition: "opacity 0.7s ease-in-out",
          };
          return (
            <div key={i} style={style}>
              {i % 3 === 0 ? (
                <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                  <polygon
                    points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5"
                    fill="none"
                    stroke="#60a5fa"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="50,18 78,33 78,67 50,82 22,67 22,33"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="1"
                  />
                </svg>
              ) : i % 3 === 1 ? (
                <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                  <rect
                    x="10"
                    y="10"
                    width="80"
                    height="80"
                    rx="4"
                    fill="none"
                    stroke="#60a5fa"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="25"
                    y="25"
                    width="50"
                    height="50"
                    rx="2"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="1"
                  />
                  <line
                    x1="10"
                    y1="50"
                    x2="90"
                    y2="50"
                    stroke="#60a5fa"
                    strokeWidth="0.8"
                  />
                  <line
                    x1="50"
                    y1="10"
                    x2="50"
                    y2="90"
                    stroke="#60a5fa"
                    strokeWidth="0.8"
                  />
                </svg>
              ) : (
                <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                  <polygon
                    points="50,5 95,50 50,95 5,50"
                    fill="none"
                    stroke="#93c5fd"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="20"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="1"
                  />
                  <circle cx="50" cy="50" r="4" fill="#3b82f6" opacity="0.5" />
                </svg>
              )}
            </div>
          );
        })}

        <div
          className="absolute"
          style={{
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "700px",
            height: "400px",
            background:
              "radial-gradient(ellipse at center, rgba(14,79,163,0.12) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center gap-12 w-full">
        <div className="flex-1 space-y-8 w-full">
          <h1 className="text-5xl font-extrabold text-white tracking-tight">
            What{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #3b82f6, #93c5fd)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              if
            </span>
          </h1>

          <ul className="space-y-4 text-white text-base font-bold leading-relaxed antialiased drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            {[
              "You could get actionable insights to optimize your business operations",
              "You could enhance your Identity Management to achieve zero trust",
              "You could modernize your legacy enterprise information systems",
              "You could outsource your Security Operations Centers",
              "You could have Compliance Artifacts for your Auditors at click of a button",
            ].map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-3"
                style={{
                  opacity: 1,
                  animation: `fadeSlideIn 0.5s ease forwards`,
                  animationDelay: `${i * 0.08}s`,
                }}
              >
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-block px-8 py-3 border border-blue-400 text-white text-sm font-semibold rounded-md hover:bg-blue-600 hover:border-blue-600 backdrop-blur-xs transition-all duration-300 cursor-pointer"
          >
            Request Consultation
          </button>
        </div>

        <div className="flex-1 w-full lg:w-auto">
          <div
            className="relative rounded-l-[60px] lg:rounded-l-[100px] rounded-r-2xl p-8 lg:p-12 text-white flex flex-col justify-center shadow-2xl overflow-hidden border border-white/10"
            style={{
              background:
                "linear-gradient(135deg, rgba(3,47,106,0.85) 0%, rgba(29,78,216,0.85) 100%)",
              backdropFilter: "blur(8px)",
            }}
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 z-0 w-full h-full object-cover"
            >
              <source src="/card-videobg.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            <div
              className="absolute inset-0 z-1 pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, rgba(3,47,106,0.85) 0%, rgba(29,78,216,0.85) 100%)",
              }}
            />

            <div
              className="absolute inset-0 pointer-events-none z-1"
              style={{
                background:
                  "radial-gradient(ellipse at 80% 20%, rgba(147,197,253,0.12) 0%, transparent 60%)",
              }}
            />
            <p className="text-blue-200 text-xs font-semibold uppercase tracking-widest mb-4 relative z-10">
              IT Solutions Provider
            </p>
            <h2 className="text-2xl lg:text-3xl font-bold leading-tight mb-8 relative z-10">
              We are an IT Solutions Provider focused on Solving Business
              Problems leveraging{" "}
              <span className="text-blue-300">
                AI, Cloud, Automation &amp; Cybersecurity
              </span>
            </h2>
            <div className="relative z-10 bg-white/10 border border-white/20 backdrop-blur-sm p-4 rounded-xl self-start cursor-pointer hover:bg-white/20 transition-all duration-300 group">
              <button
                onClick={() => setIsModalOpen(true)}
                className="text-white font-medium text-sm flex items-center gap-2 cursor-pointer"
              >
                How can we help you today?
                <span className="group-hover:translate-x-1 transition-transform duration-200 inline-block">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex justify-center gap-2 mt-12">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveSlide(i)}
            className="transition-all duration-300"
            style={{
              width: i === activeSlide ? "24px" : "6px",
              height: "6px",
              borderRadius: "3px",
              background:
                i === activeSlide ? "#3b82f6" : "rgba(255,255,255,0.3)",
              border: "none",
              cursor: "pointer",
            }}
            aria-label={`Background slide ${i + 1}`}
          />
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-800">
                Request a Quote
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <form className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                />
              </div>
              <input
                type="tel"
                placeholder="Phone"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              />
              <textarea
                placeholder="Requirements"
                rows={4}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
              ></textarea>

              <div className="py-2">
                <div className="inline-flex items-center gap-3 px-4 py-3 border border-gray-200 rounded bg-gray-50">
                  <input
                    type="checkbox"
                    className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">
                    I&apos;m not a robot
                  </span>
                  <div className="flex items-center gap-1 ml-auto">
                    <svg
                      className="w-5 h-5 text-blue-500"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                    </svg>
                    <span className="text-[10px] text-gray-500">reCAPTCHA</span>
                  </div>
                </div>
              </div>
            </form>

            <div className="p-6 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors shadow-md shadow-blue-600/20"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
