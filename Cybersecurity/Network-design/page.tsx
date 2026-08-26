import Navbar from "@/components/Navbar";
import DesignHero from "./components/DesignHero";
import DesignContent from "./components/DesignContent";
import Footer from "@/components/Footer";

export default function page() {
  return (
    <div className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <DesignHero />
      <DesignContent />
      <Footer />
    </div>
  );
}
