import Navbar from "@/components/Navbar";
import ThreatHero from "./components/ThreatHero";
import ThreatContent from "./components/ThreatContent";
import ThreatCustomers from "./components/ThreatCustomers";
import Footer from "@/components/Footer";

export default function page() {
  return (
    <div className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <ThreatHero />
      <ThreatContent />
      <ThreatCustomers />
      <Footer />
    </div>
  );
}
