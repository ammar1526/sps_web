import Navbar from "@/components/Navbar";
import HeroSection from "./components/HeroSection";
import SolutionsGrid from "./components/SolutionsGrid";
import ServicesSection from "./components/ServicesSection";
import ConsultationForm from "./components/ConsultationForm";
import GovernmentCustomers from "./components/GovernmentCustomers";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <HeroSection />
      <SolutionsGrid />
      <ServicesSection />
      <ConsultationForm />
      <GovernmentCustomers />
      <Footer />
    </main>
  );
}
