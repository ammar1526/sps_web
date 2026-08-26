import Navbar from "@/components/Navbar";
import AboutHero from "@/app/About-Us/components/AboutHero";
import AboutJourney from "./components/AboutJourney";
import AboutTeam from "./components/AboutTeam";
import Footer from "@/components/Footer";

export default function page() {
  return (
    <div className="min-h-screen bg-blue-100 text-blue-950">
      <Navbar />
      <AboutHero />
      <AboutJourney />
      <AboutTeam />
      <Footer />
    </div>
  );
}
