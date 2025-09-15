import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTASection({ 
  title = "Become a Member Today!", 
  subtitle = "Join our community of innovators and take your tech journey to the next level.",
  buttonText = "Join Now",
  buttonLink = "/membership",
  showStats = true 
}) {
  const stats = [
    { number: "500+", label: "Active Members" },
    { number: "50+", label: "Events Annually" },
    { number: "25+", label: "Industry Partners" },
    { number: "15+", label: "Awards Won" }
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-effect rounded-xl p-12 gradient-border relative overflow-hidden" data-testid="cta-section">
          {/* Background Effects */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-secondary/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="cta-title">
              {title}
            </h2>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-10" data-testid="cta-subtitle">
              {subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button 
                className="px-10 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 transform hover:-translate-y-1 text-lg"
                data-testid="cta-primary-button"
              >
                {buttonText} <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button 
                variant="outline"
                className="px-10 py-4 glass-effect text-foreground rounded-lg font-semibold hover:border-primary/50 transition-all duration-300 text-lg"
                data-testid="cta-secondary-button"
              >
                Learn More
              </Button>
            </div>
            
            {showStats && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8" data-testid="cta-stats">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl md:text-3xl font-bold gradient-text mb-1" data-testid={`stat-number-${index}`}>
                      {stat.number}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid={`stat-label-${index}`}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}