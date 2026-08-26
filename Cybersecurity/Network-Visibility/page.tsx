import Navbar from "@/components/Navbar";
import DetailedHero from "./components/DetailedHero";
import DetailedContent from "./components/DetailedContent";
import Footer from "@/components/Footer";

export default function page() {
  return (
    <div className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <DetailedHero />
      <DetailedContent />
      <Footer />
    </div>
  );
}
