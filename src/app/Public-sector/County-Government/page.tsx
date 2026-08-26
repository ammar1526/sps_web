import Navbar from "@/components/Navbar";
import CountyHero from "./components/CountyHero";
import CountyServices from "./components/CountyServices";
import CountyInfo from "./components/CountyInfo";
import CountyCustomers from "./components/CountyCustomers";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <CountyHero />
      <CountyServices />
      <CountyInfo />
      <CountyCustomers />
      <Footer />
    </main>
  );
}
