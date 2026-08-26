import Navbar from "@/components/Navbar";
import StartupsHero from "./components/StartupsHero";
import StartupsInfo from "./components/StartupsInfo";
import VerticalsSection from "@/components/Verticalsection";
import StartupsTech from "./components/StartupsTech";
import StartupsTechHub from "./components/StartupsTechHub";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <StartupsHero />
      <StartupsInfo />
      <VerticalsSection />
      <StartupsTech />
      <StartupsTechHub />
      <Footer />
    </main>
  );
}
