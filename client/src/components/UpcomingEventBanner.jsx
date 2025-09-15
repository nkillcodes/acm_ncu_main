import { Calendar, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function UpcomingEventBanner() {
  // Featured upcoming event
  const featuredEvent = {
    title: "AI/ML Workshop Series 2025",
    date: "January 15, 2025",
    time: "2:00 PM - 5:00 PM",
    location: "Computer Lab A, NCU",
    description: "Join us for an intensive hands-on workshop on Machine Learning fundamentals and practical implementation.",
    registrationLink: "#"
  };

  return (
    <section className="py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-effect rounded-xl p-8 gradient-border relative overflow-hidden" data-testid="upcoming-event-banner">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary/10 rounded-full blur-2xl"></div>
          
          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-gradient-to-r from-primary to-secondary text-white text-xs font-semibold rounded-full">
                    UPCOMING EVENT
                  </span>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-bold mb-4" data-testid="event-title">
                  {featuredEvent.title}
                </h3>
                
                <p className="text-muted-foreground mb-6" data-testid="event-description">
                  {featuredEvent.description}
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2" data-testid="event-date">
                    <Calendar className="h-4 w-4 text-primary" />
                    {featuredEvent.date}
                  </div>
                  <div className="flex items-center gap-2" data-testid="event-time">
                    <Clock className="h-4 w-4 text-primary" />
                    {featuredEvent.time}
                  </div>
                  <div className="flex items-center gap-2" data-testid="event-location">
                    <MapPin className="h-4 w-4 text-primary" />
                    {featuredEvent.location}
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col gap-4">
                <Button 
                  className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 transform hover:-translate-y-1"
                  data-testid="register-now-button"
                >
                  Register Now
                </Button>
                <Button 
                  variant="outline"
                  className="px-8 py-3 glass-effect text-foreground rounded-lg font-semibold hover:border-primary/50 transition-all duration-300"
                  data-testid="view-all-events-button"
                >
                  View All Events
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}