import Navbar from "@/components/Navbar";
import SmaasHero from "./components/SmaasHero";
import Smaascontent from "./components/Smaascontent";
import SmaasCustomers from "./components/SmaasCustomers";
import Footer from "@/components/Footer";

export default function page() {
  return (
    <div className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <SmaasHero />
      <Smaascontent />
      <SmaasCustomers />
      <Footer />
    </div>
  );
}
