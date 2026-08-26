import Navbar from "@/components/Navbar";
import TextileHero from "./components/TextileHero";
import TextileServices from "./components/TextileServices";
import TextileMeeting from "./components/TextileMeeting";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-blue-950">
      <Navbar />
      <TextileHero />
      <TextileServices />
      <TextileMeeting />
      <Footer />
    </main>
  );
}
