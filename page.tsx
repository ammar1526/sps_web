import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
import StartupsSection from "@/components/StartupsSection";
import StartupProducts from "@/components/Startupproducts";
import VerticalsSection from "@/components/Verticalsection";
import Statscounter from "@/components/Statscounter";
import TechPartners from "@/components/TechPartners";
import AwardBanner from "@/components/AwardBanner";
import ClientsSection from "@/components/ClientsSection";
import NewsInsights from "@/components/NewsInsights";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-blue-100 text-blue-950">
      <Navbar />
      <Hero />
      <Section />
      <StartupsSection />
      <StartupProducts />
      <VerticalsSection />
      <Statscounter />
      <TechPartners />
      <AwardBanner />
      <ClientsSection />
      <NewsInsights />
      <Footer />
    </main>
  );
}
