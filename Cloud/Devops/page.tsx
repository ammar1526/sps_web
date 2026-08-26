import Navbar from "@/components/Navbar";
import DevOpsHero from "./components/DevOpsHero";
import FeaturedProducts from "./components/FeaturedProducts";
import ScheduleMeeting from "./components/Schedulemeeting";
import Customers from "./components/Customers";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-blue-100 text-blue-950">
      <Navbar />
      <DevOpsHero />
      <FeaturedProducts />
      <ScheduleMeeting />
      <Customers />
      <Footer />
    </main>
  );
}
