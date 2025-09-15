import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import VisionStatement from "@/components/VisionStatement";
import TeamSection from "@/components/TeamSection";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <div>
      <Navbar />
      <main className="pt-16">
        <AboutSection />
        <VisionStatement />
        <TeamSection />
      </main>
      <Footer />
    </div>
  );
}