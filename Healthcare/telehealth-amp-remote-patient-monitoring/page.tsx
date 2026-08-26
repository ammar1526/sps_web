import Navbar from "@/components/Navbar";
import TelehealthHero from "./components/TelehealthHero";
import TelehealthInfo from "./components/TelehealthInfo";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <TelehealthHero />
      <TelehealthInfo />
      <Footer />
    </main>
  );
}
