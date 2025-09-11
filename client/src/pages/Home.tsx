import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import EventsSection from "@/components/sections/EventsSection";
import TeamSection from "@/components/sections/TeamSection";
import GallerySection from "@/components/sections/GallerySection";
import AchievementsSection from "@/components/sections/AchievementsSection";
import ResourcesSection from "@/components/sections/ResourcesSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <EventsSection />
      <TeamSection />
      <GallerySection />
      <AchievementsSection />
      <ResourcesSection />
      <ContactSection />
    </main>
  );
}
