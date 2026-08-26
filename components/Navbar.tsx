"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

interface NavItem {
  label: string;
  href?: string;
  children?: {
    label: string;
    href: string;
    children?: { label: string; href: string }[];
  }[];
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    children: [
      {
        label: "Cybersecurity",
        href: "#",
        children: [
          { label: "Network Security", href: "/Cybersecurity/Network" },
          { label: "SMaaS", href: "/Cybersecurity/SMaaS" },
          { label: "GRC", href: "/Cybersecurity/GRC" },
          {
            label: "Identity & Access",
            href: "/Cybersecurity/identity-access",
          },
          {
            label: "Threat Management",
            href: "/Cybersecurity/threat-management",
          },
          { label: "Data Security", href: "/Cybersecurity/data-security" },
        ],
      },
      {
        label: "Cloud",
        href: "#",
        children: [
          { label: "DevOps", href: "/Cloud/Devops" },
          { label: "Migration Services", href: "/Cloud/migration" },
        ],
      },
      {
        label: "AI & Automation",
        href: "#",
        children: [
          {
            label: "Data Science",
            href: "/services/ai-automation/data-science",
          },
          { label: "Automation", href: "/services/ai-automation/automation" },
        ],
      },
      {
        label: "Collaboration",
        href: "/services/collaboration",
        children: [
          { label: "Training", href: "/services/collaboration/training" },
          { label: "Events", href: "/services/collaboration/events" },
        ],
      },
    ],
  },
  {
    label: "Products",
    children: [
      {
        label: "SPS Products",
        href: "#",
        children: [
          {
            label: "MYID Self Verify",
            href: "https://www.myidselfverify.com/",
          },
          { label: "Azalio", href: "https://www.azal.io/" },
          { label: "Fabrico", href: "https://fabrico.spsnet.com/" },
          { label: "BMS", href: "/BMS" },
          { label: "CSM", href: "#" },
        ],
      },
      {
        label: "IBM",
        href: "#",
        children: [
          { label: "Automation", href: "#" },
          { label: "Data & AI", href: "#" },
          { label: "Security", href: "#" },
          { label: "Sustainability", href: "#" },
        ],
      },
      { label: "Others", href: "#" },
    ],
  },
  {
    label: "Verticals",
    children: [
      {
        label: "Public Sector",
        href: "#",
        children: [
          {
            label: "County Government",
            href: "/Public-sector/County-Government",
          },
          { label: "Healthcare", href: "#" },
          { label: "Government", href: "/Public-sector/Government" },
          { label: "Public Safety", href: "#" },
          { label: "Education", href: "#" },
        ],
      },
      {
        label: "Industrials",
        href: "#",
        children: [
          { label: "Manufacturing", href: "/Industrials/Manufacturing" },
          { label: "Textile", href: "/Industrials/Textile" },
          { label: "Utilities", href: "#" },
        ],
      },
      {
        label: "Healthcare",
        href: "#",
        children: [
          {
            label: "Compliance-Requirements",
            href: "/Healthcare/compliance-requirements",
          },
          { label: "Health Systems Interoperability", href: "#" },
          { label: "Multi-Clinic Consolidation", href: "#" },
          { label: "Patient Experience", href: "#" },
          { label: "Retail", href: "#" },
          {
            label: "Telehealth & Remote Patient Monitoring",
            href: "/Healthcare/telehealth-amp-remote-patient-monitoring",
          },
        ],
      },
      {
        label: "Retail",
        href: "#",
        children: [
          { label: "Convenience Store", href: "#" },
          { label: "Marketing/Merchandising", href: "#" },
          { label: "Omni-Channel Operations", href: "#" },
          { label: "Personalization & Localization", href: "#" },
          { label: "Supply Chain", href: "#" },
        ],
      },
      {
        label: "Energy",
        href: "#",
        children: [
          { label: "Electric", href: "/Energy/Electric" },
          { label: "Oil & Gas", href: "/Energy/Oil-amp-gas" },
        ],
      },
      {
        label: "Financial",
        href: "#",
        children: [
          { label: "Banking", href: "/Financial/Banking" },
          { label: "Insurance", href: "#" },
        ],
      },
      {
        label: "Telecommunications",
        href: "#",
        children: [{ label: "Telcos", href: "/Telecommunication/telecos" }],
      },
    ],
  },
  {
    label: "SpinnLabs",
    href: "/SpinsLab",
    children: [
      { label: "Overview", href: "/SpinsLab/Overview" },
      { label: "Academia", href: "/SpinsLab/Academia" },
      { label: "Industry", href: "/SpinsLab/Industry" },
      { label: "Centers of Expertise", href: "/SpinsLab/centers-of-expertise" },
      { label: "Startups", href: "/SpinsLab/Startups" },
    ],
  },
  { label: "Activities", href: "#" },
  { label: "About Us", href: "/About-Us" },
  {
    label: "Contracts",
    href: "#",
    children: [
      {
        label: "Vita",
        href: "#",
        children: [{ label: "Pricing", href: "/vita-pricing" }],
      },
    ],
  },
  { label: "Contact Us", href: "/Contact-Us" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#070b18]/97 shadow-2xl shadow-black/50"
          : "bg-transparent"
      }`}
    >
      <nav className="bg-[#0d1635] border-b border-[#1976d2]/20 py-4">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image
              src="/spslogo.webp"
              alt="SPS Logo"
              width={200}
              height={200}
              className="object-contain"
            />
          </div>

          <div className="hidden lg:flex items-center gap-0.5 ml-4">
            {navItems.slice(0, 9).map((item, index) => {
              const itemKey = `${item.label}-${item.href ?? "item"}-${index}`;
              return (
                <div key={itemKey} className="nav-item relative group">
                  {item.children ? (
                    <button className="flex items-center gap-1 px-3 py-2 text-sm text-gray-300 hover:text-white transition-colors rounded-md hover:bg-white/5">
                      {item.label}
                      <svg
                        className="w-3 h-3 opacity-60"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                  ) : (
                    <Link
                      href={item.href || "#"}
                      className="flex items-center px-3 py-2 text-sm text-gray-300 hover:text-white transition-colors rounded-md hover:bg-white/5"
                    >
                      {item.label}
                    </Link>
                  )}

                  {item.children && (
                    <div className="dropdown hidden group-hover:block absolute top-full left-0 mt-1 w-56 bg-[#0d1635]/97 backdrop-blur-xl border border-[#1976d2]/20 rounded-xl shadow-2xl shadow-black/50 py-2 z-50">
                      {item.children.map((child) => (
                        <div key={child.label} className="relative group/sub">
                          {child.children ? (
                            <>
                              <Link
                                href={child.href}
                                className="flex items-center justify-between px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-[#1565c0]/20 transition-colors"
                              >
                                {child.label}
                                <svg
                                  className="w-3 h-3 opacity-60"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                  />
                                </svg>
                              </Link>
                              <div className="sub-dropdown hidden group-hover/sub:block absolute left-full top-0 ml-1 w-52 bg-[#0d1635]/97 backdrop-blur-xl border border-[#1976d2]/20 rounded-xl shadow-2xl shadow-black/50 py-2 z-50">
                                {child.children.map((subChild) => (
                                  <Link
                                    key={subChild.label}
                                    href={subChild.href}
                                    className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-[#1565c0]/20 transition-colors"
                                  >
                                    {subChild.label}
                                  </Link>
                                ))}
                              </div>
                            </>
                          ) : (
                            <Link
                              href={child.href}
                              className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-[#1565c0]/20 transition-colors"
                            >
                              {child.label}
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-3 ml-6">
            <Link
              href="#"
              className="px-4 py-2 mr-4 text-sm font-semibold text-white bg-linear-to-r from-[#0e4fa3] to-[#1976d2] hover:from-[#1565c0] hover:to-[#1e88e5] rounded-lg transition-all duration-200 shadow-lg shadow-blue-900/30"
            >
              Internship
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-gray-300 hover:text-white relative z-50"
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${
                  mobileOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${
                  mobileOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden bg-[#0d1635]/98 backdrop-blur-xl border-t border-white/10 mobile-menu-open fixed inset-0 top-18.25 ovrflow-y-auto z-40">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {navItems.map((item, index) => {
              const itemKey = `${item.label}-${item.href ?? "item"}-${index}`;
              return (
                <div key={itemKey}>
                  {item.children ? (
                    <div>
                      <button
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === itemKey ? null : itemKey,
                          )
                        }
                        className="flex items-center justify-between w-full px-3 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg"
                      >
                        {item.label}
                        <svg
                          className={`w-4 h-4 transition-transform ${
                            activeDropdown === itemKey ? "rotate-180" : ""
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>
                      {activeDropdown === itemKey && (
                        <div className="ml-4 mt-1 space-y-1">
                          {item.children.map((child) => (
                            <div key={child.label}>
                              {child.children ? (
                                <div>
                                  <Link
                                    href={child.href}
                                    className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg"
                                    onClick={() => setMobileOpen(false)}
                                  >
                                    {child.label}
                                  </Link>
                                  <div className="ml-4 mt-1 space-y-1">
                                    {child.children.map((subChild) => (
                                      <Link
                                        key={subChild.label}
                                        href={subChild.href}
                                        className="block px-3 py-2 text-sm text-gray-500 hover:text-white hover:bg-white/5 rounded-lg"
                                        onClick={() => setMobileOpen(false)}
                                      >
                                        {subChild.label}
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              ) : (
                                <Link
                                  href={child.href}
                                  className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg"
                                  onClick={() => setMobileOpen(false)}
                                >
                                  {child.label}
                                </Link>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href || "#"}
                      className="block px-3 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              );
            })}
            <div className="pt-3 border-t border-white/10">
              <Link
                href="#"
                className="block text-center px-4 py-2.5 text-sm font-semibold text-white bg-linear-to-r from-[#0e4fa3] to-[#1976d2] rounded-lg"
                onClick={() => setMobileOpen(false)}
              >
                Internship
              </Link>
            </div>
          </div>
        </div>
      )}
      <div className="hidden md:block bg-[#0e4fa3]/80 border-b border-[#1565c0]/40 overflow-hidden relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center">
          <div className="shrink-0 bg-[#0e4fa3] px-3 py-0.5 rounded border border-[#29b6f6]/30 mr-6">
            <span className="font-semibold text-xs text-[#29b6f6] uppercase tracking-wider">
              Whats Latest
            </span>
          </div>

          <div className="flex-1 overflow-hidden">
            <div className="ticker-scroll flex whitespace-nowrap text-xs text-blue-100">
              <span className="mx-8">
                Join us June 9th at 11 AM for the Virginia InfoSec Officers
                Round Table...<strong>Register Now!</strong>
              </span>
              <span className="mx-8">|</span>
              <span className="mx-8">
                Dont miss the <strong>Managing AI Agents</strong> webinar on
                June 25 at 11 AM... Sign up today!
              </span>{" "}
              <span className="mx-8">
                Join us June 9th at 11 AM for the Virginia InfoSec Officers
                Round Table...<strong>Register Now!</strong>
              </span>
              <span className="mx-8">|</span>
              <span className="mx-8">
                Dont miss the Managing AI Agents webinar on June 25 at 11 AM...
                Sign up today!
              </span>{" "}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
