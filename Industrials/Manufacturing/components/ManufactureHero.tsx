"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  Cpu,
  Video,
  Wrench,
  Monitor,
  Boxes,
  Package,
  MapPin,
  ClipboardList,
  Eye,
  X,
} from "lucide-react";

type SolutionTabId =
  | "equipment-health"
  | "predictive-maintenance"
  | "worker-safety"
  | "cnc-monitoring"
  | "brownfield-monitoring"
  | "smart-material-handling"
  | "smart-pallets"
  | "advanced-asset-tracking"
  | "inventory-management"
  | "robotic-process-automation"
  | "visual-inspection";

type SolutionTab = {
  id: SolutionTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  imageSrc: string;
  diagramAlt: string;
  overview: string;
  benefits: string[];
};

const solutionTabs: SolutionTab[] = [
  {
    id: "equipment-health",
    label: "Manufacturing Equipment Health Monitoring",
    icon: Activity,
    title: "Manufacturing Equipment Health Monitoring",
    imageSrc: "/equipment-health.jpg",
    diagramAlt: "Manufacturing equipment health monitoring solution diagram",
    overview:
      "For industrial and manufacturing operations seeking to improve their Overall Equipment Effectiveness (OEE), this solution leverages data from available industrial sensors and PLCs to monitor and predict equipment failures. Edge servers collect data and process events locally, providing a single view of all the monitored equipment, as well as providing alerts. Connectivity to the cloud over existing network infrastructure or cellular networks allows for better data visualization to improve prediction models.",
    benefits: [
      "Improve equipment uptime",
      "Optimize production",
      "Gain visibility into plant operations",
    ],
  },
  {
    id: "predictive-maintenance",
    label: "Predictive Maintenance and Optimization",
    icon: Cpu,
    title: "Predictive Maintenance and Optimization",
    imageSrc: "/predictive-maintenance-mfg.jpg",
    diagramAlt: "Predictive maintenance and optimization solution diagram",
    overview:
      "Predictive Maintenance and Optimization provides data ingestion, analytics, visualization, and reporting capabilities to manufacturers and operators of connected assets to provide insight into the health of their assets. It enables reliability, manufacturing, production, and maintenance personnel in asset-intensive industries to create customized predictive models that provide advanced warning of impending degradation or failure of critical equipment with the goals of improving asset availability, utilization and performance.",
    benefits: [
      "Prevent production delays and improve production line performance",
      "Reduce equipment downtime and increase process efficiency",
      "Expedite equipment repairs through predictive and cognitive analytics",
      "Improve the reliability and performance of your equipment and assets through better visibility",
    ],
  },
  {
    id: "worker-safety",
    label: "Video Analytics for Worker Safety",
    icon: Video,
    title: "Video Analytics for Worker Safety",
    imageSrc: "/worker-safety.jpg",
    diagramAlt: "Video analytics for worker safety solution diagram",
    overview:
      "Workplace injuries and accidents cost U.S. employers about $60 billion annually according to the Liberty Mutual Workplace Safety Index. Most of this cost is due to nonfatal but disabling workplace injuries. Video Analytics help organizations address challenges of worker safety by using video and analytics in several ways. Video and access control can monitor unauthorized access to hazardous areas. Video analytics solutions can also help prevent accidents from happening again through post incident investigation. Video surveillance in the workplace promotes safe working practices.",
    benefits: [
      "Implement and scale by deploying an industrial-grade solution built for harsh environments",
      "Deliver a fully functional industrial-grade IoT solution to a factory floor in 10 weeks",
      "Create a single view of multiple plants and compare performance (OEE) across regions",
      "Query and cross-reference sensor data with other MES and ERP systems",
      "Automatically visualize sensor data through Microsoft Azure IoT Hub",
    ],
  },
  {
    id: "cnc-monitoring",
    label: "CNC Remote Machine Condition Monitoring",
    icon: Wrench,
    title: "CNC Remote Machine Condition Monitoring",
    imageSrc: "/cnc-monitoring.jpg",
    diagramAlt: "CNC remote machine condition monitoring solution diagram",
    overview:
      "CNC tooling costs tend to be some of the most unpredictable expenses, and rotary motors are prone to malfunction the longer the machines run. ADLINK's Edge® IoT solution for machine condition monitoring combines data collection, vibration analysis algorithms, computation, and cloud connectivity in one compact edge device. ADLINK's Edge technology remotely and actively monitors vibration to decrease CNC machinery maintenance costs, tooling replacement, and increases manufacturing uptime. The ADLINK machine condition monitoring solution embeds and connects within the CNC machine, automating communication across the manufacturing floor with other CNC machines, tooling, conveyor systems, and back-end ERP systems.",
    benefits: [
      "Communicate automation across CNC tooling, clouds, other plant machinery, and ERP",
      "Proactively maintain CNC equipment without risking interruptions due to unplanned downtime",
      "Remotely and actively monitor vibration to decrease overall machine maintenance",
      "Detect anomalies and support predictive maintenance",
    ],
  },
  {
    id: "brownfield-monitoring",
    label: "Brownfield & Closed Equipment Monitoring",
    icon: Monitor,
    title: "Brownfield & Closed Equipment Monitoring",
    imageSrc: "/brownfield-monitoring.jpg",
    diagramAlt: "Brownfield and closed equipment monitoring solution diagram",
    overview:
      "Use Software AG Cumulocity IoT Edge to see at-a-glance the status of critical equipment on the production floor. Set up monitoring in hours or days, not weeks with its self-service no code/low code browser-based customization. Use Cumulocity's large library of supported devices and protocols to connect existing PLCs or add sensors to 'closed\\vendor doesn't share data' or 'dumb' (little or no data reporting) equipment. Cumulocity IoT Edge works locally and can connect to Cumulocity IoT in the Cloud to monitor multiple production lines or plants, and to aggregate data for more complex analysis and modeling.",
    benefits: [
      "Monitor critical equipment at-a-glance",
      "Eliminate time used to walk around the stop floor",
      "Set up in hours or days – quick time to value",
      "Operate without connection to Cloud or data center",
      "Improve Overall Equipment Effectiveness (OEE) values",
      "Optimize operations",
    ],
  },
  {
    id: "smart-material-handling",
    label: "Smart Material Handling",
    icon: Boxes,
    title: "Smart Material Handling",
    imageSrc: "/smart-material-handling.jpg",
    diagramAlt: "Smart material handling solution diagram",
    overview:
      "Smart Material Handling with ADLINK's Edge IoT solution makes conveyors intelligent so they can communicate with other conveyors, robots, systems and people around them. ADLINK's rugged edge hardware immediately extracts conveyors' speed, load, age and temperature in real time to improve operations, machine longevity and to help create new data-based services revenue. Engineers and other personnel can now obtain real-time alerts and notifications remotely as well as visualize holistic conveyor system health with user friendly dashboards. ADLINK DXS IoT digital experiments as-a-service enables testing of potential IoT-based endeavors to determine the viability of possible solutions with low upfront costs and risk associated with a full solution commitment.",
    benefits: [
      "Preserve conveyor system health and reduce maintenance, repair and upgrade costs",
      "Deliver real-time warnings and event alerts on conveyor health",
      "Leverage an open standards architecture with modular components for easy integration",
      "Reduce latency in system communications and accelerate decision making",
    ],
  },
  {
    id: "smart-pallets",
    label: "Smart Pallets",
    icon: Package,
    title: "Smart Pallets",
    imageSrc: "/smart-pallets.jpg",
    diagramAlt: "Smart pallets solution diagram",
    overview:
      "ADLINK Edge Smart Pallet is an Edge Internet of Things (IoT) hardware and software solution for machine vision. ADLINK Edge supports vision-based (IoT) use cases throughout the distribution warehouse with a picking, packing, and palletization setup. ADLINK Edge integrates with any warehouse management system (WMS), enterprise resource planning (ERP), conveyor system, robotics, or any other systems. The AI is then trained to identify, scan, and log packages to the client's specifications. ADLINK DXS IoT digital experiments as-a-service enables testing of potential IoT-based endeavors to determine the viability of possible solutions with none of the upfront costs and risk associated with a full solution commitment.",
    benefits: [
      "Reduce incorrectly shipped packages and misplaced items",
      "Increase productivity and the number of items shipped daily",
      "Reduce spoilage and product replacement costs",
      "Increase worker safety and ergonomics",
      "Satisfy customers with quick, correct, and on-time deliveries",
      "Integrate easily with any existing IT and OT system",
    ],
  },
  {
    id: "advanced-asset-tracking",
    label: "Advanced Asset Tracking",
    icon: MapPin,
    title: "Advanced Asset Tracking",
    imageSrc: "/advanced-asset-tracking.jpg",
    diagramAlt: "Advanced asset tracking solution diagram",
    overview:
      "CallPass has raised the bar in asset and equipment tracking with its new powerhouse Asset Management Platform, LANA™. This intelligent, feature-packed platform enables organizations to stay connected to their assets 24/7. The insights it delivers enables customers to remain nimble and make better decisions across: Trailers & Chassis, Mobile Equipment, Containers, Bins & Cans, Internal Rail Cars, Construction & Heavy Equipment, Agriculture Equipment, Gas & Oil Equipment, Engine Hours, Live Location Tracking, Vibration, Temp, Vibration Monitoring, and Engine Hours.",
    benefits: [
      "Increase asset and equipment visibility",
      "Automate yard checks",
      "Improve asset & equipment utilization",
      "Increase productivity with faster turn rates",
      "Enhance operational efficiency",
    ],
  },
  {
    id: "inventory-management",
    label: "Inventory Management and Asset Tracking",
    icon: ClipboardList,
    title: "Inventory Management and Asset Tracking",
    imageSrc: "/inventory-management-mfg.jpg",
    diagramAlt: "Inventory management and asset tracking solution diagram",
    overview:
      "Cost-effective monitoring of valuable inventory and assets is essential in any manufacturing or warehouse environment. Molex Asset Tracking Solutions provide RFID and BLE tagging, real-time asset tracking architecture and software, and professional services such as installation and ongoing assistance to help businesses fulfill this mission critical need. With Molex Asset Tracking Solutions, manufacturers can keep count of inventory that has been produced and shipped. The solution can also be used to keep track of in-house tools and equipment to help reduce the cost of replacing missing tools. Additionally, real-time tracking and ROI analysis assistance ensures data is available for view when needed.",
    benefits: [
      "Reduces inventory and carrying costs",
      "Ensures hardware, software, and professional services are tailored to each customer's unique needs",
      "Provides a wide array of technology options including passive or active RFID, low energy Bluetooth (BLE), and cellular",
      "Saves time through batch reading",
    ],
  },
  {
    id: "robotic-process-automation",
    label: "Robotic Process Automation for Manufacturing",
    icon: Cpu,
    title: "Robotic Process Automation for Manufacturing",
    imageSrc: "/robotic-process-automation.jpg",
    diagramAlt: "Robotic process automation for manufacturing solution diagram",
    overview:
      "Invoice matching in the Manufacturing industry is a complex, time consuming and resource heavy activity in the accounts payable department. AP teams can become overwhelmed by the burdensome invoice matching process and lack the time to process exceptions in a timely manner. This hands-on process can result in reporting delays and risk of supplier payment delays. Manufacturers need a better way to process invoices efficiently, address supplier issues proactively, and free time to source and manage supplier relationships more strategically. Automation Anywhere's IQ BOT Intelligent Document Processing in conjunction with Robotic Process Automation (RPA) can improve the throughput and accuracy of the accounts payable process.",
    benefits: [
      "Reduce data entry errors",
      "Enable AP team to improve efficiency and focus on strategic sourcing",
      "Improved invoice straight through processing",
      "Analysis of root causes issues",
      "Build more strategic supplier relationships",
    ],
  },
  {
    id: "visual-inspection",
    label: "Visual Inspection for Manufacturing",
    icon: Eye,
    title: "Visual Inspection for Manufacturing",
    imageSrc: "/visual-inspection.jpg",
    diagramAlt: "Visual inspection for manufacturing solution diagram",
    overview:
      "Maximo Visual Inspection makes computer vision with deep learning accessible to manufacturers. By providing an intuitive interface, subject matter experts are enabled to label, train, and deploy deep learning vision models, without coding or data science expertise. Automated inspection can complement or replace existing inspections. Works with cameras from different vendors, including iPhones to capture pictures of finished work even in hard-to-reach places.",
    benefits: [
      "Reduce defects and expensive rework costs",
      "Reduce manual inspections",
      "Improve production and assembly consistency and quality",
      "Enable remote inspection with mobile devices",
      "Scale across processes and sites",
      "Fast time to value",
    ],
  },
];

export default function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTabId, setActiveTabId] =
    useState<SolutionTabId>("equipment-health");

  const openModal = (tabId: SolutionTabId) => {
    setActiveTabId(tabId);
    setIsModalOpen(true);
  };
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isModalOpen]);

  const activeTab =
    solutionTabs.find((tab) => tab.id === activeTabId) ?? solutionTabs[0];

  return (
    <>
      <section className="relative w-full h-150 flex items-center bg-slate-900 overflow-hidden">
        <Image
          src="/Manufactureherobg.jpg"
          alt="Manufacturing Hero"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative mt-20 z-10 container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <span className="inline-block py-1 px-3 bg-[#7494ec6e] border-3 border-blue-500 rounded-full text-sm font-semibold mb-4">
                INDUSTRIALS
              </span>
              <h1 className="text-6xl font-bold bg-linear-to-r from-blue-500 to-blue-200 bg-clip-text text-transparent leading-tight mb-6 drop-shadow-xl">
                Manufacturing
              </h1>
              <p className="text-sm text-slate-100 drop-shadow-xl">
                Unforeseen manufacturing equipment failure, high maintenance
                costs, and a lack of data integration due to disparate systems
                are all detrimental to operational efficiency. Analytics and IoT
                solutions that offer centralized monitoring, predictive
                maintenance, and connected logistics help combat these
                challenges. Leveraging the power of data along with process
                automation, Analytics and IoT solutions help advance the
                manufacturing industry into the next generation.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center">
              <div className="w-full max-w-md">
                <h2 className="text-lg font-bold text-white text-center">
                  Our Solutions{" "}
                  <span className="font-semibold text-blue-400">
                    (Click to learn more)
                  </span>
                </h2>

                <div className="mt-4 flex flex-col gap-3">
                  <button
                    onClick={() => openModal("equipment-health")}
                    className="group flex items-center justify-between rounded-2xl border-l-[6px] border-[#7494ec] bg-white py-3.5 pl-6 pr-3 text-left shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
                  >
                    <span className="font-semibold text-slate-800 text-sm">
                      Manufacturing Equipment Health Monitoring
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors group-hover:bg-[#7494ec] group-hover:text-white">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>

                  <button
                    onClick={() => openModal("predictive-maintenance")}
                    className="group flex items-center justify-between rounded-2xl border-l-[6px] border-[#7494ec] bg-white py-3.5 pl-6 pr-3 text-left shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
                  >
                    <span className="font-semibold text-slate-800 text-sm">
                      Predictive Maintenance and Optimization
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors group-hover:bg-[#7494ec] group-hover:text-white">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>

                  <button
                    onClick={() => {
                      setIsModalOpen(true);
                      setActiveTabId("equipment-health");
                    }}
                    className="group flex items-center justify-between rounded-2xl bg-[#7494ec] py-3.5 pl-6 pr-3 text-left shadow-lg shadow-black/30 transition-all hover:-translate-y-0.5 hover:bg-[#6884d3] cursor-pointer"
                  >
                    <span className="font-semibold text-white">View More</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white transition-colors group-hover:bg-white group-hover:text-[#7494ec]">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="solutions-modal-title"
        >
          <div
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
            onClick={closeModal}
          />

          <div className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/5 sm:flex-row sm:h-150 max-h-[90vh]">
            <aside className="shrink-0 border-b border-slate-100 bg-slate-50/80 sm:w-72 sm:border-b-0 sm:border-r overflow-y-auto">
              <div className="px-6 pt-6 pb-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#7494ec]">
                  Industrial
                </p>
                <h2
                  id="solutions-modal-title"
                  className="mt-1 text-xl font-bold text-slate-900"
                >
                  Our Solutions
                </h2>
              </div>

              <nav className="flex gap-2 overflow-x-auto px-4 pb-4 sm:flex-col sm:overflow-visible sm:px-3 sm:pb-6">
                {solutionTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`flex shrink-0 items-center gap-3 whitespace-nowrap rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors sm:w-full cursor-pointer ${
                        isActive
                          ? "bg-[#7494ec] text-white shadow-md shadow-[#7494ec]/25"
                          : "text-slate-600 hover:bg-slate-100"
                      }`}
                      aria-current={isActive}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${isActive ? "text-white" : "text-[#7494ec]"}`}
                      />
                      <span className="truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            <div className="relative flex-1 overflow-y-auto">
              <button
                onClick={closeModal}
                aria-label="Close solutions dialog"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-500 shadow-md ring-1 ring-slate-100 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="px-6 py-6 sm:px-8 sm:py-8">
                <h3 className="text-2xl font-bold text-slate-900">
                  {activeTab.title}
                </h3>

                <div className="mt-5 flex items-center justify-center rounded-2xl border border-slate-100 bg-slate-50 p-6">
                  <Image
                    src={activeTab.imageSrc}
                    alt={activeTab.diagramAlt}
                    width={640}
                    height={320}
                    className="h-auto w-full max-w-xl object-contain"
                  />
                </div>

                <div className="mt-6 grid gap-8 sm:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                      Solution Overview
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {activeTab.overview}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                      Solution Benefits
                    </h4>
                    <ul className="mt-2 space-y-2.5">
                      {activeTab.benefits.map((benefit, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                        >
                          <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7494ec]" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
