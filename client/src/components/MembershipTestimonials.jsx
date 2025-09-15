import { Star, Quote } from "lucide-react";

export default function MembershipTestimonials() {
  const testimonials = [
    {
      id: "1",
      name: "Ravi Sharma",
      position: "Software Engineer at Microsoft",
      year: "Alumni 2023",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      quote: "ACM NCU was instrumental in shaping my career. The networking opportunities and technical workshops provided me with the skills and connections that landed me my dream job at Microsoft.",
      rating: 5
    },
    {
      id: "2",
      name: "Priya Patel",
      position: "Data Scientist at Google",
      year: "Alumni 2022",
      photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      quote: "The mentorship program at ACM NCU connected me with industry experts who guided me through my transition into data science. The hands-on workshops were invaluable.",
      rating: 5
    },
    {
      id: "3",
      name: "Arjun Kumar",
      position: "Startup Founder",
      year: "Alumni 2021",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      quote: "Being part of ACM NCU taught me leadership and collaboration skills. The entrepreneurship events and hackathons gave me the confidence to start my own tech company.",
      rating: 5
    },
    {
      id: "4",
      name: "Sneha Gupta",
      position: "UX Designer at Amazon",
      year: "Current Member",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      quote: "The community at ACM NCU is incredible. I've found lifelong friends and mentors here. The design thinking workshops completely changed my perspective on problem-solving.",
      rating: 5
    },
    {
      id: "5",
      name: "Vikram Singh",
      position: "Cybersecurity Analyst",
      year: "Alumni 2023",
      photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      quote: "The cybersecurity workshops and ethical hacking competitions at ACM NCU prepared me for a career in information security. The practical experience was unmatched.",
      rating: 5
    },
    {
      id: "6",
      name: "Kavya Nair",
      position: "Product Manager at Flipkart",
      year: "Alumni 2022",
      photo: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      quote: "ACM NCU helped me transition from technical roles to product management. The business and technology workshops gave me a well-rounded perspective on the industry.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="testimonials-title">
            Member <span className="gradient-text">Success Stories</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="testimonials-subtitle">
            Hear from our members who have leveraged their ACM NCU experience to achieve remarkable success in their careers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="glass-effect rounded-xl p-6 gradient-border hover:transform hover:-translate-y-2 transition-all duration-300 relative"
              data-testid={`testimonial-${testimonial.id}`}
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center opacity-20">
                <Quote className="text-white text-sm" />
              </div>

              {/* Member Info */}
              <div className="flex items-center gap-4 mb-4">
                <img 
                  src={testimonial.photo} 
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
                />
                <div>
                  <h4 className="font-bold" data-testid={`testimonial-name-${testimonial.id}`}>
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-primary font-semibold" data-testid={`testimonial-position-${testimonial.id}`}>
                    {testimonial.position}
                  </p>
                  <p className="text-xs text-muted-foreground" data-testid={`testimonial-year-${testimonial.id}`}>
                    {testimonial.year}
                  </p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4" data-testid={`testimonial-rating-${testimonial.id}`}>
                {[...Array(testimonial.rating)].map((_, index) => (
                  <Star key={index} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-muted-foreground italic leading-relaxed" data-testid={`testimonial-quote-${testimonial.id}`}>
                "{testimonial.quote}"
              </blockquote>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 glass-effect rounded-xl p-8 gradient-border">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-2">Our Impact in Numbers</h3>
            <p className="text-muted-foreground">
              See how ACM NCU members are making their mark in the tech industry
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div data-testid="stat-members">
              <div className="text-3xl font-bold gradient-text mb-1">500+</div>
              <div className="text-sm text-muted-foreground">Active Members</div>
            </div>
            <div data-testid="stat-alumni">
              <div className="text-3xl font-bold gradient-text mb-1">200+</div>
              <div className="text-sm text-muted-foreground">Alumni Placed</div>
            </div>
            <div data-testid="stat-companies">
              <div className="text-3xl font-bold gradient-text mb-1">100+</div>
              <div className="text-sm text-muted-foreground">Partner Companies</div>
            </div>
            <div data-testid="stat-satisfaction">
              <div className="text-3xl font-bold gradient-text mb-1">95%</div>
              <div className="text-sm text-muted-foreground">Member Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}