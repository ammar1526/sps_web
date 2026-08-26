import Navbar from "@/components/Navbar";
import BmsHero from "./components/BmsHero";
import MainContent from "./components/MainContent";
import Benefitsection from "./components/Benefitsection";
import Bma from "./components/Bma";
import Gen from "./components/Gen";
import StatsSection from "./components/StatsSection";
import Footer from "@/components/Footer";

export default function page() {
  return (
    <div className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <BmsHero />
      <MainContent />
      <Benefitsection />
      <Bma />
      <Gen />
      <StatsSection />
      <Footer />
    </div>
  );
}
