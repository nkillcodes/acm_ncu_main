import { useState } from "react";
import Carousel from "@/components/Carousel";
import { Badge } from "@/components/ui/badge";

export default function PastEventsGallery() {
  const [selectedEventSeries, setSelectedEventSeries] = useState("hackutsav");

  const eventSeries = {
    hackutsav: {
      title: "HackUtsav Series",
      description: "Our flagship hackathon series that brings together the brightest minds",
      images: [
        {
          src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
          alt: "HackUtsav 2024 Opening Ceremony",
          caption: "HackUtsav 2024 - Over 200 participants from 50+ colleges"
        },
        {
          src: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
          alt: "Teams working during HackUtsav",
          caption: "Late night coding sessions and innovative solutions"
        },
        {
          src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
          alt: "HackUtsav Prize Distribution",
          caption: "Award ceremony with industry leaders and mentors"
        },
        {
          src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
          alt: "HackUtsav Winner Team",
          caption: "Winning team with their innovative healthcare solution"
        }
      ]
    },
    workshops: {
      title: "Technical Workshops",
      description: "Hands-on learning sessions with industry experts and cutting-edge technologies",
      images: [
        {
          src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
          alt: "AI/ML Workshop",
          caption: "Machine Learning Workshop - Practical implementation with Python"
        },
        {
          src: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
          alt: "Web Development Bootcamp",
          caption: "Full-stack development bootcamp with React and Node.js"
        },
        {
          src: "https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
          alt: "Cybersecurity Workshop",
          caption: "Ethical hacking and penetration testing workshop"
        },
        {
          src: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
          alt: "Mobile App Development",
          caption: "Cross-platform mobile development with Flutter"
        }
      ]
    },
    networking: {
      title: "Networking Events",
      description: "Connect with industry professionals and build lasting relationships",
      images: [
        {
          src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
          alt: "Industry Connect Event",
          caption: "Industry Connect 2024 - 50+ companies and 300+ students"
        },
        {
          src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
          alt: "Alumni Meetup",
          caption: "Alumni meetup with successful tech entrepreneurs"
        },
        {
          src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
          alt: "Career Fair",
          caption: "Annual career fair with placement opportunities"
        }
      ]
    }
  };

  const seriesOptions = [
    { key: "hackutsav", label: "HackUtsav Series", count: 4 },
    { key: "workshops", label: "Technical Workshops", count: 12 },
    { key: "networking", label: "Networking Events", count: 6 }
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="past-events-title">
            Past Events <span className="gradient-text">Gallery</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="past-events-subtitle">
            Relive the memorable moments from our previous events and achievements.
          </p>
        </div>

        {/* Event Series Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12" data-testid="event-filter">
          {seriesOptions.map((option) => (
            <button
              key={option.key}
              onClick={() => setSelectedEventSeries(option.key)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                selectedEventSeries === option.key
                  ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg"
                  : "glass-effect text-foreground hover:border-primary/50"
              }`}
              data-testid={`filter-${option.key}`}
            >
              {option.label}
              <Badge variant="secondary" className="ml-2">
                {option.count}
              </Badge>
            </button>
          ))}
        </div>

        {/* Event Series Content */}
        <div className="glass-effect rounded-xl p-8 gradient-border" data-testid="event-series-content">
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-2" data-testid="series-title">
              {eventSeries[selectedEventSeries].title}
            </h3>
            <p className="text-muted-foreground" data-testid="series-description">
              {eventSeries[selectedEventSeries].description}
            </p>
          </div>

          {/* Carousel */}
          <Carousel 
            images={eventSeries[selectedEventSeries].images} 
            autoPlay={true}
            autoPlayInterval={4000}
          />

          {/* Event Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 pt-8 border-t border-border">
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text mb-1">50+</div>
              <div className="text-sm text-muted-foreground">Events Organized</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text mb-1">5000+</div>
              <div className="text-sm text-muted-foreground">Participants</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text mb-1">100+</div>
              <div className="text-sm text-muted-foreground">Industry Speakers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text mb-1">25+</div>
              <div className="text-sm text-muted-foreground">Partner Companies</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}