import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Carousel from "@/components/Carousel";
import MissionStatement from "@/components/MissionStatement";
import UpcomingEventBanner from "@/components/UpcomingEventBanner";
import WhyJoinSection from "@/components/WhyJoinSection";
import AboutSection from "@/components/AboutSection";
import EventsSection from "@/components/EventsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  // Sample carousel images for university/chapter/events
  const carouselImages = [
    {
      src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400",
      alt: "NCU Campus",
      caption: "Beautiful NCU Campus - Where Innovation Meets Education"
    },
    {
      src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400",
      alt: "ACM Chapter Event",
      caption: "ACM NCU Members Collaborating on Tech Projects"
    },
    {
      src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400",
      alt: "Hackathon Event",
      caption: "Annual Hackathon - Building Tomorrow's Solutions Today"
    },
    {
      src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400",
      alt: "Tech Workshop",
      caption: "Hands-on Learning in Our State-of-the-Art Labs"
    }
  ];

  return (
    <div>
      <Navbar />
      <main>
        <HeroSection />
        
        {/* Carousel Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Experience <span className="gradient-text">ACM NCU</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover our vibrant campus life, exciting events, and collaborative learning environment.
              </p>
            </div>
            <Carousel images={carouselImages} />
          </div>
        </section>
        
        <MissionStatement />
        <UpcomingEventBanner />
        <WhyJoinSection />
        <AboutSection />
        <EventsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}