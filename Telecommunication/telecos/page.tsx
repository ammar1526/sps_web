import Navbar from "@/components/Navbar";
import TelecosHero from "./components/TelecosHero";
import TelecosServices from "./components/telecosServices";
import TelecosInfo from "./components/TelecosInfo";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <TelecosHero />
      <TelecosServices />
      <TelecosInfo />
      <Footer />
    </main>
  );
}
