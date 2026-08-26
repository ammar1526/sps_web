"use client";

import React, { useState } from "react";

export default function ContactContent() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [sendState, setSendState] = useState<"idle" | "sending" | "sent">(
    "idle",
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (sendState !== "idle") return;

    setSendState("sending");

    setTimeout(() => {
      setSendState("sent");
    }, 2000);
  };

  return (
    <section className="relative w-full py-20 px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            Corporate Headquarters
          </h2>
          <p className="text-blue-900 font-bold text-base mb-6">
            Software Productivity Strategists, Inc.
          </p>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="space-y-4 text-sm text-gray-600">
              <div className="flex items-start gap-3.5">
                <svg
                  className="w-5 h-5 text-[#0070f3] mt-1 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="leading-relaxed">
                  2400 Research Blvd
                  <br />
                  Suite 115
                  <br />
                  Rockville, MD 20850
                </span>
              </div>

              <div className="flex items-center gap-3.5">
                <svg
                  className="w-5 h-5 text-[#0070f3] shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <a
                  href="tel:+13013372290"
                  className="hover:text-blue-600 font-medium transition-colors"
                >
                  301-337-2290
                </a>
              </div>

              <div className="flex items-center gap-3.5">
                <svg
                  className="w-5 h-5 text-[#0070f3] shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <a
                  href="mailto:support@spsnet.com"
                  className="hover:text-blue-600 font-medium transition-colors"
                >
                  support@spsnet.com
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h3 className="font-bold text-slate-900 text-sm mb-1.5">
              For Internship Inquiries
            </h3>
            <p className="text-xs text-slate-500 mb-3 font-medium">
              Please contact us at:
            </p>
            <div className="space-y-1">
              <a
                href="mailto:internship@spsnet.com"
                className="block text-sm text-blue-600 font-semibold hover:underline"
              >
                internship@spsnet.com
              </a>
              <a
                href="mailto:internqueries@spsnet.com"
                className="block text-sm text-blue-600 font-semibold hover:underline"
              >
                internqueries@spsnet.com
              </a>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <svg
                className="w-5 h-5 text-[#0070f3]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h3 className="font-bold text-slate-900 text-sm">Office Hours</h3>
            </div>
            <div className="space-y-2.5">
              <div className="flex justify-between text-xs text-gray-600">
                <span className="font-medium">Monday - Friday</span>
                <span className="font-bold">9:00 AM - 6:00 PM EST</span>
              </div>
              <div className="flex justify-between text-xs text-gray-400">
                <span className="font-medium">Saturday - Sunday</span>
                <span className="font-semibold">Closed</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 relative">
          <div className="absolute -left-8 top-12 z-0 hidden lg:block">
            <div
              className="bg-blue-200 text-blue-900 font-bold text-sm tracking-wider py-5 px-3 rounded-l-xl rounded-r-xl shadow-md flex items-center justify-center border-2 border-blue-300"
              style={{
                writingMode: "vertical-rl",
                textOrientation: "mixed",
                transform: "rotate(180deg)",
                minHeight: "200px",
              }}
            >
              <span className="text-base">Contact Us Now</span>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.05)] relative z-10 ml-0 lg:ml-6">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm transition-all"
                    required
                    placeholder="Your Name"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm transition-all"
                    required
                    placeholder="Your Last Name"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm transition-all"
                  required
                  placeholder="Your Email"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm transition-all"
                  placeholder="Phone Number"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm transition-all"
                  required
                  placeholder="Software Development"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm transition-all resize-none"
                  required
                  placeholder="How can we help you today?"
                />
              </div>

              <button
                type="submit"
                disabled={sendState !== "idle"}
                className="w-full sm:w-auto px-16 py-3 bg-linear-to-r from-[#7494ec] to-[#4b7bff] hover:from-[#6884d3] hover:to-[#6890ff] text-white font-semibold text-sm rounded-lg shadow-md hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer disabled:cursor-default group"
              >
                <span
                  className={`transition-transform duration-300 ${
                    sendState === "idle" ? "group-hover:scale-105" : ""
                  } ${sendState === "sending" ? "send-ellipsis" : ""}`}
                >
                  {sendState === "idle" && "Send Message"}
                  {sendState === "sending" && "Sending"}
                  {sendState === "sent" && "Sent"}
                </span>

                {sendState !== "sent" ? (
                  <svg
                    className={`w-4 h-4 transition-transform duration-300 ${
                      sendState === "idle"
                        ? "group-hover:translate-x-1"
                        : "translate-x-2 scale-110"
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </button>

              <style jsx>{`
                .send-ellipsis::after {
                  display: inline-block;
                  overflow: hidden;
                  vertical-align: bottom;
                  width: 0px;
                  content: "\\2026";
                  animation: send-ellipsis-anim 900ms infinite steps(4, end);
                }

                @keyframes send-ellipsis-anim {
                  to {
                    width: 14px;
                  }
                }
              `}</style>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
