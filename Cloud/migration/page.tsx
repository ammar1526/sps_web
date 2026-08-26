import Navbar from "@/components/Navbar";
import MigrationHero from "./components/MigrationHero";
import FeaturedProducts from "./components/FeaturedProducts";
import ScheduleMeeting from "./components/ScheduleMeeting";
import ProudCustomers from "./components/ProudCustomers";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <MigrationHero />
      <FeaturedProducts />
      <ScheduleMeeting />
      <ProudCustomers />
      <Footer />
    </main>
  );
}
