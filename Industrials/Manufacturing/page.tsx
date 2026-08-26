import Navbar from "@/components/Navbar";
import ManufactureHero from "./components/ManufactureHero";
import ManufactureServices from "./components/ManufactureServices";
import ManufactureProducts from "./components/ManufactureProducts";
import ManufactureCustomers from "./components/ManufactureCustomers";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <ManufactureHero />
      <ManufactureServices />
      <ManufactureProducts />
      <ManufactureCustomers />
      <Footer />
    </main>
  );
}
