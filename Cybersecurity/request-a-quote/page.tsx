import Navbar from "@/components/Navbar";
import ReqHero from "./components/ReqHero";
import ReqForm from "./components/ReqForm";
import Footer from "@/components/Footer";

export default function page() {
  return (
    <div className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <ReqHero />
      <ReqForm />
      <Footer />
    </div>
  );
}
