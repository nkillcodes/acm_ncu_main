import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10"></div>
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{animationDelay: '-3s'}}></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold" data-testid="hero-title">
              <span className="gradient-text">ACM Student Chapter</span>
              <br />
              <span className="text-foreground">NCU</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto" data-testid="hero-tagline">
              Innovation. Collaboration. Computing.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 transform hover:-translate-y-1"
              data-testid="button-join-chapter"
            >
              Join Our Chapter
            </Button>
            <Button 
              variant="outline"
              className="px-8 py-3 glass-effect text-foreground rounded-lg font-semibold hover:border-primary/50 transition-all duration-300"
              data-testid="button-explore-events"
            >
              Explore Events
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            <div className="text-center" data-testid="stat-members">
              <div className="text-3xl font-bold gradient-text">500+</div>
              <div className="text-sm text-muted-foreground">Active Members</div>
            </div>
            <div className="text-center" data-testid="stat-events">
              <div className="text-3xl font-bold gradient-text">50+</div>
              <div className="text-sm text-muted-foreground">Events Hosted</div>
            </div>
            <div className="text-center" data-testid="stat-projects">
              <div className="text-3xl font-bold gradient-text">25+</div>
              <div className="text-sm text-muted-foreground">Projects</div>
            </div>
            <div className="text-center" data-testid="stat-awards">
              <div className="text-3xl font-bold gradient-text">15+</div>
              <div className="text-sm text-muted-foreground">Awards</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
