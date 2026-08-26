import Navbar from "@/components/Navbar";
import GrcHero from "./components/GrcHero";
import GrcContent from "./components/GrcContent";
import GrcCustomers from "./components/GrcCustomers";
import Footer from "@/components/Footer";

export default function page() {
  return (
    <div className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <GrcHero />
      <GrcContent />
      <GrcCustomers />
      <Footer />
    </div>
  );
}
