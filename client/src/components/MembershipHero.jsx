import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function MembershipHero() {
  const membershipHighlights = [
    "Access to exclusive workshops and events",
    "Networking with industry professionals",
    "Career guidance and mentorship opportunities",
    "Priority registration for competitions"
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold rounded-full">
                JOIN THE MOVEMENT
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6" data-testid="membership-hero-title">
              Become an <span className="gradient-text">ACM NCU</span> Member
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed" data-testid="membership-hero-description">
              Join a community of passionate technologists, innovators, and future leaders. 
              Access exclusive opportunities, cutting-edge resources, and build connections that will shape your career.
            </p>
            
            <div className="space-y-3 mb-8">
              {membershipHighlights.map((highlight, index) => (
                <div key={index} className="flex items-center gap-3" data-testid={`highlight-${index}`}>
                  <div className="w-5 h-5 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="text-white text-xs" />
                  </div>
                  <span className="text-muted-foreground">{highlight}</span>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 transform hover:-translate-y-1 text-lg"
                data-testid="join-now-button"
              >
                Join Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button 
                variant="outline"
                className="px-8 py-4 glass-effect text-foreground rounded-lg font-semibold hover:border-primary/50 transition-all duration-300 text-lg"
                data-testid="learn-more-button"
              >
                Learn More
              </Button>
            </div>
          </div>
          
          {/* Right Content - Visual */}
          <div className="relative">
            <div className="glass-effect rounded-xl p-8 gradient-border">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt="ACM NCU Community" 
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">Join 500+ Members</h3>
                <p className="text-muted-foreground mb-4">
                  Connect with like-minded students and professionals in the ACM NCU community.
                </p>
                
                {/* Member avatars */}
                <div className="flex justify-center -space-x-2 mb-4">
                  {[
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
                    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
                    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
                    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
                  ].map((avatar, index) => (
                    <img
                      key={index}
                      src={avatar}
                      alt={`Member ${index + 1}`}
                      className="w-10 h-10 rounded-full border-2 border-background object-cover"
                    />
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-background bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <span className="text-white text-xs font-bold">500+</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background decorations */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-secondary/10 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}