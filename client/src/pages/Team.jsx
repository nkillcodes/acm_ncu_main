import Navbar from "@/components/Navbar";
import TeamSection from "@/components/TeamSection";
import Footer from "@/components/Footer";

export default function Team() {
  return (
    <div>
      <Navbar />
      <main className="pt-16">
        <TeamSection />
      </main>
      <Footer />
    </div>
  );
}