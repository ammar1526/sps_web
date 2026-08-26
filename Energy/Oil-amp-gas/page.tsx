import Navbar from "@/components/Navbar";
import OilHero from "./components/OilHero";
import OilServices from "./components/OilServices";
import OilandGasMeeting from "./components/OilandGasMeeting";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <OilHero />
      <OilServices />
      <OilandGasMeeting />
      <Footer />
    </main>
  );
}
