import { Calendar, MapPin, Clock, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function UpcomingEventsSection() {
  const upcomingEvents = [
    {
      id: "1",
      title: "AI/ML Workshop Series 2025",
      date: "January 15, 2025",
      time: "2:00 PM - 5:00 PM",
      location: "Computer Lab A",
      capacity: "50 participants",
      description: "Comprehensive hands-on workshop covering machine learning fundamentals, neural networks, and practical implementation using Python and TensorFlow.",
      type: "Workshop",
      difficulty: "Beginner to Intermediate",
      registrationLink: "#",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300"
    },
    {
      id: "2",
      title: "NCU Code Sprint 2025",
      date: "January 20-21, 2025",
      time: "6:00 PM (Day 1) - 6:00 PM (Day 2)",
      location: "Main Auditorium & Labs",
      capacity: "100 teams",
      description: "24-hour hackathon focused on developing innovative solutions to real-world problems. Teams will compete for exciting prizes and internship opportunities.",
      type: "Hackathon",
      difficulty: "All levels",
      registrationLink: "#",
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300"
    },
    {
      id: "3",
      title: "Industry Connect: Tech Careers 2025",
      date: "February 5, 2025",
      time: "3:00 PM - 6:00 PM",
      location: "Conference Hall",
      capacity: "200 attendees",
      description: "Network with industry professionals from top tech companies. Learn about career paths, interview tips, and emerging technology trends.",
      type: "Networking",
      difficulty: "All levels",
      registrationLink: "#",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300"
    },
    {
      id: "4",
      title: "Cybersecurity Bootcamp",
      date: "February 12, 2025",
      time: "10:00 AM - 4:00 PM",
      location: "Security Lab",
      capacity: "30 participants",
      description: "Intensive bootcamp covering ethical hacking, penetration testing, and cybersecurity best practices with hands-on exercises.",
      type: "Bootcamp",
      difficulty: "Intermediate",
      registrationLink: "#",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300"
    }
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="upcoming-events-title">
            Upcoming <span className="gradient-text">Events</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="upcoming-events-subtitle">
            Join us for exciting learning opportunities, networking sessions, and hands-on experiences.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {upcomingEvents.map((event) => (
            <div 
              key={event.id} 
              className="glass-effect rounded-xl overflow-hidden gradient-border hover:transform hover:-translate-y-2 transition-all duration-300"
              data-testid={`upcoming-event-${event.id}`}
            >
              <img 
                src={event.image} 
                alt={event.title} 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-gradient-to-r from-primary to-secondary text-white text-xs font-semibold rounded-full">
                    {event.type}
                  </span>
                  <span className="px-3 py-1 bg-muted/20 text-muted-foreground text-xs rounded-full">
                    {event.difficulty}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold mb-3" data-testid={`event-title-${event.id}`}>
                  {event.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 text-sm" data-testid={`event-description-${event.id}`}>
                  {event.description}
                </p>
                
                <div className="space-y-2 mb-6 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground" data-testid={`event-date-${event.id}`}>
                    <Calendar className="h-4 w-4 text-primary" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground" data-testid={`event-time-${event.id}`}>
                    <Clock className="h-4 w-4 text-primary" />
                    {event.time}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground" data-testid={`event-location-${event.id}`}>
                    <MapPin className="h-4 w-4 text-primary" />
                    {event.location}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground" data-testid={`event-capacity-${event.id}`}>
                    <Users className="h-4 w-4 text-primary" />
                    {event.capacity}
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Button 
                    className="flex-1 px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
                    data-testid={`register-button-${event.id}`}
                  >
                    Register Now
                  </Button>
                  <Button 
                    variant="outline" 
                    className="px-6 py-2 glass-effect text-foreground rounded-lg font-semibold hover:border-primary/50 transition-all duration-300"
                    data-testid={`learn-more-button-${event.id}`}
                  >
                    Learn More <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}