"use client";

import React, { useState, type FormEvent } from "react";
import Image from "next/image";

type FormState = {
  name: string;
  agency: string;
  interest: string;
  message: string;
};

interface ConsultationFormProps {
  formState?: FormState;
  setFormState?: React.Dispatch<React.SetStateAction<FormState>>;
  handleFormSubmit?: (e: FormEvent<HTMLFormElement>) => void;
}

export default function ConsultationForm({
  formState: externalFormState,
  setFormState: externalSetFormState,
  handleFormSubmit: externalHandleFormSubmit,
}: ConsultationFormProps) {
  const [internalFormState, setInternalFormState] = useState<FormState>({
    name: "",
    agency: "",
    interest: "Cybersecurity",
    message: "",
  });

  const formState = externalFormState ?? internalFormState;
  const setFormState = externalSetFormState ?? setInternalFormState;
  const handleFormSubmit =
    externalHandleFormSubmit ??
    ((e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
    });

  return (
    <section className="py-20 container mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-0 bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-2xl shadow-slate-200/50">
        <div className="relative bg-[#6b88e9cf] text-white p-12 flex flex-col justify-center min-h-100 overflow-hidden">
          <Image
            src="/consultation-bg.jpg"
            alt="Government consultation background"
            fill
            className="object-cover opacity-100"
            quality={100}
            priority
          />

          <div className="absolute inset-0 bg-linear-to-br from-blue-900/95 via-blue-900/90 to-blue-800/95" />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <span className="text-sm font-semibold tracking-wider uppercase text-blue-300">
                Secure Consultation
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Secure Your Digital Perimeter
            </h2>

            <p className="text-slate-300 mb-8 text-lg leading-relaxed max-w-lg">
              Our federal and state government experts are ready to assist with
              your modernization initiatives. We provide comprehensive security
              assessments, compliance frameworks, and cutting-edge technology
              solutions tailored to your agency&apos;s unique requirements.
            </p>

            <div className="space-y-3 pt-4 border-t border-white/10">
              <div className="flex items-center gap-3 text-slate-200 hover:text-white transition-colors cursor-pointer">
                <svg
                  className="w-5 h-5 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>+1 301-337-2280</span>
              </div>
              <div className="flex items-center gap-3 text-slate-200 hover:text-white transition-colors cursor-pointer">
                <svg
                  className="w-5 h-5 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span>support@epass.com</span>
              </div>
            </div>
          </div>
        </div>

        <form
          className="p-12 bg-linear-to-br from-white to-slate-50"
          onSubmit={handleFormSubmit}
        >
          <h3 className="text-2xl font-bold mb-8 text-slate-800 flex items-center gap-3">
            <span>Request a Strategic Consultation</span>
            <span className="w-1 h-8 bg-linear-to-b from-blue-600 to-blue-400 rounded-full" />
          </h3>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-3.5 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 outline-none bg-white/50 backdrop-blur-sm"
                required
                value={formState.name}
                onChange={(e) =>
                  setFormState({ ...formState, name: e.target.value })
                }
              />
            </div>
            <div className="relative">
              <input
                type="text"
                placeholder="Agency"
                className="w-full p-3.5 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 outline-none bg-white/50 backdrop-blur-sm"
                required
                value={formState.agency}
                onChange={(e) =>
                  setFormState({ ...formState, agency: e.target.value })
                }
              />
            </div>
          </div>

          <select
            className="w-full p-3.5 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 outline-none bg-white/50 backdrop-blur-sm mb-6 appearance-none cursor-pointer"
            value={formState.interest}
            onChange={(e) =>
              setFormState({ ...formState, interest: e.target.value })
            }
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%234B5563' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 1rem center",
              backgroundSize: "1.5rem",
            }}
          >
            <option value="Cybersecurity">Cybersecurity</option>
            <option value="Cloud">Cloud</option>
            <option value="AI & Automation">AI & Automation</option>
            <option value="Collaboration">Collaboration</option>
          </select>

          <textarea
            placeholder="Message"
            className="w-full p-3.5 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 outline-none h-32 bg-white/50 backdrop-blur-sm resize-none"
            value={formState.message}
            onChange={(e) =>
              setFormState({ ...formState, message: e.target.value })
            }
          />

          <button
            type="submit"
            className="group w-full mt-6 bg-linear-to-r from-slate-900 to-slate-800 text-white py-4 rounded-xl font-bold hover:from-blue-600 hover:to-blue-500 transition-all duration-300 ease-out shadow-lg shadow-slate-900/20 hover:shadow-blue-600/30 hover:scale-[1.02] cursor-pointer flex items-center justify-center gap-3"
          >
            <span>Send Message</span>
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}
