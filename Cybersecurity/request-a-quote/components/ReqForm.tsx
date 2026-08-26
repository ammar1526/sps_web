"use client";

import { useState } from "react";
import { X, Plus } from "lucide-react";

const PentestingForm = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [services, setServices] = useState({
    externalNetwork: false,
    webMobile: false,
    desktop: false,
    activeDirectory: false,
    cloudSecurity: false,
    socialEngineering: false,
  });

  const toggleService = (key: keyof typeof services) => {
    setServices((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="p-8 md:p-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Vulnerability Assessment and Penetration Testing:
          </h2>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-sm outline-none"
                placeholder="Name"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-sm outline-none"
                  placeholder="Email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-sm outline-none"
                  placeholder="Phone"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company / Organization <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-sm outline-none"
                  placeholder="Company / Organization"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Job Title / Role <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-sm outline-none"
                  placeholder="Job Title / Role"
                />
              </div>
            </div>

            <div className="pt-4">
              <label className="block text-base font-semibold text-gray-800 mb-3">
                Select Services:
              </label>
              <div className="border border-gray-200 rounded-xl p-6 space-y-4 bg-white">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="externalNetwork"
                    checked={services.externalNetwork}
                    onChange={() => toggleService("externalNetwork")}
                    className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 cursor-pointer"
                  />
                  <label
                    htmlFor="externalNetwork"
                    className="ml-3 text-sm font-medium text-gray-700 cursor-pointer"
                  >
                    External / Internal Network Penetration Testing
                  </label>
                </div>

                <div>
                  <div className="flex items-start">
                    <input
                      type="checkbox"
                      id="webMobile"
                      checked={services.webMobile}
                      onChange={() => toggleService("webMobile")}
                      className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 cursor-pointer mt-0.5"
                    />
                    <label
                      htmlFor="webMobile"
                      className="ml-3 text-sm font-medium text-gray-700 cursor-pointer"
                    >
                      Web and Mobile Application Penetration Testing
                    </label>
                  </div>
                  {services.webMobile && (
                    <div className="ml-8 mt-4 border border-gray-200 rounded-lg p-4 bg-gray-50/50">
                      <button
                        onClick={() => setIsModalOpen(true)}
                        className="inline-flex items-center gap-2 px-5 py-2 border-2 border-indigo-600 text-indigo-600 rounded-full font-medium text-sm hover:bg-indigo-50 transition-colors"
                      >
                        <Plus className="w-4 h-4" /> Add New Application
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-start">
                    <input
                      type="checkbox"
                      id="desktop"
                      checked={services.desktop}
                      onChange={() => toggleService("desktop")}
                      className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 cursor-pointer mt-0.5"
                    />
                    <label
                      htmlFor="desktop"
                      className="ml-3 text-sm font-medium text-gray-700 cursor-pointer"
                    >
                      Desktop Application Penetration Testing
                    </label>
                  </div>
                  {services.desktop && (
                    <div className="ml-8 mt-4 border border-gray-200 rounded-lg p-4 bg-gray-50/50">
                      <button
                        onClick={() => setIsModalOpen(true)}
                        className="inline-flex items-center gap-2 px-5 py-2 border-2 border-indigo-600 text-indigo-600 rounded-full font-medium text-sm hover:bg-indigo-50 transition-colors"
                      >
                        <Plus className="w-4 h-4" /> Add New Application
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="activeDirectory"
                    checked={services.activeDirectory}
                    onChange={() => toggleService("activeDirectory")}
                    className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 cursor-pointer"
                  />
                  <label
                    htmlFor="activeDirectory"
                    className="ml-3 text-sm font-medium text-gray-700 cursor-pointer"
                  >
                    Active Directory Security Assessment
                  </label>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="cloudSecurity"
                    checked={services.cloudSecurity}
                    onChange={() => toggleService("cloudSecurity")}
                    className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 cursor-pointer"
                  />
                  <label
                    htmlFor="cloudSecurity"
                    className="ml-3 text-sm font-medium text-gray-700 cursor-pointer"
                  >
                    Cloud Security Assessment
                  </label>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="socialEngineering"
                    checked={services.socialEngineering}
                    onChange={() => toggleService("socialEngineering")}
                    className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 cursor-pointer"
                  />
                  <label
                    htmlFor="socialEngineering"
                    className="ml-3 text-sm font-medium text-gray-700 cursor-pointer"
                  >
                    Social Engineering
                  </label>
                </div>
              </div>
            </div>

            {services.externalNetwork && (
              <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-200 p-3 font-semibold text-sm text-gray-700">
                  <div className="pl-4">
                    External and Internal Network Assessment
                  </div>
                  <div className="px-4">Details</div>
                  <div className="px-4">Count</div>
                </div>
                <div className="p-4 space-y-4">
                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Public IPs
                      </label>
                      <input
                        type="text"
                        placeholder="Public IPs"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        External & Internal Domains
                      </label>
                      <input
                        type="text"
                        placeholder="External & Internal Domains"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list External & other Domains (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />

                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Public IP Ranges
                      </label>
                      <input
                        type="text"
                        placeholder="Public IP Ranges"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Internal IP Ranges
                      </label>
                      <input
                        type="text"
                        placeholder="Internal IP Ranges"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list Internal IP ranges (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />

                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        External IP Ranges
                      </label>
                      <input
                        type="text"
                        placeholder="External IP Ranges"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        External IP Ranges
                      </label>
                      <input
                        type="text"
                        placeholder="External IP Ranges"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list External IP Ranges and other IP ranges (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />

                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        VPN / VLAN
                      </label>
                      <input
                        type="text"
                        placeholder="VPN / VLAN"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Total IP Addresses
                      </label>
                      <input
                        type="text"
                        placeholder="Total IP Addresses"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list VPN/VLAN and other IP Addresses (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />

                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Internal IP Addresses
                      </label>
                      <input
                        type="text"
                        placeholder="Internal IP Addresses"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Internal IP Addresses
                      </label>
                      <input
                        type="text"
                        placeholder="Internal IP Addresses"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list Internal IP addresses (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />

                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Internal IP Ranges
                      </label>
                      <input
                        type="text"
                        placeholder="Internal IP Ranges"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Internal IP Ranges
                      </label>
                      <input
                        type="text"
                        placeholder="Internal IP Ranges"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list Internal IP Ranges (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />

                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Internal VLANs
                      </label>
                      <input
                        type="text"
                        placeholder="Internal VLANs"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Internal VLANs
                      </label>
                      <input
                        type="text"
                        placeholder="Internal VLANs"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list Internal VLANs (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />

                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Internal IP Ranges
                      </label>
                      <input
                        type="text"
                        placeholder="Internal IP Ranges"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Internal IP Ranges
                      </label>
                      <input
                        type="text"
                        placeholder="Internal IP Ranges"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list Internal IP Ranges (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />

                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Hostnames and Subdomains
                      </label>
                      <input
                        type="text"
                        placeholder="Hostnames and Subdomains"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Hostnames and Subdomains
                      </label>
                      <input
                        type="text"
                        placeholder="Hostnames and Subdomains"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list Hostnames and Subdomains (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />

                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        External IP Addresses
                      </label>
                      <input
                        type="text"
                        placeholder="External IP Addresses"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        External IP Addresses
                      </label>
                      <input
                        type="text"
                        placeholder="External IP Addresses"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list External IP Addresses (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />

                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        External IP Ranges
                      </label>
                      <input
                        type="text"
                        placeholder="External IP Ranges"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        External IP Ranges
                      </label>
                      <input
                        type="text"
                        placeholder="External IP Ranges"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list External IP Ranges (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />

                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Internal IP Ranges
                      </label>
                      <input
                        type="text"
                        placeholder="Internal IP Ranges"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Internal IP Ranges
                      </label>
                      <input
                        type="text"
                        placeholder="Internal IP Ranges"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list Internal IP Ranges (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />

                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Excluded Assets
                      </label>
                      <input
                        type="text"
                        placeholder="Excluded Assets"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Excluded Assets
                      </label>
                      <input
                        type="text"
                        placeholder="Excluded Assets"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list Excluded Assets (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />
                </div>
              </div>
            )}

            {services.activeDirectory && (
              <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-200 p-3 font-semibold text-sm text-gray-700">
                  <div className="pl-4">AD Assessment Scope</div>
                  <div className="px-4">Details</div>
                  <div className="px-4">Count</div>
                </div>
                <div className="p-4 space-y-4">
                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        AD Domains (Count)
                      </label>
                      <input
                        type="text"
                        placeholder="Count"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        How many Active Directory Domains are there in
                        organization
                      </label>
                      <input
                        type="text"
                        placeholder="How many Active Directory Domains are there in organization"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list How many Active Directory Domains are there in organization (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />

                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Inscope AD Domains (count)
                      </label>
                      <input
                        type="text"
                        placeholder="Count"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Which specific AD Domain should be in scope for this
                        engagement (May Provide list)
                      </label>
                      <input
                        type="text"
                        placeholder="Which specific AD Domain should be in scope for this engagement (May Provide list)"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list Which specific AD Domain should be in scope for this engagement (May Provide list) (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />

                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        AD Machines & Users Objects (Count)
                      </label>
                      <input
                        type="text"
                        placeholder="Count"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        How many machines & user objects are there in the AD
                        Domain which is to included in the engagement
                      </label>
                      <input
                        type="text"
                        placeholder="How many machines & user objects are there in the AD Domain which is to included in the engagement"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list How many machines & user objects are there in the AD Domain which is to included in the engagement (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />
                </div>
              </div>
            )}

            {services.cloudSecurity && (
              <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-200 p-3 font-semibold text-sm text-gray-700">
                  <div className="pl-4">Cloud Accounts</div>
                  <div className="px-4">Details</div>
                  <div className="px-4">Count</div>
                </div>
                <div className="p-4 space-y-4">
                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Platform (AWS,Azure,GCP)
                      </label>
                      <input
                        type="text"
                        placeholder="Platform (AWS,Azure,GCP)"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Please write down the name of the platform you want to
                        test.
                      </label>
                      <input
                        type="text"
                        placeholder="Please write down the name of the platform you want to test."
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list Please write down the name of the platform you want to test. (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />

                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Cloud Accounts
                      </label>
                      <input
                        type="text"
                        placeholder="Count"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        How many cloud accounts are in scope for this Security
                        Assessment? Provide combined details in below sections
                        if more than 1 account is in scope. Share total in-scope
                        accounts count as well as Account/Tenant/Subscription
                        IDs
                      </label>
                      <input
                        type="text"
                        placeholder="How many cloud accounts are in scope for this Security Assessment? Provide combined details in below sections if more than 1 account is in scope. Share total in-scope accounts count as well as Account/Tenant/Subscription IDs"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list How many cloud accounts are in scope for this Security Assessment? Provide combined details in below sections if more than 1 account is in scope. Share total in-scope accounts count as well as Account/Tenant/Subscription IDs (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />

                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Total Services Count
                      </label>
                      <input
                        type="text"
                        placeholder="Count"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Which cloud service(s) are being used for operations ?
                        List all operational services along with estimated
                        resource counts - per cloud account(VMs & User count
                        etc.)
                      </label>
                      <input
                        type="text"
                        placeholder="Which cloud service(s) are being used for operations ? List all operational services along with estimated resource counts - per cloud account(VMs & User count etc.)"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list Which cloud service(s) are being used for operations ? List all operational services along with estimated resource counts - per cloud account(VMs & User count etc.) (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />

                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Other
                      </label>
                      <input
                        type="text"
                        placeholder="Other"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Other Information
                      </label>
                      <input
                        type="text"
                        placeholder="Other Information"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list Other Information (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />
                </div>
              </div>
            )}

            {services.socialEngineering && (
              <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-200 p-3 font-semibold text-sm text-gray-700">
                  <div className="pl-4">Phishing Simulations</div>
                  <div className="px-4">Details</div>
                  <div className="px-4">Count</div>
                </div>
                <div className="p-4 space-y-4">
                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Employees
                      </label>
                      <input
                        type="text"
                        placeholder="Employees"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Number of Employees
                      </label>
                      <input
                        type="text"
                        placeholder="Number of Employees"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list Number of Employees (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />

                  <div className="grid grid-cols-3 gap-4 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Campaigns
                      </label>
                      <input
                        type="text"
                        placeholder="Campaigns"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Number of Campaigns
                      </label>
                      <input
                        type="text"
                        placeholder="Number of Campaigns"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Please list Number of Campaigns (optional)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-gray-50 px-8 py-6 border-t border-gray-200 flex justify-end">
          <button className="bg-[#1e1b4b] hover:bg-[#15123b] text-white font-semibold py-2.5 px-10 rounded-full shadow-md hover:shadow-lg transition-all duration-200 text-sm">
            Submit
          </button>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center shrink-0">
              <h3 className="text-lg font-semibold text-gray-900">
                Web, Mobile and Desktop Application Penetration Testing
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Application Name
                  </label>
                  <input
                    type="text"
                    placeholder="Application Name"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Type
                  </label>
                  <select className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white">
                    <option>Select Type</option>
                    <option>Web</option>
                    <option>Mobile</option>
                    <option>Desktop</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Environment
                  </label>
                  <input
                    type="text"
                    placeholder="Environment"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Type of Test
                  </label>
                  <input
                    type="text"
                    placeholder="Type of Test"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    User Count
                  </label>
                  <input
                    type="text"
                    placeholder="Max 5 number"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Input must be a number between 1 and 5.
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Features
                  </label>
                  <input
                    type="text"
                    placeholder="Feature Count"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    API Endpoint
                  </label>
                  <input
                    type="text"
                    placeholder="Count of API Endpoint"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Application(s) Exposure
                  </label>
                  <input
                    type="text"
                    placeholder="Count"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>

            <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3 border-t border-gray-200 shrink-0">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-8 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-full hover:bg-gray-100 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-8 py-2 bg-[#1e1b4b] hover:bg-[#15123b] text-white text-sm font-semibold rounded-full shadow-md transition-all duration-200"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PentestingForm;
