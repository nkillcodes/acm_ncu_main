import Navbar from "@/components/Navbar";
import EventsSection from "@/components/EventsSection";
import UpcomingEventsSection from "@/components/UpcomingEventsSection";
import PastEventsGallery from "@/components/PastEventsGallery";
import Footer from "@/components/Footer";

export default function Events() {
  return (
    <div>
      <Navbar />
      <main className="pt-16">
        <EventsSection />
        <UpcomingEventsSection />
        <PastEventsGallery />
      </main>
      <Footer />
    </div>
  );
}