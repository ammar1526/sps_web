import Navbar from "@/components/Navbar";
import NetworkHero from "./components/NetworkHero";
import Networksecurity from "./components/Networksecurity";
import NetworkCustomers from "./components/NetworkCustomers";
import Footer from "@/components/Footer";

export default function page() {
  return (
    <div className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <NetworkHero />
      <Networksecurity />
      <NetworkCustomers />
      <Footer />
    </div>
  );
}
