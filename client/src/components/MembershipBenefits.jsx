import { Star, Trophy, Users, BookOpen, Briefcase, Network, GraduationCap, Zap } from "lucide-react";

export default function MembershipBenefits() {
  const benefits = [
    {
      icon: BookOpen,
      title: "Exclusive Learning Resources",
      description: "Access to premium courses, workshops, and technical documentation from industry experts.",
      features: ["Advanced tutorials", "Industry certifications", "Hands-on projects", "Expert mentorship"]
    },
    {
      icon: Network,
      title: "Professional Networking",
      description: "Connect with alumni, industry professionals, and like-minded peers in the tech community.",
      features: ["Alumni network", "Industry meetups", "Mentorship programs", "Career guidance"]
    },
    {
      icon: Trophy,
      title: "Competition Opportunities",
      description: "Participate in hackathons, coding competitions, and technical challenges with exciting prizes.",
      features: ["Priority registration", "Team formation", "Skill development", "Recognition awards"]
    },
    {
      icon: Briefcase,
      title: "Career Development",
      description: "Get access to internship opportunities, job placements, and career counseling sessions.",
      features: ["Job board access", "Resume reviews", "Interview prep", "Industry insights"]
    },
    {
      icon: Users,
      title: "Community Events",
      description: "Join tech talks, social gatherings, and collaborative projects with fellow members.",
      features: ["Tech conferences", "Social events", "Group projects", "Study groups"]
    },
    {
      icon: GraduationCap,
      title: "Skill Enhancement",
      description: "Develop technical and soft skills through targeted workshops and training programs.",
      features: ["Technical workshops", "Soft skills training", "Leadership development", "Public speaking"]
    }
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="benefits-title">
            Membership <span className="gradient-text">Benefits</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="benefits-subtitle">
            Unlock a world of opportunities and accelerate your journey in technology with our comprehensive membership benefits.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div 
                key={index}
                className="glass-effect rounded-xl p-6 gradient-border hover:transform hover:-translate-y-2 transition-all duration-300 group"
                data-testid={`benefit-card-${index}`}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="text-white text-xl" />
                </div>
                
                <h3 className="text-xl font-bold mb-3" data-testid={`benefit-title-${index}`}>
                  {benefit.title}
                </h3>
                
                <p className="text-muted-foreground mb-4" data-testid={`benefit-description-${index}`}>
                  {benefit.description}
                </p>
                
                <ul className="space-y-2">
                  {benefit.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm" data-testid={`feature-${index}-${featureIndex}`}>
                      <div className="w-1.5 h-1.5 bg-gradient-to-br from-primary to-secondary rounded-full"></div>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Membership Tiers */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-12" data-testid="tiers-title">
            Membership <span className="gradient-text">Tiers</span>
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Student Membership */}
            <div className="glass-effect rounded-xl p-8 gradient-border relative" data-testid="student-tier">
              <div className="text-center mb-6">
                <h4 className="text-2xl font-bold mb-2">Student Member</h4>
                <div className="text-3xl font-bold gradient-text mb-2">Free</div>
                <p className="text-muted-foreground">For all NCU students</p>
              </div>
              
              <ul className="space-y-3 mb-8">
                {[
                  "Access to workshops",
                  "Community events",
                  "Basic networking",
                  "Resource library",
                  "Competition participation"
                ].map((feature, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-primary" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Premium Membership */}
            <div className="glass-effect rounded-xl p-8 gradient-border relative border-2 border-primary/50" data-testid="premium-tier">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-1 rounded-full text-sm font-semibold">
                  POPULAR
                </span>
              </div>
              
              <div className="text-center mb-6">
                <h4 className="text-2xl font-bold mb-2">Premium Member</h4>
                <div className="text-3xl font-bold gradient-text mb-2">₹500/year</div>
                <p className="text-muted-foreground">Enhanced benefits</p>
              </div>
              
              <ul className="space-y-3 mb-8">
                {[
                  "All Student benefits",
                  "Priority registration",
                  "Exclusive workshops",
                  "Mentorship program",
                  "Industry connections",
                  "Certificate courses"
                ].map((feature, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-primary" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Alumni Membership */}
            <div className="glass-effect rounded-xl p-8 gradient-border relative" data-testid="alumni-tier">
              <div className="text-center mb-6">
                <h4 className="text-2xl font-bold mb-2">Alumni Member</h4>
                <div className="text-3xl font-bold gradient-text mb-2">₹1000/year</div>
                <p className="text-muted-foreground">For ACM NCU alumni</p>
              </div>
              
              <ul className="space-y-3 mb-8">
                {[
                  "All Premium benefits",
                  "Alumni network access",
                  "Speaking opportunities",
                  "Mentoring roles",
                  "Industry partnerships",
                  "Leadership positions"
                ].map((feature, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-primary" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}