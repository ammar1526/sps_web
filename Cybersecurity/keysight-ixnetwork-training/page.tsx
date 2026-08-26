import Navbar from "@/components/Navbar";
import KeysightHero from "./components/KeysightHero";
import KeysightContent from "./components/KeysightContent";
import Footer from "@/components/Footer";

export default function page() {
  return (
    <div className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <KeysightHero />
      <KeysightContent />
      <Footer />
    </div>
  );
}
