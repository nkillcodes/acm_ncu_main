import Navbar from "@/components/Navbar";
import EventsSection from "@/components/EventsSection";
import Footer from "@/components/Footer";

export default function Events() {
  return (
    <div>
      <Navbar />
      <main className="pt-16">
        <EventsSection />
      </main>
      <Footer />
    </div>
  );
}