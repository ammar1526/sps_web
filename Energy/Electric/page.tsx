import Navbar from "@/components/Navbar";
import ElectricHero from "./components/ElectricHero";
import ElectricServices from "./components/ElectricServices";
import ElectricCustomers from "./components/ElectricCustomers";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <ElectricHero />
      <ElectricServices />
      <ElectricCustomers />
      <Footer />
    </main>
  );
}
