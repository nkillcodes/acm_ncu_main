import Navbar from "@/components/Navbar";
import AchievementsSection from "@/components/AchievementsSection";
import Footer from "@/components/Footer";

export default function Achievements() {
  return (
    <div>
      <Navbar />
      <main className="pt-16">
        <AchievementsSection />
      </main>
      <Footer />
    </div>
  );
}