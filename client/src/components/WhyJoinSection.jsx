import { TrendingUp, BookOpen, Users } from "lucide-react";

export default function WhyJoinSection() {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Career Boost",
      description: "Access to industry connections, internship opportunities, and professional development workshops that accelerate your career trajectory.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: BookOpen,
      title: "Knowledge Hub",
      description: "Exclusive access to cutting-edge resources, technical workshops, research papers, and hands-on learning experiences.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Users,
      title: "Campus Community",
      description: "Join a vibrant network of like-minded tech enthusiasts, mentors, and peers who share your passion for innovation.",
      color: "from-green-500 to-green-600"
    }
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="why-join-title">
            Why <span className="gradient-text">Join ACM NCU?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="why-join-subtitle">
            Discover the unique advantages and opportunities that await you as a member of our tech community.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div 
                key={index} 
                className="glass-effect rounded-xl p-8 gradient-border hover:transform hover:-translate-y-4 transition-all duration-300 group"
                data-testid={`benefit-card-${index}`}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="text-white text-2xl" />
                </div>
                
                <h3 className="text-2xl font-bold mb-4" data-testid={`benefit-title-${index}`}>
                  {benefit.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed" data-testid={`benefit-description-${index}`}>
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}