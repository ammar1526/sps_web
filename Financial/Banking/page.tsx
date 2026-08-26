import Navbar from "@/components/Navbar";
import BankHero from "./components/BankHero";
import BankServices from "./components/BankServices";
import BankCustomers from "./components/BankCustomers";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <BankHero />
      <BankServices />
      <BankCustomers />
      <Footer />
    </main>
  );
}
