import Navbar from "@/components/Navbar";
import SocHero from "./components/SocHero";
import SocTable from "./components/SocTable";
import SocContent from "./components/SocContent";
import Footer from "@/components/Footer";

export default function page() {
  return (
    <div className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <SocHero />
      <SocTable />
      <SocContent />
      <Footer />
    </div>
  );
}
