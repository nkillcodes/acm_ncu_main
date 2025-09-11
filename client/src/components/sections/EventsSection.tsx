import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  type: string;
  image: string;
}

const upcomingEvents: Event[] = [
  {
    id: "1",
    title: "AI/ML Workshop Series",
    description: "Deep dive into machine learning algorithms with hands-on Python implementation.",
    date: "Dec 15, 2024",
    location: "Computer Lab A",
    type: "Workshop",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  },
  {
    id: "2",
    title: "NCU Code Sprint",
    description: "24-hour hackathon focusing on solving real-world problems with innovative tech solutions.",
    date: "Jan 20-21, 2025",
    location: "Main Auditorium",
    type: "Hackathon",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  },
  {
    id: "3",
    title: "Industry Connect",
    description: "Network with tech industry professionals and explore career opportunities.",
    date: "Feb 5, 2025",
    location: "Conference Hall",
    type: "Networking",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  }
];

export default function EventsSection() {
  const [activeTab, setActiveTab] = useState<"upcoming" | "past">("upcoming");

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="events-title">
            Our <span className="gradient-text">Events</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="events-subtitle">
            From technical workshops to networking sessions, discover our exciting events.
          </p>
        </div>
        
        {/* Event Tabs */}
        <div className="flex justify-center mb-12">
          <div className="glass-effect rounded-lg p-1 flex">
            <Button
              onClick={() => setActiveTab("upcoming")}
              className={`px-6 py-2 rounded-md font-semibold transition-all duration-300 ${
                activeTab === "upcoming"
                  ? "bg-gradient-to-r from-primary to-secondary text-white"
                  : "text-muted-foreground hover:text-foreground bg-transparent"
              }`}
              data-testid="tab-upcoming"
            >
              Upcoming Events
            </Button>
            <Button
              onClick={() => setActiveTab("past")}
              className={`px-6 py-2 rounded-md font-semibold transition-all duration-300 ${
                activeTab === "past"
                  ? "bg-gradient-to-r from-primary to-secondary text-white"
                  : "text-muted-foreground hover:text-foreground bg-transparent"
              }`}
              data-testid="tab-past"
            >
              Past Events
            </Button>
          </div>
        </div>
        
        {/* Events Grid */}
        {activeTab === "upcoming" && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12" data-testid="upcoming-events">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="glass-effect rounded-xl overflow-hidden gradient-border hover:transform hover:-translate-y-2 transition-all duration-300" data-testid={`event-card-${event.id}`}>
                <img src={event.image} alt={event.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-gradient-to-r from-primary to-secondary text-white text-xs font-semibold rounded-full">
                      {event.type}
                    </span>
                    <span className="text-sm text-muted-foreground">{event.date}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                  <p className="text-muted-foreground mb-4 text-sm">{event.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{event.location}</span>
                    <Button variant="ghost" className="text-primary hover:text-secondary transition-colors duration-200 font-semibold text-sm p-0" data-testid={`register-button-${event.id}`}>
                      Register Now <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {activeTab === "past" && (
          <div className="text-center py-16" data-testid="past-events">
            <p className="text-muted-foreground">Past events will be displayed here.</p>
          </div>
        )}
      </div>
    </section>
  );
}
